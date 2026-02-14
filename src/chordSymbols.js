import * as INT from './intervals.js';

export const EXT_INT = '-interval';
export const EXT_2ND = '-second';
export const EXT_4TH = '-fourth';
export const EXT_6TH = '-sixth';
export const EXT_7TH = '-seventh';
export const EXT_MAJ = '-major';
export const EXT_DOM = '-dominant';
export const EXT_M7TH = '-major-seventh';
export const EXT_9TH = '-ninth';
export const EXT_M9TH = '-major-ninth';
export const EXT_11TH = '-11th';
export const EXT_M11TH = '-major-11th';
export const EXT_13TH = '-13th';
export const EXT_m13TH = '-minor-13th';
export const EXT_M13TH = '-major-13th';

export const EXT_2 = '-2';
export const EXT_4 = '-4';
export const EXT_a4 = '-#4';
export const EXT_b9 = '-b9';
export const EXT_11 = '-11';
export const EXT_a11 = '-#11';
export const EXT_a5 = '-#5';
export const EXT_b5 = '-b5';
export const EXT_b13 = '-b13';

export const INT2NAME = {
  0: 'unison-interval',
  [INT.INT_m2]: 'minor-second-interval',
  [INT.INT_M2]: 'major-second-interval',
  [INT.INT_m3]: 'minor-third-interval',
  [INT.INT_M3]: 'major-third-interval',
  [INT.INT_4]: 'fourth-interval',
  [INT.INT_a4]: 'tritone-interval',
  [INT.INT_5]: 'fifth-interval',
  [INT.INT_a5]: 'augmented-fifth-interval',
  [INT.INT_M6]: 'sixth-interval',
  [INT.INT_m7]: 'minor-seventh-interval',
  [INT.INT_M7]: 'major-seventh-interval',
  [INT.INT_8]: 'octave-interval',
  [INT.INT_m9]: 'minor-ninth-interval',
  [INT.INT_M9]: 'major-ninth-interval',
  [INT.INT_m10]: 'minor-third-interval',
  [INT.INT_M10]: 'major-third-interval',
  [INT.INT_11]: 'fourth-interval',
  [INT.INT_a11]: 'tritone-interval',
  [INT.INT_12]: 'fifth-interval',
  [INT.INT_m13]: 'augmented-fifth-interval',
  [INT.INT_M13]: 'sixth-interval',
  [INT.INT_m14]: 'minor-seventh-interval',
  [INT.INT_M14]: 'major-seventh-interval'
};

export const INT2EXT = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-2',
  [INT.INT_4]: '-4',
  [INT.INT_a4]: '-#4',
  [INT.INT_a5]: '-#5',
  [INT.INT_M6]: '-6',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_m13]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_MAJ = {
  [INT.INT_m2]: '-b2',
  [INT.INT_m3]: '-minor3',
  [INT.INT_4]: '-4',
  [INT.INT_a4]: '-b5',
  [INT.INT_a5]: '-#5',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_m13]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_MAJ_a4 = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-2',
  [INT.INT_m3]: '-minor3',
  [INT.INT_4]: '-4',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11'
};

export const INT2EXT_MIN = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-2',
  [INT.INT_M3]: '-major3',
  [INT.INT_4]: '-4',
  [INT.INT_a4]: '-b5',
  [INT.INT_a5]: '-#5',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_M10]: '-major10',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_m13]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_MIN_4 = {
  [INT.INT_M2]: '-2',
  [INT.INT_M3]: '-major3',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_M10]: '-major3'
};

