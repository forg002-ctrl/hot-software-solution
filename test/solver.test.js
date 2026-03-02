import { solve, gcd } from '../src/solver.js';

describe('gcd', () => {
  test('взаимно простые числа', () => {
    expect(gcd(3n, 5n)).toBe(1n);
    expect(gcd(7n, 11n)).toBe(1n);
  });

  test('числа с общим делителем', () => {
    expect(gcd(6n, 9n)).toBe(3n);
    expect(gcd(48n, 18n)).toBe(6n);
  });
});

describe('solve', () => {
  test('(3, 5) -> 11: YES', () => {
    expect(solve(3n, 5n, 11n)).toBe(true);
  });

  test('(5, 7) -> 35: YES', () => {
    expect(solve(5n, 7n, 35n)).toBe(true);
  });

  test('(2, 3) -> 999999999999: YES', () => {
    expect(solve(2n, 3n, 999999999999n)).toBe(true);
  });

  test('(6, 9) -> 10: NO (не делится на gcd)', () => {
    expect(solve(6n, 9n, 10n)).toBe(false);
  });

  test('(10, 15) -> 7: NO (меньше min)', () => {
    expect(solve(10n, 15n, 7n)).toBe(false);
  });

  test('(2, 4) -> 10: YES', () => {
    expect(solve(2n, 4n, 10n)).toBe(true);
  });

  test('(2, 4) -> 11: NO', () => {
    expect(solve(2n, 4n, 11n)).toBe(false);
  });

  test('(7, 5) -> 12: YES (a > b для покрытия всех веток)', () => {
    expect(solve(7n, 5n, 12n)).toBe(true);
  });
});
