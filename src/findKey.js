import * as INT from './intervals.js';
import * as CHORD from './chordSymbols.js';
import { PITCH_NUM_TO_NAME } from './pitchNames.js';
import { notesToChordSymbol } from './chord2symbol.js';

export const UNKNOWN_KEY = "UNK";
export const KEY_MINOR_2_PARALLEL_MAJOR = INT.INT_m3;

export function toMajorKey(keyRoot) {
  return ((keyRoot % 12) + 12) % 12;
}

export function toMinorKey(minorKeyRoot) {
  return (((minorKeyRoot % 12) + 12) % 12) - 12;
}

export function toCanonicalKey(keyRoot) {
  if (keyRoot < 0) {
    return ((keyRoot + KEY_MINOR_2_PARALLEL_MAJOR) % 12 + 12) % 12;
  } else {
    return ((keyRoot % 12) + 12) % 12;
  }
}

export const KEY_INTEGER_TO_STRING = {
  '-12': 'c-minor',
  '-11': 'c#-minor',
  '-10': 'd-minor',
  '-9': 'eb-minor',
  '-8': 'e-minor',
  '-7': 'f-minor',
  '-6': 'f#-minor',
  '-5': 'g-minor',
  '-4': 'g#-minor',
  '-3': 'a-minor',
  '-2': 'bb-minor',
  '-1': 'b-minor',
  '0': 'C-Major',
  '1': 'Db-Major',
  '2': 'D-Major',
  '3': 'Eb-Major',
  '4': 'E-Major',
  '5': 'F-Major',
  '6': 'Gb-Major',
  '7': 'G-Major',
  '8': 'Ab-Major',
  '9': 'A-Major',
  '10': 'Bb-Major',
  '11': 'B-Major',
  [UNKNOWN_KEY]: 'unknown'
};

export function findPosIn12(pitches) {
  return pitches.map(pitch => ((pitch % 12) + 12) % 12);
}

export function isMajorQuality(chordSymb) {
  return chordSymb.startsWith(CHORD.MAJOR);
}

export function isMinorQuality(chordSymb) {
  return chordSymb.startsWith(CHORD.MINOR);
}

export function has7_9_11_13Extension(chordSymb) {
  return chordSymb.includes('seventh') ||
         chordSymb.includes('ninth') ||
         chordSymb.includes('11th') ||
         chordSymb.includes('#11') ||
         chordSymb.includes('13th');
}

export function canBeMajorTonic(chordSymb) {
  return isMajorQuality(chordSymb);
}

export function canBeMinorTonic(chordSymb) {
  return isMinorQuality(chordSymb);
}

export function canBeMajorAug(chordSymb) {
  return chordSymb.includes(CHORD.AUG);
}

// Subdominant functions
export function canBeMajorSubdominantIV(chordSymb) {
  return isMajorQuality(chordSymb);
}

export function canBeHarMajorSubdominantIV(chordSymb) {
  return isMinorQuality(chordSymb);
}

export function canBeMajorSubdominantii(chordSymb) {
  return isMinorQuality(chordSymb) && !chordSymb.includes(CHORD.EXT_M7TH);
}

export function canBeHarMajorSubdominantii(chordSymb) {
  return chordSymb.includes(CHORD.HALFDIM) || chordSymb === CHORD.DIM;
}

export function canBeMinorSubdominantiv(chordSymb) {
  return isMinorQuality(chordSymb) || chordSymb.includes(CHORD.DIM);
}

export function canBeHarMinorSubdominantIV(chordSymb) {
  return canBeDominant(chordSymb) || (isMajorQuality(chordSymb) && !has7_9_11_13Extension(chordSymb));
}

export function canBeMinorSubdominantii(chordSymb) {
  return chordSymb.includes(CHORD.DIM);
}

export function canBeHarMinorSubdominantii(chordSymb) {
  return isMinorQuality(chordSymb) && !chordSymb.includes(CHORD.EXT_M7TH);
}

export function canBeNapoleon(chordSymb) {
  return isMinorQuality(chordSymb);
}

// Dominant functions - use Set for O(1) lookup
const DOMINANT_CANDIDATE_SET = new Set([CHORD.MAJOR]);

export function canBeDominant(chordSymb) {
  if (chordSymb.includes(CHORD.DOM) || chordSymb.includes(CHORD.SUS) || chordSymb.includes(CHORD.ALT)) {
    return true;
  }
  return DOMINANT_CANDIDATE_SET.has(chordSymb);
}

export function mustBeDominant(chordSymb) {
  return chordSymb.includes(CHORD.DOM) || chordSymb.includes(CHORD.ALT);
}

export function canBeLeading(chordSymb) {
  return chordSymb.includes(CHORD.DIM) && !chordSymb.includes(CHORD.HALFDIM);
}

export function canBeLeadingMajor(chordSymb) {
  return chordSymb.includes(CHORD.DIM);
}

export function canBeDominantTritone(chordSymb) {
  return chordSymb.includes(CHORD.DOM) || chordSymb.includes(CHORD.ALT);
}

// Pre-computed Sets for O(1) lookup
const V_MINOR_CANDIDATE_SET = new Set([CHORD.MINOR, CHORD.MINOR_4, CHORD.MINOR_7, CHORD.MINOR_9]);

export function canBeVMinor(chordSymb) {
  return V_MINOR_CANDIDATE_SET.has(chordSymb);
}

// Mediant functions - use Set for O(1) lookup
const MAJOR_MEDIANT_CANDIDATE_SET = new Set([CHORD.MINOR, CHORD.MINOR_INT, CHORD.MINOR_4, CHORD.MINOR_7]);

export function canBeMajorMediantiii(chordSymb) {
  return MAJOR_MEDIANT_CANDIDATE_SET.has(chordSymb);
}