export const INT2EXT_DOM = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_m3]: '-#9',
  [INT.INT_4]: '-11',
  [INT.INT_a4]: '-#11',
  [INT.INT_a5]: '-#5',
  [INT.INT_M6]: '-13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_a12]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_DOM_a5 = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_m3]: '-#9',
  [INT.INT_4]: '-11',
  [INT.INT_a4]: '-#11',
  [INT.INT_M6]: '-13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_DOM_b5 = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_m3]: '-#9',
  [INT.INT_4]: '-11',
  [INT.INT_a5]: '-#5',
  [INT.INT_M6]: '-13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a12]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_SUS = {
  [INT.INT_m2]: '-b2',
  [INT.INT_a4]: '-#11',
  [INT.INT_a5]: '-#5',
  [INT.INT_M6]: '-13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_a11]: '-#11',
  [INT.INT_a12]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_AUG = {
  [INT.INT_M2]: '-2',
  [INT.INT_4]: '-11',
  [INT.INT_a4]: '-#11',
  [INT.INT_5]: '-add5',
  [INT.INT_M6]: '-13',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_12]: '-add5',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_AUG_M7 = {
  [INT.INT_M2]: '-2',
  [INT.INT_a2]: '-#9',
  [INT.INT_4]: '-11',
  [INT.INT_a4]: '-#11',
  [INT.INT_5]: '-add5',
  [INT.INT_M6]: '-13',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_a9]: '-#9',
  [INT.INT_11]: '-11',
  [INT.INT_a11]: '-#11',
  [INT.INT_12]: '-add5',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_DIM = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_M3]: '-major3',
  [INT.INT_4]: '-11',
  [INT.INT_5]: '-add5',
  [INT.INT_a5]: '-b13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_11]: '-11',
  [INT.INT_12]: '-add5',
  [INT.INT_a12]: '-b13'
};

export const INT2EXT_DIM_M7 = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_M3]: '-major3',
  [INT.INT_4]: '-11',
  [INT.INT_5]: '-add5',
  [INT.INT_a5]: '-b13',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_11]: '-11',
  [INT.INT_12]: '-add5',
  [INT.INT_a12]: '-b13'
};

export const INT2EXT_HALFDIM = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-9',
  [INT.INT_M3]: '-major3',
  [INT.INT_4]: '-11',
  [INT.INT_5]: '-add5',
  [INT.INT_a5]: '-b13',
  [INT.INT_M6]: '-13',
  [INT.INT_M7]: '-major7',
  [INT.INT_m9]: '-b9',
  [INT.INT_M9]: '-9',
  [INT.INT_11]: '-11',
  [INT.INT_12]: '-add5',
  [INT.INT_a12]: '-b13',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_ALT = {
  [INT.INT_m2]: '-b2',
  [INT.INT_M2]: '-2',
  [INT.INT_4]: '-11',
  [INT.INT_M6]: '-13',
  [INT.INT_M9]: '-9',
  [INT.INT_11]: '-11',
  [INT.INT_12]: '-add5',
  [INT.INT_M13]: '-13'
};

export const INT2EXT_RULES_ALL = [
  INT2EXT_MAJ, INT2EXT_MAJ_a4, INT2EXT_MIN, INT2EXT_MIN_4,
  INT2EXT_DOM, INT2EXT_DOM_a5, INT2EXT_DOM_b5, INT2EXT_SUS,
  INT2EXT_AUG, INT2EXT_AUG_M7, INT2EXT_DIM, INT2EXT_DIM_M7,
  INT2EXT_HALFDIM, INT2EXT_ALT
];

export const EXT2INT = {
  [EXT_2]: INT.INT_M2,
  [EXT_4]: INT.INT_4,
  [EXT_a4]: INT.INT_a4,
  [EXT_b9]: INT.INT_m9,
  [EXT_11]: INT.INT_11,
  [EXT_a11]: INT.INT_a11,
  [EXT_a5]: INT.INT_a5,
  [EXT_b5]: INT.INT_a4,
  [EXT_b13]: INT.INT_m13
};

for (const rules of INT2EXT_RULES_ALL) {
  for (const [intVal, ext] of Object.entries(rules)) {
    if (!(ext in EXT2INT)) {
      EXT2INT[ext] = parseInt(intVal, 10);
    }
  }
}

export const POSSIBLE_EXTS = [];
for (const rules of INT2EXT_RULES_ALL) {
  for (const ext of Object.values(rules)) {
    if (!POSSIBLE_EXTS.includes(ext)) {
      POSSIBLE_EXTS.push(ext);
    }
  }
}

export const UNK_CHORD = 'unknown';

