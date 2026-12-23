import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { LiveChunkRecorder } from './audioRecorder';

describe('LiveChunkRecorder', () => {
  const originalGlobals = {
    MediaRecorder: globalThis.MediaRecorder,
    FileReader: globalThis.FileReader,
    navigator: globalThis.navigator,
    window: (globalThis as { window?: unknown }).window,
    AudioContext: (globalThis as { AudioContext?: unknown }).AudioContext,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
  };

  let activeRecorders = 0;
  let maxConcurrentRecorders = 0;
  let recorderInstances: MockMediaRecorder[] = [];
  let rafCallback: FrameRequestCallback | null = null;
  let stopTrackMock: ReturnType<typeof vi.fn>;
  let currentRmsSample = 180; // loudly above threshold relative to 128

  class MockMediaRecorder {
    static isTypeSupported = (type: string) => type === 'audio/webm;codecs=opus';

    state: 'inactive' | 'recording' = 'inactive';
    mimeType: string;
    ondataavailable: ((ev: { data: Blob }) => void) | null = null;
    onstop: (() => void) | null = null;
    onerror: (() => void) | null = null;
    index: number;
    stopCalls = 0;
    private header: string;
    private tail: string;

    constructor(_stream: MediaStream, options?: { mimeType?: string }) {
      this.mimeType = options?.mimeType || 'audio/webm';
      this.index = recorderInstances.length + 1;
      recorderInstances.push(this);
      this.header = `SEG${this.index}_HEADER:${'A'.repeat(1300)}:`;
      this.tail = `SEG${this.index}_TAIL:${'Z'.repeat(300)}:`;
    }

    start(): void {
      this.state = 'recording';
      activeRecorders += 1;
      if (activeRecorders > maxConcurrentRecorders) {
        maxConcurrentRecorders = activeRecorders;
      }
      // Emit initial header packet asynchronously during recording
      queueMicrotask(() => {
        if (this.ondataavailable) {
          this.ondataavailable({ data: new Blob([this.header], { type: this.mimeType }) });
        }
      });
    }

    stop(): void {
      this.stopCalls += 1;
      if (this.state === 'inactive') return;
      this.state = 'inactive';
      activeRecorders = Math.max(0, activeRecorders - 1);
      // Simulate real browser behavior: emit trailing headerless packet asynchronously before onstop
      setTimeout(() => {
        this.ondataavailable?.({ data: new Blob([this.tail], { type: this.mimeType }) });
        this.onstop?.();
      }, 15);
    }
  }

  class MockFileReader {
    result: string | ArrayBuffer | null = null;
    onloadend: (() => void) | null = null;
    onerror: (() => void) | null = null;

    readAsDataURL(blob: Blob): void {
      void blob.arrayBuffer().then((buf) => {
        const b64 = Buffer.from(buf).toString('base64');
        this.result = `data:${blob.type || 'audio/webm'};base64,${b64}`;
        this.onloadend?.();
      });
    }
  }

  class MockAudioContext {
    state: 'running' | 'suspended' | 'closed' = 'running';
    resume = vi.fn(async () => {
      this.state = 'running';
    });
    close = vi.fn(async () => {
      this.state = 'closed';
    });
    createMediaStreamSource = () => ({
      connect: vi.fn(),
    });
    createAnalyser = () => ({
      fftSize: 512,
      frequencyBinCount: 256,
      getByteTimeDomainData: (arr: Uint8Array) => {
        arr.fill(currentRmsSample);
      },
    });
  }

  beforeEach(() => {
    vi.useFakeTimers();
    activeRecorders = 0;
    maxConcurrentRecorders = 0;
    recorderInstances = [];
    rafCallback = null;
    currentRmsSample = 180;
    stopTrackMock = vi.fn();

    const mockStream = {
      getTracks: () => [{ stop: stopTrackMock }],
    } as unknown as MediaStream;

    Object.defineProperty(globalThis, 'MediaRecorder', {
      configurable: true,
      writable: true,
      value: MockMediaRecorder,
    });
    Object.defineProperty(globalThis, 'FileReader', {
      configurable: true,
      writable: true,
      value: MockFileReader,
    });
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      writable: true,
      value: {
        mediaDevices: {
          getUserMedia: vi.fn(async () => mockStream),
        },
      },
    });
    Object.defineProperty(globalThis, 'AudioContext', {
      configurable: true,
      writable: true,
      value: MockAudioContext,
    });
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      writable: true,
      value: { AudioContext: MockAudioContext },
    });
    globalThis.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) => {
      rafCallback = cb;
      return 1;
    });
    globalThis.cancelAnimationFrame = vi.fn(() => {
      rafCallback = null;
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(globalThis, 'MediaRecorder', {
      configurable: true,
      writable: true,
      value: originalGlobals.MediaRecorder,
    });
    Object.defineProperty(globalThis, 'FileReader', {
      configurable: true,
      writable: true,
      value: originalGlobals.FileReader,
    });
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      writable: true,
      value: originalGlobals.navigator,
    });
    Object.defineProperty(globalThis, 'AudioContext', {
      configurable: true,
      writable: true,
      value: originalGlobals.AudioContext,
    });
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      writable: true,
      value: originalGlobals.window,
    });
    globalThis.requestAnimationFrame = originalGlobals.requestAnimationFrame;
    globalThis.cancelAnimationFrame = originalGlobals.cancelAnimationFrame;
  });

  const tickRaf = (count = 1) => {
    for (let i = 0; i < count; i += 1) {
      const cb = rafCallback;
      rafCallback = null;
      cb?.(Date.now());
    }
  };

  it('isolates segment blobs so trailing packets never contaminate the next segment', async () => {
    const chunks: Array<{ base64: string; mimeType: string; durationMs: number }> = [];
    const rec = new LiveChunkRecorder();

    await rec.start({
      minSpeechMs: 0,
      silenceCutMs: 500,
      maxChunkMs: 2000,
      onChunk: (clip) => chunks.push(clip),
    });

    // Segment 1: speech detected then silence cut
    await Promise.resolve();
    tickRaf(1);
    vi.advanceTimersByTime(1600);
    currentRmsSample = 128; // silent
    tickRaf(1);
    vi.advanceTimersByTime(600);
    tickRaf(1); // triggers rotation 1
    await vi.advanceTimersByTimeAsync(50);

    // Segment 2: speech detected then stop
    currentRmsSample = 180;
    await Promise.resolve();
    tickRaf(1);
    vi.advanceTimersByTime(1200);
    const stopPromise = rec.stop();
    await vi.advanceTimersByTimeAsync(50);
    await stopPromise;

    expect(chunks.length).toBe(2);
    const seg1 = Buffer.from(chunks[0].base64, 'base64').toString('utf8');
    const seg2 = Buffer.from(chunks[1].base64, 'base64').toString('utf8');

    expect(seg1.startsWith('SEG1_HEADER:')).toBe(true);
    expect(seg1).toContain('SEG1_TAIL:');
    expect(seg1).not.toContain('SEG2_');

    expect(seg2.startsWith('SEG2_HEADER:')).toBe(true);
    expect(seg2).toContain('SEG2_TAIL:');
    expect(seg2).not.toContain('SEG1_');
  });

  it('keeps at most one active MediaRecorder attached to the MediaStream', async () => {
    const chunks: Array<{ base64: string; mimeType: string; durationMs: number }> = [];
    const rec = new LiveChunkRecorder();

    await rec.start({
      minSpeechMs: 0,
      maxChunkMs: 1500,
      onChunk: (clip) => chunks.push(clip),
    });

    for (let i = 0; i < 3; i += 1) {
      await Promise.resolve();
      currentRmsSample = 180;
      tickRaf(1);
      vi.advanceTimersByTime(1600);
      tickRaf(1);
      // Multiple rAF ticks while previous recorder is still stopping
      tickRaf(3);
      await vi.advanceTimersByTimeAsync(50);
    }

    const stopPromise = rec.stop();
    await vi.advanceTimersByTimeAsync(50);
    await stopPromise;

    expect(maxConcurrentRecorders).toBe(1);
    expect(activeRecorders).toBe(0);
    expect(recorderInstances.length).toBe(4);
    expect(stopTrackMock).toHaveBeenCalledTimes(1);
  });

  it('prevents re-entrant rotations and cleans up stream tracks on stop', async () => {
    const rec = new LiveChunkRecorder();

    await rec.start({
      minSpeechMs: 0,
      maxChunkMs: 1000,
      onChunk: () => undefined,
    });

    await Promise.resolve();
    tickRaf(1);
    vi.advanceTimersByTime(1100);
    // Fire multiple rAF ticks synchronously before the 15ms async stop settles
    tickRaf(5);
    expect(recorderInstances[0].stopCalls).toBe(1);
    expect(recorderInstances.length).toBe(1);

    const stopPromise = rec.stop();
    await vi.advanceTimersByTimeAsync(50);
    await stopPromise;

    expect(recorderInstances.length).toBe(1);
    expect(stopTrackMock).toHaveBeenCalledTimes(1);
    expect(activeRecorders).toBe(0);
  });
});
