/**
 * Возвращает минимальное из двух чисел
 *
 * @param {bigint} a 
 * @param {bigint} b 
 * 
 * @returns {bigint} Минимальное число из a и b
 */
const min = (a, b) => (a < b ? a : b);

/**
 * Вычисляет наибольший общий делитель(GCD) двух чисел через алгоритм Евклида
 *
 * @param {bigint} a 
 * @param {bigint} b 
 *
 * @returns {bigint} GCD чисел a и b
 */
export const gcd = (a, b) => {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }

  return a;
};

/**
 * Проверяет, достижимо ли число "c", начиная с "a" и "b", выполняя операции:
 *  a += b или b += a
 * 
 * @param {bigint} a 
 * @param {bigint} b 
 * @param {bigint} c 
 *
 * @returns {boolean} true если "c" достижимо, иначе false
 */
export const solve = (a, b, c) => {
  if (c < min(a, b)) return false;

  if (c % gcd(a, b) !== 0n) return false;

  return true;
};
