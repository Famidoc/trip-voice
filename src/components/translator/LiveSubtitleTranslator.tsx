import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Bookmark, Check, Trash2, Type, Loader2 } from 'lucide-react';
import { LiveChunkRecorder } from '../../services/audioRecorder';
import { hasAiCredentials, translateAudio } from '../../services/aiClient';
import { useAppState } from '../../services/syncStore';

interface SubtitleLine {
  id: string;
  seq: number;
  lang: string;
  source: string;
  zh: string;
  time: string;
}

interface LiveSubtitleTranslatorProps {
  onOpenSettings: () => void;
}

export function LiveSubtitleTranslator({ onOpenSettings }: LiveSubtitleTranslatorProps) {
  const { settings, updateSettings, savePhrase, savedPhrases, addTranslationEntry } = useAppState();
  const [running, setRunning] = useState(false);
  const [volume, setVolume] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [lines, setLines] = useState<SubtitleLine[]>([]);
  const [error, setError] = useState('');
  const recorderRef = useRef<LiveChunkRecorder | null>(null);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const seqRef = useRef(0);
  const mountedRef = useRef(true);
  const settingsRef = useRef(settings);
  const busyRef = useRef(false);

  settingsRef.current = settings;

  const aiReady = hasAiCredentials(settings);
  const isLarge = settings.subtitleFontSize === 'large';

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      void recorderRef.current?.stop();
    };
  }, []);

  const handleToggle = async () => {
    if (busyRef.current) return;
    setError('');
    if (!aiReady) {
      onOpenSettings();
      return;
    }
    if (running) {
      busyRef.current = true;
      setRunning(false);
      setVolume(0);
      try {
        const rec = recorderRef.current;
        recorderRef.current = null;
        await rec?.stop();
      } finally {
        busyRef.current = false;
      }
      return;
    }

    busyRef.current = true;
    const rec = new LiveChunkRecorder();
    recorderRef.current = rec;
    try {
      setRunning(true);
      await rec.start({
        onVolume: (v) => {
          if (mountedRef.current) setVolume(v);
        },
        onError: (e) => {
          if (mountedRef.current) setError(e.message);
        },
        onChunk: (clip) => {
          const seq = ++seqRef.current;
          if (mountedRef.current) setPendingCount((c) => c + 1);
          void translateAudio(
            {
              audioBase64: clip.base64,
              mimeType: clip.mimeType,
              direction: 'foreign-to-zh',
              targetLang: 'English',
              mode: 'subtitle',
              contextHint: 'Live guide, airport announcement, or continuous conversation.',
            },
            settingsRef.current,
          )
            .then((res) => {
              if (!mountedRef.current) return;
              setError('');
              if (!res.sourceText && !res.translatedText) return;
              const now = new Date();
              const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
              setLines((prev) =>
                [
                  ...prev,
                  {
                    id: `sub-${Date.now()}-${seq}-${Math.random().toString(36).slice(2, 5)}`,
                    seq,
                    lang: res.detectedLang,
                    source: res.sourceText,
                    zh: res.translatedText,
                    time,
                  },
                ]
                  .sort((a, b) => a.seq - b.seq)
                  .slice(-40),
              );
              addTranslationEntry({
                direction: 'foreign-to-zh',
                mode: 'subtitle',
                detectedLang: res.detectedLang,
                sourceText: res.sourceText,
                translatedText: res.translatedText,
                suggestedReplies: [],
              });
            })
            .catch((err) => {
              if (!mountedRef.current) return;
              setError(err instanceof Error ? err.message : '字幕翻譯中斷。');
            })
            .finally(() => {
              if (!mountedRef.current) return;
              setPendingCount((c) => Math.max(0, c - 1));
            });
        },
      });
    } catch (err) {
      recorderRef.current = null;
      await rec.stop().catch(() => undefined);
      if (mountedRef.current) {
        setRunning(false);
        setVolume(0);
        setError(err instanceof Error ? err.message : '無法開啟麥克風連續聽譯。');
      }
    } finally {
      busyRef.current = false;
    }
  };

  return (
    <div className="flex flex-col flex-1 gap-3">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="inline-flex items-center gap-2 text-slate-300">
          <span
            className={`w-2.5 h-2.5 rounded-full ${running ? 'bg-red-500 animate-pulse' : 'bg-slate-600'}`}
          />
          <span>{running ? '連續收音中（自動停頓切段）' : '適合聽導遊、廣播與長說明'}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              updateSettings({ subtitleFontSize: isLarge ? 'normal' : 'large' })
            }
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 text-slate-200 cursor-pointer"
          >
            <Type className="w-3.5 h-3.5" />
            {isLarge ? '特大' : '標準'}
          </button>
          {lines.length > 0 && (
            <button
              type="button"
              onClick={() => setLines([])}
              aria-label="清空字幕"
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live Rolling Subtitle Feed */}
      <div className="flex-1 overflow-y-auto max-h-[50dvh] rounded-2xl bg-slate-950/90 border border-slate-800 p-4 space-y-3">
        {lines.length === 0 ? (
          <div className="h-44 flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
            <p className="text-sm font-semibold text-slate-200">
              隨身即時同聲字幕機
            </p>
            <p className="text-xs max-w-xs">
              按下下方開始收音，系統會自動保持螢幕常亮，偵測到說話停頓或每 6 秒自動輸出繁中字幕。
            </p>
          </div>
        ) : (
          lines.map((line) => {
            const saved = savedPhrases.some(
              (p) => p.en.toLowerCase() === line.source.toLowerCase(),
            );
            return (
              <div
                key={line.id}
                className="border-b border-slate-800/80 pb-3 last:border-b-0 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="text-sky-400 font-bold">
                    {line.lang} · {line.time}
                  </span>
                  <button
                    type="button"
                    disabled={saved}
                    onClick={() =>
                      savePhrase({
                        en: line.source,
                        zh: line.zh,
                        source: 'translator',
                        detectedLang: line.lang,
                      })
                    }
                    className="inline-flex items-center gap-1 text-amber-300 cursor-pointer disabled:opacity-50"
                  >
                    {saved ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                    {saved ? '已存' : '收藏'}
                  </button>
                </div>
                <p className={`font-bold text-white leading-snug ${isLarge ? 'text-2xl' : 'text-lg'}`}>
                  {line.zh}
                </p>
                <p className={`text-slate-400 leading-snug ${isLarge ? 'text-sm' : 'text-xs'}`}>
                  {line.source}
                </p>
              </div>
            );
          })
        )}
        {pendingCount > 0 && (
          <div className="flex items-center gap-2 text-xs text-amber-300">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            正在轉譯最新片段 ({pendingCount})…
          </div>
        )}
        <div ref={feedEndRef} />
      </div>

      {error && <p className="text-xs font-semibold text-red-400">{error}</p>}

      {running && (
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-red-400 transition-all duration-75"
            style={{ width: `${Math.max(10, Math.round(volume * 100))}%` }}
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => void handleToggle()}
        className={`w-full py-4 rounded-2xl font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] transition ${
          running ? 'bg-red-500 text-white' : 'bg-amber-500 text-slate-950'
        }`}
      >
        {running ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
        {running ? '停止連續聽譯' : '開始連續聽譯字幕'}
      </button>
    </div>
  );
}
