import { describe, expect, it } from 'vitest';
import { factKey, factsForTable } from './facts';
import { isMastered, makeChoices, pickNext, tableMastery, update } from './leitner';

describe('factKey', () => {
  it('treats 6x7 and 7x6 as one fact', () => {
    expect(factKey(6, 7)).toBe(factKey(7, 6));
  });
});

describe('update', () => {
  it('moves up on correct, caps at box 4', () => {
    let p = {};
    for (let i = 0; i < 10; i++) p = update(p, '6x7', true);
    expect(p).toEqual({ '6x7': { box: 4, seen: 10 } });
  });
  it('drops two boxes on wrong, floors at 0', () => {
    let p = update(update(update({}, 'k', true), 'k', true), 'k', true); // box 3
    p = update(p, 'k', false);
    expect(p['k'].box).toBe(1);
    p = update(p, 'k', false);
    expect(p['k'].box).toBe(0);
  });
  it('does not mutate the input', () => {
    const p = {};
    update(p, 'k', true);
    expect(p).toEqual({});
  });
});

describe('pickNext', () => {
  const facts = factsForTable(7);
  it('never repeats the last fact when others exist', () => {
    for (let i = 0; i < 200; i++) {
      const f = pickNext(facts, {}, '7x3');
      expect(factKey(f.a, f.b)).not.toBe('7x3');
    }
  });
  it('shows weak facts far more than mastered ones', () => {
    const progress = Object.fromEntries(
      facts.map((f) => [factKey(f.a, f.b), { box: factKey(f.a, f.b) === '7x7' ? 0 : 4, seen: 5 }]),
    );
    let weak = 0;
    for (let i = 0; i < 1000; i++) {
      const f = pickNext(facts, progress, null);
      if (factKey(f.a, f.b) === '7x7') weak++;
    }
    expect(weak).toBeGreaterThan(400);
  });
  it('works with a single candidate', () => {
    expect(pickNext([{ a: 2, b: 2 }], {}, '2x2')).toEqual({ a: 2, b: 2 });
  });
});

describe('mastery', () => {
  it('counts facts at box 3 or higher', () => {
    const p = { '1x7': { box: 3, seen: 3 }, '2x7': { box: 2, seen: 3 } };
    expect(isMastered(p, '1x7')).toBe(true);
    expect(tableMastery(7, p)).toEqual({ mastered: 1, total: 12 });
  });
});

describe('makeChoices', () => {
  it('has 4 unique positive options including the answer', () => {
    for (let a = 2; a <= 12; a++) {
      for (let b = 1; b <= 12; b++) {
        const c = makeChoices({ a, b });
        expect(c).toHaveLength(4);
        expect(new Set(c).size).toBe(4);
        expect(c).toContain(a * b);
        expect(c.every((n) => n > 0)).toBe(true);
      }
    }
  });
});
