export * as Intervals from './intervals.js';
export * as PitchNames from './pitchNames.js';
export * as Scales from './scales.js';
export * as ChordSymbols from './chordSymbols.js';

export {
  getBassChroma24,
  rectifyChroma24,
  chroma24To12,
  chroma24ToChordQuality,
  bassChroma24ToChordSymbol,
  notesToChordSymbol,
  notesToChordName,
  bassChroma24ToChordName,
  formChordName,
  chordToVoicing,
  invert,
  invInvert,
  invertNoChroma24,
  invInvertNoChroma24,
  removeBass,
  IMP_HIGH,
  IMP_MID,
  IMP_LOW,
  IMP_NA
} from './chord2symbol.js';

export {
  UNKNOWN_KEY,
  KEY_MINOR_2_PARALLEL_MAJOR,
  toMajorKey,
  toMinorKey,
  toCanonicalKey,
  KEY_INTEGER_TO_STRING,
  findPosIn12,
  isMajorQuality,
  isMinorQuality,
  has7_9_11_13Extension,
  canBeDominant,
  mustBeDominant,
  isInKeyAsGiven,
  findKeyGivenChordTrack,
  getRootSymbBassFromProgression,
  getBinaryProgressionKeyGuesses,
  getBinaryHarmonyFunctions,
  functionKeyTuplesToStringTuples,
  analyzeChordProgression,
  binaryFunctionsToUnaryFunctions,
  getBinaryHarmonyFunctionFromUnary,
  DIM_TONIC,
  DIM_SUBDOMINANT,
  DIM_DOMINANT,
  DIM_DOUBLE_DOMINANT,
  DIM_OTHER_FUNCS,
  DIM_STAY,
  DIM_T2D,
  DIM_T2S,
  DIM_D2T,
  DIM_S2D,
  DIM_S2T,
  DIM_T2DD,
  DIM_S2DD,
  DIM_DD2D,
  DIM_DD2S,
  DIM_OTHER_BINARY_FUNCS,
  UNARY_FUNCTION_STRING_DICT,
  BINARY_FUNCTION_STRING_DICT
} from './findKey.js';

export {
  extendChord,
  getAllExtendedChords,
  MAJOR_CHORD_EXTEND_RULES,
  MINOR_CHORD_EXTEND_RULES,
  DOM_CHORD_EXTEND_RULES,
  SUS_CHORD_EXTEND_RULES,
  AUG_CHORD_EXTEND_RULES,
  DIM_CHORD_EXTEND_RULES
} from './extendChords.js';

export { notesToChordName as identifyChord } from './chord2symbol.js';
export { analyzeChordProgression as detectKey } from './findKey.js';
export { extendChord as getExtensions } from './extendChords.js';

