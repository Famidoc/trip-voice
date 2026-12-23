import { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Volume2,
  Maximize2,
  Bookmark,
  Check,
  Loader2,
  Send,
  Trash2,
  Globe,
} from 'lucide-react';
import { useAppState } from '../../services/syncStore';
import { AudioRecorder } from '../../services/audioRecorder';
import { hasAiCredentials, translateAudio } from '../../services/aiClient';
import { resolveTtsAccent, speakText } from '../../services/ttsEngine';
import { FlipShowDialog } from './FlipShowDialog';

interface DialogTranslatorProps {
  onOpenSettings: () => void;
}

const TARGET_LANGS = [
  { value: 'English', label: '英語 (預設)' },
  { value: 'French', label: '法語' },
  { value: 'German', label: '德語' },
  { value: 'Italian', label: '義大利語' },
  { value: 'Spanish', label: '西班牙語' },
  { value: 'Japanese', label: '日語' },
  { value: 'Korean', label: '韓語' },
];

export function DialogTranslator({ onOpenSettings }: DialogTranslatorProps) {
  const {
    settings,
    profile,
    updateProfile,
    translationHistory,
    addTranslationEntry,
    clearTranslationHistory,
    savePhrase,
    savedPhrases,
  } = useAppState();

  const [listeningDir, setListeningDir] = useState<'foreign-to-zh' | 'zh-to-foreign' | null>(null);
  const [processing, setProcessing] = useState(false);
  const [volume, setVolume] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [error, setError] = useState('');
  const [flipItem, setFlipItem] = useState<{ en: string; zh: string; hint?: string; lang?: string } | null>(null);
  const recorderRef = useRef<AudioRecorder | null>(null);

  const aiReady = hasAiCredentials(settings);
  const dialogEntries = translationHistory.filter((e) => e.mode === 'dialog');

  useEffect(() => {
    return () => {
      recorderRef.current?.cancel();
    };
  }, []);

  const processAudio = async (
    direction: 'foreign-to-zh' | 'zh-to-foreign',
    payload: { audioBase64?: string; mimeType?: string; text?: string },
  ) => {
    setError('');
    setProcessing(true);
    try {
      const targetLang = profile.defaultTargetLang || 'English';
      const res = await translateAudio(
        {
          ...payload,
          direction,
          targetLang,
          mode: 'dialog',
        },
        settings,
      );
      if (!res.sourceText && !res.translatedText) {
        setError('沒有聽清楚有效語音，請再靠近麥克風試一次。');
        return;
      }
      addTranslationEntry({
        direction,
        mode: 'dialog',
        detectedLang: res.detectedLang,
        targetLang: direction === 'zh-to-foreign' ? targetLang : undefined,
        sourceText: res.sourceText,
        translatedText: res.translatedText,
        pronunciationHint: res.pronunciationHint,
        suggestedReplies: res.suggestedReplies,
      });
      if (direction === 'zh-to-foreign' && res.translatedText) {
        const ttsAccent = resolveTtsAccent(targetLang, profile.defaultAccent);
        void speakText(res.translatedText, { accent: ttsAccent, speed: 'normal', settings });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '翻譯失敗，請稍後再試。');
    } finally {
      setProcessing(false);
    }
  };

  const toggleMic = async (direction: 'foreign-to-zh' | 'zh-to-foreign') => {
    setError('');
    if (!aiReady) {
      onOpenSettings();
      return;
    }
    if (listeningDir === direction) {
      const clip = await recorderRef.current?.stop();
      setListeningDir(null);
      setVolume(0);
      if (clip) {
        void processAudio(direction, { audioBase64: clip.base64, mimeType: clip.mimeType });
      }
      return;
    }
    if (listeningDir) {
      recorderRef.current?.cancel();
      setListeningDir(null);
    }
    try {
      const rec = new AudioRecorder();
      recorderRef.current = rec;
      setListeningDir(direction);
      await rec.start({
        onVolume: (v) => setVolume(v),
        autoVad: settings.autoVad,
        silenceMs: 1600,
        onAutoStop: () => {
          void (async () => {
            const clip = await rec.stop();
            setListeningDir(null);
            setVolume(0);
            if (clip) {
              void processAudio(direction, { audioBase64: clip.base64, mimeType: clip.mimeType });
            }
          })();
        },
      });
    } catch (err) {
      setListeningDir(null);
      setError(err instanceof Error ? err.message : '無法啟動麥克風，請允許瀏覽器權限。');
    }
  };

  const handleQuickText = () => {
    if (!typedText.trim()) return;
    if (!aiReady) {
      onOpenSettings();
      return;
    }
    const text = typedText.trim();
    setTypedText('');
    void processAudio('zh-to-foreign', { text });
  };

  return (
    <div className="flex flex-col flex-1 gap-3">
      {/* Target Language Bar */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <label className="inline-flex items-center gap-1.5 text-slate-300">
          <Globe className="w-4 h-4 text-sky-400" />
          <span>我說中文 → 翻成</span>
          <select
            value={profile.defaultTargetLang}
            onChange={(e) => updateProfile({ defaultTargetLang: e.target.value })}
            className="bg-slate-800 border border-slate-600 text-white rounded-lg px-2 py-1 text-xs font-bold outline-none"
          >
            {TARGET_LANGS.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </label>
        {dialogEntries.length > 0 && (
          <button
            type="button"
            onClick={clearTranslationHistory}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            清除
          </button>
        )}
      </div>

      {/* Results Feed */}
      <div className="flex-1 space-y-3 overflow-y-auto max-h-[44dvh] pr-1">
        {dialogEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center space-y-2 my-2">
            <p className="text-sm font-bold text-slate-200">
              按下底部大按鈕開始即時翻譯
            </p>
            <p className="text-xs text-slate-400">
              左鍵「聽對方說」自動偵測英／法／德／義／西／日／韓等多國語並翻中文，同時提供 2–3 句可直接照唸或播音的建議英文回覆！
            </p>
          </div>
        ) : (
          dialogEntries.map((entry) => {
            const isForeignIn = entry.direction === 'foreign-to-zh';
            const foreignLang = isForeignIn
              ? entry.detectedLang
              : entry.targetLang || profile.defaultTargetLang || 'English';
            const foreignAccent = resolveTtsAccent(foreignLang, profile.defaultAccent);
            const replyLang = isForeignIn ? 'English' : foreignLang;
            const replyAccent = resolveTtsAccent(replyLang, profile.defaultAccent);
            return (
              <div
                key={entry.id}
                className="rounded-2xl bg-slate-800/90 border border-slate-700 p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
                    {isForeignIn ? `偵測：${entry.detectedLang}` : `中文 → ${foreignLang}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setFlipItem({
                          en: isForeignIn ? entry.sourceText : entry.translatedText,
                          zh: isForeignIn ? entry.translatedText : entry.sourceText,
                          hint: entry.pronunciationHint,
                          lang: foreignLang,
                        })
                      }
                      aria-label="大字展示"
                      className="p-1.5 rounded-lg bg-slate-700/70 text-slate-200 hover:bg-slate-600 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void speakText(isForeignIn ? entry.sourceText : entry.translatedText, {
                          accent: foreignAccent,
                          speed: 'normal',
                          settings,
                        })
                      }
                      aria-label="播放語音"
                      className="p-1.5 rounded-lg bg-slate-700/70 text-slate-200 hover:bg-slate-600 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-400">{entry.sourceText}</p>
                  <p className="text-lg font-extrabold text-white mt-0.5 leading-snug">
                    {entry.translatedText}
                  </p>
                  {entry.pronunciationHint && (
                    <p className="text-[11px] text-amber-300/90 mt-1">
                      💡 {entry.pronunciationHint}
                    </p>
                  )}
                </div>

                {/* Suggested English Replies */}
                {entry.suggestedReplies.length > 0 && (
                  <div className="pt-2 border-t border-slate-700 space-y-2">
                    <p className="text-[11px] font-bold text-amber-400">
                      {isForeignIn ? '你可以這樣回覆（點一下播音或翻轉給對方看）：' : '其他更道地／禮貌說法：'}
                    </p>
                    {entry.suggestedReplies.map((reply, idx) => {
                      const saved = savedPhrases.some(
                        (s) => s.en.toLowerCase() === reply.en.toLowerCase(),
                      );
                      return (
                        <div
                          key={idx}
                          className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-2.5 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-sky-400">{reply.tone}</span>
                            <p className="text-sm font-bold text-white leading-snug">{reply.en}</p>
                            <p className="text-xs text-slate-400">{reply.zh}</p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                void speakText(reply.en, {
                                  accent: replyAccent,
                                  speed: 'normal',
                                  settings,
                                })
                              }
                              aria-label="播放建議回覆"
                              className="p-2 rounded-lg bg-sky-500 text-slate-950 cursor-pointer active:scale-95"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setFlipItem({ en: reply.en, zh: reply.zh, hint: reply.linkingNote, lang: replyLang })
                              }
                              aria-label="大字翻轉"
                              className="p-2 rounded-lg bg-amber-500 text-slate-950 cursor-pointer active:scale-95"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={saved}
                              onClick={() =>
                                savePhrase({
                                  en: reply.en,
                                  zh: reply.zh,
                                  source: 'translator',
                                  detectedLang: replyLang,
                                  linkingNote: reply.linkingNote,
                                })
                              }
                              aria-label="存入口袋"
                              className="p-2 rounded-lg bg-slate-800 text-amber-300 cursor-pointer disabled:opacity-50"
                            >
                              {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Status / Error */}
      {error && <p className="text-xs font-semibold text-red-400">{error}</p>}
      {processing && (
        <div className="flex items-center justify-center gap-2 text-xs text-amber-300 py-1">
          <Loader2 className="w-4 h-4 animate-spin" />
          AI 辨識多國語與生成建議回覆中…
        </div>
      )}
      {listeningDir && (
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-amber-400 transition-all duration-75"
            style={{ width: `${Math.max(10, Math.round(volume * 100))}%` }}
          />
        </div>
      )}

      {/* Quick Text Input (ZH -> Foreign) */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={typedText}
          onChange={(e) => setTypedText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleQuickText();
          }}
          placeholder="也可直接輸入中文翻外語並播音…"
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400"
        />
        <button
          type="button"
          onClick={handleQuickText}
          disabled={!typedText.trim() || processing}
          aria-label="送出翻譯"
          className="p-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold cursor-pointer disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Big Dual Action Mic Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          disabled={processing}
          onClick={() => void toggleMic('foreign-to-zh')}
          className={`relative py-4 px-3 rounded-2xl font-extrabold text-sm flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 transition ${
            listeningDir === 'foreign-to-zh'
              ? 'bg-red-500 text-white'
              : 'bg-sky-500 text-slate-950'
          }`}
        >
          {listeningDir === 'foreign-to-zh' ? (
            <Square className="w-6 h-6 fill-current" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
          <span>{listeningDir === 'foreign-to-zh' ? '點此停止翻譯' : '聽外語 → 中文'}</span>
          <span className="text-[10px] font-medium opacity-80">自動偵測多國語</span>
        </button>

        <button
          type="button"
          disabled={processing}
          onClick={() => void toggleMic('zh-to-foreign')}
          className={`relative py-4 px-3 rounded-2xl font-extrabold text-sm flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 transition ${
            listeningDir === 'zh-to-foreign'
              ? 'bg-red-500 text-white'
              : 'bg-amber-500 text-slate-950'
          }`}
        >
          {listeningDir === 'zh-to-foreign' ? (
            <Square className="w-6 h-6 fill-current" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
          <span>{listeningDir === 'zh-to-foreign' ? '點此停止翻譯' : '我說中文 → 外語'}</span>
          <span className="text-[10px] font-medium opacity-80">翻完自動唸出</span>
        </button>
      </div>

      <FlipShowDialog
        open={Boolean(flipItem)}
        onClose={() => setFlipItem(null)}
        en={flipItem?.en ?? ''}
        zh={flipItem?.zh ?? ''}
        hint={flipItem?.hint}
        lang={flipItem?.lang}
        source="translator"
      />
    </div>
  );
}