export function canBeMinorMediantIII(chordSymb) {
  return isMajorQuality(chordSymb) && !chordSymb.includes(CHORD.EXT_a11);
}

// Submediant functions
export function canBeMajorSubdominantvi(chordSymb) {
  return isMinorQuality(chordSymb);
}

export function canBeMinorSubdominantVI(chordSymb) {
  return isMajorQuality(chordSymb);
}

export const DIM_TONIC = 1;
export const DIM_SUBDOMINANT = 2;
export const DIM_DOMINANT = 3;
export const DIM_DOUBLE_DOMINANT = 4;
export const DIM_OTHER_FUNCS = 5;

// Binary function constants
export const DIM_STAY = 0;
export const DIM_T2D = 1;
export const DIM_T2S = 2;
export const DIM_D2T = 3;
export const DIM_S2D = 4;
export const DIM_S2T = 5;
export const DIM_T2DD = 6;
export const DIM_S2DD = 7;
export const DIM_DD2D = 8;
export const DIM_DD2S = 9;
export const DIM_OTHER_BINARY_FUNCS = 10;
export const N_DIM_HFUNCTION = 11;

export const UNARY_FUNCTION_STRING_DICT = {
  [DIM_TONIC]: 'tonic',
  [DIM_SUBDOMINANT]: 'subdominant',
  [DIM_DOMINANT]: 'dominant',
  [DIM_DOUBLE_DOMINANT]: 'double-dominant',
  [DIM_OTHER_FUNCS]: 'unknown-function'
};

export const BINARY_FUNCTION_STRING_DICT = {
  [DIM_STAY]: 'holding',
  [DIM_T2D]: 'tonic_to_dominant',
  [DIM_T2S]: 'tonic_to_subdominant',
  [DIM_D2T]: 'dominant_to_tonic',
  [DIM_S2D]: 'subdominant_to_dominant',
  [DIM_S2T]: 'subdominant_to_tonic',
  [DIM_T2DD]: 'tonic_to_double_dominant',
  [DIM_S2DD]: 'subdominant_to_double_dominant',
  [DIM_DD2D]: 'double_dominant_to_dominant',
  [DIM_OTHER_BINARY_FUNCS]: 'other_binary_function'
};

// Convert to Sets for O(1) lookup in isInKeyAsGiven
const DOMINANT_LEADING_STEPS = new Set([
  INT.INT_M7,
  (INT.INT_M7 + INT.INT_m3 * 1) % 12,
  (INT.INT_M7 + INT.INT_m3 * 2) % 12,
  (INT.INT_M7 + INT.INT_m3 * 3) % 12
]);

const DOUBLE_DOMINANT_LEADING_STEPS = new Set([
  INT.INT_a4,
  (INT.INT_a4 + INT.INT_m3 * 1) % 12,
  (INT.INT_a4 + INT.INT_m3 * 2) % 12,
  (INT.INT_a4 + INT.INT_m3 * 3) % 12
]);

export function isInKeyAsGiven(keyRoot, chordRoot, chordSymb) {
  if (typeof keyRoot === 'string') return false;

  const chordStep = ((chordRoot - keyRoot) % 12 + 12) % 12;

  // Major key
  if (keyRoot >= 0) {
    if (chordStep === 0 && (canBeMajorTonic(chordSymb) || canBeMajorAug(chordSymb))) {
      return DIM_TONIC;
    } else if (chordStep === INT.INT_m2 && canBeNapoleon(chordSymb)) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_m2 && canBeDominant(chordSymb)) {
      return DIM_DOMINANT;
    } else if (chordStep === INT.INT_M2 && (canBeMajorSubdominantii(chordSymb) || canBeHarMajorSubdominantii(chordSymb))) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_M2 && canBeDominant(chordSymb)) {
      return DIM_DOUBLE_DOMINANT;
    } else if (chordStep === INT.INT_M3 && canBeMajorMediantiii(chordSymb)) {
      return DIM_OTHER_FUNCS;
    } else if (chordStep === INT.INT_4 && (canBeMajorSubdominantIV(chordSymb) || canBeHarMajorSubdominantIV(chordSymb))) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_5 && canBeDominant(chordSymb)) {
      return DIM_DOMINANT;
    } else if (chordStep === INT.INT_M6 && canBeMajorSubdominantvi(chordSymb)) {
      return DIM_SUBDOMINANT;
    } else if (DOMINANT_LEADING_STEPS.has(chordStep) && canBeLeadingMajor(chordSymb)) {
      return DIM_DOMINANT;
    } else if (DOUBLE_DOMINANT_LEADING_STEPS.has(chordStep) && canBeLeadingMajor(chordSymb)) {
      return DIM_DOUBLE_DOMINANT;
    }
  }
  // Minor key
  else {
    if (chordStep === 0 && canBeMinorTonic(chordSymb)) {
      return DIM_TONIC;
    } else if (chordStep === INT.INT_m2 && canBeNapoleon(chordSymb)) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_m2 && canBeDominant(chordSymb)) {
      return DIM_DOMINANT;
    } else if (chordStep === INT.INT_M2 && (canBeMinorSubdominantii(chordSymb) || canBeHarMinorSubdominantii(chordSymb))) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_M2 && canBeDominant(chordSymb)) {
      return DIM_DOUBLE_DOMINANT;
    } else if (chordStep === INT.INT_m3 && canBeMinorMediantIII(chordSymb)) {
      return DIM_OTHER_FUNCS;
    } else if (chordStep === INT.INT_4 && (canBeMinorSubdominantiv(chordSymb) || canBeHarMinorSubdominantIV(chordSymb))) {
      return DIM_SUBDOMINANT;
    } else if (chordStep === INT.INT_5 && canBeDominant(chordSymb)) {
      return DIM_DOMINANT;
    } else if (chordStep === INT.INT_m6 && canBeMinorSubdominantVI(chordSymb)) {
      return DIM_SUBDOMINANT;
    } else if (DOMINANT_LEADING_STEPS.has(chordStep) && canBeLeading(chordSymb)) {
      return DIM_DOMINANT;
    } else if (DOUBLE_DOMINANT_LEADING_STEPS.has(chordStep) && canBeLeadingMajor(chordSymb)) {
      return DIM_DOUBLE_DOMINANT;
    }
  }
  return false;
}

