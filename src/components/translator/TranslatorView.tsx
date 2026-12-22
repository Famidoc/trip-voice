import { useState } from 'react';
import { MessageCircle, Subtitles, Camera, KeyRound, WifiOff } from 'lucide-react';
import type { TranslatorMode } from '../../types';
import { useAppState } from '../../services/syncStore';
import { hasAiCredentials } from '../../services/aiClient';
import { DialogTranslator } from './DialogTranslator';
import { LiveSubtitleTranslator } from './LiveSubtitleTranslator';
import { PhotoTranslator } from './PhotoTranslator';

interface TranslatorViewProps {
  onOpenSettings: () => void;
}

export function TranslatorView({ onOpenSettings }: TranslatorViewProps) {
  const { settings, isOnline } = useAppState();
  const [mode, setMode] = useState<TranslatorMode>('dialog');
  const aiReady = hasAiCredentials(settings);

  return (
    <div className="translator-surface rounded-3xl p-4 sm:p-5 space-y-4 min-h-[72dvh] flex flex-col">
      {/* Mode Switcher */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-700/70">
        {[
          { id: 'dialog' as const, label: '雙向對話', icon: MessageCircle },
          { id: 'subtitle' as const, label: '連續字幕', icon: Subtitles },
          { id: 'photo' as const, label: '拍菜單', icon: Camera },
        ].map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Offline or missing credentials banners */}
      {!isOnline && (
        <div className="rounded-xl px-3.5 py-2.5 bg-red-500/15 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>目前離線，雲端多國語 AI 翻譯暫不可用，請改切底部「急救卡」離線溝通。</span>
        </div>
      )}

      {isOnline && !aiReady && (
        <div className="rounded-xl px-3.5 py-2.5 bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>輸入自己的免費 Gemini API Key 即可開啟即時聽譯與拍照翻譯。</span>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold cursor-pointer"
          >
            設定
          </button>
        </div>
      )}

      <div className="flex-1 flex flex-col">
        {mode === 'dialog' && <DialogTranslator onOpenSettings={onOpenSettings} />}
        {mode === 'subtitle' && <LiveSubtitleTranslator onOpenSettings={onOpenSettings} />}
        {mode === 'photo' && <PhotoTranslator onOpenSettings={onOpenSettings} />}
      </div>
    </div>
  );
}
