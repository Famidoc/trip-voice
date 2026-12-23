import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Share2 } from 'lucide-react';
import QRCode from 'qrcode';
import { ModalDialog } from './ModalDialog';
import { CANONICAL_APP_URL } from '../../config/links';

export { CANONICAL_APP_URL };

export function getShareableAppUrl(): string {
  if (typeof window === 'undefined') return CANONICAL_APP_URL;
  const { protocol, hostname, origin, pathname } = window.location;
  if (
    protocol === 'https:' &&
    hostname !== 'localhost' &&
    hostname !== '127.0.0.1'
  ) {
    return `${origin}${pathname}`;
  }
  return CANONICAL_APP_URL;
}

interface QrShareModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrShareModal({ open, onClose }: QrShareModalProps) {
  const appUrl = useMemo(() => getShareableAppUrl(), []);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const canWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!open) return;
    let active = true;
    void QRCode.toDataURL(appUrl, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1E3A5F',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err: unknown) => {
        console.warn('QR generation failed:', err);
      });

    return () => {
      active = false;
    };
  }, [open, appUrl]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      return;
    } catch {
      // Fallback for restricted clipboard environments
    }
    try {
      const input = document.createElement('input');
      input.value = appUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
      setCopied(true);
    } catch {
      // ignore
    }
  };

  const handleDownloadCard = async () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm paper background
    ctx.fillStyle = '#FBF8F3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Accent outer frame
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

    ctx.fillStyle = '#1E3A5F';
    ctx.textAlign = 'center';
    ctx.font = '800 34px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText('旅聲手札 TripVoice', canvas.width / 2, 78);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 19px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText('手機掃描開啟旅遊英文學習手札 & 即時翻譯機', canvas.width / 2, 114);

    // Rounded white tile behind QR code
    const tileX = 110;
    const tileY = 152;
    const tileSize = 380;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E7DFD2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(tileX, tileY, tileSize, tileSize, 24);
    ctx.fill();
    ctx.stroke();

    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('QR image load failed'));
      img.src = qrDataUrl;
    });
    ctx.drawImage(img, tileX + 26, tileY + 26, tileSize - 52, tileSize - 52);

    ctx.fillStyle = '#1E3A5F';
    ctx.font = '600 18px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText(appUrl, canvas.width / 2, 588);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 15px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText('@2026 by Famidoc Chang & Antigravity', canvas.width / 2, 650);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'trip-voice-qrcode.png';
    a.click();
  };

  const handleNativeShare = async () => {
    if (!canWebShare) return;
    try {
      await navigator.share({
        title: '旅聲手札 TripVoice',
        text: '行前 5 個月 110 堂旅遊英文聽說手札與行中多國語即時翻譯機 PWA',
        url: appUrl,
      });
    } catch {
      // User cancelled share
    }
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="網址連結 QR Code">
      <div className="p-5 flex flex-col items-center space-y-4 overflow-y-auto">
        <p className="text-xs text-center" style={{ color: 'var(--tv-text-muted)' }}>
          手機相機掃描即可立即開啟《旅聲手札》，方便分享給旅伴或親友安裝成 PWA
        </p>

        <div
          className="rounded-3xl border p-4 shadow-sm bg-white"
          style={{ borderColor: 'var(--tv-border)' }}
        >
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="旅聲手札網址 QR Code"
              className="h-56 w-56 rounded-xl object-contain"
            />
          ) : (
            <div
              className="flex h-56 w-56 items-center justify-center rounded-xl text-xs font-medium"
              style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text-muted)' }}
            >
              正在產生 QR Code...
            </div>
          )}
        </div>

        <div
          className="w-full select-all rounded-2xl border px-3.5 py-2.5 text-center font-mono text-xs font-semibold break-all"
          style={{
            borderColor: 'var(--tv-border)',
            backgroundColor: 'var(--tv-surface-muted)',
            color: 'var(--tv-text)',
          }}
        >
          {appUrl}
        </div>

        <div className="flex w-full flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold shadow-sm transition cursor-pointer active:scale-95 sm:text-sm"
            style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? '已複製！' : '複製網址'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleDownloadCard()}
            disabled={!qrDataUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer disabled:opacity-50 active:scale-95 sm:text-sm"
            style={{
              borderColor: 'var(--tv-border)',
              backgroundColor: 'var(--tv-surface)',
              color: 'var(--tv-text)',
            }}
          >
            <Download className="h-4 w-4" style={{ color: 'var(--tv-accent)' }} />
            <span>下載 QR 圖卡</span>
          </button>

          {canWebShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold transition cursor-pointer active:scale-95 sm:text-sm"
              style={{
                backgroundColor: 'var(--tv-primary)',
                color: 'var(--tv-primary-ink)',
              }}
            >
              <Share2 className="h-4 w-4" />
              <span>分享連結給親友</span>
            </button>
          )}
        </div>
      </div>
    </ModalDialog>
  );
}
