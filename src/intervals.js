export const INT_m2 = 1;
export const INT_M2 = 2;
export const INT_a2 = 3;
export const INT_m3 = 3;
export const INT_M3 = 4;
export const INT_4 = 5;
export const INT_a4 = 6;
export const INT_5 = 7;
export const INT_a5 = 8;
export const INT_m6 = 8;
export const INT_M6 = 9;
export const INT_m7 = 10;
export const INT_M7 = 11;
export const INT_8 = 12;

export const INT_m9 = 13;
export const INT_M9 = 14;
export const INT_a9 = 15;
export const INT_m10 = 15;
export const INT_M10 = 16;
export const INT_11 = 17;
export const INT_a11 = 18;
export const INT_12 = 19;
export const INT_a12 = 20;
export const INT_m13 = 20;
export const INT_M13 = 21;
export const INT_m14 = 22;
export const INT_M14 = 23;

export function isUnison(interval) {
  return interval % 12 === 0;
}

export function isMinor3rd(interval) {
  return interval % 12 === INT_m3;
}

export function isMajor3rd(interval) {
  return interval % 12 === INT_M3;
}

export function is3rd(interval) {
  return isMinor3rd(interval) || isMajor3rd(interval);
}

export function is5th(interval) {
  return interval % 12 === INT_5;
}

export function isMinor7th(interval) {
  return interval % 12 === INT_m7;
}

export function isMajor7th(interval) {
  return interval % 12 === INT_M7;
}

export function is7th(interval) {
  return isMinor7th(interval) || isMajor7th(interval);
}

// ============== BITFIELD UTILITIES ==============
// Represent pitch class sets as 12-bit integers for O(1) operations
// Bit 0 = C, Bit 1 = C#, ..., Bit 11 = B

/**
 * Convert an array of intervals/pitch classes to a 12-bit bitmask
 * @param {number[]} intervals - Array of intervals (0-23, will be mod 12)
 * @returns {number} 12-bit bitmask
 */
export function toBitfield(intervals) {
  let bits = 0;
  for (let i = 0; i < intervals.length; i++) {
    bits |= (1 << (intervals[i] % 12));
  }
  return bits;
}

/**
 * Convert an array of intervals to a 24-bit bitmask (preserves octave info)
 * @param {number[]} intervals - Array of intervals (0-23)
 * @returns {number} 24-bit bitmask
 */
export function toBitfield24(intervals) {
  let bits = 0;
  for (let i = 0; i < intervals.length; i++) {
    bits |= (1 << (intervals[i] % 24));
  }
  return bits;
}

/**
 * Check if bitfield contains all intervals in template
 * @param {number} bits - Bitfield to check
 * @param {number} templateBits - Template bitfield
 * @returns {boolean}
 */
export function bitsContain(bits, templateBits) {
  return (bits & templateBits) === templateBits;
}

/**
 * Check if bitfield has a specific interval
 * @param {number} bits - Bitfield
 * @param {number} interval - Interval to check (0-11 or 0-23)
 * @returns {boolean}
 */
export function bitsHas(bits, interval) {
  return (bits & (1 << interval)) !== 0;
}

/**
 * Count number of set bits (intervals present)
 * @param {number} bits - Bitfield
 * @returns {number}
 */
export function bitsCount(bits) {
  let count = 0;
  while (bits) {
    count += bits & 1;
    bits >>>= 1;
  }
  return count;
}

/**
 * Get difference of two bitfields (bits1 - bits2)
 * @param {number} bits1
 * @param {number} bits2
 * @returns {number}
 */
export function bitsDifference(bits1, bits2) {
  return bits1 & ~bits2;
}

/**
 * Convert bitfield back to array of intervals
 * @param {number} bits - Bitfield
 * @param {number} maxBit - Maximum bit to check (12 or 24)
 * @returns {number[]}
 */
export function bitsToArray(bits, maxBit = 12) {
  const result = [];
  for (let i = 0; i < maxBit; i++) {
    if (bits & (1 << i)) {
      result.push(i);
    }
  }
  return result;
}

// Pre-computed bitfields for common interval checks
export const BIT_m3 = 1 << INT_m3;
export const BIT_M3 = 1 << INT_M3;
export const BIT_5 = 1 << INT_5;
export const BIT_m7 = 1 << INT_m7;
export const BIT_M7 = 1 << INT_M7;
export const BIT_a5 = 1 << INT_a5;
export const BIT_a4 = 1 << INT_a4;

// Common chord template bitfields (mod 12)
export const BITS_MAJOR_TRIAD = BIT_M3 | BIT_5;           // M3 + P5
export const BITS_MINOR_TRIAD = BIT_m3 | BIT_5;           // m3 + P5
export const BITS_DIM_TRIAD = BIT_m3 | BIT_a4;            // m3 + d5
export const BITS_AUG_TRIAD = BIT_M3 | BIT_a5;            // M3 + a5
export const BITS_DOM7 = BIT_M3 | BIT_5 | BIT_m7;         // M3 + P5 + m7
export const BITS_MAJ7 = BIT_M3 | BIT_5 | BIT_M7;         // M3 + P5 + M7
export const BITS_MIN7 = BIT_m3 | BIT_5 | BIT_m7;         // m3 + P5 + m7

