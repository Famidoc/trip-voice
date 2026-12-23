import { useMemo, useRef, useState, useEffect } from 'react';
import {
  Search,
  Volume2,
  Pin,
  Trash2,
  Maximize2,
  Headphones,
  Bookmark,
} from 'lucide-react';
import { useAppState } from '../../services/syncStore';
import { CommuteLoopController, resolveTtsAccent, speakText } from '../../services/ttsEngine';
import { FlipShowDialog } from '../translator/FlipShowDialog';

export function PocketView() {
  const { savedPhrases, removeSavedPhrase, togglePinEmergency, profile, settings } = useAppState();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'handbook' | 'translator' | 'pinned'>('all');
  const [flipItem, setFlipItem] = useState<{ en: string; zh: string; hint?: string; lang?: string } | null>(null);
  const commuteRef = useRef(new CommuteLoopController());
  const [looping, setLooping] = useState(false);

  useEffect(() => {
    const c = commuteRef.current;
    return () => c.stop();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedPhrases.filter((item) => {
      if (filter === 'pinned' && !item.pinnedEmergency) return false;
      if (filter === 'handbook' && item.source !== 'handbook') return false;
      if (filter === 'translator' && item.source !== 'translator') return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.zh.toLowerCase().includes(q) ||
        (item.linkingNote ?? '').toLowerCase().includes(q)
      );
    });
  }, [savedPhrases, query, filter]);

  const toggleLoop = () => {
    if (looping) {
      commuteRef.current.stop();
      setLooping(false);
      return;
    }
    if (filtered.length === 0) return;
    setLooping(true);
    void commuteRef.current.start(
      filtered.map((p) => ({ id: p.id, en: p.en, zh: p.zh })),
      profile.defaultAccent,
      settings,
      () => {},
      () => setLooping(false),
    );
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold">口袋金句庫</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
            整合「行前手札」與「行中翻譯機」收藏的所有實用句子
          </p>
        </div>
        {filtered.length > 0 && (
          <button
            type="button"
            onClick={toggleLoop}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: looping ? 'var(--tv-accent)' : 'var(--tv-primary)',
              color: looping ? '#fff' : 'var(--tv-primary-ink)',
            }}
          >
            <Headphones className="w-3.5 h-3.5" />
            {looping ? '停止連播' : '全部連播'}
          </button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--tv-text-muted)' }} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜尋英文或中文關鍵字…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-border)',
            color: 'var(--tv-text)',
          }}
        />
      </div>

      {/* Filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {[
          { id: 'all' as const, label: `全部 (${savedPhrases.length})` },
          { id: 'pinned' as const, label: '已釘選急救' },
          { id: 'handbook' as const, label: '來自手札' },
          { id: 'translator' as const, label: '來自翻譯機' },
        ].map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--tv-primary)' : 'var(--tv-surface)',
                color: active ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                borderColor: active ? 'var(--tv-primary)' : 'var(--tv-border)',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="journal-card rounded-2xl p-8 text-center space-y-2">
          <Bookmark className="w-8 h-8 mx-auto opacity-40" />
          <p className="text-sm font-bold">目前還沒有符合條件的金句</p>
          <p className="text-xs" style={{ color: 'var(--tv-text-muted)' }}>
            在學習手札按書籤，或在即時翻譯機點「存口袋」，句子就會集中整理在這裡。
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item) => {
            const rawLang = item.detectedLang;
            const resolved = resolveTtsAccent(rawLang, profile.defaultAccent);
            const isCjkPhrase = /[\u4e00-\u9fff]/.test(item.en);
            const ttsAccent = resolved === 'ZH' && !isCjkPhrase ? profile.defaultAccent : resolved;
            const flipLang = resolved === 'ZH' && !isCjkPhrase ? undefined : rawLang;
            return (
            <div key={item.id} className="journal-card rounded-2xl p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor:
                      item.source === 'translator'
                        ? 'rgba(2, 132, 199, 0.14)'
                        : 'rgba(217, 119, 6, 0.14)',
                    color: item.source === 'translator' ? '#0284C7' : 'var(--tv-accent)',
                  }}
                >
                  {item.source === 'translator' ? '翻譯機' : '手札'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => togglePinEmergency(item.id)}
                    aria-label="釘選至急救卡"
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: item.pinnedEmergency ? 'var(--tv-accent)' : 'var(--tv-text-muted)' }}
                  >
                    <Pin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipItem({ en: item.en, zh: item.zh, hint: item.linkingNote, lang: flipLang })}
                    aria-label="大字展示"
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: 'var(--tv-text-muted)' }}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedPhrase(item.id)}
                    aria-label="移除金句"
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: 'var(--tv-text-muted)' }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm font-bold leading-snug">{item.en}</p>
              <p className="text-xs" style={{ color: 'var(--tv-text-muted)' }}>{item.zh}</p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => void speakText(item.en, { accent: ttsAccent, speed: 'normal', settings })}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--tv-surface-muted)' }}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  朗讀
                </button>
                <button
                  type="button"
                  onClick={() => void speakText(item.en, { accent: ttsAccent, speed: 'slow', settings })}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer"
                  style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text-muted)' }}
                >
                  慢速
                </button>
              </div>
            </div>
            );
          })}
        </div>
      )}

      <FlipShowDialog
        open={Boolean(flipItem)}
        onClose={() => setFlipItem(null)}
        en={flipItem?.en ?? ''}
        zh={flipItem?.zh ?? ''}
        hint={flipItem?.hint}
        lang={flipItem?.lang}
        source="handbook"
      />
    </div>
  );
}
