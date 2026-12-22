import { useRef, useState } from 'react';
import {
  Cloud,
  LogOut,
  KeyRound,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';
import { ModalDialog } from '../common/ModalDialog';
import { useAppState } from '../../services/syncStore';
import { testAiConnection } from '../../services/aiClient';
import type { AccentType, BackupPayload, ThemeMode } from '../../types';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  const {
    user,
    firebaseEnabled,
    syncStatus,
    signInGoogle,
    signOutGoogle,
    profile,
    updateProfile,
    settings,
    updateSettings,
    exportBackup,
    importBackup,
  } = useAppState();

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [authMsg, setAuthMsg] = useState('');
  const importRef = useRef<HTMLInputElement | null>(null);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testAiConnection(settings);
    setTesting(false);
    if (res.ok) {
      setTestResult({
        ok: true,
        msg: res.source === 'user-key' ? '連線成功（使用自備 Gemini Key）' : '連線成功（親友通行碼有效）',
      });
    } else {
      setTestResult({ ok: false, msg: res.message ?? '連線失敗' });
    }
  };

  const handleExport = () => {
    const payload = exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tripvoice-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      importBackup(parsed);
      setAuthMsg('備份資料已成功匯入！');
    } catch {
      setAuthMsg('備份檔案格式不正確。');
    }
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="設定與雲端同步">
      <div className="p-5 space-y-6 overflow-y-auto text-sm">
        {/* Account Sync */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--tv-text-muted)' }}>
            Google 帳號與跨裝置同步
          </h2>
          {user ? (
            <div
              className="rounded-xl p-3.5 border flex items-center justify-between gap-3"
              style={{ backgroundColor: 'var(--tv-surface-muted)', borderColor: 'var(--tv-border)' }}
            >
              <div className="min-w-0">
                <p className="font-bold truncate">{user.displayName || user.email}</p>
                <p className="text-xs" style={{ color: 'var(--tv-text-muted)' }}>
                  狀態：
                  {syncStatus === 'synced'
                    ? '已與雲端同步'
                    : syncStatus === 'syncing'
                      ? '同步中…'
                      : '離線本機暫存'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutGoogle()}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer"
                style={{ borderColor: 'var(--tv-border)', backgroundColor: 'var(--tv-surface)' }}
              >
                <LogOut className="w-3.5 h-3.5" />
                登出
              </button>
            </div>
          ) : (
            <div
              className="rounded-xl p-3.5 border space-y-2.5"
              style={{ backgroundColor: 'var(--tv-surface-muted)', borderColor: 'var(--tv-border)' }}
            >
              <p className="text-xs" style={{ color: 'var(--tv-text-muted)' }}>
                {firebaseEnabled
                  ? '登入 Google 後，五個月學習進度、專屬補充課與口袋金句會自動在手機與電腦同步。'
                  : '目前為訪客本機模式（尚未設定 Firebase 連線，進度會自動保存於此裝置瀏覽器）。'}
              </p>
              <button
                type="button"
                disabled={!firebaseEnabled}
                onClick={() => {
                  setAuthMsg('');
                  void signInGoogle().catch((err) => setAuthMsg(err instanceof Error ? err.message : '登入失敗'));
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
              >
                <Cloud className="w-4 h-4" />
                使用 Google 帳號登入同步
              </button>
            </div>
          )}
          {authMsg && <p className="text-xs font-semibold" style={{ color: 'var(--tv-accent)' }}>{authMsg}</p>}
        </section>

        {/* Trip Profile */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--tv-text-muted)' }}>
            旅程排程設定
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">預計出發日期</label>
              <input
                type="date"
                value={profile.departureDate}
                onChange={(e) => updateProfile({ departureDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--tv-surface-muted)',
                  borderColor: 'var(--tv-border)',
                  color: 'var(--tv-text)',
                }}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">目的地名稱</label>
              <input
                type="text"
                value={profile.destination}
                onChange={(e) => updateProfile({ destination: e.target.value })}
                placeholder="例如：英法德自由行"
                className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--tv-surface-muted)',
                  borderColor: 'var(--tv-border)',
                  color: 'var(--tv-text)',
                }}
              />
            </div>
          </div>
        </section>

        {/* AI Connection */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5" style={{ color: 'var(--tv-text-muted)' }}>
            <KeyRound className="w-3.5 h-3.5" />
            AI 連線（通行碼或自備 Key）
          </h2>
          <div>
            <label className="block text-xs font-semibold mb-1">親友通行碼（建議）</label>
            <input
              type="password"
              value={settings.passcode}
              onChange={(e) => updateSettings({ passcode: e.target.value })}
              placeholder="輸入站長分享的通行碼"
              className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
              style={{
                backgroundColor: 'var(--tv-surface-muted)',
                borderColor: 'var(--tv-border)',
                color: 'var(--tv-text)',
              }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">或自備 Gemini API Key（選填・優先使用）</label>
            <input
              type="password"
              value={settings.customGeminiKey}
              onChange={(e) => updateSettings({ customGeminiKey: e.target.value })}
              placeholder="AIza..."
              className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
              style={{
                backgroundColor: 'var(--tv-surface-muted)',
                borderColor: 'var(--tv-border)',
                color: 'var(--tv-text)',
              }}
            />
          </div>
          <button
            type="button"
            disabled={testing}
            onClick={() => void handleTest()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer"
            style={{ borderColor: 'var(--tv-accent)', color: 'var(--tv-accent)' }}
          >
            {testing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            測試連線
          </button>
          {testResult && (
            <p
              className={`text-xs font-semibold flex items-center gap-1.5 ${
                testResult.ok ? 'text-emerald-500' : 'text-red-500'
              }`}
            >
              {testResult.ok ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              {testResult.msg}
            </p>
          )}
        </section>

        {/* Voice & Theme */}
        <section className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--tv-text-muted)' }}>
            語音與外觀
          </h2>
          <div>
            <label className="block text-xs font-semibold mb-1.5">預設英語口音</label>
            <div className="grid grid-cols-3 gap-2">
              {(['US', 'UK', 'AU'] as AccentType[]).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => updateProfile({ defaultAccent: a })}
                  className="py-2 rounded-xl text-xs font-bold border cursor-pointer"
                  style={{
                    backgroundColor: profile.defaultAccent === a ? 'var(--tv-primary)' : 'var(--tv-surface-muted)',
                    color: profile.defaultAccent === a ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                    borderColor: profile.defaultAccent === a ? 'var(--tv-primary)' : 'var(--tv-border)',
                  }}
                >
                  {a === 'US' ? '美音 US' : a === 'UK' ? '英音 UK' : '澳音 AU'}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
            <span className="text-xs font-semibold">對話自動偵測停頓結束錄音（Auto-VAD）</span>
            <input
              type="checkbox"
              checked={settings.autoVad}
              onChange={(e) => updateSettings({ autoVad: e.target.checked })}
              className="w-4 h-4"
            />
          </label>

          <div>
            <label className="block text-xs font-semibold mb-1.5">外觀主題（翻譯機固定採高對比深色實戰介面）</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'system' as ThemeMode, label: '跟隨系統', icon: Monitor },
                { id: 'light' as ThemeMode, label: '淺色手札', icon: Sun },
                { id: 'dark' as ThemeMode, label: '深色護眼', icon: Moon },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = settings.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ theme: opt.id })}
                    className="inline-flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold border cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--tv-primary)' : 'var(--tv-surface-muted)',
                      color: active ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                      borderColor: active ? 'var(--tv-primary)' : 'var(--tv-border)',
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Backup / Restore */}
        <section className="space-y-2.5 pt-2 border-t" style={{ borderColor: 'var(--tv-border)' }}>
          <h2 className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--tv-text-muted)' }}>
            本機備份與還原
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border cursor-pointer"
              style={{ borderColor: 'var(--tv-border)', backgroundColor: 'var(--tv-surface-muted)' }}
            >
              <Download className="w-4 h-4" />
              匯出 JSON
            </button>
            <button
              type="button"
              onClick={() => importRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border cursor-pointer"
              style={{ borderColor: 'var(--tv-border)', backgroundColor: 'var(--tv-surface-muted)' }}
            >
              <Upload className="w-4 h-4" />
              匯入還原
            </button>
          </div>
          <input
            ref={importRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              void handleImport(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </section>
      </div>
    </ModalDialog>
  );
}
