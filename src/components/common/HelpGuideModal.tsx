import { useRef } from 'react';
import {
  BookOpen,
  Languages,
  Bookmark,
  ShieldAlert,
  KeyRound,
  ExternalLink,
  Settings,
  Cloud,
  Smartphone,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  MessageSquareHeart,
} from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { FEEDBACK_FB_URL } from '../../config/links';

interface HelpGuideModalProps {
  open: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
}

const AI_STUDIO_URL = 'https://aistudio.google.com/apikey';

const FEATURE_CARDS = [
  {
    icon: BookOpen,
    title: '手札（行前 5 個月・110 堂）',
    desc: '依出發日自動排程；支援聽句、盲聽與通勤連播、錄音跟讀 AI 發音評分、AI 情境角色扮演，以及「AI 依目的地生成專屬補充課」。',
    accent: 'var(--tv-primary)',
  },
  {
    icon: Languages,
    title: '翻譯機（行中多國語實戰）',
    desc: '高對比深色介面，提供「雙向對話（Auto-VAD 自動偵測停頓）」、「連續字幕」、「拍菜單／路標翻譯」，句卡可 180° 翻轉全螢幕給外國人看。',
    accent: 'var(--tv-accent)',
  },
  {
    icon: Bookmark,
    title: '口袋（個人金句庫）',
    desc: '集中管理從手札與翻譯機收藏的句子，支援關鍵字搜尋、全部連播，並可釘選至急救卡方便隨時取用。',
    accent: 'var(--tv-primary)',
  },
  {
    icon: ShieldAlert,
    title: '急救卡（100% 離線可用）',
    desc: '內建 24 張機場、醫療、遺失、交通急救大字卡，飛航模式無網路也能即時開啟並 180° 翻轉大字展示。',
    accent: 'var(--tv-danger)',
  },
];

const API_STEPS = [
  {
    title: '前往 Google AI Studio 並登入',
    detail: (
      <>
        點擊下方「前往 Google AI Studio 申請」開啟{' '}
        <span className="font-mono text-[11px]">aistudio.google.com/apikey</span>
        ，使用個人 Google 帳號登入（首次登入請勾選同意服務條款）。
      </>
    ),
  },
  {
    title: '建立 API 金鑰（Create API key）',
    detail: (
      <>
        點擊畫面中的 <strong>「建立 API 金鑰（Create API key）」</strong>
        （若提示選取專案，選擇「在新專案中建立金鑰 / Create API key in new project」或選既有專案即可）。
      </>
    ),
  },
  {
    title: '複製以 AIza 開頭的金鑰',
    detail: (
      <>
        系統產生一組以 <code className="px-1 py-0.5 rounded font-mono text-[11px]" style={{ backgroundColor: 'var(--tv-surface)' }}>AIza</code> 開頭的字串後，點擊右側 <strong>「複製（Copy）」</strong>。
      </>
    ),
  },
  {
    title: '貼回《旅聲手札》設定',
    detail: (
      <>
        回到本 App 點右上角 <strong>⚙ 設定</strong>，將金鑰貼入 <strong>「Gemini API Key（個人專屬）」</strong> 欄位。
      </>
    ),
  },
  {
    title: '測試連線即可啟用',
    detail: (
      <>
        點擊 <strong>「測試 API Key 連線」</strong>，顯示綠色「連線驗證成功」後即可完整使用所有 AI 功能。
      </>
    ),
  },
];