export function binaryFunctionsToUnaryFunctions(binaryFunctionList) {
  const nChord = binaryFunctionList.length;
  const functionList = new Array(nChord).fill(DIM_OTHER_FUNCS);

  for (let i = nChord - 1; i >= 0; i--) {
    const func = binaryFunctionList[i];
    if ([DIM_T2D, DIM_T2S, DIM_T2DD].includes(func)) {
      functionList[i] = DIM_TONIC;
    } else if ([DIM_S2D, DIM_S2T, DIM_S2DD].includes(func)) {
      functionList[i] = DIM_SUBDOMINANT;
    } else if (func === DIM_D2T) {
      functionList[i] = DIM_DOMINANT;
    } else if (func === DIM_DD2D) {
      functionList[i] = DIM_DOUBLE_DOMINANT;
    } else if (func === DIM_STAY && i < nChord - 1) {
      functionList[i] = functionList[i + 1];
    } else {
      functionList[i] = DIM_OTHER_FUNCS;
    }
  }
  return functionList;
}

export function getBinaryHarmonyFunctionFromUnary(function1, function2) {
  if (function1 === function2) return DIM_STAY;
  if (function1 === DIM_TONIC && function2 === DIM_DOMINANT) return DIM_T2D;
  if (function1 === DIM_TONIC && function2 === DIM_SUBDOMINANT) return DIM_T2S;
  if (function1 === DIM_DOMINANT && function2 === DIM_TONIC) return DIM_D2T;
  if (function1 === DIM_SUBDOMINANT && function2 === DIM_DOMINANT) return DIM_S2D;
  if (function1 === DIM_SUBDOMINANT && function2 === DIM_TONIC) return DIM_S2T;
  if (function1 === DIM_TONIC && function2 === DIM_DOUBLE_DOMINANT) return DIM_T2DD;
  if (function1 === DIM_SUBDOMINANT && function2 === DIM_DOUBLE_DOMINANT) return DIM_S2DD;
  if (function1 === DIM_DOUBLE_DOMINANT && function2 === DIM_DOMINANT) return DIM_DD2D;
  return DIM_OTHER_BINARY_FUNCS;
}

const V_I_STEP = (12 - INT.INT_5) % 12;
const I_IV_STEP = (12 - INT.INT_5) % 12;
const II_V_STEP = INT.INT_4 % 12;
const II_I_STEP = (12 - INT.INT_M2) % 12;
const I_V_STEP = INT.INT_5 % 12;
const IV_I_STEP = INT.INT_5 % 12;
const I_II_STEP = INT.INT_M2 % 12;
const IV_V_STEP = INT.INT_M2 % 12;
const VII_I_STEP = INT.INT_m2 % 12;
const VI_I_STEP = INT.INT_m3;
const I_vi_STEP = (12 - INT.INT_m3) % 12;
const i_VI_STEP = (12 - INT.INT_M3) % 12;
const N_T_STEP = (12 - INT.INT_m2) % 12;
const T_N_STEP = INT.INT_m2 % 12;
const N_K_STEP = (12 - INT.INT_M2) % 12;
const N_V_STEP = INT.INT_a4 % 12;

// Convert step arrays to Sets for O(1) lookup
const LEAD_I_STEPS = new Set([
  VII_I_STEP,
  (VII_I_STEP + INT.INT_m3) % 12,
  (VII_I_STEP + INT.INT_m3 * 2) % 12,
  (VII_I_STEP + INT.INT_m3 * 3) % 12
]);

const I_IILEAD_STEPS = new Set([
  INT.INT_a4,
  (INT.INT_a4 + INT.INT_m3) % 12,
  (INT.INT_a4 + INT.INT_m3 * 2) % 12,
  (INT.INT_a4 + INT.INT_m3 * 3) % 12
]);

const IILEAD_V_STEPS = new Set([
  INT.INT_m2,
  (INT.INT_m2 + INT.INT_m3) % 12,
  (INT.INT_m2 + INT.INT_m3 * 2) % 12,
  (INT.INT_m2 + INT.INT_m3 * 3) % 12
]);

function mustBeRepeatingChord(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === 0 && thisSymb === nextSymb) {
    return [DIM_STAY, UNKNOWN_KEY];
  }
  return false;
}

function mustBeV_I_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === V_I_STEP && mustBeDominant(thisSymb) && canBeMajorTonic(nextSymb)) {
    return [DIM_D2T, toMajorKey(thisRoot + rootStep)];
  }
  return false;
}

function mustBeV_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === V_I_STEP && mustBeDominant(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_D2T, toMinorKey(thisRoot + rootStep)];
  }
  return false;
}

function mustBeII_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMajorSubdominantii(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function mustBeii_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMinorSubdominantii(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function mustBeDD_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && mustBeDominant(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function mustBeDD_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && mustBeDominant(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function mustBeI_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_V_STEP && canBeMajorTonic(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_T2D, toMajorKey(thisRoot)];
  }
  return false;
}

function mustBei_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_V_STEP && canBeMinorTonic(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_T2D, toMinorKey(thisRoot)];
  }
  return false;
}

