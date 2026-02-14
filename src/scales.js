import { PITCH_NAME_TO_NUM, PITCH_NUM_TO_NAME } from './pitchNames.js';

export const SCALE_INTERVALS = {
  Ionian:         [2, 2, 1, 2, 2, 2, 1],
  Dorian:         [2, 1, 2, 2, 2, 1, 2],
  Phrygian:       [1, 2, 2, 2, 1, 2, 2],
  'Phrygian#3':   [1, 3, 1, 2, 1, 2, 2],
  Lydian:         [2, 2, 2, 1, 2, 2, 1],
  Mixolydian:     [2, 2, 1, 2, 2, 1, 2],
  Aeolian:        [2, 1, 2, 2, 1, 2, 2],
  Locrian:        [1, 2, 2, 1, 2, 2, 2],
  melodic_minor:  [2, 1, 2, 2, 2, 2, 1],
  Phrigidorian:   [1, 2, 2, 2, 2, 1, 2],
  Lydian_aug:     [2, 2, 2, 2, 1, 2, 1],
  Lydian_dom:     [2, 2, 2, 1, 2, 1, 2],
  melodic_major:  [2, 2, 1, 2, 1, 2, 2],
  half_dim:       [2, 1, 2, 1, 2, 2, 2],
  alt:            [1, 2, 1, 2, 2, 2, 2],
  harmonic_minor: [2, 1, 2, 2, 1, 3, 1],
  pent_major:     [2, 2, 3, 2, 3],
  pent_minor:     [3, 2, 2, 3, 2],
  blues_major:    [2, 1, 1, 3, 2, 3],
  blues_minor:    [3, 2, 1, 1, 3, 2],
  dim_1:          [1, 2, 1, 2, 1, 2, 1, 2],
  dim_2:          [2, 1, 2, 1, 2, 1, 2, 1],
  whole_tone:     [2, 2, 2, 2, 2, 2],
  chromatic:      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
};

export function getScalePitches(rootNote, scaleName) {
  const scaleMultiHot = new Array(12).fill(0);
  const scalePitchNums = [];

  let thisId;
  if (typeof rootNote === 'number') {
    thisId = rootNote % 12;
  } else if (typeof rootNote === 'string') {
    thisId = PITCH_NAME_TO_NUM[rootNote];
  } else {
    throw new TypeError('Incorrect format of scale root note.');
  }

  scalePitchNums.push(thisId);
  scaleMultiHot[thisId] = 1;

  const intervals = SCALE_INTERVALS[scaleName];
  if (!intervals) {
    throw new Error(`Unknown scale: ${scaleName}`);
  }

  for (const step of intervals) {
    thisId = (thisId + step) % 12;
    scaleMultiHot[thisId] = 1;
    if (!scalePitchNums.includes(thisId)) {
      scalePitchNums.push(thisId);
    }
  }

  return { multiHot: scaleMultiHot, pitchNums: scalePitchNums };
}

export function getScaleMidi(rootNote, scaleName, startOctave = 4, numOctaves = 1) {
  const { pitchNums } = getScalePitches(rootNote, scaleName);
  const midiNotes = [];

  for (let oct = 0; oct < numOctaves; oct++) {
    const octaveBase = (startOctave + 1 + oct) * 12;
    for (const pc of pitchNums) {
      midiNotes.push(octaveBase + pc);
    }
  }

  return midiNotes.sort((a, b) => a - b);
}

export function formatScaleName(rootNote, scaleName) {
  const root = typeof rootNote === 'number'
    ? PITCH_NUM_TO_NAME[rootNote % 12]
    : rootNote;
  return `${root} ${scaleName}`;
}