export const MAJOR = 'major';
export const MAJOR_INT = MAJOR + EXT_INT;
export const MAJOR_2 = MAJOR + EXT_2;
export const MAJOR_4 = MAJOR + EXT_4;
export const MAJOR_b5 = MAJOR + EXT_b5;
export const MAJOR_a5 = MAJOR + EXT_a5;
export const MAJOR_a4 = MAJOR + EXT_a4;
export const MAJOR_6 = MAJOR + EXT_6TH;
export const MAJOR_7 = MAJOR + EXT_7TH;
export const MAJOR_9 = MAJOR + EXT_9TH;
export const MAJOR_67 = MAJOR + EXT_6TH + EXT_7TH;
export const MAJOR_69 = MAJOR + EXT_6TH + EXT_9TH;
export const MAJOR_6_11 = MAJOR + EXT_6TH + EXT_11TH;
export const MAJOR_6_a11 = MAJOR + EXT_6TH + EXT_a11;
export const MAJOR_11 = MAJOR + EXT_11TH;
export const MAJOR_a11 = MAJOR + EXT_7TH + EXT_a11;
export const MAJOR_13 = MAJOR + EXT_13TH;
export const MAJOR_13_a11 = MAJOR + EXT_13TH + EXT_a11;

export const MINOR = 'minor';
export const MINOR_INT = MINOR + EXT_INT;
export const MINOR_2 = MINOR + EXT_2;
export const MINOR_4 = MINOR + EXT_4;
export const MINOR_6 = MINOR + EXT_6TH;
export const MINOR_7 = MINOR + EXT_7TH;
export const MINOR_67 = MINOR + EXT_6TH + EXT_7TH;
export const MINOR_9 = MINOR + EXT_9TH;
export const MINOR_69 = MINOR + EXT_6TH + EXT_9TH;
export const MINOR_6_11 = MINOR + EXT_6TH + EXT_11TH;
export const MINOR_6_a11 = MINOR + EXT_6TH + EXT_a11;
export const MINOR_11 = MINOR + EXT_11TH;
export const MINOR_a11 = MINOR + EXT_a11;
export const MINOR_13 = MINOR + EXT_13TH;
export const MINOR_13_a11 = MINOR + EXT_13TH + EXT_a11;

export const MINOR_M7 = MINOR + EXT_M7TH;
export const MINOR_6_M7 = MINOR + EXT_6TH + EXT_M7TH;
export const MINOR_69_M7 = MINOR + EXT_6TH + EXT_9TH + EXT_M7TH;
export const MINOR_6_M11 = MINOR + EXT_6TH + EXT_11TH + EXT_M7TH;
export const MINOR_6_M7_a11 = MINOR + EXT_6TH + EXT_M7TH + EXT_a11;
export const MINOR_9_M7 = MINOR + EXT_9TH + EXT_M7TH;
export const MINOR_11_M7 = MINOR + EXT_11TH + EXT_M7TH;
export const MINOR_a11_M7 = MINOR + EXT_M7TH + EXT_a11;
export const MINOR_13_M7 = MINOR + EXT_13TH + EXT_M7TH;
export const MINOR_13_M7_a11 = MINOR + EXT_13TH + EXT_M7TH + EXT_a11;

export const DOM = 'dominant';
export const DOM_7 = DOM + EXT_7TH;
export const DOM_7_a5 = DOM + EXT_7TH + EXT_a5;
export const DOM_7_b5 = DOM + EXT_7TH + EXT_b5;
export const DOM_9 = DOM + EXT_9TH;
export const DOM_11 = DOM + EXT_11TH;
export const DOM_13 = DOM + EXT_13TH;
export const DOM_7b9 = DOM + EXT_7TH + EXT_b9;
export const DOM_11b9 = DOM + EXT_11TH + EXT_b9;
export const DOM_13b9 = DOM + EXT_13TH + EXT_b9;
export const DOM_7_a11 = DOM + EXT_7TH + EXT_a11;
export const DOM_13_a11 = DOM + EXT_13TH + EXT_a11;
export const DOM_a5_9 = DOM + EXT_9TH + EXT_a5;
export const DOM_a5_11 = DOM + EXT_11TH + EXT_a5;
export const DOM_a5_13 = DOM + EXT_13TH + EXT_a5;
export const DOM_a5_7b9 = DOM + EXT_7TH + EXT_a5 + EXT_b9;
export const DOM_a5_11b9 = DOM + EXT_11TH + EXT_a5 + EXT_b9;
export const DOM_a5_13b9 = DOM + EXT_13TH + EXT_a5 + EXT_b9;
export const DOM_a5_7_a11 = DOM + EXT_7TH + EXT_a11;
export const DOM_a5_13_a11 = DOM + EXT_13TH + EXT_a5 + EXT_a11;
export const DOM_b5_9 = DOM + EXT_9TH + EXT_a5;
export const DOM_b5_11 = DOM + EXT_11TH + EXT_a5;
export const DOM_b5_13 = DOM + EXT_13TH + EXT_a5;
export const DOM_b5_7b9 = DOM + EXT_7TH + EXT_a5 + EXT_b9;
export const DOM_b5_11b9 = DOM + EXT_11TH + EXT_a5 + EXT_b9;
export const DOM_b5_13b9 = DOM + EXT_13TH + EXT_a5 + EXT_b9;

