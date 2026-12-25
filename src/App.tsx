import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Languages,
  Bookmark,
  ShieldAlert,
  Settings,
  QrCode,
  HelpCircle,
  WifiOff,
  Cloud,
  MessageSquareHeart,
  VolumeX,
  X,
} from 'lucide-react';
import type { Lesson, NavTab } from './types';
import { useAppState } from './services/syncStore';
import { detectInAppBrowser, subscribeTtsNotice, type TtsNotice } from './services/ttsEngine';
import { HandbookView } from './components/handbook/HandbookView';
import { LessonPlayer } from './components/handbook/LessonPlayer';
import { TranslatorView } from './components/translator/TranslatorView';
import { PocketView } from './components/vault/PocketView';
import { EmergencyCardsView } from './components/vault/EmergencyCardsView';
import { SettingsDialog } from './components/settings/SettingsDialog';
import { QrShareModal } from './components/common/QrShareModal';
import { HelpGuideModal } from './components/common/HelpGuideModal';
import { FEEDBACK_FB_URL } from './config/links';

export function App() {
  const { isOnline, user, syncStatus } = useAppState();
  const [tab, setTab] = useState<NavTab>('handbook');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const inAppBrowser = useMemo(() => detectInAppBrowser(), []);
  const [inAppDismissed, setInAppDismissed] = useState(false);
  const [ttsNotice, setTtsNotice] = useState<TtsNotice | null>(null);

  useEffect(() => {
    return subscribeTtsNotice((notice) => {
      setTtsNotice(notice);
    });
  }, []);

  useEffect(() => {
    if (!ttsNotice) return;
    const timer = window.setTimeout(() => {
      setTtsNotice(null);
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [ttsNotice]);

  const navItems: Array<{ id: NavTab; label: string; icon: typeof BookOpen }> = [
    { id: 'handbook', label: '手札', icon: BookOpen },
    { id: 'translator', label: '翻譯機', icon: Languages },
    { id: 'pocket', label: '口袋', icon: Bookmark },
    { id: 'emergency', label: '急救卡', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Top Header */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md safe-pt"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--tv-bg) 88%, transparent)',
          borderColor: 'var(--tv-border)',
        }}
      >
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icons/icon.svg"
              alt="旅聲手札"
              className="w-8 h-8 rounded-lg shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="text-sm font-extrabold tracking-tight truncate">旅聲手札</div>
              <div className="text-[10px] font-medium" style={{ color: 'var(--tv-text-muted)' }}>
                TripVoice
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isOnline ? (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold bg-red-500/15 text-red-500">
                <WifiOff className="w-3 h-3" />
                離線
              </span>
            ) : user && syncStatus === 'synced' ? (
              <span
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold"
                style={{ backgroundColor: 'rgba(5, 150, 105, 0.14)', color: 'var(--tv-success)' }}
              >
                <Cloud className="w-3 h-3" />
                已同步
              </span>
            ) : null}

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              aria-label="開啟使用說明"
              title="使用說明與 Gemini API Key 申請教學"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full cursor-pointer hover:opacity-80 transition"
              style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text)' }}
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="顯示網址 QR Code"
              title="網址連結 QR Code（手機掃碼／分享）"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full cursor-pointer hover:opacity-80 transition"
              style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text)' }}
            >
              <QrCode className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="開啟設定"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full cursor-pointer hover:opacity-80 transition"
              style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text)' }}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 pt-4 pb-24">
        {inAppBrowser && !inAppDismissed && (
          <div
            role="status"
            className="mb-3 rounded-xl px-3.5 py-2.5 text-xs flex items-start justify-between gap-2 border"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.14)',
              borderColor: 'rgba(217, 119, 6, 0.4)',
              color: 'var(--tv-text)',
            }}
          >
            <p className="leading-relaxed">
              目前使用 <strong>{inAppBrowser}</strong> 內建瀏覽器，部分手機可能聽不到朗讀或無法錄音。建議點右上角「⋯」改以 <strong>Safari</strong> 或 <strong>Chrome</strong> 開啟。
            </p>
            <button
              type="button"
              onClick={() => setInAppDismissed(true)}
              aria-label="關閉提示"
              className="shrink-0 p-0.5 rounded-md cursor-pointer hover:opacity-75"
              style={{ color: 'var(--tv-text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {tab === 'handbook' &&
          (activeLesson ? (
            <LessonPlayer
              lesson={activeLesson}
              onBack={() => setActiveLesson(null)}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ) : (
            <HandbookView
              onSelectLesson={(lesson) => setActiveLesson(lesson)}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ))}

        {tab === 'translator' && (
          <TranslatorView onOpenSettings={() => setSettingsOpen(true)} />
        )}

        {tab === 'pocket' && <PocketView />}

        {tab === 'emergency' && <EmergencyCardsView />}

        <footer
          aria-label="版權與製作資訊"
          className="mt-8 pt-4 pb-2 text-center border-t space-y-2.5"
          style={{ borderColor: 'var(--tv-border)' }}
        >
          <div className="flex justify-center">
            <a
              href={FEEDBACK_FB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border hover:opacity-85 transition"
              style={{
                borderColor: 'var(--tv-border)',
                backgroundColor: 'var(--tv-surface)',
                color: 'var(--tv-text-muted)',
              }}
            >
              <MessageSquareHeart className="w-3.5 h-3.5" style={{ color: 'var(--tv-accent)' }} />
              <span>意見回饋・功能許願（FB）</span>
            </a>
          </div>
          <p className="text-[11px] font-medium tracking-wider" style={{ color: 'var(--tv-text-muted)' }}>
            @2026 by Famidoc Chang &amp; Antigravity
          </p>
        </footer>
      </main>

      {/* Bottom Sticky 4-Tab Nav */}
      {ttsNotice && (
        <div
          role="alert"
          className="fixed bottom-20 inset-x-4 z-40 max-w-2xl mx-auto rounded-xl px-3.5 py-2.5 text-xs font-medium shadow-lg border flex items-start gap-2.5"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-accent)',
            color: 'var(--tv-text)',
          }}
        >
          <VolumeX className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-accent)' }} />
          <p className="flex-1 leading-relaxed">{ttsNotice.message}</p>
          <button
            type="button"
            onClick={() => setTtsNotice(null)}
            aria-label="關閉語音提示"
            className="shrink-0 p-0.5 rounded-md cursor-pointer hover:opacity-75"
            style={{ color: 'var(--tv-text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <nav
        aria-label="主導覽列"
        className="fixed bottom-0 inset-x-0 z-30 border-t backdrop-blur-md safe-pb"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--tv-surface) 92%, transparent)',
          borderColor: 'var(--tv-border)',
        }}
      >
        <div className="max-w-2xl mx-auto grid grid-cols-4 h-16 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  if (item.id !== 'handbook') setActiveLesson(null);
                }}
                className="flex flex-col items-center justify-center gap-0.5 cursor-pointer transition"
                style={{
                  color: active ? (item.id === 'emergency' ? '#DC2626' : 'var(--tv-primary)') : 'var(--tv-text-muted)',
                }}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.9]'}`} />
                <span className={`text-[11px] ${active ? 'font-extrabold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onOpenHelp={() => {
          setSettingsOpen(false);
          setHelpOpen(true);
        }}
      />
      <QrShareModal open={qrOpen} onClose={() => setQrOpen(false)} />
      <HelpGuideModal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        onOpenSettings={() => setSettingsOpen(true)}
      />
    </div>
  );
}
