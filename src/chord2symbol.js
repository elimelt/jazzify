import * as INT from './intervals.js';
import { PITCH_NUM_TO_NAME } from './pitchNames.js';
import * as CHORD from './chordSymbols.js';

// ============== OPTIMIZED HELPER FUNCTIONS ==============

/**
 * Convert chroma24 array to a Set for O(1) membership checks
 * @param {number[]} chroma24
 * @returns {Set<number>}
 */
function toSet(arr) {
  return new Set(arr);
}

/**
 * Convert chroma24 array to 24-bit bitfield for fast template matching
 * Uses bits 0-23 where bit i is set if interval i is present
 * @param {number[]} chroma24
 * @returns {number}
 */
function toBits24(chroma24) {
  let bits = 0;
  for (let i = 0; i < chroma24.length; i++) {
    bits |= (1 << chroma24[i]);
  }
  return bits;
}

/**
 * Convert chroma12 array to 12-bit bitfield
 * @param {number[]} chroma12
 * @returns {number}
 */
function toBits12(chroma12) {
  let bits = 0;
  for (let i = 0; i < chroma12.length; i++) {
    bits |= (1 << (chroma12[i] % 12));
  }
  return bits;
}

/**
 * Check if bits contain all template bits - O(1)
 * @param {number} bits
 * @param {number} templateBits
 * @returns {boolean}
 */
function bitsContain(bits, templateBits) {
  return (bits & templateBits) === templateBits;
}

/**
 * Check if a bit is set - O(1)
 * @param {number} bits
 * @param {number} interval
 * @returns {boolean}
 */
function bitsHas(bits, interval) {
  return (bits & (1 << interval)) !== 0;
}

// Pre-computed template bitfields for fast matching (12-bit)
const BITS_MAJOR_TRIAD = (1 << INT.INT_M3) | (1 << INT.INT_5);
const BITS_MINOR_TRIAD = (1 << INT.INT_m3) | (1 << INT.INT_5);
const BITS_DIM_TRIAD = (1 << INT.INT_m3) | (1 << INT.INT_a4);
const BITS_AUG_TRIAD = (1 << INT.INT_M3) | (1 << INT.INT_a5);
const BITS_DOM7 = (1 << INT.INT_M3) | (1 << INT.INT_5) | (1 << INT.INT_m7);
const BITS_MAJ7 = (1 << INT.INT_M3) | (1 << INT.INT_5) | (1 << INT.INT_M7);
const BITS_MIN7 = (1 << INT.INT_m3) | (1 << INT.INT_5) | (1 << INT.INT_m7);
const BITS_HALFDIM7 = (1 << INT.INT_m3) | (1 << INT.INT_a4) | (1 << INT.INT_m7);

// Bit masks for quick exclusion checks
const BIT_m3 = 1 << INT.INT_m3;
const BIT_M3 = 1 << INT.INT_M3;
const BIT_m7 = 1 << INT.INT_m7;
const BIT_M7 = 1 << INT.INT_M7;
const BIT_5 = 1 << INT.INT_5;
const BIT_a5 = 1 << INT.INT_a5;

export function getBassChroma24(chordNotes) {
  if (chordNotes.length === 0) {
    return { bass: -1, chroma24: [] };
  }
  if (chordNotes.length === 1) {
    return { bass: chordNotes[0], chroma24: [] };
  }

  const sortedNotes = [...chordNotes].sort((a, b) => a - b);
  const bassNote = sortedNotes[0];

  const chroma24 = [];
  for (const note of sortedNotes.slice(1)) {
    let interval = note - bassNote;
    if (interval <= 0) continue;

    let intervalChroma;
    if (interval < 24) {
      intervalChroma = interval;
    } else {
      intervalChroma = (interval % 12) + 12;
    }

    if (!chroma24.includes(intervalChroma)) {
      chroma24.push(intervalChroma);
    }
  }

  return { bass: bassNote, chroma24: rectifyChroma24(chroma24) };
}

const DEFAULT_REDUCE = [INT.INT_m3, INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_M7];

export function rectifyChroma24(chroma24, reduces = DEFAULT_REDUCE, reserves = [], removes = []) {
  if (chroma24.length === 0) return chroma24;

  const newChroma24 = [];
  for (const interval of chroma24) {
    const chroma = interval % 12;

    if (INT.isUnison(interval) || removes.includes(interval)) {
      continue;
    } else if (reserves.includes(interval)) {
      newChroma24.push(interval % 24);
    } else if (interval <= 12) {
      if (!newChroma24.includes(chroma)) {
        newChroma24.push(chroma);
      }
    } else if (INT.is3rd(interval) || INT.is5th(interval) || INT.is7th(interval) || reduces.includes(interval)) {
      newChroma24.push(chroma);
    } else if (interval > 12) {
      if (!newChroma24.includes(chroma)) {
        newChroma24.push(interval % 24);
      }
    }
  }

  // Remove duplicates and sort
  return [...new Set(newChroma24)].sort((a, b) => a - b);
}

export function chroma24To12(chroma24) {
  const chroma12 = [];
  const isOctave = [];

  for (const interval of chroma24) {
    const chroma = interval % 12;
    if (!chroma12.includes(chroma)) {
      chroma12.push(chroma);
      isOctave.push(interval >= 12 ? 1 : 0);
    }
  }

  // Sort together based on chroma12
  const indices = chroma12.map((_, i) => i).sort((a, b) => chroma12[a] - chroma12[b]);
  return {
    chroma12: indices.map(i => chroma12[i]),
    isOctave: indices.map(i => isOctave[i])
  };
}

/**
 * Set difference of chroma24_1 - chroma24_2, order preserved.
 * Optimized with Set for O(n) instead of O(n*m)
 * @param {number[]} chroma24_1
 * @param {number[]} chroma24_2
 * @returns {number[]}
 */
export function chroma24Difference(chroma24_1, chroma24_2) {
  const set2 = new Set(chroma24_2);
  return chroma24_1.filter(i => !set2.has(i));
}

/**
 * Check if chroma24_1 contains all elements of chroma24_2.
 * Optimized with Set for O(n) instead of O(n*m)
 * @param {number[]} chroma24_1
 * @param {number[]} chroma24_2
 * @returns {boolean}
 */
export function chroma24Contains(chroma24_1, chroma24_2) {
  const set1 = new Set(chroma24_1);
  return chroma24_2.every(item => set1.has(item));
}

/**
 * Fast bitfield-based containment check - O(1)
 * @param {number} bits1 - Bitfield of first chroma
 * @param {number} bits2 - Bitfield of template to check
 * @returns {boolean}
 */
export function chroma24ContainsBits(bits1, bits2) {
  return (bits1 & bits2) === bits2;
}