export function HelpGuideModal({ open, onClose, onOpenSettings }: HelpGuideModalProps) {
  const featuresRef = useRef<HTMLElement | null>(null);
  const apiKeyRef = useRef<HTMLElement | null>(null);
  const syncRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (el: HTMLElement | null) => {
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="使用說明與 API Key 申請教學">
      <div className="p-5 space-y-5 overflow-y-auto text-sm">
        {/* Quick Jump Pills */}
        <nav aria-label="說明段落快速跳轉" className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => scrollToSection(featuresRef.current)}
            className="px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer hover:opacity-85 transition"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
              color: 'var(--tv-text)',
            }}
          >
            四大功能
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(apiKeyRef.current)}
            className="px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer hover:opacity-85 transition"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.14)',
              borderColor: 'var(--tv-accent)',
              color: 'var(--tv-accent)',
            }}
          >
            申請 API Key
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(syncRef.current)}
            className="px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer hover:opacity-85 transition"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
              color: 'var(--tv-text)',
            }}
          >
            同步與安裝
          </button>
        </nav>

        {/* Section 1: Four Core Features */}
        <section ref={featuresRef} className="space-y-2.5 scroll-mt-4">
          <h2
            className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5"
            style={{ color: 'var(--tv-text-muted)' }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--tv-accent)' }} />
            四大核心功能快速導覽
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl p-3.5 border space-y-1.5"
                  style={{
                    backgroundColor: 'var(--tv-surface-muted)',
                    borderColor: 'var(--tv-border)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" style={{ color: card.accent }} />
                    <h3 className="text-xs font-extrabold leading-snug">{card.title}</h3>
                  </div>
                  <p className="text-[11px] leading-relaxed" style={{ color: 'var(--tv-text-muted)' }}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Gemini API Key Tutorial */}
        <section
          ref={apiKeyRef}
          className="rounded-2xl p-4 border space-y-4 scroll-mt-4"
          style={{
            backgroundColor: 'rgba(217, 119, 6, 0.08)',
            borderColor: 'var(--tv-accent)',
          }}
        >
          <div className="space-y-1.5">
            <h2
              className="text-sm font-extrabold flex items-center gap-1.5"
              style={{ color: 'var(--tv-accent)' }}
            >
              <KeyRound className="w-4 h-4 shrink-0" />
              如何免費申請 Gemini API Key（約 1 分鐘）
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-text)' }}>
              <strong>免 Key 即可使用：</strong>110 堂手札瀏覽、本機語音朗讀、離線急救卡與口袋金句。
              <br />
              <strong>需個人 Key 啟用：</strong>AI 發音評分、情境角色扮演、AI 生成補充課、即時語音／拍菜單翻譯與高擬真 Gemini TTS。
            </p>
          </div>

          <ol className="space-y-2.5 list-none p-0 m-0">
            {API_STEPS.map((step, idx) => (
              <li key={step.title} className="flex items-start gap-2.5">
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-extrabold shrink-0 mt-0.5"
                  style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
                >
                  {idx + 1}
                </span>
                <div className="text-xs leading-relaxed min-w-0">
                  <div className="font-bold">{step.title}</div>
                  <div style={{ color: 'var(--tv-text-muted)' }}>{step.detail}</div>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col sm:flex-row gap-2">
            <a
              href={AI_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold hover:opacity-90 transition"
              style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
            >
              前往 Google AI Studio 申請
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer hover:opacity-90 transition"
              style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
            >
              <Settings className="w-3.5 h-3.5" />
              前往設定貼上 Key
            </button>
          </div>

          <div
            className="rounded-xl p-3 border flex items-start gap-2 text-[11px] leading-relaxed"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-border)',
              color: 'var(--tv-text-muted)',
            }}
          >
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-success)' }} />
            <div>
              <strong style={{ color: 'var(--tv-text)' }}>隱私與省額度提醒：</strong>
              你的 API Key <strong>僅存於本機瀏覽器</strong>，不會寫入 Firebase 雲端資料庫；換手機或電腦使用時再貼上即可。Google AI Studio 提供免費額度供日常練習使用，建議在設定開啟「優先使用本機語音（TTS 不消耗 API 額度）」或選用 Flash-Lite 模型以節省用量。
            </div>
          </div>
        </section>

        {/* Section 3: Sync, PWA Install & FAQ */}
        <section ref={syncRef} className="space-y-3 scroll-mt-4">
          <h2
            className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5"
            style={{ color: 'var(--tv-text-muted)' }}
          >
            <Cloud className="w-3.5 h-3.5" />
            跨裝置同步、安裝與常見問題
          </h2>

          <div
            className="rounded-xl p-3.5 border space-y-1.5 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
            }}
          >
            <div className="font-bold flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5" style={{ color: 'var(--tv-primary)' }} />
              雲端同步、備份與分享
            </div>
            <p style={{ color: 'var(--tv-text-muted)' }}>
              在「設定」中登入 Google 帳號，即可跨裝置同步學習進度、專屬補充課與口袋金句；也可隨時匯出／匯入 JSON 備份，或點右上角 QR Code 圖示分享給旅伴。
            </p>
          </div>

          <div
            className="rounded-xl p-3.5 border space-y-1.5 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
            }}
          >
            <div className="font-bold flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" style={{ color: 'var(--tv-primary)' }} />
              安裝成手機桌面 App（離線也能秒開）
            </div>
            <ul className="space-y-1 pl-4 m-0 list-disc" style={{ color: 'var(--tv-text-muted)' }}>
              <li>
                <strong>iPhone (Safari)：</strong>點底部「分享」圖示 → 選擇「加入主畫面」。
              </li>
              <li>
                <strong>Android (Chrome)：</strong>點右上角「⋮」選單 → 選擇「安裝應用程式／加到主畫面」。
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <details
              className="group rounded-xl border"
              style={{
                backgroundColor: 'var(--tv-surface-muted)',
                borderColor: 'var(--tv-border)',
              }}
            >
              <summary className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-bold cursor-pointer list-none">
                <span>出現 429 或額度限制錯誤怎麼辦？</span>
                <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div
                className="px-3.5 pb-3 text-[11px] leading-relaxed"
                style={{ color: 'var(--tv-text-muted)' }}
              >
                代表短時間內免費額度已達上限。建議稍候 1 分鐘再試，或至「設定」改選 <strong>Flash-Lite</strong> 模型，並開啟「優先使用本機語音（TTS 不消耗 API 額度）」，可大幅減少額度消耗。
              </div>
            </details>

            <details
              className="group rounded-xl border"
              style={{
                backgroundColor: 'var(--tv-surface-muted)',
                borderColor: 'var(--tv-border)',
              }}
            >
              <summary className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-bold cursor-pointer list-none">
                <span>麥克風無法錄音或沒聲音怎麼辦？</span>
                <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div
                className="px-3.5 pb-3 text-[11px] leading-relaxed"
                style={{ color: 'var(--tv-text-muted)' }}
              >
                請確認網址為 <strong>HTTPS</strong>（或已從桌面安裝開啟），並於瀏覽器網站設定中允許「麥克風」權限；<strong>若從 FB / LINE 內建瀏覽器點開可能無法發聲，請改用 Safari / Chrome 開啟</strong>；iPhone 請關閉側邊靜音開關並調高媒體音量；Android 請確認已啟用「Google 語音服務」語音包。
              </div>
            </details>
          </div>

          <div
            className="rounded-xl p-3.5 border space-y-2 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--tv-surface-muted)',
              borderColor: 'var(--tv-border)',
            }}
          >
            <div className="font-bold flex items-center gap-1.5">
              <MessageSquareHeart className="w-3.5 h-3.5" style={{ color: 'var(--tv-accent)' }} />
              意見回饋與功能許願
            </div>
            <p className="text-[11px]" style={{ color: 'var(--tv-text-muted)' }}>
              使用上遇到問題、想許願新的旅遊國家或情境，都歡迎到 Facebook 貼文留言告訴我們，大家的回饋會集中整理並持續更新！
            </p>
            <a
              href={FEEDBACK_FB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-bold border hover:opacity-85 transition"
              style={{
                borderColor: 'var(--tv-accent)',
                color: 'var(--tv-accent)',
                backgroundColor: 'var(--tv-surface)',
              }}
            >
              前往 FB 留言回饋／許願
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </ModalDialog>
  );
}
