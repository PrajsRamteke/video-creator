'use strict';

// Miso calls up a third and a step. Fizz leaps up a fourth and tumbles back.
// Keep that little exchange recognizable when the tempo, key or players change.
module.exports = function score(E, T) {
  const part = (inst, vol, pan, gate, mel) => ({ inst, vol, pan, gate, mel });
  const hook = 'E4:2 G4:1 A4:1 D5:2 C5:2';

  // The first six beats fit the animated logo. Later, the two leads trade places.
  E.defTune('theme', {
    bpm: 144, swing: 0.11,
    ch: 'C C F Dm.G7 C Am D7 G7 F Fm C.G7 C',
    bass: ['oompah', 'tuba', 0.48], comp: ['offbeat', 'uke', 0.22, -0.3], drums: 'polka',
    parts: [
      part('clar', 0.34, -0.12, 0.8, `
        ${hook} | G4:1 A4:1 C5:2 R:4 | A4:2 C5:1 D5:1 G5:2 F5:2 | E5:1 D5:1 C5:1 A4:1 B4:2 R:2 |
        ${hook} | C5:1 E5:1 A5:2 R:4 | F#5:3 E5:1 D5:1 C5:1 A4:2 | B4:1 R:1 G4:2 R:2 G4:2 |
        R:4 C5:2 A4:2 | R:4 C5:2 Ab4:2 | E4:1 G4:1 A4:1 C5:1 D5:2 B4:2 | C5:3 R:1 G4:1 R:1 C5:1 R:1`),
      part('marimba', 0.4, 0.24, 1, `
        E5:2 G5:1 A5:1 D6:2 C6:2 | R:4 G5:1 A5:1 C6:2 | A5:4 C6:4 | R:6 D5:1 F5:1 |
        E5:2 G5:1 A5:1 D6:2 C6:2 | R:4 A5:1 G5:1 E5:1 C5:1 | D5:4 F#5:4 | G5:4 B5:2 R:2 |
        A5:1 G5:1 F5:1 C5:1 R:4 | Ab5:1 G5:1 F5:1 C5:1 R:4 | G5:2 E5:2 F5:2 D5:2 | C5:4 G5:2 C6:2`),
      part('brass', 0.2, 0.08, 0.72, `
        C4:2 E4:1 F4:1 G4:2 E4:2 | E4:1 F4:1 G4:2 R:4 | R:8 | R:8 |
        C4:2 E4:1 F4:1 G4:2 E4:2 | E4:1 A4:1 C5:2 R:4 | R:8 | R:4 D4:1 G4:1 B4:1 D5:1 |
        F5:3 E5:1 F5:2 C5:2 | F5:3 E5:1 F5:2 C5:2 | C4:2 E4:2 G4:2 F4:2 | E4:3 R:1 D4:2 E4:2`),
    ],
  });

  // Swinging whisk, wooden spoons and plucked strings in the bakery.
  E.defTune('bake', {
    bpm: 120, swing: 0.19,
    ch: 'C A7 Dm G7 Em.A7 Dm Fm.G7 C',
    bass: ['habanera', 'bassp', 0.53], comp: ['offbeat', 'uke', 0.21, -0.24], drums: 'brush',
    parts: [
      part('marimba', 0.45, 0.16, 1, `
        ${hook} | R:1 E4:1 G4:2 C#5:1 B4:1 A4:2 | F4:2 A4:1 C5:1 E5:2 D5:2 | R:1 G4:1 B4:2 D5:2 R:2 |
        R:5 A4:1 C#5:1 E5:1 | R:4 A4:1 D5:1 F5:2 | C5:2 Ab4:2 B4:3 D5:1 | C5:2 G4:1 E4:1 R:2 C4:2`),
      part('clar', 0.27, -0.13, 0.77, `
        R:6 G4:2 | G4:3 E4:1 R:4 | R:6 A4:2 | B4:3 D5:1 F5:2 E5:1 D5:1 |
        B4:2 D5:1 E5:1 G5:2 E5:2 | F5:3 E5:1 D5:2 R:2 | Ab4:2 F4:2 G4:3 F4:1 | E4:3 R:1 C4:1 R:1 G3:2`),
      part('pizz', 0.22, 0.33, 0.6, `
        C5:4 R:2 E5:1 G5:1 | A5:4 R:4 | D5:4 R:2 F5:1 A5:1 | G5:4 R:4 |
        E5:2 B4:2 C#5:4 | D5:2 F5:2 R:4 | R:4 D5:2 B4:2 | C5:2 R:2 G5:2 C6:2`),
    ],
  });

  // Bassoon sneaks ahead. The xylophone catches up between footsteps.
  E.defTune('tiptoe', {
    bpm: 100, swing: 0.15,
    ch: 'Am E7 Am A7 Dm Am B7.E7 Am',
    bass: ['tiptoe', 'bassp', 0.5], comp: ['offbeat', 'pizz', 0.18, 0.3], drums: 'tick',
    parts: [
      part('bassoon', 0.36, -0.15, 0.61, `
        C4:2 E4:1 F4:1 B4:2 A4:2 | G#4:2 R:1 E4:1 R:4 | A3:1 R:2 B3:1 C4:2 E4:2 | G4:1 F#4:1 G4:2 R:4 |
        F4:2 A4:1 Bb4:1 E5:2 D5:2 | C5:3 A4:1 R:4 | B3:2 D#4:2 E4:2 G#4:2 | A4:1 R:1 E4:1 R:1 A3:1 R:3`),
      part('xylo', 0.34, 0.24, 1, `
        R:8 | R:4 E5:1 F5:1 E5:1 B4:1 | C5:2 R:4 E5:2 | R:4 E5:1 F5:1 E5:1 C#5:1 |
        D5:4 R:4 | R:4 C5:1 D5:1 C5:1 A4:1 | B4:2 R:2 B4:2 D5:2 | C5:1 R:1 A4:1 R:3 E5:1 R:1`),
    ],
  });

  // Three beats to the second for running, one bar for each big obstacle.
  E.defTune('rush', {
    bpm: 180,
    ch: 'G G D7 G Em A7 D D7 Bm E7 Am D7 G C Am.D7 G',
    bass: ['gallop', 'tuba', 0.48], comp: ['ands', 'pizz', 0.16, 0.29], drums: 'gallop',
    parts: [
      part('clar', 0.32, -0.15, 0.8, `
        B4:2 D5:1 E5:1 A5:2 G5:2 | D5:1 B4:1 D5:1 E5:1 G5:2 R:2 | F#5:1 G5:1 A5:1 F#5:1 D5:2 C5:2 | B4:2 G4:2 R:4 |
        G4:2 B4:1 C5:1 F#5:2 E5:2 | C#5:1 A4:1 C#5:1 E5:1 G5:2 R:2 | F#5:1 G5:1 F#5:1 E5:1 D5:2 A4:2 | D5:2 R:2 A4:1 B4:1 C5:1 A4:1 |
        R:4 B4:2 D5:2 | R:4 G#4:2 B4:2 | R:4 C5:2 E5:2 | F#5:1 G5:1 A5:2 F#5:1 D5:1 C5:2 |
        B4:2 D5:1 E5:1 A5:2 G5:2 | E5:1 C5:1 E5:1 G5:1 C6:2 G5:2 | A5:1 G5:1 E5:1 C5:1 D5:2 F#5:2 | G5:2 D5:1 B4:1 G4:2 R:2`),
      part('xylo', 0.37, 0.16, 1, `
        G5:2 B5:1 C6:1 D6:2 B5:2 | G5:4 R:2 B4:1 D5:1 | A5:2 F#5:2 D5:2 F#5:2 | G5:4 G4:1 B4:1 D5:1 G5:1 |
        E5:2 G5:1 A5:1 B5:2 G5:2 | A5:4 R:2 A4:1 C#5:1 | D5:4 F#5:4 | R:2 A5:1 F#5:1 D5:2 R:2 |
        F#5:1 G5:1 F#5:1 D5:1 B4:2 R:2 | E5:1 F#5:1 E5:1 D5:1 B4:2 R:2 | A5:1 B5:1 A5:1 E5:1 C5:2 R:2 | D5:2 A5:2 D6:2 A5:2 |
        G5:2 B5:1 C6:1 D6:2 B5:2 | C6:2 G5:2 E5:2 C5:2 | E5:2 C5:2 A4:2 D5:2 | G5:2 D5:1 B4:1 G4:2 D5:2`),
      part('brass', 0.21, 0.05, 0.69, `
        G4:4 R:4 | G4:4 R:4 | A4:4 R:4 | G4:2 D4:2 R:4 |
        B3:4 R:4 | E4:4 R:4 | A4:4 R:4 | D4:2 F#4:2 A4:2 C5:2 |
        B4:3 A4:1 F#4:2 R:2 | G#4:3 F#4:1 E4:2 R:2 | A4:3 G4:1 E4:2 R:2 | D4:1 F#4:1 A4:2 D5:2 C5:2 |
        B4:4 D5:2 B4:2 | C5:4 E5:2 C5:2 | E5:2 A4:2 F#4:2 A4:2 | B4:2 G4:2 D4:1 R:1 G4:2`),
    ],
  });

  // Longer bows over glints of sunlight. Leave air around the little whistle.
  E.defTune('float', {
    bpm: 90, ch: 'D A Bm G D Em G.A D', peak: 0.45,
    bass: ['hold', 'tuba', 0.22], comp: ['arp', 'marimba', 0.18, 0.26], drums: 'none',
    parts: [
      part('whistle', 0.2, -0.09, 0.95, `
        F#5:2 A5:1 B5:1 E6:2 D6:2 | C#6:4 R:4 | D6:3 C#6:1 B5:2 F#5:2 | A5:1 G5:5 R:2 |
        R:4 A5:2 F#5:2 | R:4 G5:2 E5:2 | B5:3 G5:1 A5:2 C#6:2 | D6:5 R:3`),
      part('strings', 0.26, 0.12, 1, `
        D5:4 A4:4 | E5:3 D5:1 C#5:2 A4:2 | B4:4 D5:4 | B4:4 D5:2 E5:2 |
        F#5:3 E5:1 D5:4 | B4:3 D5:1 E5:4 | D5:2 B4:2 C#5:2 E5:2 | F#5:4 A4:4`),
      part('glock', 0.17, -0.32, 1, `
        F#5:4 R:4 | R:4 E5:1 A5:1 C#6:2 | B5:4 R:4 | R:4 B5:1 D6:1 G6:2 |
        F#6:4 R:4 | E6:4 R:4 | D6:4 E6:4 | D6:4 A5:2 F#5:2`),
    ],
  });

  // Duet. The second voice finishes the first one's phrase.
  E.defTune('together', {
    bpm: 80, ch: 'C Em F G7 Am Dm F.G7 C', peak: 0.4,
    bass: ['hold', 'tuba', 0.21], comp: ['pad', 'strings', 0.1, 0.12], drums: 'none',
    parts: [
      part('clar', 0.24, -0.17, 0.95, `
        E4:3 G4:1 A4:2 R:2 | G4:4 R:4 | A4:3 C5:1 D5:2 R:2 | B4:4 R:2 D5:2 |
        C5:3 B4:1 A4:2 E4:2 | F4:4 R:2 D4:2 | A4:3 F4:1 G4:2 B4:2 | C5:5 R:3`),
      part('musicbox', 0.29, 0.22, 1, `
        R:6 D6:1 C6:1 | B5:4 G5:3 E5:1 | F5:2 R:4 G6:1 F6:1 | E6:2 D6:2 B5:3 G5:1 |
        A5:4 C6:2 G5:2 | A5:3 F5:1 D5:4 | F5:2 A5:2 B5:1 C6:1 D6:2 | C6:4 G5:2 E5:2`),
      part('uke', 0.14, -0.29, 1, `
        C4:1 E4:1 G4:2 E4:2 G4:2 | B3:1 E4:1 G4:2 E4:2 B4:2 | C4:1 F4:1 A4:2 F4:2 C5:2 | D4:1 F4:1 G4:2 D4:2 B3:2 |
        C4:1 E4:1 A4:2 E4:2 C5:2 | D4:1 F4:1 A4:2 F4:2 A4:2 | C4:1 F4:1 A4:2 D4:1 G4:1 B4:2 | C4:1 E4:1 G4:2 C5:4`),
    ],
  });

  // A seesaw in the low register and little slips in the high one.
  E.defTune('teeter', {
    bpm: 120, ch: 'Dm Dm Bb A7 Dm Gm A7 A7',
    bass: ['pulse', 'bassp', 0.45], comp: ['trem', 'strings', 0.09], drums: 'tick',
    parts: [
      part('bassoon', 0.32, -0.11, 0.7, `
        D3:3 A3:1 D4:2 R:2 | D3:3 A3:1 Eb4:1 D4:1 R:2 | Bb3:3 F4:1 D4:2 R:2 | A3:3 E4:1 D4:1 C#4:1 R:2 |
        F4:2 A4:1 Bb4:1 E5:2 D5:2 | G3:2 Bb3:2 D4:2 G4:2 | A3:2 B3:2 C#4:2 D4:2 | E4:3 F4:1 G4:2 R:2`),
      part('marimba', 0.33, 0.21, 1, `
        R:6 D5:1 E5:1 | F5:2 R:4 F5:1 E5:1 | D5:2 R:4 Bb4:1 D5:1 | E5:2 R:4 C#5:1 E5:1 |
        D5:4 R:2 A4:2 | Bb4:2 D5:2 G5:2 Bb5:2 | R:1 A4:1 R:1 B4:1 R:1 C#5:1 R:1 D5:1 | E5:1 F5:1 E5:1 D5:1 C#5:2 R:2`),
    ],
  });

  // Short punctuation cues. Change music within eight seconds to avoid a repeat.
  E.defTune('sprinkle', {
    bpm: 120, ch: 'C C C C', peak: 0.5,
    parts: [
      part('marimba', 0.36, -0.17, 1, 'E5:1 G5:0.5 A5:0.5 D6:1 C6:1 G5:1 C6:3 | R:8 | R:8 | R:8'),
      part('glock', 0.22, 0.22, 1, 'R:2 G5:1 E5:1 C5:1 G5:3 | R:8 | R:8 | R:8'),
      part('brass', 0.25, 0, 0.75, 'C4:2 G4:1 E4:1 D4:1 C4:2 R:1 | R:8 | R:8 | R:8'),
    ],
  });
  E.defTune('deflate', {
    bpm: 120, ch: 'C C C C', peak: 0.46,
    parts: [
      part('bassoon', 0.37, -0.09, 0.8, 'E4:1 G4:0.5 A4:0.5 Ab4:1 G4:1 Gb4:1 F4:2 R:1 | R:8 | R:8 | R:8'),
      part('tuba', 0.45, 0, 0.85, 'C3:2 R:3 F2:2 R:1 | R:8 | R:8 | R:8'),
      part('pizz', 0.32, 0.15, 1, 'C5:2 R:3 B3:2 R:1 | R:8 | R:8 | R:8'),
    ],
  });
};