export function invert(bassNote, chroma24) {
  if (chroma24.length === 0) return { bass: bassNote, chroma24: [] };
  if (chroma24.length === 1) return { bass: bassNote, chroma24: [...chroma24] };

  const firstInterval = chroma24[0];
  const newChroma24 = chroma24.slice(1).map(interval => interval - firstInterval);
  let topInterval = 12 - firstInterval;
  if (topInterval < newChroma24[newChroma24.length - 1]) {
    topInterval += 12;
  }
  newChroma24.push(topInterval);

  let bassDiff = firstInterval % 12;
  if (bassDiff > 5) bassDiff -= 12;
  const newBass = bassNote + bassDiff;

  return { bass: newBass, chroma24: newChroma24 };
}

export function invInvert(bassNote, chroma24) {
  if (chroma24.length === 0) return { bass: bassNote, chroma24: [] };
  if (chroma24.length === 1) return { bass: bassNote, chroma24: [...chroma24] };

  const lastInterval = chroma24[chroma24.length - 1];
  let topInterval;
  if (lastInterval < 12) {
    topInterval = 12 - lastInterval;
  } else {
    topInterval = 24 - lastInterval;
  }

  const newChroma24 = [0, ...chroma24.slice(0, -1)].map(interval => interval + topInterval);

  let bassDiff = lastInterval % 12;
  if (bassDiff > 5) bassDiff -= 12;
  const newBass = bassNote + bassDiff;

  return { bass: newBass, chroma24: newChroma24 };
}

export function invertNoChroma24(noteList, timeInversion = 1) {
  function invertInnerLoop(notes) {
    if (notes.length <= 1) return notes;
    const sorted = [...notes].sort((a, b) => a - b);
    const newNotes = sorted.slice(1);
    const prevTop = sorted[sorted.length - 1];
    let newTop = sorted[0];
    while (newTop <= prevTop) {
      newTop += 12;
    }
    newNotes.push(newTop);
    return newNotes;
  }

  let result = [...noteList];
  for (let i = 0; i < timeInversion; i++) {
    result = invertInnerLoop(result);
  }
  return result;
}

export function invInvertNoChroma24(noteList, timeInversion = 1) {
  function invInvertInnerLoop(notes) {
    if (notes.length <= 1) return notes;
    const sorted = [...notes].sort((a, b) => a - b);
    const newNotes = sorted.slice(0, -1);
    const prevBass = sorted[0];
    let newBass = sorted[sorted.length - 1];
    while (newBass >= prevBass) {
      newBass -= 12;
    }
    return [newBass, ...newNotes];
  }

  let result = [...noteList];
  for (let i = 0; i < timeInversion; i++) {
    result = invInvertInnerLoop(result);
  }
  return result;
}

export function removeBass(bassNote, chroma24) {
  if (chroma24.length <= 1) return { bass: bassNote, chroma24: [] };
  const firstInterval = chroma24[0];
  const newChroma24 = chroma24.slice(1).map(interval => interval - firstInterval);
  const newBassNote = bassNote + firstInterval;
  return { bass: newBassNote, chroma24: newChroma24 };
}

export const IMP_HIGH = 3;
export const IMP_MID = 2;
export const IMP_LOW = 1;
export const IMP_NA = 0;

function getExtraNotesChroma12(template, chroma12, chroma12IsOctave) {
  const extraNotes = [];
  for (let i = 0; i < chroma12.length; i++) {
    const note = chroma12[i];
    const isOctave = chroma12IsOctave[i];
    if (!template.includes(note)) {
      extraNotes.push(note + isOctave * 12);
    }
  }
  return extraNotes;
}

function createExtensionStringFromNotes(extraNotes, exts = CHORD.INT2EXT) {
  let extString = '';
  for (const remaining of extraNotes) {
    if (exts[remaining]) {
      extString += exts[remaining];
    }
  }
  return extString;
}

function createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, exts = CHORD.INT2EXT) {
  let extraNotes = [];
  if (chroma24Contains(chroma12, template)) {
    extraNotes = getExtraNotesChroma12(template, chroma12, chroma12IsOctave);
  }
  return createExtensionStringFromNotes(extraNotes, exts);
}

function defaultChroma12(chroma24, chroma12, chroma12IsOctave) {
  if (chroma12 === null || chroma12 === undefined) {
    chroma12 = chroma24;
  }
  if (chroma12IsOctave === null || chroma12IsOctave === undefined) {
    chroma12IsOctave = new Array(chroma12.length).fill(0);
  }
  return { chroma12, chroma12IsOctave };
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function arrayInList(arr, list) {
  return list.some(item => arraysEqual(arr, item));
}

const MAJOR_TRIAD_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_5]];
const MAJOR_SECOND_TEMPLATES_CHROMA12 = [[INT.INT_M2, INT.INT_M3, INT.INT_5]];
const MAJOR_FLAT5_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_a4]];
const MAJOR_SHARP4_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_a4, INT.INT_5]];
const MAJOR_FOURTH_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_4]];
const MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M3, INT.INT_5, INT.INT_M7], [INT.INT_M3, INT.INT_M7], [INT.INT_5, INT.INT_M7]
];
const MAJOR_SIXTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M3, INT.INT_5, INT.INT_M6], [INT.INT_M3, INT.INT_M6]
];
const MAJOR_67_TEMPLATES = [
  [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_M7], [INT.INT_M3, INT.INT_M6, INT.INT_M7],
  [INT.INT_5, INT.INT_M6, INT.INT_M7], [INT.INT_M6, INT.INT_M7]
];
const MAJOR_69_TEMPLATES_CHROMA12 = [
  [INT.INT_M2, INT.INT_M3, INT.INT_5, INT.INT_M6], [INT.INT_M2, INT.INT_M3, INT.INT_M6],
  [INT.INT_M2, INT.INT_5, INT.INT_M6], [INT.INT_M2, INT.INT_M6]
];

const MINOR_TRIAD_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_5]];
const MINOR_SECOND_TEMPLATES_CHROMA12 = [[INT.INT_M2, INT.INT_m3]];
const MINOR_FOURTH_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_4]];
const MINOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_m3, INT.INT_5, INT.INT_m7], [INT.INT_m3, INT.INT_m7]
];
const MINOR_SEVENTH_SIXTH_TEMPLATES_CHROMA12 = [
  [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_m7], [INT.INT_m3, INT.INT_M6, INT.INT_m7],
  [INT.INT_5, INT.INT_M6, INT.INT_m7]
];
const MINOR_MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_m3, INT.INT_5, INT.INT_M7], [INT.INT_m3, INT.INT_M7]
];
const MINOR_SIXTH_MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7], [INT.INT_m3, INT.INT_M6, INT.INT_M7]
];
const MINOR_SIXTH_TEMPLATES_CHROMA12 = [
  [INT.INT_m3, INT.INT_5, INT.INT_M6], [INT.INT_m3, INT.INT_M6]
];
const MINOR_69_TEMPLATES = [
  [INT.INT_M2, INT.INT_m3, INT.INT_5, INT.INT_M6], [INT.INT_M2, INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M9],
  [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M9], [INT.INT_m3, INT.INT_M6, INT.INT_M9],
  [INT.INT_m3, INT.INT_M6, INT.INT_M9, INT.INT_12], [INT.INT_M6, INT.INT_M9]
];

