import { useState } from 'react';
import { RotateCw, Volume2, X, Bookmark, Check } from 'lucide-react';
import { ModalDialog } from '../common/ModalDialog';
import { speakText, resolveTtsAccent } from '../../services/ttsEngine';
import { useAppState } from '../../services/syncStore';

interface FlipShowDialogProps {
  open: boolean;
  onClose: () => void;
  en: string;
  zh: string;
  hint?: string;
  lang?: string;
  source?: 'handbook' | 'translator' | 'custom';
}

export function FlipShowDialog({
  open,
  onClose,
  en,
  zh,
  hint,
  lang,
  source = 'translator',
}: FlipShowDialogProps) {
  const { settings, profile, savePhrase, savedPhrases } = useAppState();
  const [flipped, setFlipped] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const isSaved = savedPhrases.some((p) => p.en.trim().toLowerCase() === en.trim().toLowerCase());

  const handleSpeak = async (speed: 'slow' | 'normal') => {
    setSpeaking(true);
    const accent = resolveTtsAccent(lang, profile.defaultAccent);
    await speakText(en, { accent, speed, settings });
    setSpeaking(false);
  };

  return (
    <ModalDialog
      open={open}
      onClose={() => {
        setFlipped(false);
        onClose();
      }}
      title="大字展示卡"
      hideHeader
      className="flip-dialog"
    >
      <div className="flex flex-col h-full w-full justify-between p-5 safe-pt safe-pb">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-amber-500 text-slate-950 cursor-pointer active:scale-95 transition"
          >
            <RotateCw className="w-4 h-4" />
            {flipped ? '轉回自己' : '180° 翻轉給對方看'}
          </button>
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              onClose();
            }}
            aria-label="關閉大字卡"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-slate-800 text-slate-100 cursor-pointer hover:bg-slate-700 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Center text card */}
        <div
          className="flex-1 flex flex-col items-center justify-center text-center px-4 py-6 transition-transform duration-300"
          style={{ transform: flipped ? 'rotate(180deg)' : 'none' }}
        >
          <p className="text-3xl sm:text-5xl font-bold leading-snug tracking-tight text-white max-w-2xl">
            {en}
          </p>
          <p className="mt-6 text-lg sm:text-2xl text-amber-300 font-medium max-w-xl">
            {zh}
          </p>
          {hint && (
            <p className="mt-3 text-sm text-slate-400 max-w-lg">
              {hint}
            </p>
          )}
        </div>

        {/* Bottom controls */}
        <div className="grid grid-cols-3 gap-2.5 max-w-xl w-full mx-auto">
          <button
            type="button"
            onClick={() => void handleSpeak('normal')}
            className="inline-flex items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl bg-sky-500 text-slate-950 font-bold text-sm cursor-pointer active:scale-95 transition"
          >
            <Volume2 className="w-5 h-5" />
            {speaking ? '播音中…' : '朗讀'}
          </button>
          <button
            type="button"
            onClick={() => void handleSpeak('slow')}
            className="inline-flex items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl bg-slate-800 text-slate-100 font-semibold text-sm cursor-pointer active:scale-95 transition"
          >
            <Volume2 className="w-4 h-4" />
            慢速
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isSaved) {
                savePhrase({ en, zh, source, detectedLang: lang, linkingNote: hint });
              }
            }}
            disabled={isSaved}
            className="inline-flex items-center justify-center gap-1.5 py-3.5 px-3 rounded-2xl bg-slate-800 text-amber-300 font-semibold text-sm cursor-pointer disabled:opacity-60 active:scale-95 transition"
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? '已收藏' : '存口袋'}
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
