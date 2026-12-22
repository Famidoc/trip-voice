import { describe, it, expect } from 'vitest';
import { computeSchedule, addDays, updateStreak } from './schedule';
import { ALL_LESSONS } from '../data/curriculum';

describe('schedule utility', () => {
  it('computes pre-trip day 1 when departure is 150 days away', () => {
    const today = new Date(2026, 11, 22);
    const dep = addDays(today, 150);
    const snap = computeSchedule(dep, ALL_LESSONS, [], today);

    expect(snap.daysUntilDeparture).toBe(150);
    expect(snap.currentDayIndex).toBe(1);
    expect(snap.currentWeek).toBe(1);
    expect(snap.currentMonth).toBe(1);
    expect(snap.phase).toBe('pre-trip');
    expect(snap.recommendedLesson?.id).toBe('w01-d1');
    expect(snap.progressPercent).toBe(0);
  });

  it('flags weekend review on day 6 and 7 of a prep week', () => {
    const today = new Date(2026, 11, 22);
    const dep = addDays(today, 145); // day 6
    const snap = computeSchedule(dep, ALL_LESSONS, ['w01-d1'], today);
    expect(snap.currentDayIndex).toBe(6);
    expect(snap.isWeekendReview).toBe(true);
    expect(snap.recommendedLesson?.id).toBe('w01-d2');
  });

  it('switches to in-trip when departure date has arrived', () => {
    const today = new Date(2026, 11, 22);
    const snap = computeSchedule('2026-12-22', ALL_LESSONS, ['w01-d1'], today);
    expect(snap.daysUntilDeparture).toBe(0);
    expect(snap.phase).toBe('in-trip');
    expect(snap.currentMonth).toBe(5);
    expect(snap.currentWeek).toBe(22);
  });

  it('switches to completed when all 110 core lessons are finished', () => {
    const today = new Date(2026, 11, 22);
    const allIds = ALL_LESSONS.map((l) => l.id);
    const snap = computeSchedule(addDays(today, 10), ALL_LESSONS, allIds, today);
    expect(snap.phase).toBe('completed');
    expect(snap.progressPercent).toBe(100);
    expect(snap.recommendedLesson).toBeNull();
  });

  it('updates streak consecutively and resets on gap', () => {
    expect(updateStreak(0, null, '2026-12-22')).toEqual({ streak: 1, lastStudyDate: '2026-12-22' });
    expect(updateStreak(3, '2026-12-22', '2026-12-22')).toEqual({ streak: 3, lastStudyDate: '2026-12-22' });
    expect(updateStreak(3, '2026-12-21', '2026-12-22')).toEqual({ streak: 4, lastStudyDate: '2026-12-22' });
    expect(updateStreak(5, '2026-12-19', '2026-12-22')).toEqual({ streak: 1, lastStudyDate: '2026-12-22' });
  });
});
