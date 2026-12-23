import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Share2, Stamp } from 'lucide-react';
import QRCode from 'qrcode';
import { ModalDialog } from '../common/ModalDialog';
import { getShareableAppUrl } from '../common/QrShareModal';
import { useAppState } from '../../services/syncStore';
import { ALL_LESSONS, MONTH_META } from '../../data/curriculum';
import { computeSchedule, formatLocalDate } from '../../utils/schedule';
import { buildPassportShareText, computeMonthStamps, type MonthStamp } from '../../utils/passport';

interface PassportShareModalProps {
  open: boolean;
  onClose: () => void;
}

const CARD_W = 840;
const CARD_H = 1120;
const FONT_STACK = '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif';

function drawStamp(ctx: CanvasRenderingContext2D, cx: number, cy: number, stamp: MonthStamp, angleDeg: number) {
  const r = 68;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((angleDeg * Math.PI) / 180);

  if (stamp.status === 'cleared') {
    ctx.fillStyle = `${stamp.badgeColor}14`;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = stamp.badgeColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r - 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = stamp.badgeColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 13px ${FONT_STACK}`;
    ctx.fillText('CLEARED', 0, -28);
    ctx.font = `900 30px ${FONT_STACK}`;
    ctx.fillText(stamp.label, 0, 2);
    ctx.font = `700 16px ${FONT_STACK}`;
    ctx.fillText(stamp.title, 0, 31);
  } else if (stamp.status === 'in-progress') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#E2D9CA';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + Math.PI * 2 * (stamp.percent / 100);
    ctx.strokeStyle = stamp.badgeColor;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r, startAngle, endAngle);
    ctx.stroke();

    ctx.fillStyle = stamp.badgeColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 12px ${FONT_STACK}`;
    ctx.fillText('IN PROGRESS', 0, -28);
    ctx.fillStyle = '#1E3A5F';
    ctx.font = `900 28px ${FONT_STACK}`;
    ctx.fillText(stamp.label, 0, 0);
    ctx.fillStyle = '#64748B';
    ctx.font = `700 15px ${FONT_STACK}`;
    ctx.fillText(`${stamp.done}/${stamp.total} 堂`, 0, 29);
  } else {
    ctx.fillStyle = '#F5EFE4';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 12px ${FONT_STACK}`;
    ctx.fillText('PENDING', 0, -28);
    ctx.font = `800 26px ${FONT_STACK}`;
    ctx.fillText(stamp.label, 0, 2);
    ctx.font = `600 15px ${FONT_STACK}`;
    ctx.fillText(stamp.title, 0, 30);
  }

  ctx.restore();
}

export function PassportShareModal({ open, onClose }: PassportShareModalProps) {
  const { profile, savedPhrases } = useAppState();
  const appUrl = useMemo(() => getShareableAppUrl(), []);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const schedule = useMemo(
    () => computeSchedule(profile.departureDate, ALL_LESSONS, profile.completedLessonIds),
    [profile.departureDate, profile.completedLessonIds],
  );
  const stamps = useMemo(
    () => computeMonthStamps(ALL_LESSONS, profile.completedLessonIds, MONTH_META),
    [profile.completedLessonIds],
  );
  const clearedStamps = stamps.filter((s) => s.status === 'cleared').length;

  const shareText = useMemo(
    () =>
      buildPassportShareText({
        destination: profile.destination || '歐美自由行',
        schedule,
        streak: profile.streak,
        clearedStamps,
        totalStamps: stamps.length,
        appUrl,
      }),
    [profile.destination, schedule, profile.streak, clearedStamps, stamps.length, appUrl],
  );

  const canWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const render = async () => {
      const qrDataUrl = await QRCode.toDataURL(appUrl, {
        width: 240,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: { dark: '#1E3A5F', light: '#FFFFFF' },
      });

      const qrImg = new Image();
      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = () => reject(new Error('QR image load failed'));
        qrImg.src = qrDataUrl;
      });
      if (cancelled) return;

      const canvas = canvasRef.current ?? document.createElement('canvas');
      canvasRef.current = canvas;
      canvas.width = CARD_W;
      canvas.height = CARD_H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Outer warm paper background
      ctx.fillStyle = '#FBF8F3';
      ctx.fillRect(0, 0, CARD_W, CARD_H);

      // Subtle outer frame
      ctx.strokeStyle = '#DFD5C3';
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, CARD_W - 36, CARD_H - 36);

      // Top passport cover header
      const grad = ctx.createLinearGradient(0, 0, CARD_W, 340);
      grad.addColorStop(0, '#1E3A5F');
      grad.addColorStop(0.65, '#152C49');
      grad.addColorStop(1, '#0F2340');
      ctx.fillStyle = grad;
      ctx.fillRect(18, 18, CARD_W - 36, 330);

      // Gold decorative double border on cover
      ctx.strokeStyle = 'rgba(245, 198, 108, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, CARD_W - 72, 294);
      ctx.strokeStyle = 'rgba(245, 198, 108, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(43, 43, CARD_W - 86, 280);

      // Cover eyebrow
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#F5C66C';
      ctx.font = `700 18px ${FONT_STACK}`;
      ctx.fillText('✦   TRIPVOICE PASSPORT   ✦', CARD_W / 2, 92);

      // Title
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 54px ${FONT_STACK}`;
      ctx.fillText('旅聲護照', CARD_W / 2, 160);

      // Destination
      const rawDest = (profile.destination || '歐美自由行').trim();
      const destLabel = rawDest.length > 18 ? `${rawDest.slice(0, 18)}…` : rawDest;
      ctx.fillStyle = '#BAE6FD';
      ctx.font = `700 24px ${FONT_STACK}`;
      ctx.fillText(`目的地：${destLabel}`, CARD_W / 2, 212);

      // Phase badge pill
      const badgeText =
        schedule.phase === 'completed'
          ? '110 堂全數通關 🎉'
          : schedule.phase === 'in-trip'
            ? '旅程進行中 ✈️'
            : `距離出發倒數 ${schedule.daysUntilDeparture} 天`;
      ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(CARD_W / 2 - 175, 240, 350, 52, 26);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FDE68A';
      ctx.font = `800 23px ${FONT_STACK}`;
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, CARD_W / 2, 266);

      // Core stats card
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E7DFD2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(56, 382, CARD_W - 112, 168, 24);
      ctx.fill();
      ctx.stroke();

      const stats = [
        { label: '通關堂數', value: `${schedule.completedCount}/${schedule.totalCoreLessons}`, sub: `${schedule.progressPercent}% 完成` },
        { label: '連續練習', value: `${profile.streak}`, sub: '天不間斷' },
        { label: '口袋金句', value: `${savedPhrases.length}`, sub: '句隨身帶著走' },
      ];
      const colW = (CARD_W - 112) / 3;
      stats.forEach((st, idx) => {
        const cx = 56 + colW * idx + colW / 2;
        if (idx > 0) {
          ctx.strokeStyle = '#EFE9DD';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(56 + colW * idx, 408);
          ctx.lineTo(56 + colW * idx, 502);
          ctx.stroke();
        }
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B';
        ctx.font = `700 17px ${FONT_STACK}`;
        ctx.fillText(st.label, cx, 418);
        ctx.fillStyle = '#1E3A5F';
        ctx.font = `900 40px ${FONT_STACK}`;
        ctx.fillText(st.value, cx, 466);
        ctx.fillStyle = '#D97706';
        ctx.font = `700 15px ${FONT_STACK}`;
        ctx.fillText(st.sub, cx, 494);
      });

      // Overall progress bar inside stats card
      const barX = 96;
      const barY = 516;
      const barW = CARD_W - 192;
      const barH = 14;
      ctx.fillStyle = '#EFE9DD';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, 7);
      ctx.fill();

      const fillW = Math.max(schedule.progressPercent > 0 ? 18 : 0, (barW * schedule.progressPercent) / 100);
      if (fillW > 0) {
        const pGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        pGrad.addColorStop(0, '#D97706');
        pGrad.addColorStop(1, '#F59E0B');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.roundRect(barX, barY, fillW, barH, 7);
        ctx.fill();
      }

      // Stamps section header
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1E3A5F';
      ctx.font = `800 22px ${FONT_STACK}`;
      ctx.fillText(`五個月通關印章（已集滿 ${clearedStamps} / ${stamps.length} 枚）`, CARD_W / 2, 606);

      // Divider rule
      ctx.strokeStyle = '#DFD5C3';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(120, 622);
      ctx.lineTo(CARD_W - 120, 622);
      ctx.stroke();

      // 5 circular passport stamps (3 top, 2 bottom centered)
      const positions = [
        { x: 205, y: 710, angle: -8 },
        { x: 420, y: 710, angle: 4 },
        { x: 635, y: 710, angle: -5 },
        { x: 312, y: 862, angle: 6 },
        { x: 528, y: 862, angle: -7 },
      ];
      stamps.forEach((stamp, idx) => {
        const pos = positions[idx];
        if (pos) drawStamp(ctx, pos.x, pos.y, stamp, pos.angle);
      });

      // Bottom QR footer card
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E7DFD2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(56, 956, CARD_W - 112, 114, 20);
      ctx.fill();
      ctx.stroke();

      ctx.drawImage(qrImg, 78, 970, 86, 86);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#1E3A5F';
      ctx.font = `800 20px ${FONT_STACK}`;
      ctx.fillText('掃描免費開啟《旅聲手札 TripVoice》', 184, 996);

      ctx.fillStyle = '#64748B';
      ctx.font = `600 16px ${FONT_STACK}`;
      ctx.fillText('110 堂旅遊英文手札・三合一多國語翻譯機・離線急救卡', 184, 1024);

      ctx.fillStyle = '#D97706';
      ctx.font = `700 15px ${FONT_STACK}`;
      ctx.fillText(`${appUrl}  ·  打卡日 ${formatLocalDate(new Date())}`, 184, 1050);

      // Attribution
      ctx.textAlign = 'center';
      ctx.fillStyle = '#94A3B8';
      ctx.font = `600 14px ${FONT_STACK}`;
      ctx.fillText('@2026 by Famidoc Chang & Antigravity', CARD_W / 2, 1094);

      setPreviewUrl(canvas.toDataURL('image/png'));
    };

    void render().catch((err: unknown) => {
      console.warn('Passport card render failed:', err);
    });

    return () => {
      cancelled = true;
    };
  }, [open, appUrl, profile.destination, profile.streak, savedPhrases.length, schedule, stamps, clearedStamps]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `tripvoice-passport-${formatLocalDate(new Date())}.png`;
    a.click();
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      return;
    } catch {
      // Fallback
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
    } catch {
      // ignore
    }
  };

  const handleNativeShare = async () => {
    if (!canWebShare) return;
    const canvas = canvasRef.current;
    if (canvas && typeof navigator.canShare === 'function') {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png'),
      );
      if (blob) {
        const file = new File([blob], `tripvoice-passport-${formatLocalDate(new Date())}.png`, {
          type: 'image/png',
        });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: '我的旅聲護照｜TripVoice',
              text: shareText,
              files: [file],
            });
            return;
          } catch {
            return;
          }
        }
      }
    }
    try {
      await navigator.share({
        title: '我的旅聲護照｜TripVoice',
        text: shareText,
        url: appUrl,
      });
    } catch {
      // User cancelled share
    }
  };

  return (
    <ModalDialog open={open} onClose={onClose} title="旅聲護照分享圖卡">
      <div className="p-4 sm:p-5 flex flex-col items-center space-y-4 overflow-y-auto">
        <p className="text-xs text-center flex items-center gap-1.5" style={{ color: 'var(--tv-text-muted)' }}>
          <Stamp className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tv-accent)' }} />
          <span>一鍵下載或分享你的通關印章戰績卡到 LINE / FB 群組</span>
        </p>

        <div
          className="w-full max-w-[330px] rounded-2xl overflow-hidden border shadow-md bg-[#FBF8F3]"
          style={{ borderColor: 'var(--tv-border)' }}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="旅聲護照學習進度圖卡"
              className="w-full h-auto block"
            />
          ) : (
            <div
              className="aspect-[3/4] flex items-center justify-center text-xs font-semibold"
              style={{ color: 'var(--tv-text-muted)' }}
            >
              正在製作你的旅聲護照…
            </div>
          )}
        </div>

        <div className="flex w-full flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!previewUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-50 active:scale-95 sm:text-sm"
            style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
          >
            <Download className="h-4 w-4" />
            <span>下載護照圖卡</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopyText()}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer active:scale-95 sm:text-sm"
            style={{
              borderColor: 'var(--tv-border)',
              backgroundColor: 'var(--tv-surface)',
              color: 'var(--tv-text)',
            }}
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" style={{ color: 'var(--tv-accent)' }} />}
            <span>{copied ? '已複製文案！' : '複製分享文案'}</span>
          </button>

          {canWebShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              disabled={!previewUrl}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold transition cursor-pointer disabled:opacity-50 active:scale-95 sm:text-sm"
              style={{
                backgroundColor: 'var(--tv-primary)',
                color: 'var(--tv-primary-ink)',
              }}
            >
              <Share2 className="h-4 w-4" />
              <span>直接分享到 LINE / FB</span>
            </button>
          )}
        </div>
      </div>
    </ModalDialog>
  );
}