export const SUS = 'suspended';
export const SUS_2 = SUS + EXT_2ND;
export const SUS_7 = SUS + EXT_7TH;
export const SUS_M7 = SUS + EXT_M7TH;
export const SUS_13 = SUS + EXT_13TH;
export const SUS_M13 = SUS + EXT_MAJ + EXT_13TH;

export const AUG = 'augmented';
export const AUG_M7 = AUG + EXT_M7TH;
export const AUG_M7_M9 = AUG + EXT_MAJ + EXT_9TH;
export const AUG_M7_M11 = AUG + EXT_MAJ + EXT_11TH;
export const AUG_M7_a11 = AUG + EXT_MAJ + EXT_a11;
export const AUG_M7_M13 = AUG + EXT_MAJ + EXT_13TH;
export const AUG_M7_M13_a11 = AUG + EXT_MAJ + EXT_13TH + EXT_a11;

export const DIM = 'diminished';
export const DIM_7 = DIM + EXT_7TH;
export const DIM_M7 = DIM + EXT_M7TH;
export const DIM_9 = DIM + EXT_9TH;
export const DIM_M9 = DIM + EXT_MAJ + EXT_9TH;

export const HALFDIM = 'half-diminished';
export const HALFDIM_7 = HALFDIM + EXT_7TH;
export const HALFDIM_9 = HALFDIM + EXT_9TH;
export const HALFDIM_11 = HALFDIM + EXT_11TH;
export const HALFDIM_b13 = HALFDIM + EXT_b13;

export const ALT = 'alt';

