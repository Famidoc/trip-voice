import { useRef, useState } from 'react';
import { Camera, ImagePlus, Loader2, Volume2, Maximize2, AlertTriangle, Sparkles } from 'lucide-react';
import { compressImageFile } from '../../utils/imageCompress';
import { hasAiCredentials, translateImage } from '../../services/aiClient';
import { useAppState } from '../../services/syncStore';
import { speakText } from '../../services/ttsEngine';
import type { ImageTranslationResult } from '../../types';
import { FlipShowDialog } from './FlipShowDialog';

interface PhotoTranslatorProps {
  onOpenSettings: () => void;
}

export function PhotoTranslator({ onOpenSettings }: PhotoTranslatorProps) {
  const { settings, profile } = useAppState();
  const [focus, setFocus] = useState<'auto' | 'menu' | 'sign' | 'medicine'>('auto');
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageTranslationResult | null>(null);
  const [error, setError] = useState('');
  const [flipTarget, setFlipTarget] = useState<{ en: string; zh: string; hint?: string } | null>(null);

  const cameraRef = useRef<HTMLInputElement | null>(null);
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const aiReady = hasAiCredentials(settings);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!aiReady) {
      onOpenSettings();
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const compressed = await compressImageFile(file, 1280, 0.82);
      setPreviewUrl(compressed.previewUrl);
      const res = await translateImage(
        {
          imageBase64: compressed.base64,
          mimeType: compressed.mimeType,
          focus,
        },
        settings,
      );
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : '圖片翻譯失敗，請重試。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 gap-3.5">
      {/* Focus Selector */}
      <div className="flex gap-1.5 overflow-x-auto">
        {[
          { id: 'auto' as const, label: '自動辨識' },
          { id: 'menu' as const, label: '餐廳菜單' },
          { id: 'sign' as const, label: '路牌告示' },
          { id: 'medicine' as const, label: '藥品包裝' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFocus(f.id)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition ${
              focus === f.id
                ? 'bg-sky-500 text-slate-950 border-sky-500'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Hidden inputs */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {/* Capture Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setError('');
            if (!aiReady) {
              onOpenSettings();
              return;
            }
            cameraRef.current?.click();
          }}
          className="py-3.5 px-3 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-95 transition"
        >
          <Camera className="w-5 h-5" />
          立即拍照
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setError('');
            if (!aiReady) {
              onOpenSettings();
              return;
            }
            galleryRef.current?.click();
          }}
          className="py-3.5 px-3 rounded-2xl bg-slate-800 border border-slate-600 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-95 transition"
        >
          <ImagePlus className="w-5 h-5" />
          選相簿照片
        </button>
      </div>

      {previewUrl && (
        <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 max-h-52 flex items-center justify-center">
          <img src={previewUrl} alt="已選取圖片預覽" className="w-full h-full object-contain max-h-52" />
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-2 py-6 text-sm text-amber-300">
          <Loader2 className="w-5 h-5 animate-spin" />
          AI 判讀圖片並整理重點翻譯中…
        </div>
      )}

      {error && <p className="text-xs font-semibold text-red-400">{error}</p>}

      {result && (
        <div className="space-y-3 overflow-y-auto max-h-[45dvh] pr-1">
          <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-3.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">
              {result.detectedLang}
            </span>
            <p className="text-sm font-bold text-white mt-1.5">{result.summary}</p>
          </div>

          <div className="space-y-2">
            {result.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 break-words">{item.original}</p>
                  <p className="text-sm font-bold text-white mt-0.5">{item.zh}</p>
                  {item.note && (
                    <p className="text-[11px] text-amber-300 mt-0.5 inline-flex items-center gap-1">
                      {item.highlight === 'warning' && <AlertTriangle className="w-3 h-3 text-red-400" />}
                      {item.highlight === 'recommended' && <Sparkles className="w-3 h-3 text-amber-400" />}
                      {item.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {result.usefulPhrases.length > 0 && (
            <div className="rounded-2xl bg-slate-800/80 border border-slate-700 p-3.5 space-y-2">
              <p className="text-xs font-bold text-amber-400">現場可以直接這樣說：</p>
              {result.usefulPhrases.map((p, idx) => (
                <div key={idx} className="flex items-start justify-between gap-2 bg-slate-900 rounded-xl p-2.5">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">{p.en}</p>
                    <p className="text-xs text-slate-400">{p.zh}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => void speakText(p.en, { accent: profile.defaultAccent, speed: 'normal', settings })}
                      className="p-2 rounded-lg bg-sky-500 text-slate-950 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipTarget({ en: p.en, zh: p.zh, hint: p.linkingNote })}
                      className="p-2 rounded-lg bg-amber-500 text-slate-950 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!previewUrl && !loading && (
        <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
          拍一張外文菜單、路牌告示或藥局盒裝，系統會自動壓縮上傳（省漫遊流量）並列出重點中文翻譯與點餐建議句。
        </div>
      )}

      <FlipShowDialog
        open={Boolean(flipTarget)}
        onClose={() => setFlipTarget(null)}
        en={flipTarget?.en ?? ''}
        zh={flipTarget?.zh ?? ''}
        hint={flipTarget?.hint}
        source="translator"
      />
    </div>
  );
}
