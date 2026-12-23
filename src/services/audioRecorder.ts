export interface RecordedClip {
  blob: Blob;
  base64: string;
  mimeType: string;
  durationMs: number;
  objectUrl: string;
}

export function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(type)) return type;
    } catch {
      // ignore unsupported probe errors
    }
  }
  return '';
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const idx = result.indexOf(',');
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error('音訊編碼失敗。'));
    reader.readAsDataURL(blob);
  });
}

let activeWakeLock: WakeLockSentinel | null = null;

export async function acquireWakeLock(): Promise<boolean> {
  try {
    if ('wakeLock' in navigator && navigator.wakeLock) {
      activeWakeLock = await navigator.wakeLock.request('screen');
      activeWakeLock.addEventListener('release', () => {
        activeWakeLock = null;
      });
      return true;
    }
  } catch {
    // Wake Lock unsupported or denied
  }
  return false;
}

export async function releaseWakeLock(): Promise<void> {
  try {
    if (activeWakeLock) {
      await activeWakeLock.release();
      activeWakeLock = null;
    }
  } catch {
    activeWakeLock = null;
  }
}

export interface AudioRecorderOptions {
  onVolume?: (level: number) => void;
  autoVad?: boolean;
  silenceMs?: number;
  speechThreshold?: number;
  maxDurationMs?: number;
  onAutoStop?: () => void;
}

export class AudioRecorder {
  private stream: MediaStream | null = null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private audioCtx: AudioContext | null = null;
  private rafId: number | null = null;
  private startedAt = 0;
  private mimeType = '';
  private speechDetected = false;
  private lastLoudAt = 0;
  private stopped = false;

  async start(options: AudioRecorderOptions = {}): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('此瀏覽器不支援麥克風錄音，請改用 Safari 或 Chrome 並確認為 HTTPS 網址。');
    }

    this.stopped = false;
    this.chunks = [];
    this.speechDetected = false;
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });

    this.mimeType = pickSupportedMimeType();
    this.recorder = this.mimeType
      ? new MediaRecorder(this.stream, { mimeType: this.mimeType })
      : new MediaRecorder(this.stream);

    this.recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) this.chunks.push(ev.data);
    };

    this.startedAt = Date.now();
    this.lastLoudAt = this.startedAt;
    this.recorder.start(250);

    // Volume meter + optional Auto-VAD
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtx();
      const source = this.audioCtx.createMediaStreamSource(this.stream);
      const analyser = this.audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const threshold = options.speechThreshold ?? 0.045;
      const silenceMs = options.silenceMs ?? 1500;
      const maxMs = options.maxDurationMs ?? 30000;

      const tick = () => {
        if (this.stopped) return;
        analyser.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i += 1) {
          const norm = (data[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / data.length);
        const level = Math.min(1, rms * 4.5);
        options.onVolume?.(level);

        const now = Date.now();
        if (rms >= threshold) {
          this.speechDetected = true;
          this.lastLoudAt = now;
        }

        if (now - this.startedAt >= maxMs) {
          options.onAutoStop?.();
          return;
        }
        if (
          options.autoVad &&
          this.speechDetected &&
          now - this.startedAt > 1200 &&
          now - this.lastLoudAt >= silenceMs
        ) {
          options.onAutoStop?.();
          return;
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    } catch {
      // Fallback: recording still works without analyser
    }
  }

  async stop(): Promise<RecordedClip | null> {
    if (this.stopped && !this.recorder) return null;
    this.stopped = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const recorder = this.recorder;
    this.recorder = null;

    if (!recorder || recorder.state === 'inactive') {
      this.cleanup();
      return null;
    }

    const clip = await new Promise<Blob>((resolve) => {
      recorder.onstop = () => {
        const finalType = recorder.mimeType || this.mimeType || 'audio/webm';
        resolve(new Blob(this.chunks, { type: finalType }));
      };
      recorder.stop();
    });

    const durationMs = Date.now() - this.startedAt;
    this.cleanup();

    if (clip.size === 0) return null;
    const base64 = await blobToBase64(clip);
    return {
      blob: clip,
      base64,
      mimeType: clip.type || this.mimeType || 'audio/webm',
      durationMs,
      objectUrl: URL.createObjectURL(clip),
    };
  }

  cancel(): void {
    this.stopped = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    try {
      if (this.recorder && this.recorder.state !== 'inactive') {
        this.recorder.stop();
      }
    } catch {
      // ignore
    }
    this.recorder = null;
    this.chunks = [];
    this.cleanup();
  }

  private cleanup(): void {
    try {
      this.stream?.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore
    }
    this.stream = null;
    try {
      if (this.audioCtx && this.audioCtx.state !== 'closed') {
        void this.audioCtx.close();
      }
    } catch {
      // ignore
    }
    this.audioCtx = null;
  }
}

export interface LiveChunkOptions {
  onChunk: (clip: { base64: string; mimeType: string; durationMs: number }) => void;
  onVolume?: (level: number) => void;
  onError?: (err: Error) => void;
  minSpeechMs?: number;
  silenceCutMs?: number;
  maxChunkMs?: number;
  speechThreshold?: number;
}

/**
 * Continuous subtitle listener: records speech segments and cuts automatically
 * on natural pauses (or every ~6 seconds max) while skipping pure silence.
 */
