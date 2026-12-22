import { useMemo, useState } from 'react';
import { ShieldAlert, Volume2, Maximize2, Pin } from 'lucide-react';
import { EMERGENCY_CARDS, EMERGENCY_CATEGORIES } from '../../data/emergencyCards';
import type { EmergencyCategory } from '../../types';
import { useAppState } from '../../services/syncStore';
import { speakText } from '../../services/ttsEngine';
import { FlipShowDialog } from '../translator/FlipShowDialog';

export function EmergencyCardsView() {
  const { savedPhrases, profile, settings } = useAppState();
  const [cat, setCat] = useState<EmergencyCategory | 'all'>('all');
  const [flipTarget, setFlipTarget] = useState<{ en: string; zh: string; hint?: string } | null>(null);

  const pinned = useMemo(
    () => savedPhrases.filter((p) => p.pinnedEmergency),
    [savedPhrases],
  );

  const visibleCards = useMemo(() => {
    if (cat === 'all') return EMERGENCY_CARDS;
    return EMERGENCY_CARDS.filter((c) => c.category === cat);
  }, [cat]);

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            離線急救大字卡
          </h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
            飛航模式／無網路也能開！點擊卡片即可全螢幕 180° 翻轉展示
          </p>
        </div>
        <span
          className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: 'rgba(5, 150, 105, 0.14)', color: 'var(--tv-success)' }}
        >
          100% 離線可用
        </span>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {EMERGENCY_CATEGORIES.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer"
              style={{
                backgroundColor: active ? '#DC2626' : 'var(--tv-surface)',
                color: active ? '#fff' : 'var(--tv-text)',
                borderColor: active ? '#DC2626' : 'var(--tv-border)',
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* User Pinned Emergency Phrases */}
      {pinned.length > 0 && cat === 'all' && (
        <div className="space-y-2">
          <h2 className="text-xs font-extrabold flex items-center gap-1.5" style={{ color: 'var(--tv-accent)' }}>
            <Pin className="w-3.5 h-3.5" />
            我的釘選卡片
          </h2>
          <div className="grid grid-cols-1 gap-2.5">
            {pinned.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setFlipTarget({ en: p.en, zh: p.zh, hint: p.linkingNote })}
                className="journal-card rounded-2xl p-4 text-left cursor-pointer border-l-4"
                style={{ borderLeftColor: 'var(--tv-accent)' }}
              >
                <p className="text-sm font-bold">{p.en}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--tv-text-muted)' }}>{p.zh}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 24 Built-in Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {visibleCards.map((card) => (
          <div
            key={card.id}
            className="journal-card rounded-2xl p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-red-500">
                  {card.titleZh}
                </span>
                <button
                  type="button"
                  onClick={() => setFlipTarget({ en: card.en, zh: card.zh, hint: card.pronunciationTip })}
                  aria-label="全螢幕大字展示"
                  className="p-1.5 rounded-lg cursor-pointer"
                  style={{ backgroundColor: 'var(--tv-surface-muted)' }}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm font-bold mt-2 leading-snug">{card.en}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--tv-text-muted)' }}>{card.zh}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFlipTarget({ en: card.en, zh: card.zh, hint: card.pronunciationTip })}
                className="flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--tv-primary)', color: 'var(--tv-primary-ink)' }}
              >
                大字翻轉展示
              </button>
              <button
                type="button"
                onClick={() =>
                  void speakText(card.en, {
                    accent: profile.defaultAccent,
                    speed: 'slow',
                    settings,
                    forceOffline: true,
                  })
                }
                aria-label="離線慢速朗讀"
                className="px-3 py-2 rounded-xl cursor-pointer"
                style={{ backgroundColor: 'var(--tv-surface-muted)' }}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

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