function mustBeIV_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_V_STEP && canBeMajorSubdominantIV(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + IV_I_STEP)];
  }
  return false;
}

function mustBeiv_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_V_STEP && canBeMinorSubdominantiv(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + IV_I_STEP)];
  }
  return false;
}

function mustBeT_DD_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMajorTonic(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_T2DD, toMajorKey(thisRoot)];
  }
  return false;
}

function mustBet_DD_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMinorTonic(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_T2DD, toMinorKey(thisRoot)];
  }
  return false;
}

function mustBeDDvii_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (IILEAD_V_STEPS.has(rootStep) && canBeLeading(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_DD2D, toMajorKey(thisRoot + rootStep + V_I_STEP)];
  }
  return false;
}

function mustBeDDvii_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (IILEAD_V_STEPS.has(rootStep) && canBeLeading(thisSymb) && mustBeDominant(nextSymb)) {
    return [DIM_DD2D, toMinorKey(thisRoot + rootStep + V_I_STEP)];
  }
  return false;
}

function mustBeN_D_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === N_K_STEP && canBeNapoleon(thisSymb) && isMajorQuality(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + N_T_STEP)];
  }
  if (rootStep === N_V_STEP % 12 && canBeNapoleon(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + N_T_STEP)];
  }
  return false;
}

function mustBeN_D_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === N_K_STEP && canBeNapoleon(thisSymb) && isMinorQuality(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + N_T_STEP)];
  }
  if (rootStep === N_V_STEP % 12 && canBeNapoleon(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + N_T_STEP)];
  }
  return false;
}

function mustBeTritone_I_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === N_T_STEP && canBeDominantTritone(thisSymb) && canBeMajorTonic(nextSymb)) {
    return [DIM_D2T, toMajorKey(thisRoot + N_T_STEP)];
  }
  return false;
}

function mustBeTritone_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === N_T_STEP && canBeDominantTritone(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_D2T, toMinorKey(thisRoot + N_T_STEP)];
  }
  return false;
}

function canBeV_I_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === V_I_STEP && canBeDominant(thisSymb) && canBeMajorTonic(nextSymb)) {
    return [DIM_D2T, toMajorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBeV_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === V_I_STEP && canBeDominant(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_D2T, toMinorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBev_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === V_I_STEP && canBeVMinor(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_D2T, toMinorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBeI_IV_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_IV_STEP && canBeMajorTonic(thisSymb) && canBeMajorSubdominantIV(nextSymb)) {
    return [DIM_T2S, toMajorKey(thisRoot)];
  }
  return false;
}

function canBei_iv_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_IV_STEP && canBeMinorTonic(thisSymb) && canBeMinorSubdominantiv(nextSymb)) {
    return [DIM_T2S, toMinorKey(thisRoot)];
  }
  return false;
}

function canBeII_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMajorSubdominantii(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeii_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMinorSubdominantii(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeii_v_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMinorSubdominantii(thisSymb) && canBeVMinor(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeDD_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeDominant(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeDD_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeDominant(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBevi_ii_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMajorSubdominantvi(thisSymb) && canBeMajorSubdominantii(nextSymb)) {
    return [DIM_STAY, toMajorKey(thisRoot + VI_I_STEP)];
  }
  return false;
}

function canBevi_DD_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === II_V_STEP && canBeMajorSubdominantvi(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2DD, toMajorKey(thisRoot + VI_I_STEP)];
  }
  return false;
}

function canBeIV_I_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_I_STEP && canBeMajorSubdominantIV(thisSymb) && canBeMajorTonic(nextSymb)) {
    return [DIM_T2S, toMajorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBeiv_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_I_STEP && canBeMinorSubdominantiv(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_T2S, toMinorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBeI_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_V_STEP && canBeMajorTonic(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_T2D, toMajorKey(thisRoot)];
  }
  return false;
}

function canBei_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_V_STEP && canBeMinorTonic(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_T2D, toMinorKey(thisRoot)];
  }
  return false;
}

function canBei_v_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_V_STEP && canBeMinorTonic(thisSymb) && canBeVMinor(nextSymb)) {
    return [DIM_T2D, toMinorKey(thisRoot)];
  }
  return false;
}

function canBeI_ii_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMajorTonic(thisSymb) && canBeMajorSubdominantii(nextSymb)) {
    return [DIM_T2S, toMajorKey(thisRoot)];
  }
  return false;
}

function canBei_II_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMinorTonic(thisSymb) && canBeMinorSubdominantii(nextSymb)) {
    return [DIM_T2S, toMinorKey(thisRoot)];
  }
  return false;
}

function canBeIV_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_V_STEP && canBeMajorSubdominantIV(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMajorKey(thisRoot + IV_I_STEP)];
  }
  return false;
}

function canBeiv_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_V_STEP && canBeMinorSubdominantiv(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + IV_I_STEP)];
  }
  return false;
}

function canBeiv_v_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === IV_V_STEP && canBeMinorSubdominantiv(thisSymb) && canBeVMinor(nextSymb)) {
    return [DIM_S2D, toMinorKey(thisRoot + IV_I_STEP)];
  }
  return false;
}

function canBeT_DD_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMajorTonic(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_T2DD, toMajorKey(thisRoot)];
  }
  return false;
}

function canBet_DD_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_II_STEP && canBeMinorTonic(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_T2DD, toMinorKey(thisRoot)];
  }
  return false;
}

