import { describe, expect, it } from 'vitest';
import {
  dividendOf,
  divisionFactsForTable,
  divisionMastery,
  divisionPool,
  divKey,
  factFamily,
  makeDivisionChoices,
} from './division';
import { pickNextBy } from './leitner';

describe('division facts', () => {
  it('builds ÷n facts for 1..12', () => {
    const facts = divisionFactsForTable(7);
    expect(facts).toHaveLength(12);
    expect(dividendOf(facts[5])).toBe(42);
  });
  it('pool has partners and no duplicate keys', () => {
    const pool = divisionPool(6);
    const keys = pool.map(divKey);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain('d:42/6'); // 42 ÷ 6 = 7
    expect(keys).toContain('d:42/7'); // 42 ÷ 7 = 6
  });
  it('keys never collide with multiplication keys', () => {
    expect(divKey({ divisor: 6, quotient: 7 }).startsWith('d:')).toBe(true);
  });
});

describe('divisionMastery', () => {
  it('counts only ÷n facts at box 3 or higher', () => {
    const p = {
      'd:42/6': { box: 3, seen: 3 },
      'd:42/7': { box: 4, seen: 3 }, // a partner: not part of the ÷6 world
      'd:12/6': { box: 2, seen: 3 },
    };
    expect(divisionMastery(6, p)).toEqual({ mastered: 1, total: 12 });
  });
});

describe('makeDivisionChoices', () => {
  it('always gives 4 unique positive options including the answer', () => {
    for (let d = 1; d <= 12; d++) {
      for (let q = 1; q <= 12; q++) {
        const c = makeDivisionChoices({ divisor: d, quotient: q });
        expect(c).toHaveLength(4);
        expect(new Set(c).size).toBe(4);
        expect(c).toContain(q);
        expect(c.every((n) => n > 0)).toBe(true);
      }
    }
  });
});

describe('factFamily', () => {
  it('gives four sentences for different factors', () => {
    expect(factFamily(6, 7)).toEqual(['6 × 7 = 42', '7 × 6 = 42', '42 ÷ 6 = 7', '42 ÷ 7 = 6']);
  });
  it('gives two sentences when both factors match', () => {
    expect(factFamily(5, 5)).toEqual(['5 × 5 = 25', '25 ÷ 5 = 5']);
  });
});

describe('pickNextBy with division facts', () => {
  it('never repeats the last fact', () => {
    const pool = divisionPool(8);
    for (let i = 0; i < 200; i++) {
      expect(divKey(pickNextBy(pool, {}, 'd:56/8', divKey))).not.toBe('d:56/8');
    }
  });
});
