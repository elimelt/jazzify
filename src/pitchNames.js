export const PITCH_NAME_TO_NUM = {
  'C': 0, 'B#': 0,
  'C#': 1, 'Db': 1,
  'D': 2,
  'D#': 3, 'Eb': 3,
  'E': 4, 'Fb': 4,
  'F': 5, 'E#': 5,
  'F#': 6, 'Gb': 6,
  'G': 7,
  'G#': 8, 'Ab': 8,
  'A': 9,
  'A#': 10, 'Bb': 10,
  'B': 11, 'Cb': 11
};

// Array for O(1) index access - use PITCH_NUM_TO_NAME[pitchClass % 12]
export const PITCH_NUM_TO_NAME = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export function parsePitchNameWithOctave(pitchNameWithOctave, defaultBias = 48) {
  let sep = 0;
  for (const char of pitchNameWithOctave) {
    if (/\d/.test(char)) break;
    sep++;
  }

  const name = pitchNameWithOctave.slice(0, sep);
  const bias = sep === pitchNameWithOctave.length
    ? defaultBias
    : (parseInt(pitchNameWithOctave.slice(sep), 10) + 1) * 12;

  return { name, bias };
}

export function listPitchNameToNum(pitchNames, defaultBias = 48, ordered = false) {
  const result = [];
  let previousNum = defaultBias;

  for (const pitchName of pitchNames) {
    const { name, bias } = parsePitchNameWithOctave(pitchName, defaultBias);
    const num = PITCH_NAME_TO_NUM[name];

    if (!ordered) {
      result.push(num + bias);
    } else {
      let thisNum = num + defaultBias;
      while (thisNum < previousNum) {
        thisNum += 12;
      }
      result.push(thisNum);
      previousNum = thisNum;
    }
  }

  return result.sort((a, b) => a - b);
}

export function midiToPitchName(midiNumber) {
  const pitchClass = midiNumber % 12;
  const octave = Math.floor(midiNumber / 12) - 1;
  return PITCH_NUM_TO_NAME[pitchClass] + octave;
}

export function pitchNameToMidi(pitchName) {
  const { name, bias } = parsePitchNameWithOctave(pitchName, 60);
  return PITCH_NAME_TO_NUM[name] + bias;
}

