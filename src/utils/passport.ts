import type { Lesson, MonthMeta } from '../types';
import type { ScheduleSnapshot } from './schedule';

export type StampStatus = 'cleared' | 'in-progress' | 'locked';

export interface MonthStamp {
  month: number;
  label: string;
  title: string;
  done: number;
  total: number;
  percent: number;
  badgeColor: string;
  status: StampStatus;
}

export function computeMonthStamps(
  allLessons: Lesson[],
  completedLessonIds: string[],
  monthMeta: MonthMeta[],
): MonthStamp[] {
  const completedSet = new Set(completedLessonIds);
  return monthMeta.map((meta) => {
    const lessons = allLessons.filter((l) => l.month === meta.month);
    const total = lessons.length || meta.lessonCount;
    const done = lessons.filter((l) => completedSet.has(l.id)).length;
    const percent = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    const status: StampStatus =
      total > 0 && done >= total ? 'cleared' : done > 0 ? 'in-progress' : 'locked';
    return {
      month: meta.month,
      label: `M${meta.month}`,
      title: meta.shortTitle.replace(/^M\d+\s*/, '') || meta.shortTitle,
      done,
      total,
      percent,
      badgeColor: meta.badgeColor,
      status,
    };
  });
}

export function buildPassportShareText(params: {
  destination: string;
  schedule: ScheduleSnapshot;
  streak: number;
  clearedStamps: number;
  totalStamps: number;
  appUrl: string;
}): string {
  const dest = params.destination.trim() || '歐美自由行';
  const headline =
    params.schedule.phase === 'completed'
      ? `🎉 我在《旅聲手札 TripVoice》完成全部 ${params.schedule.totalCoreLessons} 堂「${dest}」行前聽說挑戰！`
      : params.schedule.phase === 'in-trip'
        ? `✈️ 我的「${dest}」旅程進行中！帶上《旅聲手札 TripVoice》邊走邊聽說`
        : `🪪 距離「${dest}」出發還有 ${params.schedule.daysUntilDeparture} 天，我的旅聲護照打卡紀錄：`;

  return [
    headline,
    `• 通關進度：${params.schedule.completedCount} / ${params.schedule.totalCoreLessons} 堂（${params.schedule.progressPercent}%）`,
    `• 護照印章：${params.clearedStamps} / ${params.totalStamps} 枚`,
    `• 連續練習：${params.streak} 天`,
    `一起用免費的旅遊英文學習手札 & 即時翻譯機：${params.appUrl}`,
  ].join('\n');
}