const DOM_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M3, INT.INT_5, INT.INT_m7], [INT.INT_M3, INT.INT_m7]
];
const DOM_SEVENTH_AUG5_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_a5, INT.INT_m7]];
const DOM_SEVENTH_FLAT5_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_a4, INT.INT_m7]];
const DOM_SEVENTH_FLAT_NINTH_TEMPLATES = [
  [INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_m9], [INT.INT_M3, INT.INT_m7, INT.INT_m9],
  [INT.INT_m7, INT.INT_m9], [INT.INT_M3, INT.INT_m9]
];

const SUS_TEMPLATES_CHROMA12 = [
  [INT.INT_4, INT.INT_5], [INT.INT_M2, INT.INT_4], [INT.INT_M2, INT.INT_4, INT.INT_5]
];
const SUS2_TEMPLATES_CHROMA12 = [[INT.INT_M2, INT.INT_5]];
const SUS_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M2, INT.INT_4, INT.INT_5, INT.INT_m7], [INT.INT_M2, INT.INT_4, INT.INT_m7],
  [INT.INT_4, INT.INT_5, INT.INT_m7], [INT.INT_4, INT.INT_m7], [INT.INT_5, INT.INT_m7]
];
const SUS_MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M2, INT.INT_4, INT.INT_5, INT.INT_M7], [INT.INT_M2, INT.INT_4, INT.INT_M7],
  [INT.INT_4, INT.INT_5, INT.INT_M7], [INT.INT_4, INT.INT_M7], [INT.INT_5, INT.INT_M7]
];

const AUG_TRIAD_TEMPLATES_CHROMA12 = [[INT.INT_M3, INT.INT_a5]];
const AUG_MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [
  [INT.INT_M3, INT.INT_a5, INT.INT_M7], [INT.INT_a5, INT.INT_M7]
];

const DIM_TRIAD_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_a4]];
const DIM_SEVENTH_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_a4, INT.INT_M6]];
const HALFDIM_SEVENTH_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_a4, INT.INT_m7]];
const DIM_MAJOR_SEVENTH_TEMPLATES_CHROMA12 = [[INT.INT_m3, INT.INT_a4, INT.INT_M7]];

function isIntervals(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (chroma12.length === 0) {
    return [CHORD.INT2NAME[0], IMP_HIGH];
  }
  if (chroma12.length === 1) {
    const interval = chroma12[0] % 12;
    if (CHORD.INT2NAME[interval]) {
      return [CHORD.INT2NAME[interval], IMP_HIGH];
    }
  }
  return false;
}

function isMajorBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if minor 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_m3) return false;
  } else if (chroma24.includes(INT.INT_m3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, MAJOR_TRIAD_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR, IMP_HIGH];
  } else if (arrayInList(chroma12, MAJOR_SECOND_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR_2, IMP_HIGH];
  } else if (arrayInList(chroma12, MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR_7, IMP_HIGH];
  } else if (arrayInList(chroma12, MAJOR_SIXTH_TEMPLATES_CHROMA12) && !inverted) {
    return [CHORD.MAJOR_6, IMP_HIGH];
  } else if (arrayInList(chroma12, MAJOR_69_TEMPLATES_CHROMA12) && !inverted) {
    return [CHORD.MAJOR_69, IMP_HIGH];
  }
  return false;
}

function isMajorLessBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if minor 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_m3) return false;
  } else if (chroma24.includes(INT.INT_m3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, MAJOR_FLAT5_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR_b5, IMP_MID];
  } else if (arrayInList(chroma12, MAJOR_SHARP4_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR_a4, IMP_MID];
  } else if (arrayInList(chroma12, MAJOR_FOURTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MAJOR_4, IMP_MID];
  } else if (arrayInList(chroma24, MAJOR_67_TEMPLATES) && !inverted) {
    return [CHORD.MAJOR_67, IMP_MID];
  }
  return false;
}

function isMinorBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if major 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_M3) return false;
  } else if (chroma24.includes(INT.INT_M3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, MINOR_TRIAD_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR, IMP_HIGH];
  } else if (arrayInList(chroma12, MINOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_7, IMP_HIGH];
  } else if (arrayInList(chroma12, MINOR_MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_M7, IMP_HIGH];
  } else if (arrayInList(chroma12, MINOR_SIXTH_TEMPLATES_CHROMA12) && !inverted) {
    return [CHORD.MINOR_6, IMP_HIGH];
  } else if (arrayInList(chroma24, MINOR_69_TEMPLATES) && !inverted) {
    return [CHORD.MINOR_69, IMP_HIGH];
  }
  if (arrayInList(chroma12, MINOR_SECOND_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_2, IMP_HIGH];
  }
  return false;
}

function isMinorLessBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if major 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_M3) return false;
  } else if (chroma24.includes(INT.INT_M3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, MINOR_FOURTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_4, IMP_MID];
  } else if (arrayInList(chroma12, MINOR_SEVENTH_SIXTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_67, IMP_MID];
  } else if (arrayInList(chroma12, MINOR_SIXTH_MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.MINOR_6_M7, IMP_LOW];
  }
  return false;
}

function isDominantBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if minor 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_m3) return false;
  } else if (chroma24.includes(INT.INT_m3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;
  if (arrayInList(chroma12, DOM_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.DOM_7, IMP_HIGH];
  }
  return false;
}

function isDominantLessBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if minor 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_m3) return false;
  } else if (chroma24.includes(INT.INT_m3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;
  if (arrayInList(chroma12, DOM_SEVENTH_AUG5_TEMPLATES_CHROMA12)) {
    return [CHORD.DOM_7_a5, IMP_MID];
  } else if (arrayInList(chroma12, DOM_SEVENTH_FLAT5_TEMPLATES_CHROMA12)) {
    return [CHORD.DOM_7_b5, IMP_MID];
  } else if (arrayInList(chroma24, DOM_SEVENTH_FLAT_NINTH_TEMPLATES)) {
    return [CHORD.DOM_7b9, IMP_MID];
  }
  return false;
}

function isSusBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if any 3rd is present
  if (bits12 !== null) {
    if ((bits12 & BIT_m3) || (bits12 & BIT_M3)) return false;
  } else if (chroma24.includes(INT.INT_m3) || chroma24.includes(INT.INT_M3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, SUS_TEMPLATES_CHROMA12)) {
    return [CHORD.SUS, IMP_MID];
  } else if (arrayInList(chroma12, SUS2_TEMPLATES_CHROMA12)) {
    return [CHORD.SUS_2, IMP_MID];
  } else if (arrayInList(chroma12, SUS_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.SUS_7, IMP_MID];
  } else if (arrayInList(chroma12, SUS_MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.SUS_M7, IMP_MID];
  }
  return false;
}

function isAugBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if minor 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_m3) return false;
  } else if (chroma24.includes(INT.INT_m3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, AUG_TRIAD_TEMPLATES_CHROMA12)) {
    return [CHORD.AUG, IMP_HIGH];
  } else if (arrayInList(chroma12, AUG_MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.AUG_M7, IMP_HIGH];
  }
  return false;
}

function isDimBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if major 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_M3) return false;
  } else if (chroma24.includes(INT.INT_M3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;

  if (arrayInList(chroma12, DIM_TRIAD_TEMPLATES_CHROMA12)) {
    return [CHORD.DIM, IMP_HIGH];
  } else if (arrayInList(chroma12, DIM_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.DIM_7, IMP_HIGH];
  } else if (arrayInList(chroma12, HALFDIM_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.HALFDIM_7, IMP_HIGH];
  }
  return false;
}

function isDimLessBasics(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield check: skip if major 3rd is present
  if (bits12 !== null) {
    if (bits12 & BIT_M3) return false;
  } else if (chroma24.includes(INT.INT_M3)) {
    return false;
  }

  const dc = defaultChroma12(chroma24, chroma12, chroma12IsOctave);
  chroma12 = dc.chroma12;
  if (arrayInList(chroma12, DIM_MAJOR_SEVENTH_TEMPLATES_CHROMA12)) {
    return [CHORD.DIM_M7, IMP_MID];
  }
  return false;
}

function parseExtraNotesSharp11(chroma24, templateCore, extAll, extNoSharp11, maxExtraExt = 1, collisions = [INT.INT_11, INT.INT_a11]) {
  const remainingIntervals = chroma24Difference(chroma24, templateCore);
  let extRemoved;

  if (!(remainingIntervals.includes(collisions[0]) && remainingIntervals.includes(collisions[1]))) {
    extRemoved = chroma24Difference(remainingIntervals, extAll);
  } else {
    extRemoved = chroma24Difference(remainingIntervals, extNoSharp11);
  }

  let extComponents;
  if (extRemoved.length <= maxExtraExt) {
    extComponents = chroma24Difference(remainingIntervals, extRemoved);
  } else {
    extRemoved = [];
    extComponents = [...remainingIntervals];
  }
  return { remainingIntervals, extRemoved, extComponents };
}

function parseExtraNotes(chroma24, templateCore, extAll, maxExtraExt = 1) {
  const remainingIntervals = chroma24Difference(chroma24, templateCore);
  let extRemoved = chroma24Difference(remainingIntervals, extAll);
  let extComponents;

  if (extRemoved.length <= maxExtraExt) {
    extComponents = chroma24Difference(remainingIntervals, extRemoved);
  } else {
    extRemoved = [];
    extComponents = [...remainingIntervals];
  }
  return { remainingIntervals, extRemoved, extComponents };
}

const ALT_CORE_TEMPLATES = [
  [INT.INT_M3, INT.INT_m7], [INT.INT_M3], [INT.INT_m7]
];
const ALT_EXT_TEMPLATES = [
  [INT.INT_a2, INT.INT_a4, INT.INT_a5, INT.INT_m9],
  [INT.INT_a2, INT.INT_a4, INT.INT_a5], [INT.INT_a2, INT.INT_a4, INT.INT_m9],
  [INT.INT_a2, INT.INT_a5, INT.INT_m9], [INT.INT_a4, INT.INT_a5, INT.INT_m9],
  [INT.INT_a2, INT.INT_a4], [INT.INT_a2, INT.INT_a5], [INT.INT_a2, INT.INT_a9],
  [INT.INT_a4, INT.INT_a5], [INT.INT_a4, INT.INT_m9], [INT.INT_a5, INT.INT_m9],
  [INT.INT_a2]
];
const ALT_EXT_ALL = [INT.INT_a2, INT.INT_a4, INT.INT_a5, INT.INT_m9];
const ALT_REDUCES = [INT.INT_a9, INT.INT_a11, INT.INT_a12];
const ALT_REMOVES = [INT.INT_5];

function isAlt(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  const chroma24Alt = rectifyChroma24(chroma24, ALT_REDUCES, [], ALT_REMOVES);
  const isDimBool = !!isDimBasics(chroma24, chroma12, chroma12IsOctave, inverted, bits12);
  const isMinBool = !!isMinorBasics(chroma24, chroma12, chroma12IsOctave, inverted, bits12);

  if (!inverted && !isDimBool && !isMinBool) {
    for (const templateCore of ALT_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Alt, templateCore)) {
        const { remainingIntervals, extRemoved } = parseExtraNotes(
          chroma24Alt, templateCore, ALT_EXT_ALL, 2
        );
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_ALT);
        const importance = IMP_MID - extRemoved.length;
        if (arrayInList(remainingIntervals, ALT_EXT_TEMPLATES)) {
          return [CHORD.ALT + extraExtString, importance];
        }
      }
    }
  }
  return false;
}

function isTriadExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  if (chroma12 === null) {
    const dc = chroma24To12(chroma24);
    chroma12 = dc.chroma12;
    chroma12IsOctave = dc.isOctave;
  }

  if (chroma12.length === 3) {
    for (const template of MAJOR_TRIAD_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MAJ);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.MAJOR + extString, IMP_MID];
      }
    }

    for (const template of MINOR_TRIAD_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MIN);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.MINOR + extString, IMP_MID];
      }
    }

    for (const template of AUG_TRIAD_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_AUG);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.AUG + extString, IMP_MID];
      }
    }

    for (const template of SUS2_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_SUS);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.SUS_2 + extString, IMP_MID];
      }
    }

    for (const template of MAJOR_FLAT5_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MAJ_a4);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.MAJOR_a4 + extString, IMP_MID];
      }
    }

    for (const template of MINOR_FOURTH_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MIN_4);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.MINOR_4 + extString, IMP_MID];
      }
    }
  }

  if (chroma12.length === 4) {
    for (const template of MAJOR_SHARP4_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MAJ_a4);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible) {
        return [CHORD.MAJOR_a4 + extString, IMP_MID];
      }
    }
  }

  if (chroma12.length >= 3) {
    for (const template of DIM_TRIAD_TEMPLATES_CHROMA12) {
      const extString = createExtraNoteExtensionChroma12(template, chroma12, chroma12IsOctave, CHORD.INT2EXT_MAJ_a4);
      const sensible = !(extString.length > 0 && inverted);
      if (extString.length > 0 && sensible && !chroma12.includes(INT.INT_m7) && !chroma12.includes(INT.INT_M7)) {
        return [CHORD.DIM + extString, IMP_MID];
      }
    }
  }

  return false;
}

const MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = [...MAJOR_SEVENTH_TEMPLATES_CHROMA12, [INT.INT_M7]];
const MAJOR_SIXTH_EXTENSION_CORE_TEMPLATES = [...MAJOR_SIXTH_TEMPLATES_CHROMA12, [INT.INT_M6]];
const MAJOR_9_EXT_TEMPLATES = [[INT.INT_M2]];
const MAJOR_11_EXT_TEMPLATES = [[INT.INT_11], [INT.INT_M2, INT.INT_11]];
const MAJOR_a11_EXT_TEMPLATES = [[INT.INT_a11], [INT.INT_M2, INT.INT_a11]];
const MAJOR_13_EXT_TEMPLATES = [
  [INT.INT_M2, INT.INT_M6, INT.INT_11], [INT.INT_M6], [INT.INT_M2, INT.INT_M6], [INT.INT_M6, INT.INT_11]
];
const MAJOR_13_a11_EXT_TEMPLATES = [[INT.INT_M2, INT.INT_M6, INT.INT_a11], [INT.INT_M6, INT.INT_a11]];
const MAJOR_EXT_ALL = [INT.INT_M2, INT.INT_M6, INT.INT_11, INT.INT_a11];
const MAJOR_EXT_ALL_NO_a11 = [INT.INT_M2, INT.INT_M6, INT.INT_11];
const MAJOR_REDUCES = [INT.INT_M9, INT.INT_M13];

function isMajorSeventhSixthExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield pre-checks
  const hasM7 = bits12 !== null ? (bits12 & BIT_m7) : chroma24.includes(INT.INT_m7);
  if (hasM7) return false;

  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);
  const has5 = bits12 !== null ? (bits12 & BIT_5) : chroma24.includes(INT.INT_5);
  const hasa5 = bits12 !== null ? (bits12 & BIT_a5) : chroma24.includes(INT.INT_a5);

  if ((hasm3 && !hasM3) || (hasa5 && !has5)) return false;

  const chroma24Maj = rectifyChroma24(chroma24, MAJOR_REDUCES, []);

  // Check sixth extension templates
  for (const templateCore of MAJOR_SIXTH_EXTENSION_CORE_TEMPLATES) {
    if (chroma24Contains(chroma24Maj, templateCore) && !chroma24.includes(INT.INT_M13)) {
      const { extRemoved, extComponents } = parseExtraNotesSharp11(
        chroma24Maj, templateCore, MAJOR_EXT_ALL, MAJOR_EXT_ALL_NO_a11, 1
      );
      const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_MAJ);
      const importance = IMP_MID - extRemoved.length;
      const sensible = !(extraExtString.length > 0 && inverted);
      if (sensible) {
        if (arrayInList(extComponents, MAJOR_9_EXT_TEMPLATES)) {
          return [CHORD.MAJOR_69 + extraExtString, importance];
        } else if (arrayInList(extComponents, MAJOR_11_EXT_TEMPLATES) && chroma24.includes(INT.INT_M3)) {
          return [CHORD.MAJOR_6_11 + extraExtString, importance - 1];
        } else if (arrayInList(extComponents, MAJOR_a11_EXT_TEMPLATES) && chroma24.includes(INT.INT_M3)) {
          return [CHORD.MAJOR_6_a11 + extraExtString, importance - 1];
        } else if (extComponents.length === 0 && extRemoved.length <= 2) {
          return [CHORD.MAJOR_6 + extraExtString, importance];
        }
      }
    }
  }

  // Check seventh extension templates
  for (const templateCore of MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES) {
    if (chroma24Contains(chroma24Maj, templateCore)) {
      const { extRemoved, extComponents } = parseExtraNotesSharp11(
        chroma24Maj, templateCore, MAJOR_EXT_ALL, MAJOR_EXT_ALL_NO_a11, 2
      );
      const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_MAJ);
      const importance = IMP_MID - extRemoved.length;
      const sensible = !(extraExtString.length > 0 && inverted);
      if (sensible) {
        if (arrayInList(extComponents, MAJOR_9_EXT_TEMPLATES)) {
          return [CHORD.MAJOR_9 + extraExtString, importance];
        } else if (arrayInList(extComponents, MAJOR_11_EXT_TEMPLATES) && chroma24.includes(INT.INT_M3)) {
          return [CHORD.MAJOR_11 + extraExtString, importance];
        } else if (arrayInList(extComponents, MAJOR_a11_EXT_TEMPLATES)) {
          return [CHORD.MAJOR_a11 + extraExtString, importance];
        } else if (arrayInList(extComponents, MAJOR_13_EXT_TEMPLATES)) {
          return [CHORD.MAJOR_13 + extraExtString, importance];
        } else if (arrayInList(extComponents, MAJOR_13_a11_EXT_TEMPLATES)) {
          return [CHORD.MAJOR_13_a11 + extraExtString, importance];
        } else if (extComponents.length === 0 && extRemoved.length <= 2) {
          return [CHORD.MAJOR_7 + extraExtString, importance];
        }
      }
    }
  }
  return false;
}

const MINOR_SEVENTH_EXTENSION_CORE_TEMPLATES = MINOR_SEVENTH_TEMPLATES_CHROMA12;
const MINOR_SIXTH_EXTENSION_CORE_TEMPLATES = [...MINOR_SIXTH_TEMPLATES_CHROMA12, ...MINOR_SEVENTH_SIXTH_TEMPLATES_CHROMA12];
const MINOR_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = MINOR_MAJOR_SEVENTH_TEMPLATES_CHROMA12;
const MINOR_SIXTH_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = MINOR_SIXTH_MAJOR_SEVENTH_TEMPLATES_CHROMA12;
const MINOR_9_EXT_TEMPLATES = [[INT.INT_M2]];
const MINOR_11_EXT_TEMPLATES = [[INT.INT_4], [INT.INT_M2, INT.INT_4]];
const MINOR_a11_EXT_TEMPLATES = [[INT.INT_a11], [INT.INT_M2, INT.INT_a11]];
const MINOR_13_EXT_TEMPLATES = [
  [INT.INT_M2, INT.INT_4, INT.INT_M13], [INT.INT_M13], [INT.INT_M2, INT.INT_M13], [INT.INT_4, INT.INT_M13]
];
const MINOR_13_a11_EXT_TEMPLATES = [[INT.INT_M2, INT.INT_a11, INT.INT_M13], [INT.INT_a11, INT.INT_M13]];
const MINOR_EXT_ALL = [INT.INT_M2, INT.INT_4, INT.INT_a11, INT.INT_M13];
const MINOR_EXT_ALL_NO_a11 = [INT.INT_M2, INT.INT_4, INT.INT_M13];
const MINOR_REDUCES = [INT.INT_M9, INT.INT_11];

function isMinorSeventhSixthExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  const isDimBool = !!isDimBasics(chroma24, chroma12, chroma12IsOctave, inverted, bits12);

  // Fast bitfield pre-check
  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);

  if (!isDimBool && (!hasM3 || (hasM3 && hasm3))) {
    const chroma24Min = rectifyChroma24(chroma24, MINOR_REDUCES, []);

    // Check minor seventh templates
    for (const templateCore of MINOR_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Min, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotesSharp11(
          chroma24Min, templateCore, MINOR_EXT_ALL, MINOR_EXT_ALL_NO_a11, 2
        );
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_MIN);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, MINOR_9_EXT_TEMPLATES)) {
            return [CHORD.MINOR_9 + extraExtString, importance];
          } else if (arrayInList(extComponents, MINOR_11_EXT_TEMPLATES)) {
            return [CHORD.MINOR_11 + extraExtString, importance];
          } else if (extComponents.length === 0 && extRemoved.length <= 2) {
            return [CHORD.MINOR_7 + extraExtString, importance];
          }
        }
      }
    }
  }
  return false;
}

const DOM_SEVENTH_EXTENSION_CORE_TEMPLATES = DOM_SEVENTH_TEMPLATES_CHROMA12;
const DOM_9_EXT_TEMPLATES = [[INT.INT_M2]];
const DOM_b9_EXT_TEMPLATES = [[INT.INT_m9]];
const DOM_11_EXT_TEMPLATES = [[INT.INT_11], [INT.INT_M2, INT.INT_11]];
const DOM_a11_EXT_TEMPLATES = [[INT.INT_a11], [INT.INT_M2, INT.INT_a11]];
const DOM_13_EXT_TEMPLATES = [
  [INT.INT_M2, INT.INT_M6, INT.INT_11], [INT.INT_M6], [INT.INT_M2, INT.INT_M6], [INT.INT_M6, INT.INT_11]
];
const DOM_EXT_ALL = [INT.INT_M2, INT.INT_M6, INT.INT_m9, INT.INT_11, INT.INT_a11];
const DOM_REDUCES = [INT.INT_M9, INT.INT_M13];

function isDomSeventhExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield pre-check
  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);

  if (!hasm3 || (hasM3 && hasm3)) {
    const chroma24Dom = rectifyChroma24(chroma24, DOM_REDUCES, []);

    for (const templateCore of DOM_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Dom, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotes(chroma24Dom, templateCore, DOM_EXT_ALL, 2);
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_DOM);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, DOM_9_EXT_TEMPLATES)) {
            return [CHORD.DOM_9 + extraExtString, importance];
          } else if (arrayInList(extComponents, DOM_11_EXT_TEMPLATES)) {
            return [CHORD.DOM_11 + extraExtString, importance];
          } else if (arrayInList(extComponents, DOM_13_EXT_TEMPLATES)) {
            return [CHORD.DOM_13 + extraExtString, importance];
          } else if (arrayInList(extComponents, DOM_b9_EXT_TEMPLATES)) {
            return [CHORD.DOM_7b9 + extraExtString, importance];
          } else if (arrayInList(extComponents, DOM_a11_EXT_TEMPLATES)) {
            return [CHORD.DOM_7_a11 + extraExtString, importance];
          }
        }
      }
    }
  }
  return false;
}

const SUS_SEVENTH_EXTENSION_CORE_TEMPLATES = SUS_SEVENTH_TEMPLATES_CHROMA12;
const SUS_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = SUS_MAJOR_SEVENTH_TEMPLATES_CHROMA12;
const SUS_13_EXT_TEMPLATES = [[INT.INT_M6]];
const SUS_EXT_ALL = [INT.INT_M6];
const SUS_REDUCES = [INT.INT_M9, INT.INT_11, INT.INT_M13];

function isSusSeventhExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield pre-check: skip if any 3rd is present
  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);

  if (!hasm3 && !hasM3) {
    const chroma24Sus = rectifyChroma24(chroma24, SUS_REDUCES, []);

    for (const templateCore of SUS_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Sus, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotes(chroma24Sus, templateCore, SUS_EXT_ALL, 1);
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_SUS);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, SUS_13_EXT_TEMPLATES)) {
            return [CHORD.SUS_13 + extraExtString, importance];
          } else if (extComponents.length === 0 && extRemoved.length <= 1) {
            return [CHORD.SUS_7 + extraExtString, importance];
          }
        }
      }
    }

    for (const templateCore of SUS_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Sus, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotes(chroma24Sus, templateCore, SUS_EXT_ALL, 1);
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_SUS);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, SUS_13_EXT_TEMPLATES)) {
            return [CHORD.SUS_M13 + extraExtString, importance];
          } else if (extComponents.length === 0 && extRemoved.length <= 1) {
            return [CHORD.SUS_M7 + extraExtString, importance];
          }
        }
      }
    }
  }
  return false;
}

const AUG_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = AUG_MAJOR_SEVENTH_TEMPLATES_CHROMA12;
const AUG_9_EXT_TEMPLATES = [[INT.INT_M2]];
const AUG_EXT_ALL = [INT.INT_M2, INT.INT_4, INT.INT_a4, INT.INT_M6];
const AUG_REDUCES = [INT.INT_M9, INT.INT_11, INT.INT_a11, INT.INT_M13];

function isAugMajorSeventhExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  const chroma24Aug = rectifyChroma24(chroma24, AUG_REDUCES, []);

  for (const templateCore of AUG_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES) {
    if (chroma24Contains(chroma24Aug, templateCore)) {
      const { extRemoved, extComponents } = parseExtraNotes(chroma24Aug, templateCore, AUG_EXT_ALL, 2);
      const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_AUG_M7);
      const importance = IMP_MID - extRemoved.length;
      const sensible = !(extraExtString.length > 0 && inverted);
      if (sensible) {
        if (arrayInList(extComponents, AUG_9_EXT_TEMPLATES)) {
          return [CHORD.AUG_M7_M9 + extraExtString, importance];
        } else if (extComponents.length === 0 && extRemoved.length <= 2) {
          return [CHORD.AUG_M7 + extraExtString, importance];
        }
      }
    }
  }
  return false;
}

