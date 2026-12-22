import { describe, it, expect } from 'vitest';
import { ALL_LESSONS, MONTH_META } from './index';
import { EMERGENCY_CARDS } from '../emergencyCards';

describe('110-lesson curriculum integrity', () => {
  it('contains exactly 110 unique lessons matching MONTH_META counts', () => {
    expect(ALL_LESSONS.length).toBe(110);
    const ids = new Set(ALL_LESSONS.map((l) => l.id));
    expect(ids.size).toBe(110);

    const orders = ALL_LESSONS.map((l) => l.order);
    expect(orders).toEqual(Array.from({ length: 110 }, (_, i) => i + 1));

    const metaTotal = MONTH_META.reduce((acc, m) => acc + m.lessonCount, 0);
    expect(metaTotal).toBe(110);
    for (const meta of MONTH_META) {
      const count = ALL_LESSONS.filter((l) => l.month === meta.month).length;
      expect(count).toBe(meta.lessonCount);
    }
  });

  it('ensures every lesson has >=3 complete phrases, >=4 dialogue turns, and roleplay scenario', () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.title.trim().length, lesson.id).toBeGreaterThan(0);
      expect(lesson.phrases.length, lesson.id).toBeGreaterThanOrEqual(3);
      for (const p of lesson.phrases) {
        expect(p.en.trim().length, `${lesson.id}/${p.id}`).toBeGreaterThan(4);
        expect(p.zh.trim().length, `${lesson.id}/${p.id}`).toBeGreaterThan(1);
        expect(p.linkingNote.trim().length, `${lesson.id}/${p.id}`).toBeGreaterThan(4);
      }
      expect(lesson.dialogue.length, lesson.id).toBeGreaterThanOrEqual(4);
      expect(lesson.roleplay.openingEn.trim().length, lesson.id).toBeGreaterThan(4);
      expect(lesson.roleplay.goalZh.trim().length, lesson.id).toBeGreaterThan(4);
    }
  });

  it('contains 24 unique offline emergency cards', () => {
    expect(EMERGENCY_CARDS.length).toBe(24);
    expect(new Set(EMERGENCY_CARDS.map((c) => c.id)).size).toBe(24);
  });
});
