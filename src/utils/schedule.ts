import type { Lesson } from '../types';

export const TOTAL_PREP_DAYS = 150;
export const TOTAL_WEEKS = 22;

export interface ScheduleSnapshot {
  daysUntilDeparture: number;
  currentDayIndex: number; // 1..150
  currentMonth: number; // 1..5
  currentWeek: number; // 1..22
  isWeekendReview: boolean;
  phase: 'pre-trip' | 'in-trip' | 'completed';
  completedCount: number;
  totalCoreLessons: number;
  progressPercent: number;
  expectedLessonsByToday: number;
  recommendedLesson: Lesson | null;
}

export function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(baseDate: Date, days: number): string {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  d.setDate(d.getDate() + days);
  return formatLocalDate(d);
}

export function parseLocalDate(dateStr: string): Date {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function getMonthForWeek(week: number): number {
  if (week <= 4) return 1;
  if (week <= 9) return 2;
  if (week <= 13) return 3;
  if (week <= 18) return 4;
  return 5;
}

export function computeSchedule(
  departureDate: string,
  allLessons: Lesson[],
  completedLessonIds: string[],
  today: Date = new Date(),
): ScheduleSnapshot {
  const dep = parseLocalDate(departureDate);
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const msPerDay = 86_400_000;
  const daysUntilDeparture = Math.round((dep.getTime() - now.getTime()) / msPerDay);

  const completedSet = new Set(completedLessonIds);
  const completedCount = allLessons.filter((l) => completedSet.has(l.id)).length;
  const totalCoreLessons = allLessons.length;
  const progressPercent =
    totalCoreLessons > 0 ? Math.min(100, Math.round((completedCount / totalCoreLessons) * 100)) : 0;

  // Before the 150-day window starts -> day 1; during -> 1..150; after departure -> 150
  const rawDayIndex = TOTAL_PREP_DAYS - daysUntilDeparture + 1;
  const currentDayIndex = Math.max(1, Math.min(TOTAL_PREP_DAYS, rawDayIndex));

  const currentWeek = Math.min(TOTAL_WEEKS, Math.max(1, Math.ceil(currentDayIndex / 7)));
  const currentMonth = getMonthForWeek(currentWeek);

  const dayOfWeekInWindow = ((currentDayIndex - 1) % 7) + 1; // 1..7
  const isWeekendReview = dayOfWeekInWindow >= 6 && daysUntilDeparture > 0;

  const fullWeeksPassed = Math.floor((currentDayIndex - 1) / 7);
  const daysIntoCurrentWeek = Math.min(5, dayOfWeekInWindow);
  const expectedLessonsByToday =
    daysUntilDeparture <= 0
      ? totalCoreLessons
      : Math.min(totalCoreLessons, fullWeeksPassed * 5 + daysIntoCurrentWeek);

  const nextIncomplete = allLessons.find((l) => !completedSet.has(l.id)) ?? null;

  let phase: ScheduleSnapshot['phase'] = 'pre-trip';
  if (totalCoreLessons > 0 && completedCount >= totalCoreLessons) {
    phase = 'completed';
  } else if (daysUntilDeparture <= 0) {
    phase = 'in-trip';
  }

  return {
    daysUntilDeparture,
    currentDayIndex,
    currentMonth,
    currentWeek,
    isWeekendReview,
    phase,
    completedCount,
    totalCoreLessons,
    progressPercent,
    expectedLessonsByToday,
    recommendedLesson: nextIncomplete,
  };
}

export function updateStreak(
  currentStreak: number,
  lastStudyDate: string | null,
  todayStr: string = formatLocalDate(new Date()),
): { streak: number; lastStudyDate: string } {
  if (lastStudyDate === todayStr) {
    return { streak: Math.max(1, currentStreak), lastStudyDate: todayStr };
  }
  if (!lastStudyDate) {
    return { streak: 1, lastStudyDate: todayStr };
  }
  const prev = parseLocalDate(lastStudyDate);
  const today = parseLocalDate(todayStr);
  const diffDays = Math.round((today.getTime() - prev.getTime()) / 86_400_000);
  if (diffDays === 1) {
    return { streak: currentStreak + 1, lastStudyDate: todayStr };
  }
  return { streak: 1, lastStudyDate: todayStr };
}
