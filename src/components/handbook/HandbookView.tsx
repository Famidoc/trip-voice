import { useMemo, useState } from 'react';
import {
  Calendar,
  Flame,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  Plane,
  Trash2,
  Award,
  Stamp,
} from 'lucide-react';
import { ALL_LESSONS, MONTH_META } from '../../data/curriculum';
import { computeSchedule } from '../../utils/schedule';
import { computeMonthStamps } from '../../utils/passport';
import { useAppState } from '../../services/syncStore';
import type { Lesson } from '../../types';
import { CustomLessonDialog } from './CustomLessonDialog';
import { PassportShareModal } from './PassportShareModal';

interface HandbookViewProps {
  onSelectLesson: (lesson: Lesson) => void;
  onOpenSettings: () => void;
}

export function HandbookView({ onSelectLesson, onOpenSettings }: HandbookViewProps) {
  const { profile, customLessons, removeCustomLesson } = useAppState();
  const schedule = useMemo(
    () => computeSchedule(profile.departureDate, ALL_LESSONS, profile.completedLessonIds),
    [profile.departureDate, profile.completedLessonIds],
  );
  const [activeTab, setActiveTab] = useState<number | 'custom'>(schedule.currentMonth);
  const [customOpen, setCustomOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);

  const clearedStamps = useMemo(
    () =>
      computeMonthStamps(ALL_LESSONS, profile.completedLessonIds, MONTH_META).filter(
        (s) => s.status === 'cleared',
      ).length,
    [profile.completedLessonIds],
  );

  const completedSet = useMemo(
    () => new Set(profile.completedLessonIds),
    [profile.completedLessonIds],
  );

  const monthLessons = useMemo(() => {
    if (activeTab === 'custom') return customLessons;
    return ALL_LESSONS.filter((l) => l.month === activeTab);
  }, [activeTab, customLessons]);

  // Group lessons by week for core months
  const groupedWeeks = useMemo(() => {
    if (activeTab === 'custom') return [];
    const map = new Map<number, Lesson[]>();
    for (const l of monthLessons) {
      const list = map.get(l.week) ?? [];
      list.push(l);
      map.set(l.week, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [activeTab, monthLessons]);

  const activeMeta = typeof activeTab === 'number'
    ? MONTH_META.find((m) => m.month === activeTab)
    : undefined;

  return (
    <div className="space-y-5 pb-6">
      {/* Countdown Hero Card */}
      <section
        className="rounded-3xl p-5 text-white relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1E3A5F 0%, #152C49 65%, #0F2340 100%)',
          boxShadow: '0 12px 30px rgba(30, 58, 95, 0.22)',
        }}
      >
        <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full bg-amber-400/15 pointer-events-none" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 tracking-wide">
              <Plane className="w-3.5 h-3.5" />
              {profile.destination || '歐美自由行'}
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              {schedule.daysUntilDeparture > 0 ? (
                <>
                  <span className="text-4xl font-extrabold tracking-tight">
                    {schedule.daysUntilDeparture}
                  </span>
                  <span className="text-sm text-sky-100">天後出發</span>
                </>
              ) : schedule.phase === 'completed' ? (
                <span className="text-2xl font-extrabold">110 堂全部完成 🎉</span>
              ) : (
                <span className="text-2xl font-extrabold">旅程進行中 ✈️</span>
              )}
            </div>
            <p className="mt-1 text-xs text-sky-100/85 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              出發日 {profile.departureDate} · 第 {schedule.currentWeek} 週（M{schedule.currentMonth}）
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">
              <Flame className="w-3.5 h-3.5" />
              連續 {profile.streak} 天
            </div>
            <div className="mt-2.5 text-2xl font-bold">{schedule.progressPercent}%</div>
            <div className="text-[11px] text-sky-100/80">
              {schedule.completedCount} / {schedule.totalCoreLessons} 堂
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative mt-4 h-2.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 transition-all duration-500"
            style={{ width: `${schedule.progressPercent}%` }}
          />
        </div>

        {/* Passport Share Row */}
        <div className="relative mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-sky-100/90 inline-flex items-center gap-1.5">
            <Stamp className="w-3.5 h-3.5 text-amber-300" />
            護照通關章 {clearedStamps} / {MONTH_META.length} 枚
          </span>
          <button
            type="button"
            onClick={() => setPassportOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-300/40 hover:bg-amber-400/30 cursor-pointer transition active:scale-95"
          >
            <Stamp className="w-3.5 h-3.5" />
            分享旅聲護照
          </button>
        </div>
      </section>

      {/* Today's Recommended Mission */}
      {schedule.recommendedLesson && (
        <section className="journal-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--tv-accent)' }}>
              <Award className="w-3.5 h-3.5" />
              {schedule.isWeekendReview ? '週末彈性複習・也可超前解鎖' : '今日聽說任務'}
            </div>
            <h2 className="mt-1 text-base font-bold truncate">
              #{schedule.recommendedLesson.order} {schedule.recommendedLesson.title}
            </h2>
            <p className="text-xs truncate mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
              {schedule.recommendedLesson.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectLesson(schedule.recommendedLesson!)}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer active:scale-95 transition"
            style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
          >
            <PlayCircle className="w-4 h-4" />
            開始
          </button>
        </section>
      )}

      {/* Month Tabs + AI Custom Lesson Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {MONTH_META.map((m) => {
            const active = activeTab === m.month;
            return (
              <button
                key={m.month}
                type="button"
                onClick={() => setActiveTab(m.month)}
                className="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--tv-primary)' : 'var(--tv-surface)',
                  color: active ? 'var(--tv-primary-ink)' : 'var(--tv-text)',
                  borderColor: active ? 'var(--tv-primary)' : 'var(--tv-border)',
                }}
              >
                {m.shortTitle}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1"
            style={{
              backgroundColor: activeTab === 'custom' ? 'var(--tv-accent)' : 'var(--tv-surface)',
              color: activeTab === 'custom' ? '#fff' : 'var(--tv-text)',
              borderColor: activeTab === 'custom' ? 'var(--tv-accent)' : 'var(--tv-border)',
            }}
          >
            <Sparkles className="w-3 h-3" />
            專屬 ({customLessons.length})
          </button>
        </div>
      </div>

      {/* Month Header & AI Add Button */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold">
            {activeTab === 'custom' ? 'AI 目的地專屬補充課' : activeMeta?.title}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
            {activeTab === 'custom'
              ? '依你這趟旅遊城市或特殊行程動態生成的加強課'
              : `${activeMeta?.weeksRange} · ${activeMeta?.subtitle}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCustomOpen(true)}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer hover:opacity-85 transition"
          style={{
            borderColor: 'var(--tv-accent)',
            color: 'var(--tv-accent)',
            backgroundColor: 'var(--tv-surface)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI 加課
        </button>
      </div>

      {/* Lesson Lists */}
      {activeTab === 'custom' ? (
        customLessons.length === 0 ? (
          <div className="journal-card rounded-2xl p-6 text-center space-y-3">
            <Sparkles className="w-8 h-8 mx-auto" style={{ color: 'var(--tv-accent)' }} />
            <p className="text-sm font-semibold">尚未建立目的地專屬補充課</p>
            <p className="text-xs" style={{ color: 'var(--tv-text-muted)' }}>
              例如輸入「英國倫敦地鐵轉乘」或「義大利羅馬餐館點餐」，AI 會立即編出一堂完整聽說課。
            </p>
            <button
              type="button"
              onClick={() => setCustomOpen(true)}
              className="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--tv-accent)', color: '#fff' }}
            >
              建立第一堂專屬課
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {customLessons.map((lesson) => {
              const done = completedSet.has(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className="journal-card rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onSelectLesson(lesson)}
                    className="flex-1 text-left min-w-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-bold" style={{ color: 'var(--tv-accent)' }}>
                      <span>{lesson.destination || '專屬'}</span>
                      <span>· {lesson.accent}</span>
                    </div>
                    <p className="text-sm font-bold mt-0.5 truncate">{lesson.title}</p>
                    <p className="text-xs truncate" style={{ color: 'var(--tv-text-muted)' }}>
                      {lesson.subtitle}
                    </p>
                  </button>
                  <div className="flex items-center gap-2 shrink-0">
                    {done && (
                      <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--tv-success)' }} />
                    )}
                    <button
                      type="button"
                      onClick={() => removeCustomLesson(lesson.id)}
                      aria-label="刪除補充課"
                      className="p-2 rounded-lg hover:opacity-75 cursor-pointer"
                      style={{ color: 'var(--tv-text-muted)' }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <div className="space-y-4">
          {groupedWeeks.map(([weekNum, lessons]) => {
            const weekDone = lessons.filter((l) => completedSet.has(l.id)).length;
            const isCurrentWeek = weekNum === schedule.currentWeek;
            return (
              <div key={weekNum} className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold tracking-wide uppercase">
                      Week {weekNum}
                    </span>
                    {isCurrentWeek && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ backgroundColor: 'rgba(217, 119, 6, 0.16)', color: 'var(--tv-accent)' }}
                      >
                        本週進度
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--tv-text-muted)' }}>
                    {weekDone} / {lessons.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {lessons.map((lesson) => {
                    const done = completedSet.has(lesson.id);
                    const isRec = schedule.recommendedLesson?.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onSelectLesson(lesson)}
                        className="w-full journal-card rounded-2xl p-3.5 flex items-center gap-3 text-left cursor-pointer hover:opacity-95 active:scale-[0.99] transition"
                        style={{
                          borderColor: isRec ? 'var(--tv-accent)' : 'var(--tv-border)',
                        }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0"
                          style={{
                            backgroundColor: done
                              ? 'rgba(5, 150, 105, 0.14)'
                              : 'var(--tv-surface-muted)',
                            color: done ? 'var(--tv-success)' : 'var(--tv-primary)',
                          }}
                        >
                          {done ? <CheckCircle2 className="w-5 h-5" /> : `#${lesson.order}`}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold truncate">{lesson.title}</span>
                          </div>
                          <p className="text-xs truncate mt-0.5" style={{ color: 'var(--tv-text-muted)' }}>
                            {lesson.subtitle}
                          </p>
                        </div>
                        <div className="shrink-0 flex flex-col items-end gap-1">
                          <span
                            className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                            style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text-muted)' }}
                          >
                            {lesson.accent}
                          </span>
                          {done && (
                            <span className="stamp-badge text-[9px] font-black px-1 rounded leading-tight">
                              已通關
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CustomLessonDialog
        open={customOpen}
        onClose={() => setCustomOpen(false)}
        onCreated={(lesson) => {
          setActiveTab('custom');
          onSelectLesson(lesson);
        }}
        onOpenSettings={onOpenSettings}
      />

      <PassportShareModal
        open={passportOpen}
        onClose={() => setPassportOpen(false)}
      />
    </div>
  );
}
