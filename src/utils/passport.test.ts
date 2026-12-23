import { describe, it, expect } from 'vitest';
import { ALL_LESSONS, MONTH_META } from '../data/curriculum';
import { computeSchedule } from './schedule';
import { buildPassportShareText, computeMonthStamps } from './passport';

describe('passport utils', () => {
  it('computes cleared, in-progress, and locked month stamps accurately', () => {
    const m1Ids = ALL_LESSONS.filter((l) => l.month === 1).map((l) => l.id);
    const m2First = ALL_LESSONS.find((l) => l.month === 2)!.id;
    const stamps = computeMonthStamps(ALL_LESSONS, [...m1Ids, m2First], MONTH_META);

    expect(stamps).toHaveLength(5);
    expect(stamps[0].status).toBe('cleared');
    expect(stamps[0].percent).toBe(100);
    expect(stamps[1].status).toBe('in-progress');
    expect(stamps[1].done).toBe(1);
    expect(stamps[2].status).toBe('locked');
    expect(stamps[3].status).toBe('locked');
    expect(stamps[4].status).toBe('locked');
  });

  it('builds friendly share copy for pre-trip, in-trip, and completed phases', () => {
    const appUrl = 'https://trip-voice.vercel.app/';

    const pre = computeSchedule('2027-04-01', ALL_LESSONS, [ALL_LESSONS[0].id], new Date(2027, 0, 1));
    const preText = buildPassportShareText({
      destination: '英法自由行',
      schedule: pre,
      streak: 5,
      clearedStamps: 0,
      totalStamps: 5,
      appUrl,
    });
    expect(preText).toContain('英法自由行');
    expect(preText).toContain('90 天');
    expect(preText).toContain('1 / 110 堂');
    expect(preText).toContain(appUrl);

    const inTrip = computeSchedule('2026-12-20', ALL_LESSONS, [ALL_LESSONS[0].id], new Date(2026, 11, 23));
    expect(
      buildPassportShareText({
        destination: '日本京都',
        schedule: inTrip,
        streak: 3,
        clearedStamps: 0,
        totalStamps: 5,
        appUrl,
      }),
    ).toContain('旅程進行中');

    const allIds = ALL_LESSONS.map((l) => l.id);
    const done = computeSchedule('2027-04-01', ALL_LESSONS, allIds, new Date(2027, 0, 1));
    expect(
      buildPassportShareText({
        destination: '環遊世界',
        schedule: done,
        streak: 30,
        clearedStamps: 5,
        totalStamps: 5,
        appUrl,
      }),
    ).toContain('完成全部 110 堂');
  });
});