export class LiveChunkRecorder {
  private stream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private rafId: number | null = null;
  private fallbackTimer: ReturnType<typeof setInterval> | null = null;
  private active = false;
  private rotating = false;
  private rotationPromise: Promise<void> | null = null;
  private currentRecorder: MediaRecorder | null = null;
  private currentChunks: Blob[] = [];
  private chunkStartedAt = 0;
  private speechDetected = false;
  private lastLoudAt = 0;
  private mimeType = '';
  private options: LiveChunkOptions | null = null;

  async start(options: LiveChunkOptions): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('此瀏覽器不支援麥克風收音，請確認使用 HTTPS 連線與最新 Chrome/Safari。');
    }
    if (this.active) {
      await this.stop();
    }
    this.options = options;
    this.active = true;
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    this.mimeType = pickSupportedMimeType();
    await acquireWakeLock();
    this.startSegment();
    this.startMonitor();
  }

  private startSegment(): void {
    if (!this.active || !this.stream) return;
    const segmentChunks: Blob[] = [];
    this.currentChunks = segmentChunks;
    this.speechDetected = false;
    this.chunkStartedAt = Date.now();
    this.lastLoudAt = this.chunkStartedAt;

    const recorder = this.mimeType
      ? new MediaRecorder(this.stream, { mimeType: this.mimeType })
      : new MediaRecorder(this.stream);
    this.currentRecorder = recorder;

    // Bind data strictly to this segment's local array so trailing packets
    // emitted during stop() can never contaminate the next segment.
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) segmentChunks.push(ev.data);
    };

    recorder.start();
  }

  private rotateSegment(forceEmit: boolean): Promise<void> {
    if (this.rotating) {
      return this.rotationPromise ?? Promise.resolve();
    }
    this.rotating = true;
    const p = this.performRotation(forceEmit).finally(() => {
      this.rotating = false;
      this.rotationPromise = null;
    });
    this.rotationPromise = p;
    return p;
  }

  private async performRotation(forceEmit: boolean): Promise<void> {
    const rec = this.currentRecorder;
    const chunks = this.currentChunks;
    const hadSpeech = this.speechDetected;
    const durationMs = Date.now() - this.chunkStartedAt;
    this.currentRecorder = null;
    this.currentChunks = [];

    let blob: Blob | null = null;
    if (rec && rec.state !== 'inactive') {
      blob = await new Promise<Blob>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timeoutId);
          resolve(new Blob(chunks, { type: rec.mimeType || this.mimeType || 'audio/webm' }));
        };
        const timeoutId = setTimeout(finish, 1500);
        rec.onstop = finish;
        rec.onerror = finish;
        try {
          rec.stop();
        } catch {
          finish();
        }
      });
    }

    // Start the next segment only after the previous MediaRecorder has fully stopped
    // so only one recorder is attached to the MediaStream at a time.
    if (this.active) {
      this.startSegment();
    }

    const minSpeechMs = this.options?.minSpeechMs ?? 700;
    if (blob && (hadSpeech || forceEmit) && blob.size > 1200 && durationMs >= minSpeechMs) {
      try {
        const base64 = await blobToBase64(blob);
        if (base64.length > 0) {
          this.options?.onChunk({
            base64,
            mimeType: blob.type || this.mimeType || 'audio/webm',
            durationMs,
          });
        }
      } catch (e) {
        this.options?.onError?.(e instanceof Error ? e : new Error('語音切段失敗'));
      }
    }
  }

  private startMonitor(): void {
    if (!this.stream) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtx();
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }
      const source = this.audioCtx.createMediaStreamSource(this.stream);
      const analyser = this.audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const silenceCutMs = this.options?.silenceCutMs ?? 1200;
      const maxChunkMs = this.options?.maxChunkMs ?? 6000;
      const speechThreshold = this.options?.speechThreshold ?? 0.025;

      const tick = () => {
        if (!this.active) return;
        analyser.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i += 1) {
          const n = (data[i] - 128) / 128;
          sumSq += n * n;
        }
        const rms = Math.sqrt(sumSq / data.length);
        this.options?.onVolume?.(Math.min(1, rms * 4.5));

        if (!this.rotating && this.currentRecorder) {
          const now = Date.now();
          if (rms >= speechThreshold) {
            this.speechDetected = true;
            this.lastLoudAt = now;
          }

          const elapsed = now - this.chunkStartedAt;
          if (this.speechDetected && elapsed >= 1500 && now - this.lastLoudAt >= silenceCutMs) {
            void this.rotateSegment(false);
          } else if (elapsed >= maxChunkMs) {
            void this.rotateSegment(false);
          }
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    } catch {
      // Fallback: timer-based slicing
      this.fallbackTimer = setInterval(() => {
        if (!this.active) {
          if (this.fallbackTimer !== null) {
            clearInterval(this.fallbackTimer);
            this.fallbackTimer = null;
          }
          return;
        }
        void this.rotateSegment(true);
      }, 5500);
    }
  }

  async stop(): Promise<void> {
    if (!this.active) return;
    this.active = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.fallbackTimer !== null) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (this.rotationPromise) {
      await this.rotationPromise;
    }
    if (this.currentRecorder) {
      await this.rotateSegment(false);
    }
    try {
      this.stream?.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore
    }
    this.stream = null;
    try {
      if (this.audioCtx && this.audioCtx.state !== 'closed') {
        await this.audioCtx.close();
      }
    } catch {
      // ignore
    }
    this.audioCtx = null;
    await releaseWakeLock();
  }
}
