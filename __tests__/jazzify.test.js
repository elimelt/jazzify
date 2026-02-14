import {
  identifyChord,
  notesToChordSymbol,
  detectKey,
  getExtensions,
  PitchNames,
  ChordSymbols,
  Intervals
} from '../src/index.js';

describe('Chord Identification', () => {
  test('identifies C major triad', () => {
    const result = identifyChord([60, 64, 67]);
    expect(result).toContain('C-major');
  });

  test('identifies C minor triad', () => {
    const result = identifyChord([60, 63, 67]);
    expect(result).toContain('C-minor');
  });

  test('identifies C dominant 7th', () => {
    const result = identifyChord([60, 64, 67, 70]);
    expect(result).toContain('C-dominant-seventh');
  });

  test('identifies C major 7th', () => {
    const result = identifyChord([60, 64, 67, 71]);
    expect(result).toContain('C-major-seventh');
  });

  test('identifies C minor 7th', () => {
    const result = identifyChord([60, 63, 67, 70]);
    expect(result).toContain('C-minor-seventh');
  });

  test('identifies C diminished', () => {
    const result = identifyChord([60, 63, 66]);
    expect(result).toContain('C-diminished');
  });

  test('identifies C augmented', () => {
    const result = identifyChord([60, 64, 68]);
    expect(result).toContain('C-augmented');
  });

  test('identifies different roots', () => {
    // G major
    const gMajor = identifyChord([67, 71, 74]);
    expect(gMajor[0]).toMatch(/G.*major/i);

    // F major
    const fMajor = identifyChord([65, 69, 72]);
    expect(fMajor[0]).toMatch(/F.*major/i);
  });
});

describe('notesToChordSymbol', () => {
  test('returns chord symbol object', () => {
    const result = notesToChordSymbol([60, 64, 67]);
    expect(result).toHaveLength(1);
    expect(result[0]).toHaveProperty('root');
    expect(result[0]).toHaveProperty('quality');
    expect(result[0]).toHaveProperty('bass');
  });

  test('detects inversions when enabled', () => {
    // C major first inversion (E in bass)
    const result = notesToChordSymbol([64, 67, 72], true, true);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('Key Detection', () => {
  test('detects C major from ii-V-I', () => {
    const progression = [
      [62, 65, 69],      // Dm
      [67, 71, 74, 77],  // G7
      [60, 64, 67]       // C
    ];
    const analysis = detectKey(progression);
    expect(analysis.keys).toContain('C-Major');
    expect(analysis.functions).toContain('tonic');
    expect(analysis.functions).toContain('dominant');
    expect(analysis.functions).toContain('subdominant');
  });

  test('returns correct structure', () => {
    const progression = [
      [60, 64, 67],
      [65, 69, 72]
    ];
    const analysis = detectKey(progression);
    expect(analysis).toHaveProperty('functions');
    expect(analysis).toHaveProperty('keys');
    expect(analysis).toHaveProperty('details');
    expect(Array.isArray(analysis.functions)).toBe(true);
    expect(Array.isArray(analysis.keys)).toBe(true);
  });
});

describe('Pitch Names', () => {
  test('converts pitch names to MIDI numbers', () => {
    const result = PitchNames.listPitchNameToNum(['C4', 'E4', 'G4']);
    expect(result).toEqual([60, 64, 67]);
  });

  test('converts MIDI to pitch name', () => {
    expect(PitchNames.midiToPitchName(60)).toBe('C4');
    expect(PitchNames.midiToPitchName(69)).toBe('A4');
  });

  test('handles flats and sharps', () => {
    expect(PitchNames.PITCH_NAME_TO_NUM['C#']).toBe(1);
    expect(PitchNames.PITCH_NAME_TO_NUM['Db']).toBe(1);
    expect(PitchNames.PITCH_NAME_TO_NUM['Bb']).toBe(10);
  });
});

describe('Intervals', () => {
  test('has correct interval values', () => {
    expect(Intervals.INT_m3).toBe(3);
    expect(Intervals.INT_M3).toBe(4);
    expect(Intervals.INT_5).toBe(7);
    expect(Intervals.INT_m7).toBe(10);
    expect(Intervals.INT_M7).toBe(11);
  });

  test('interval detection functions work', () => {
    expect(Intervals.is3rd(3)).toBe(true);
    expect(Intervals.is3rd(4)).toBe(true);
    expect(Intervals.is5th(7)).toBe(true);
    expect(Intervals.is7th(10)).toBe(true);
    expect(Intervals.is7th(11)).toBe(true);
  });
});

describe('Chord Extensions', () => {
  test('extends minor ii chord in major key', () => {
    const extensions = getExtensions(ChordSymbols.MINOR, 2, 0);
    expect(extensions.length).toBeGreaterThan(0);
  });

  test('extends dominant V chord in major key', () => {
    const extensions = getExtensions(ChordSymbols.DOM_7, 7, 0);
    expect(extensions.length).toBeGreaterThan(0);
  });
});

