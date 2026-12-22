import type { Lesson, MonthMeta } from '../../types';
import { MONTH1_LESSONS } from './month1';
import { MONTH2_LESSONS } from './month2';
import { MONTH3_LESSONS } from './month3';
import { MONTH4_LESSONS } from './month4';
import { MONTH5_LESSONS } from './month5';

export const MONTH_META: MonthMeta[] = [
  {
    month: 1,
    title: '第 1 個月｜開耳暖身',
    shortTitle: 'M1 暖身',
    subtitle: '數字時間、禮貌萬用句、問路導航、咖啡輕食與超市寒暄',
    weeksRange: 'W1–W4',
    lessonCount: 20,
    badgeColor: '#0284C7',
  },
  {
    month: 2,
    title: '第 2 個月｜啟程與住宿',
    shortTitle: 'M2 機酒',
    subtitle: '機場報到托運、安檢海關、機上服務、轉機與飯店溝通',
    weeksRange: 'W5–W9',
    lessonCount: 25,
    badgeColor: '#1E3A5F',
  },
  {
    month: 3,
    title: '第 3 個月｜美食與購物',
    shortTitle: 'M3 食購',
    subtitle: '候位訂位、過敏點餐、結帳小費、試穿退稅與景點購票',
    weeksRange: 'W10–W13',
    lessonCount: 20,
    badgeColor: '#D97706',
  },
  {
    month: 4,
    title: '第 4 個月｜交通與急救',
    shortTitle: 'M4 交通急救',
    subtitle: '租車自駕、歐洲火車地鐵、多國口音、誤點遺失與看診藥局',
    weeksRange: 'W14–W18',
    lessonCount: 25,
    badgeColor: '#DC2626',
  },
  {
    month: 5,
    title: '第 5 個月｜實戰總複習',
    shortTitle: 'M5 總演練',
    subtitle: '跨場景串聯、快語速盲聽、歐洲微情境與出發前最終演練',
    weeksRange: 'W19–W22',
    lessonCount: 20,
    badgeColor: '#059669',
  },
];

export const ALL_LESSONS: Lesson[] = [
  ...MONTH1_LESSONS,
  ...MONTH2_LESSONS,
  ...MONTH3_LESSONS,
  ...MONTH4_LESSONS,
  ...MONTH5_LESSONS,
];

export function getLessonById(id: string, customLessons: Lesson[] = []): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id) ?? customLessons.find((l) => l.id === id);
}

export function getLessonsByMonth(month: number): Lesson[] {
  return ALL_LESSONS.filter((l) => l.month === month);
}