const DIM_SEVENTH_EXTENSION_CORE_TEMPLATES = DIM_SEVENTH_TEMPLATES_CHROMA12;
const DIM_MAJOR_SEVENTH_EXTENSION_CORE_TEMPLATES = [...DIM_MAJOR_SEVENTH_TEMPLATES_CHROMA12, [INT.INT_a4, INT.INT_M7]];
const DIM_9_EXT_TEMPLATES = [[INT.INT_M2]];
const DIM_EXT_ALL = [INT.INT_M2];
const DIM_REDUCES = [INT.INT_M9, INT.INT_a11, INT.INT_M13];

function isDimSeventhExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield pre-check
  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);

  if (!hasM3 || (hasM3 && hasm3)) {
    const chroma24Dim = rectifyChroma24(chroma24, DIM_REDUCES, []);

    for (const templateCore of DIM_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Dim, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotes(chroma24Dim, templateCore, DIM_EXT_ALL, 2);
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_DIM);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, DIM_9_EXT_TEMPLATES)) {
            return [CHORD.DIM_9 + extraExtString, importance];
          } else if (extComponents.length === 0 && extRemoved.length <= 2 && !extRemoved.includes(INT.INT_M7)) {
            return [CHORD.DIM_7 + extraExtString, importance];
          }
        }
      }
    }
  }
  return false;
}

const HALFDIM_SEVENTH_EXTENSION_CORE_TEMPLATES = [...HALFDIM_SEVENTH_TEMPLATES_CHROMA12, [INT.INT_a4, INT.INT_m7]];
const HALFDIM_9_EXT_TEMPLATES = [[INT.INT_M2]];
const HALFDIM_11_EXT_TEMPLATES = [[INT.INT_4], [INT.INT_M2, INT.INT_4]];
const HALFDIM_b13_EXT_TEMPLATES = [
  [INT.INT_M2, INT.INT_4, INT.INT_m6], [INT.INT_m6], [INT.INT_M2, INT.INT_m6], [INT.INT_4, INT.INT_m6]
];
const HALFDIM_EXT_ALL = [INT.INT_M2, INT.INT_4, INT.INT_m6];
const HALFDIM_REDUCES = [INT.INT_M9, INT.INT_11, INT.INT_a11, INT.INT_m13];

function isHalfdimSeventhExtensions(chroma24, chroma12 = null, chroma12IsOctave = null, inverted = false, bits12 = null) {
  // Fast bitfield pre-check
  const hasM3 = bits12 !== null ? (bits12 & BIT_M3) : chroma24.includes(INT.INT_M3);
  const hasm3 = bits12 !== null ? (bits12 & BIT_m3) : chroma24.includes(INT.INT_m3);

  if (!hasM3 || (hasM3 && hasm3)) {
    const chroma24Hdim = rectifyChroma24(chroma24, HALFDIM_REDUCES, []);

    for (const templateCore of HALFDIM_SEVENTH_EXTENSION_CORE_TEMPLATES) {
      if (chroma24Contains(chroma24Hdim, templateCore)) {
        const { extRemoved, extComponents } = parseExtraNotes(chroma24Hdim, templateCore, HALFDIM_EXT_ALL, 2);
        const extraExtString = createExtensionStringFromNotes(extRemoved, CHORD.INT2EXT_HALFDIM);
        const importance = IMP_MID - extRemoved.length;
        const sensible = !(extraExtString.length > 0 && inverted);
        if (sensible) {
          if (arrayInList(extComponents, HALFDIM_9_EXT_TEMPLATES)) {
            return [CHORD.HALFDIM_9 + extraExtString, importance];
          } else if (arrayInList(extComponents, HALFDIM_11_EXT_TEMPLATES)) {
            return [CHORD.HALFDIM_11 + extraExtString, importance];
          } else if (arrayInList(extComponents, HALFDIM_b13_EXT_TEMPLATES)) {
            return [CHORD.HALFDIM_b13 + extraExtString, importance];
          } else if (extComponents.length === 0 && extRemoved.length <= 2) {
            return [CHORD.HALFDIM_7 + extraExtString, importance];
          }
        }
      }
    }
  }
  return false;
}

const chordQualityChecklist = [
  isIntervals,
  isMajorBasics,
  isMajorLessBasics,
  isMinorBasics,
  isMinorLessBasics,
  isDominantBasics,
  isDominantLessBasics,
  isSusBasics,
  isAugBasics,
  isDimBasics,
  isDimLessBasics,
  isAlt,
  isTriadExtensions,
  isMajorSeventhSixthExtensions,
  isHalfdimSeventhExtensions,
  isMinorSeventhSixthExtensions,
  isDomSeventhExtensions,
  isSusSeventhExtensions,
  isAugMajorSeventhExtensions,
  isDimSeventhExtensions
];

const bassRemovedChordQualityChecklist = [
  isMajorBasics,
  isMinorBasics,
  isDominantBasics,
  isDimBasics
];

export function chroma24ToChordQuality(chroma24Input, inverted = false, rectify = true, listAll = true) {
  const chroma24 = rectify ? rectifyChroma24(chroma24Input) : chroma24Input;

  const results = [];
  const imps = [];

  // Compute chroma12 and bitfield ONCE outside the loop (optimization)
  const { chroma12, isOctave } = chroma24To12(chroma24Input);
  const bits12 = toBits12(chroma12);

  // Use Set for O(1) result deduplication
  const seenResults = new Set();

  for (const determineFunc of chordQualityChecklist) {
    const detectedAndImp = determineFunc(chroma24Input, chroma12, isOctave, inverted, bits12);
    if (detectedAndImp) {
      const [detected, imp] = detectedAndImp;
      if (!seenResults.has(detected)) {
        seenResults.add(detected);
        results.push(detected);
        imps.push(imp);
      }
    }
  }

  if (!listAll) {
    if (results.length === 0) {
      return { results: [CHORD.UNK_CHORD], importances: [IMP_NA] };
    }
    const maxImpId = imps.indexOf(Math.max(...imps));
    return { results: [results[maxImpId]], importances: [imps[maxImpId]] };
  } else {
    if (results.length === 0) {
      return { results: [CHORD.UNK_CHORD], importances: [IMP_NA] };
    }
    return { results, importances: imps };
  }
}