function canBevii_I_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (LEAD_I_STEPS.has(rootStep) && canBeLeading(thisSymb) && canBeMajorTonic(nextSymb)) {
    return [DIM_D2T, toMajorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBevii_i_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (LEAD_I_STEPS.has(rootStep) && canBeLeading(thisSymb) && canBeMinorTonic(nextSymb)) {
    return [DIM_D2T, toMinorKey(thisRoot + rootStep)];
  }
  return false;
}

function canBeT_DDvii_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (I_IILEAD_STEPS.has(rootStep) && (canBeMinorTonic(thisSymb) || canBeMajorTonic(thisSymb)) && canBeLeading(nextSymb)) {
    return [DIM_T2DD, toMajorKey(thisRoot)];
  }
  return false;
}

function canBet_DDvii_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (I_IILEAD_STEPS.has(rootStep) && (canBeMinorTonic(thisSymb) || canBeMajorTonic(thisSymb)) && canBeLeading(nextSymb)) {
    return [DIM_T2DD, toMinorKey(thisRoot)];
  }
  return false;
}

function canBeDDvii_V_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (IILEAD_V_STEPS.has(rootStep) && canBeLeading(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMajorKey(thisRoot + rootStep + V_I_STEP)];
  }
  return false;
}

function canBeDDvii_V_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (IILEAD_V_STEPS.has(rootStep) && canBeLeading(thisSymb) && canBeDominant(nextSymb)) {
    return [DIM_DD2D, toMinorKey(thisRoot + rootStep + V_I_STEP)];
  }
  return false;
}

function canBeI_vi_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_vi_STEP && canBeMajorTonic(thisSymb) && canBeMajorSubdominantvi(nextSymb)) {
    return [DIM_T2S, toMajorKey(thisRoot)];
  }
  return false;
}

function canBeVI_iv_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === I_vi_STEP && canBeMinorSubdominantVI(thisSymb) && canBeMinorSubdominantiv(nextSymb)) {
    return [DIM_STAY, toMinorKey(thisRoot - i_VI_STEP)];
  }
  return false;
}

function canBei_VI_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === i_VI_STEP && canBeMinorTonic(thisSymb) && canBeMinorSubdominantVI(nextSymb)) {
    return [DIM_T2S, toMinorKey(thisRoot)];
  }
  return false;
}

function canBevi_IV_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === i_VI_STEP && canBeMajorSubdominantvi(thisSymb) && canBeMajorSubdominantIV(nextSymb)) {
    return [DIM_STAY, toMajorKey(thisRoot - I_vi_STEP)];
  }
  return false;
}