export const CHORD_2_VOICING = {
  [MAJOR]: [INT.INT_M3, INT.INT_5, INT.INT_8],
  [MAJOR_INT]: [INT.INT_M3, INT.INT_8, INT.INT_M10],
  [MAJOR_2]: [INT.INT_M2, INT.INT_M3, INT.INT_5],
  [MAJOR_4]: [INT.INT_M3, INT.INT_4, INT.INT_5, INT.INT_8],
  [MAJOR_b5]: [INT.INT_M3, INT.INT_a4, INT.INT_8],
  [MAJOR_a5]: [INT.INT_M3, INT.INT_5, INT.INT_a5, INT.INT_8],
  [MAJOR_a4]: [INT.INT_M3, INT.INT_a4, INT.INT_5, INT.INT_8],
  [MAJOR_6]: [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_8],
  [MAJOR_7]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_8],
  [MAJOR_9]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_M9],
  [MAJOR_67]: [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_M7],
  [MAJOR_69]: [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_M9],
  [MAJOR_6_11]: [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_M9, INT.INT_11],
  [MAJOR_6_a11]: [INT.INT_M3, INT.INT_5, INT.INT_M6, INT.INT_M9, INT.INT_a11],
  [MAJOR_11]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_11],
  [MAJOR_a11]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_a11],
  [MAJOR_13]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_11, INT.INT_M13],
  [MAJOR_13_a11]: [INT.INT_M3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_a11, INT.INT_M13],

  [MINOR]: [INT.INT_m3, INT.INT_5, INT.INT_8],
  [MINOR_INT]: [INT.INT_m3, INT.INT_8, INT.INT_m10],
  [MINOR_2]: [INT.INT_M2, INT.INT_m3, INT.INT_5],
  [MINOR_4]: [INT.INT_m3, INT.INT_4, INT.INT_5, INT.INT_8],
  [MINOR_6]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_8],
  [MINOR_7]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_8],
  [MINOR_67]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_m7],
  [MINOR_9]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_M9],
  [MINOR_69]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M9],
  [MINOR_6_11]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M9, INT.INT_11],
  [MINOR_6_a11]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M9, INT.INT_a11],
  [MINOR_11]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_M9, INT.INT_11],
  [MINOR_a11]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_M9, INT.INT_a11],
  [MINOR_13]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_M9, INT.INT_11, INT.INT_M13],
  [MINOR_13_a11]: [INT.INT_m3, INT.INT_5, INT.INT_m7, INT.INT_M9, INT.INT_a11, INT.INT_M13],

  [MINOR_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M7],
  [MINOR_6_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7],
  [MINOR_69_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7, INT.INT_M9],
  [MINOR_6_M11]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7, INT.INT_11],
  [MINOR_6_M7_a11]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7, INT.INT_a11],
  [MINOR_9_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M7, INT.INT_M9],
  [MINOR_11_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_11],
  [MINOR_a11_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M7, INT.INT_M9, INT.INT_a11],
  [MINOR_13_M7]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7, INT.INT_M9, INT.INT_11],
  [MINOR_13_M7_a11]: [INT.INT_m3, INT.INT_5, INT.INT_M6, INT.INT_M7, INT.INT_M9, INT.INT_a11],

  [DOM_7]: [INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_8],
  [DOM_7_a5]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_8],
  [DOM_7_b5]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_8],
  [DOM_9]: [INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_M9],
  [DOM_11]: [INT.INT_5, INT.INT_m7, INT.INT_M9, INT.INT_M10],
  [DOM_13]: [INT.INT_M3, INT.INT_M6, INT.INT_m7, INT.INT_M9],
  [DOM_7b9]: [INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_m9],
  [DOM_11b9]: [INT.INT_M3, INT.INT_5, INT.INT_m7, INT.INT_m9, INT.INT_11],
  [DOM_13b9]: [INT.INT_M3, INT.INT_M6, INT.INT_m7, INT.INT_m9],
  [DOM_7_a11]: [INT.INT_M3, INT.INT_m7, INT.INT_M9, INT.INT_a11],
  [DOM_13_a11]: [INT.INT_M3, INT.INT_M6, INT.INT_m7, INT.INT_M9, INT.INT_a11],

  [DOM_a5_9]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_M9],
  [DOM_a5_11]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_M9, INT.INT_11],
  [DOM_a5_13]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_M9, INT.INT_M13],
  [DOM_a5_7b9]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_m9],
  [DOM_a5_11b9]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_m9, INT.INT_11],
  [DOM_a5_13b9]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_m9, INT.INT_M13],
  [DOM_a5_7_a11]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_M9, INT.INT_a11],
  [DOM_a5_13_a11]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_M9, INT.INT_a11, INT.INT_M13],

  [DOM_b5_9]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_M9],
  [DOM_b5_11]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_M9, INT.INT_11],
  [DOM_b5_13]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_M9, INT.INT_M13],
  [DOM_b5_7b9]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_m9],
  [DOM_b5_11b9]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_m9, INT.INT_11],
  [DOM_b5_13b9]: [INT.INT_M3, INT.INT_a4, INT.INT_m7, INT.INT_m9, INT.INT_M13],

  [SUS]: [INT.INT_M2, INT.INT_4, INT.INT_M6],
  [SUS_2]: [INT.INT_M2, INT.INT_5],
  [SUS_7]: [INT.INT_4, INT.INT_5, INT.INT_m7, INT.INT_M9],
  [SUS_M7]: [INT.INT_4, INT.INT_5, INT.INT_M7, INT.INT_M9],
  [SUS_13]: [INT.INT_4, INT.INT_M6, INT.INT_m7, INT.INT_M9],
  [SUS_M13]: [INT.INT_4, INT.INT_M6, INT.INT_M7, INT.INT_M9],

  [AUG]: [INT.INT_M3, INT.INT_a5, INT.INT_8],
  [AUG_M7]: [INT.INT_M3, INT.INT_a5, INT.INT_M7],
  [AUG_M7_M9]: [INT.INT_M3, INT.INT_a5, INT.INT_M7, INT.INT_M9],
  [AUG_M7_M11]: [INT.INT_M3, INT.INT_a5, INT.INT_M7, INT.INT_M9, INT.INT_11],
  [AUG_M7_a11]: [INT.INT_M3, INT.INT_a5, INT.INT_M7, INT.INT_M9, INT.INT_a11],
  [AUG_M7_M13]: [INT.INT_M3, INT.INT_a5, INT.INT_M6, INT.INT_M7, INT.INT_M9],
  [AUG_M7_M13_a11]: [INT.INT_M3, INT.INT_a5, INT.INT_M6, INT.INT_M7, INT.INT_M9, INT.INT_a11],

  [DIM]: [INT.INT_m3, INT.INT_a4, INT.INT_8],
  [DIM_7]: [INT.INT_m3, INT.INT_a4, INT.INT_M6, INT.INT_8],
  [DIM_M7]: [INT.INT_m3, INT.INT_a4, INT.INT_M7],
  [DIM_9]: [INT.INT_m3, INT.INT_a4, INT.INT_M6, INT.INT_M9],
  [DIM_M9]: [INT.INT_m3, INT.INT_a4, INT.INT_M7, INT.INT_M9],

  [HALFDIM_7]: [INT.INT_m3, INT.INT_a4, INT.INT_m7],
  [HALFDIM_9]: [INT.INT_m3, INT.INT_a4, INT.INT_m7, INT.INT_M9],
  [HALFDIM_11]: [INT.INT_a4, INT.INT_m7, INT.INT_8, INT.INT_11],
  [HALFDIM_b13]: [INT.INT_a4, INT.INT_m7, INT.INT_M9, INT.INT_11, INT.INT_m13],

  [ALT]: [INT.INT_M3, INT.INT_a5, INT.INT_m7, INT.INT_m10],

  // Interval voicings
  [INT2NAME[0]]: [INT.INT_8],
  [INT2NAME[INT.INT_m2]]: [INT.INT_m9],
  [INT2NAME[INT.INT_M2]]: [INT.INT_M9],
  [INT2NAME[INT.INT_m3]]: [INT.INT_m3],
  [INT2NAME[INT.INT_M3]]: [INT.INT_M3],
  [INT2NAME[INT.INT_4]]: [INT.INT_4],
  [INT2NAME[INT.INT_a4]]: [INT.INT_a4],
  [INT2NAME[INT.INT_5]]: [INT.INT_5],
  [INT2NAME[INT.INT_a5]]: [INT.INT_a5],
  [INT2NAME[INT.INT_M6]]: [INT.INT_M6],
  [INT2NAME[INT.INT_m7]]: [INT.INT_m7],
  [INT2NAME[INT.INT_M7]]: [INT.INT_M7],
  [INT2NAME[INT.INT_8]]: [INT.INT_8],
  [INT2NAME[INT.INT_m9]]: [INT.INT_m9],
  [INT2NAME[INT.INT_M9]]: [INT.INT_M9],
  [INT2NAME[INT.INT_m10]]: [INT.INT_m10],
  [INT2NAME[INT.INT_M10]]: [INT.INT_M10],
  [INT2NAME[INT.INT_11]]: [INT.INT_11],
  [INT2NAME[INT.INT_a11]]: [INT.INT_a11],
  [INT2NAME[INT.INT_12]]: [INT.INT_12],
  [INT2NAME[INT.INT_m13]]: [INT.INT_m13],
  [INT2NAME[INT.INT_M13]]: [INT.INT_M13],
  [INT2NAME[INT.INT_m14]]: [INT.INT_m14],
  [INT2NAME[INT.INT_M14]]: [INT.INT_M14]
};

export function getExtensions(chordType) {
  const extensions = [];
  for (const ext of POSSIBLE_EXTS) {
    if (chordType.includes(ext)) {
      extensions.push(ext);
    }
  }
  return extensions;
}

export function removeExtension(chordType) {
  let result = chordType;
  for (const ext of POSSIBLE_EXTS) {
    result = result.replace(ext, '');
  }
  return result;
}