function isBasicBassModifiedChords(bassNote, chroma24Input) {
  if (chroma24Input.length >= 3) {
    const { bass: newBass, chroma24: bassRemovedChroma24 } = removeBass(bassNote, chroma24Input);
    if (!INT.is3rd(newBass - bassNote)) {
      // Compute once outside the loop
      const { chroma12, isOctave } = chroma24To12(bassRemovedChroma24);
      const bits12 = toBits12(chroma12);

      for (const determineFunc of bassRemovedChordQualityChecklist) {
        const detectedAndImp = determineFunc(bassRemovedChroma24, chroma12, isOctave, false, bits12);
        if (detectedAndImp) {
          return { root: newBass, quality: detectedAndImp[0], bass: bassNote };
        }
      }
    }
  }
  return false;
}

export function bassChroma24ToChordSymbol(bassNote, chroma24Input, detectInversion = false, listAll = true, returnMidiNum = true) {
  const { results: symbs, importances: imps } = chroma24ToChordQuality(chroma24Input, false, true, listAll);
  const rootSysbBassModified = isBasicBassModifiedChords(bassNote, chroma24Input);

  const rootNotes = symbs.map(() => bassNote);
  const inversionBassNotes = symbs.map(() => null);

  if (rootSysbBassModified) {
    rootNotes.push(rootSysbBassModified.root);
    symbs.push(rootSysbBassModified.quality);
    inversionBassNotes.push(rootSysbBassModified.bass);
    imps.push(IMP_HIGH);
  }

  if (!detectInversion) {
    let finalRoots = rootNotes;
    let finalBass = bassNote;
    if (!returnMidiNum) {
      finalRoots = rootNotes.map(note => PITCH_NUM_TO_NAME[note % 12]);
      finalBass = PITCH_NUM_TO_NAME[bassNote % 12];
    }
    if (listAll) {
      return finalRoots.map((root, i) => ({ root, quality: symbs[i], bass: inversionBassNotes[i] }));
    } else {
      const maxImpId = imps.indexOf(Math.max(...imps));
      return [{ root: finalRoots[maxImpId], quality: symbs[maxImpId], bass: inversionBassNotes[maxImpId] }];
    }
  } else {
    const results = [];
    const resultImps = [];

    for (let i = 0; i < rootNotes.length; i++) {
      if (symbs[i] !== CHORD.UNK_CHORD) {
        results.push({ root: rootNotes[i], quality: symbs[i], bass: inversionBassNotes[i] });
        resultImps.push(imps[i]);
      }
    }

    // Check inversions
    let newChroma24 = [...chroma24Input];
    let newBass = bassNote;
    for (let i = 0; i < chroma24Input.length; i++) {
      const invResult = invInvert(newBass, newChroma24);
      newBass = invResult.bass;
      newChroma24 = invResult.chroma24;
      const { results: invSymbs, importances: invImps } = chroma24ToChordQuality(newChroma24, true, true, true);

      for (let j = 0; j < invSymbs.length; j++) {
        if (invSymbs[j] !== CHORD.UNK_CHORD) {
          results.push({ root: newBass, quality: invSymbs[j], bass: bassNote });
          resultImps.push(invImps[j]);
        }
      }
    }

    if (!returnMidiNum) {
      const bassName = PITCH_NUM_TO_NAME[bassNote % 12];
      for (const result of results) {
        result.root = PITCH_NUM_TO_NAME[result.root % 12];
        if (result.bass !== null) {
          result.bass = bassName;
        }
      }
    }

    if (results.length === 0) {
      return [{ root: returnMidiNum ? bassNote : PITCH_NUM_TO_NAME[bassNote % 12], quality: CHORD.UNK_CHORD, bass: null }];
    }

    if (listAll) {
      // Remove duplicates
      const seen = new Set();
      return results.filter(r => {
        const key = `${r.root}-${r.quality}-${r.bass}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    } else {
      const maxImpId = resultImps.indexOf(Math.max(...resultImps));
      return [results[maxImpId]];
    }
  }
}

export function notesToChordSymbol(chordNotes, detectInversion = false, listAll = true, returnMidiNum = true) {
  const { bass, chroma24 } = getBassChroma24(chordNotes);
  return bassChroma24ToChordSymbol(bass, chroma24, detectInversion, listAll, returnMidiNum);
}

export function formChordName(rootNote, symb, bassNote = null) {
  if (typeof rootNote !== 'string') {
    rootNote = PITCH_NUM_TO_NAME[rootNote % 12];
  }

  if (bassNote === null) {
    return rootNote + '-' + symb;
  } else {
    if (typeof bassNote !== 'string') {
      bassNote = PITCH_NUM_TO_NAME[bassNote % 12];
    }
    return rootNote + '-' + symb + '-on-' + bassNote;
  }
}

export function bassChroma24ToChordName(bassNote, chroma24Input, detectInversion = false, listAll = true) {
  const results = bassChroma24ToChordSymbol(bassNote, chroma24Input, detectInversion, listAll);
  return results.map(r => formChordName(r.root, r.quality, r.bass));
}

export function notesToChordName(chordNotes, detectInversion = false, listAll = true) {
  const { bass, chroma24 } = getBassChroma24(chordNotes);
  return bassChroma24ToChordName(bass, chroma24, detectInversion, listAll);
}

export function chordToVoicing(root, chordType, bass, chordNotes = [], invertVoicingTimes = 0, bassMax = 50, voicingMin = 50) {
  if (bass === null) {
    bass = root;
  }

  let voicing;
  if (chordType.includes(CHORD.UNK_CHORD)) {
    voicing = [...chordNotes];
  } else {
    const extensionStrings = CHORD.getExtensions(chordType);
    const extensionIntervals = extensionStrings.map(ext => CHORD.EXT2INT[ext]).filter(Boolean);

    const chordTypeNoExt = CHORD.removeExtension(chordType);
    if (CHORD.CHORD_2_VOICING[chordTypeNoExt]) {
      voicing = [...CHORD.CHORD_2_VOICING[chordTypeNoExt], ...extensionIntervals];
      voicing = voicing.map(p => p + bass);
    } else {
      voicing = [...chordNotes];
    }
  }

  voicing.sort((a, b) => a - b);

  if (invertVoicingTimes > 0) {
    voicing = invertNoChroma24(voicing, invertVoicingTimes);
  } else if (invertVoicingTimes < 0) {
    voicing = invInvertNoChroma24(voicing, -invertVoicingTimes);
  }

  // Adjust voicing to be above minimum
  for (let j = 0; j < voicing.length; j++) {
    while (voicing[j] < voicingMin) {
      voicing[j] += 12;
    }
  }

  voicing.sort((a, b) => a - b);

  // Adjust bass to be below maximum
  while (bass > bassMax) {
    bass -= 12;
  }

  return { bass, voicing };
}