function canBeii_IV_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === VI_I_STEP && canBeMajorSubdominantii(thisSymb) && canBeMajorSubdominantIV(nextSymb)) {
    return [DIM_STAY, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeDD_IV_major(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === VI_I_STEP && canBeDominant(thisSymb) && canBeMajorSubdominantIV(nextSymb)) {
    return [DIM_DD2S, toMajorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeii_iv_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === VI_I_STEP && canBeMinorSubdominantii(thisSymb) && canBeMinorSubdominantiv(nextSymb)) {
    return [DIM_STAY, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

function canBeDD_iv_minor(thisRoot, rootStep, thisSymb, nextSymb) {
  if (rootStep === VI_I_STEP && canBeDominant(thisSymb) && canBeMinorSubdominantiv(nextSymb)) {
    return [DIM_DD2S, toMinorKey(thisRoot + II_I_STEP)];
  }
  return false;
}

const binaryHarmonyChecklistMusts = [
  [[0], [mustBeRepeatingChord]],
  [[V_I_STEP], [mustBeV_I_major, mustBeV_i_minor, mustBeII_V_major, mustBeii_V_minor, mustBeDD_V_major, mustBeDD_V_minor]],
  [[I_V_STEP], [mustBeI_V_major, mustBei_V_minor]],
  [[IV_V_STEP], [mustBeIV_V_major, mustBeiv_V_minor, mustBeT_DD_major, mustBet_DD_minor]],
  [IILEAD_V_STEPS, [mustBeDDvii_V_major, mustBeDDvii_V_minor]],
  [[N_K_STEP, N_V_STEP], [mustBeN_D_major, mustBeN_D_minor]],
  [[N_T_STEP], [mustBeTritone_I_major, mustBeTritone_i_minor]],
];

const binaryHarmonyChecklistCans = [
  [[V_I_STEP], [canBeV_I_major, canBeV_i_minor, canBev_i_minor, canBeI_IV_major, canBei_iv_minor,
                canBeII_V_major, canBeii_V_minor, canBeii_v_minor, canBeDD_V_major, canBeDD_V_minor,
                canBevi_ii_major, canBevi_DD_major]],
  [[I_V_STEP], [canBeIV_I_major, canBeiv_i_minor, canBeI_V_major, canBei_V_minor, canBei_v_minor]],
  [[IV_V_STEP], [canBeI_ii_major, canBei_II_minor, canBeIV_V_major, canBeiv_V_minor, canBeiv_v_minor,
                 canBeT_DD_major, canBet_DD_minor]],
  [LEAD_I_STEPS, [canBevii_I_major, canBevii_i_minor]],
  [I_IILEAD_STEPS, [canBeT_DDvii_major, canBet_DDvii_minor]],
  [IILEAD_V_STEPS, [canBeDDvii_V_major, canBeDDvii_V_minor]],
  [[I_vi_STEP], [canBeI_vi_major, canBeVI_iv_minor]],
  [[i_VI_STEP], [canBei_VI_minor, canBevi_IV_major]],
  [[VI_I_STEP], [canBeii_IV_major, canBeDD_IV_major, canBeii_iv_minor, canBeDD_iv_minor]],
];

// Transition patterns that determine keys
const QUATERNARY_KEY_DETERMINE_TRANSITIONS = [
  [DIM_T2S, DIM_S2D, DIM_D2T],
  [DIM_STAY, DIM_S2D, DIM_D2T],
  [DIM_T2S, DIM_S2DD, DIM_DD2D],
  [DIM_T2DD, DIM_DD2D, DIM_D2T],
  [DIM_T2DD, DIM_DD2S, DIM_S2D],
  [DIM_T2D, DIM_D2T, DIM_T2D],
  [DIM_T2S, DIM_S2T, DIM_T2S],
];

const TERNARY_KEY_DETERMINE_TRANSITIONS = [
  [DIM_S2D, DIM_D2T],
  [DIM_S2DD, DIM_DD2D],
  [DIM_DD2D, DIM_D2T],
  [DIM_T2S, DIM_S2D],
];

// Helper to check membership in either Set or Array
function stepChoicesHas(stepChoices, step) {
  return stepChoices instanceof Set ? stepChoices.has(step) : stepChoices.includes(step);
}

export function getBinaryHarmonyFunctions(thisRoot, rootStep, thisSymb, nextSymb) {
  const functionKeyTuples = [];
  rootStep = ((rootStep % 12) + 12) % 12;

  // Check "must" rules first
  for (const [rootStepChoices, checkerRules] of binaryHarmonyChecklistMusts) {
    if (stepChoicesHas(rootStepChoices, rootStep)) {
      for (const checkerRule of checkerRules) {
        const result = checkerRule(thisRoot, rootStep, thisSymb, nextSymb);
        if (result) {
          functionKeyTuples.push(result);
          return functionKeyTuples;
        }
      }
    }
  }

  // Check "can be" rules
  for (const [rootStepChoices, checkerRules] of binaryHarmonyChecklistCans) {
    if (stepChoicesHas(rootStepChoices, rootStep)) {
      for (const checkerRule of checkerRules) {
        const result = checkerRule(thisRoot, rootStep, thisSymb, nextSymb);
        if (result) {
          const existing = functionKeyTuples.find(t => t[0] === result[0] && t[1] === result[1]);
          if (!existing) {
            functionKeyTuples.push(result);
          }
        }
      }
    }
  }

  return functionKeyTuples;
}

function getRootSteps(rootList) {
  const steps = [];
  for (let i = 0; i < rootList.length - 1; i++) {
    steps.push(((rootList[i + 1] - rootList[i]) % 12 + 12) % 12);
  }
  steps.push(0); // Last element
  return steps;
}

export function getRootSymbBassFromProgression(chordList) {
  const nChord = chordList.length;
  const rootList = new Array(nChord).fill(null);
  const symbList = new Array(nChord).fill(null);
  const bassList = new Array(nChord).fill(null);

  for (let i = 0; i < nChord; i++) {
    const result = notesToChordSymbol(chordList[i], true, false);
    if (result.length > 0) {
      rootList[i] = result[0].root;
      symbList[i] = result[0].quality;
      bassList[i] = result[0].bass;
    }
  }
  return { rootList, symbList, bassList };
}

export function getBinaryProgressionKeyGuesses(rootList, symbList) {
  const nChord = rootList.length;
  if (nChord !== symbList.length) {
    throw new Error('Input lengths must match');
  }
  if (nChord <= 1) {
    return new Array(nChord).fill([]);
  }

  const rootStepList = getRootSteps(rootList);
  const functionKeyTuplesList = new Array(nChord).fill(null);
  functionKeyTuplesList[nChord - 1] = [[DIM_STAY, UNKNOWN_KEY]];

  for (let i = 0; i < nChord - 1; i++) {
    functionKeyTuplesList[i] = getBinaryHarmonyFunctions(
      rootList[i], rootStepList[i], symbList[i], symbList[i + 1]
    );
  }

  return functionKeyTuplesList;
}

function rectifyInDeterministicKey(functionKeyTuplesList, rootList, symbList, chordIndex, hop) {
  const targetIndex = chordIndex + hop;
  const nChords = functionKeyTuplesList.length;

  if (targetIndex < 0 || targetIndex >= nChords) {
    return { modified: false, functionKeyTuplesList };
  }

  const functionKeyTuples = functionKeyTuplesList[targetIndex];
  if (functionKeyTuples.length !== 1) {
    return { modified: false, functionKeyTuplesList };
  }

  const keyRoot = functionKeyTuples[0][1];
  const targetFunction = isInKeyAsGiven(keyRoot, rootList[targetIndex], symbList[targetIndex]);

  let func = false;
  if (keyRoot !== UNKNOWN_KEY) {
    func = isInKeyAsGiven(keyRoot, rootList[chordIndex], symbList[chordIndex]);
  }

  let binaryFunction;
  if (hop === 1) {
    binaryFunction = getBinaryHarmonyFunctionFromUnary(func, targetFunction);
  } else {
    binaryFunction = DIM_OTHER_BINARY_FUNCS;
  }

  if (func) {
    functionKeyTuplesList[chordIndex] = [[binaryFunction, keyRoot]];
    return { modified: true, functionKeyTuplesList };
  }

  return { modified: false, functionKeyTuplesList };
}

function visitNearbyDeterministicKey(functionKeyTuplesList, rootList, symbList, chordIndex, hops = [-1, -2, 1, 2, -3, 3, -4, 4]) {
  let modified = false;
  let resultingHop = hops[0];

  for (const hop of hops) {
    resultingHop = hop;
    const result = rectifyInDeterministicKey(functionKeyTuplesList, rootList, symbList, chordIndex, hop);
    functionKeyTuplesList = result.functionKeyTuplesList;
    if (result.modified) {
      modified = true;
      break;
    }
  }

  return { modified, functionKeyTuplesList, resultingHop };
}

function rectifySandwichedChord(functionKeyTuplesList, rootList, symbList, chordIndex) {
  const nChords = functionKeyTuplesList.length;

  if (chordIndex < 1 || chordIndex >= nChords - 1) {
    return { modified: false, functionKeyTuplesList };
  }

  const left = functionKeyTuplesList[chordIndex - 1];
  const right = functionKeyTuplesList[chordIndex + 1];
  const current = functionKeyTuplesList[chordIndex];

  if (left.length === 1 && right.length === 1) {
    const keyLeft = left[0][1];
    const keyRight = right[0][1];
    if (keyLeft === keyRight && current.length === 0) {
      functionKeyTuplesList[chordIndex] = [[DIM_OTHER_BINARY_FUNCS, keyLeft]];
      return { modified: true, functionKeyTuplesList };
    }
  }

  return { modified: false, functionKeyTuplesList };
}

function rectifyQuaternaryTransition(tuples1, tuples2, tuples3) {
  if (tuples1.length > 0 && tuples2.length > 0 && tuples3.length > 0) {
    const functions1 = tuples1.map(t => t[0]);
    const keys1 = tuples1.map(t => t[1]);
    const functions2 = tuples2.map(t => t[0]);
    const keys2 = tuples2.map(t => t[1]);
    const functions3 = tuples3.map(t => t[0]);
    const keys3 = tuples3.map(t => t[1]);

    for (const rule of QUATERNARY_KEY_DETERMINE_TRANSITIONS) {
      if (functions1.includes(rule[0]) && functions2.includes(rule[1]) && functions3.includes(rule[2])) {
        const idx1 = functions1.indexOf(rule[0]);
        const idx2 = functions2.indexOf(rule[1]);
        const idx3 = functions3.indexOf(rule[2]);

        if (keys1[idx1] === keys2[idx2] && keys2[idx2] === keys3[idx3]) {
          return [[tuples1[idx1]], [tuples2[idx2]], [tuples3[idx3]]];
        }
      }
    }
  }
  return false;
}

function rectifyTernaryTransition(tuples1, tuples2) {
  if (tuples1.length > 0 && tuples2.length > 0) {
    const functions1 = tuples1.map(t => t[0]);
    const keys1 = tuples1.map(t => t[1]);
    const functions2 = tuples2.map(t => t[0]);
    const keys2 = tuples2.map(t => t[1]);

    for (const rule of TERNARY_KEY_DETERMINE_TRANSITIONS) {
      if (functions1.includes(rule[0]) && functions2.includes(rule[1])) {
        const idx1 = functions1.indexOf(rule[0]);
        const idx2 = functions2.indexOf(rule[1]);

        if (keys1[idx1] === keys2[idx2]) {
          return [[tuples1[idx1]], [tuples2[idx2]]];
        }
      }
    }
  }
  return false;
}

function rectifyKeyListWithQuaternaryTransitions(functionKeyTuplesList) {
  const nChord = functionKeyTuplesList.length;
  if (nChord <= 3) return functionKeyTuplesList;

  let i = 0;
  while (i < nChord - 3) {
    let bias1 = 1;
    let bias2 = 2;

    while (i < nChord - 3 && arraysEqual(functionKeyTuplesList[i], [[DIM_STAY, UNKNOWN_KEY]])) {
      i++;
    }
    while (i + bias1 < nChord - 2 && arraysEqual(functionKeyTuplesList[i + bias1], [[DIM_STAY, UNKNOWN_KEY]])) {
      bias1++;
      bias2++;
    }
    while (i + bias2 < nChord - 1 && arraysEqual(functionKeyTuplesList[i + bias2], [[DIM_STAY, UNKNOWN_KEY]])) {
      bias2++;
    }

    const rectified = rectifyQuaternaryTransition(
      functionKeyTuplesList[i],
      functionKeyTuplesList[i + bias1],
      functionKeyTuplesList[i + bias2]
    );

    if (rectified) {
      functionKeyTuplesList[i] = rectified[0];
      functionKeyTuplesList[i + bias1] = rectified[1];
      functionKeyTuplesList[i + bias2] = rectified[2];
    }
    i++;
  }

  return functionKeyTuplesList;
}

// Helper for array comparison
function arraysEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return false;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (Array.isArray(a[i]) && Array.isArray(b[i])) {
      if (!arraysEqual(a[i], b[i])) return false;
    } else if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}

function rectifyKeyListWithTernaryTransitions(functionKeyTuplesList, rootList, symbList) {
  const nChord = functionKeyTuplesList.length;
  if (nChord <= 2) return functionKeyTuplesList;

  for (let i = 0; i < nChord - 2; i++) {
    const result = visitNearbyDeterministicKey(
      functionKeyTuplesList, rootList, symbList, i + 1, [-1, -2, -3, -4, -5, -6]
    );
    functionKeyTuplesList = result.functionKeyTuplesList;

    if (!result.modified) {
      const rectified = rectifyTernaryTransition(
        functionKeyTuplesList[i],
        functionKeyTuplesList[i + 1]
      );
      if (rectified) {
        functionKeyTuplesList[i] = rectified[0];
        functionKeyTuplesList[i + 1] = rectified[1];
      }
    }
  }

  return functionKeyTuplesList;
}

function rectifyKeyListWithRepetitionRewrite(functionKeyTuplesList) {
  const isRepeating = (tuples) => {
    return tuples.length === 1 && tuples[0][0] === DIM_STAY && tuples[0][1] === UNKNOWN_KEY;
  };

  const nChord = functionKeyTuplesList.length;

  for (let i = 0; i < nChord; i++) {
    if (isRepeating(functionKeyTuplesList[i]) && i < nChord - 1) {
      let idNextNoRep = i;
      for (let j = i + 1; j < nChord; j++) {
        if (!isRepeating(functionKeyTuplesList[j])) {
          idNextNoRep = j;
          break;
        }
      }

      functionKeyTuplesList[i] = [];
      for (const tuple of functionKeyTuplesList[idNextNoRep]) {
        functionKeyTuplesList[i].push([DIM_STAY, tuple[1]]);
      }
    }
  }

  return functionKeyTuplesList;
}

function alignChordWithDetectedKeys(functionKeyTuplesList, rootList, symbList) {
  const nChord = functionKeyTuplesList.length;

  // Process unrecognized and ambiguous chords (forward pass)
  for (let i = 0; i < nChord; i++) {
    const tuples = functionKeyTuplesList[i];
    if (tuples.length === 0 || tuples.length >= 2) {
      const result = visitNearbyDeterministicKey(
        functionKeyTuplesList, rootList, symbList, i, [-1, -2, -3, -4, -5, -6]
      );
      functionKeyTuplesList = result.functionKeyTuplesList;
    }
  }

  // Process unrecognized and ambiguous chords (backward pass)
  for (let i = nChord - 2; i >= 0; i--) {
    const tuples = functionKeyTuplesList[i];
    if (tuples.length !== 1 || (tuples.length === 1 && tuples[0][0] === DIM_OTHER_BINARY_FUNCS && tuples[0][1] === UNKNOWN_KEY)) {
      const hops = [];
      for (let j = 1; j <= nChord - i; j++) hops.push(j);
      hops.push(-1);

      const result = visitNearbyDeterministicKey(functionKeyTuplesList, rootList, symbList, i, hops);
      functionKeyTuplesList = result.functionKeyTuplesList;
    }
  }

  // Process unrecognized and ambiguous chords (forward pass again)
  for (let i = 0; i < nChord - 1; i++) {
    const tuples = functionKeyTuplesList[i];
    if (tuples.length !== 1 || (tuples.length === 1 && tuples[0][0] === DIM_OTHER_BINARY_FUNCS && tuples[0][1] === UNKNOWN_KEY)) {
      const hops = [];
      for (let j = 1; j <= i; j++) hops.push(-j);
      hops.push(1);

      const result = visitNearbyDeterministicKey(functionKeyTuplesList, rootList, symbList, i, hops);
      functionKeyTuplesList = result.functionKeyTuplesList;
    }
  }

  // Process sandwiched chords
  for (let i = 0; i < nChord; i++) {
    if (functionKeyTuplesList[i].length === 0) {
      const result = rectifySandwichedChord(functionKeyTuplesList, rootList, symbList, i);
      functionKeyTuplesList = result.functionKeyTuplesList;
    }
  }

  // Modify last chord for completeness
  if (nChord > 1 && functionKeyTuplesList[nChord - 2].length === 1) {
    functionKeyTuplesList[nChord - 1] = [[DIM_STAY, functionKeyTuplesList[nChord - 2][0][1]]];
  }

  return functionKeyTuplesList;
}

function pruneFunctionKeyTuplesList(functionKeyTuplesList) {
  const nChord = functionKeyTuplesList.length;
  const functionKeyList = new Array(nChord).fill(null);

  for (let i = 0; i < nChord; i++) {
    const tuples = functionKeyTuplesList[i];
    if (tuples.length === 0) {
      functionKeyList[i] = [DIM_OTHER_BINARY_FUNCS, UNKNOWN_KEY];
    } else {
      functionKeyList[i] = tuples[0];
    }
  }

  return functionKeyList;
}

export function findKeyGivenChordTrack(chords) {
  const { rootList, symbList } = getRootSymbBassFromProgression(chords);

  let functionKeyTuplesList = getBinaryProgressionKeyGuesses(rootList, symbList);
  functionKeyTuplesList = rectifyKeyListWithQuaternaryTransitions(functionKeyTuplesList);
  functionKeyTuplesList = rectifyKeyListWithTernaryTransitions(functionKeyTuplesList, rootList, symbList);
  functionKeyTuplesList = rectifyKeyListWithRepetitionRewrite(functionKeyTuplesList);
  functionKeyTuplesList = alignChordWithDetectedKeys(functionKeyTuplesList, rootList, symbList);

  return pruneFunctionKeyTuplesList(functionKeyTuplesList);
}

export function functionKeyTuplesToStringTuples(functionKeyTuples, rootList, symbList) {
  const binaryFunctionList = functionKeyTuples.map(t => t[0]);
  const keys = functionKeyTuples.map(t => t[1]);
  const unaryFunctionList = binaryFunctionsToUnaryFunctions(binaryFunctionList);

  for (let i = 0; i < unaryFunctionList.length; i++) {
    if (unaryFunctionList[i] === DIM_OTHER_FUNCS) {
      const func = isInKeyAsGiven(keys[i], rootList[i], symbList[i]);
      if (func) {
        unaryFunctionList[i] = func;
      }
    }
  }

  const unaryFunctionStringList = unaryFunctionList.map(f => UNARY_FUNCTION_STRING_DICT[f] || 'unknown-function');
  const keyStringList = keys.map(k => KEY_INTEGER_TO_STRING[String(k)] || 'unknown');

  return unaryFunctionStringList.map((f, i) => [f, keyStringList[i]]);
}

export function analyzeChordProgression(chords) {
  const { rootList, symbList } = getRootSymbBassFromProgression(chords);
  const functionKeyTuples = findKeyGivenChordTrack(chords);
  const stringTuples = functionKeyTuplesToStringTuples(functionKeyTuples, rootList, symbList);

  return {
    functions: stringTuples.map(t => t[0]),
    keys: stringTuples.map(t => t[1]),
    details: stringTuples.map(t => ({ function: t[0], key: t[1] }))
  };
}
