// The "why" motif climbs and stops on an open note. Every cue answers it differently.
module.exports = function score(E) {
  const part = (inst, vol, pan, gate, mel) => ({ inst, vol, pan, gate, mel });
  E.defTune('theme', { bpm: 132, swing: .1, ch: 'F Bb C F Dm Gm C F', bass: ['oompah', 'bassp', .5], comp: ['offbeat', 'uke', .24, -.25], drums: 'brush', parts: [
    part('whistle', .24, -.1, .9, 'C5:1 D5:1 F5:2 A5:3 R:1 | A#5:2 A5:1 G5:1 F5:2 R:2 | E5:1 F5:1 G5:2 A#5:3 R:1 | A5:2 F5:2 C5:2 R:2 | D5:1 E5:1 F5:2 A5:3 R:1 | G5:2 F5:1 D5:1 A#4:2 R:2 | C5:1 D5:1 E5:1 G5:1 A#5:2 G5:2 | F5:4 R:2 C5:1 E5:1'),
    part('marimba', .36, .2, 1, 'F4:2 A4:1 C5:1 F5:2 C5:2 | A#4:2 D5:1 F5:1 D5:2 R:2 | C5:2 E5:1 G5:1 E5:2 C5:2 | F4:2 A4:2 C5:2 R:2 | D5:2 F5:1 A5:1 F5:2 D5:2 | G4:2 A#4:1 D5:1 G5:2 R:2 | E5:2 G5:2 E5:2 C5:2 | A4:2 C5:2 F5:2 R:2')] });
  E.defTune('prep', { bpm: 116, swing: .16, peak: .5, ch: 'F Dm Gm C F Dm Gm.C F', bass: ['oompah', 'bassp', .46], comp: ['offbeat', 'uke', .2, -.28], drums: 'brush', parts: [
    part('pizz', .32, .12, .6, 'C5:1 R:1 A4:2 F4:1 R:1 A4:2 | D5:1 R:1 A4:2 F4:2 R:2 | A#4:1 R:1 D5:2 G4:1 R:1 A#4:2 | C5:1 E5:1 G5:2 R:4 | A5:1 R:1 F5:2 C5:1 R:1 A4:2 | F4:1 A4:1 D5:2 R:4 | A#4:2 D5:2 C5:2 E5:2 | F5:2 R:6'),
    part('clar', .15, -.2, .85, 'R:8 | R:4 F4:1 G4:1 A4:2 | R:8 | R:4 E4:1 F4:1 G4:2 | R:8 | R:4 A4:1 F4:1 D4:2 | G4:4 E4:4 | F4:4 R:4')] });
  E.defTune('blue', { bpm: 68, peak: .4, ch: 'Dm A#  F C Dm A# Gm C'.replace(/\s+/g, ' ').replace(/A#/g, 'Bb'), bass: ['hold', 'bassp', .3], comp: ['pad', 'strings', .13, .1], drums: 'none', parts: [
    part('musicbox', .3, .12, 1, 'A5:3 F5:1 D5:4 | R:2 D5:2 F5:4 | A5:3 G5:1 C5:4 | R:4 E5:2 G5:2 | F5:3 E5:1 D5:4 | R:2 A#4:2 D5:4 | A#5:3 A5:1 G5:4 | R:4 C5:2 E5:2')] });
  E.defTune('wonder', { bpm: 92, peak: .46, ch: 'F C Dm Bb F Am Bb.C F', bass: ['hold', 'bassp', .3], comp: ['arp', 'marimba', .2, .25], drums: 'none', parts: [
    part('glock', .2, -.2, 1, 'C5:1 D5:1 F5:2 A5:4 | G5:3 E5:1 C5:4 | D5:1 E5:1 F5:2 A5:4 | A#5:3 A5:1 F5:4 | C5:1 D5:1 F5:2 A5:2 C6:2 | C6:3 A5:1 E5:4 | D5:2 F5:2 E5:2 G5:2 | F5:6 R:2'),
    part('strings', .2, .1, 1, 'A4:8 | G4:8 | F4:8 | D4:4 F4:4 | A4:8 | C5:8 | A#4:4 C5:4 | A4:8')] });
  E.defTune('sleuth', { bpm: 104, swing: .16, peak: .44, ch: 'Dm Dm Gm A7 Dm Bb Gm.A7 Dm', bass: ['tiptoe', 'bassp', .46], comp: ['offbeat', 'pizz', .14, .3], drums: 'tick', parts: [
    part('bassoon', .28, -.15, .6, 'D4:2 F4:1 A4:1 R:4 | D4:2 F4:1 A4:1 C5:2 R:2 | G3:2 A#3:1 D4:1 R:4 | A3:2 C#4:1 E4:1 G4:2 R:2 | A4:2 F4:1 D4:1 R:4 | A#3:2 D4:1 F4:1 R:4 | G4:2 D4:2 E4:2 C#4:2 | D4:2 R:6'),
    part('xylo', .22, .22, 1, 'R:4 A5:1 G5:1 F5:2 | R:8 | R:4 D5:1 F5:1 G5:2 | R:8 | R:4 F5:1 E5:1 D5:2 | R:4 F5:1 D5:1 A#4:2 | R:8 | R:4 D5:1 F5:1 A5:2')] });
  E.defTune('rush', { bpm: 168, peak: .56, ch: 'F F Bb C F Dm Gm C Bb C Am Dm Gm C F F', bass: ['gallop', 'bassp', .5], comp: ['ands', 'uke', .19, .25], drums: 'gallop', parts: [
    part('clar', .28, -.15, .8, 'C5:1 D5:1 F5:2 A5:2 F5:2 | C5:1 D5:1 F5:2 C6:2 A5:2 | A#5:2 F5:1 D5:1 A#4:2 D5:2 | G5:2 E5:2 C5:4 | C5:1 D5:1 F5:2 A5:2 F5:2 | A5:1 F5:1 D5:2 A4:2 R:2 | G5:1 F5:1 D5:2 A#4:2 D5:2 | C5:1 E5:1 G5:2 C6:4 | D5:2 F5:2 A#5:4 | E5:2 G5:2 C6:4 | C6:2 A5:2 E5:4 | F5:2 A5:2 D5:4 | A#4:1 D5:1 G5:2 F5:2 D5:2 | C5:1 E5:1 G5:2 A#5:2 G5:2 | A5:2 F5:2 C5:2 A5:2 | F5:4 R:4'),
    part('xylo', .26, .2, 1, 'F5:2 R:2 C6:2 R:2 | F5:2 R:2 C6:2 R:2 | D6:2 R:2 A#5:2 R:2 | E6:1 C6:1 G5:2 R:4 | F5:2 R:2 C6:2 R:2 | D6:2 R:2 A5:2 R:2 | A#5:2 R:2 G5:2 R:2 | C6:1 G5:1 E5:1 G5:1 C6:4 | R:4 D6:1 A#5:1 F5:2 | R:4 E6:1 C6:1 G5:2 | R:4 C6:1 A5:1 E5:2 | R:4 D6:1 A5:1 F5:2 | G5:2 R:2 D6:2 R:2 | E6:2 R:2 C6:2 R:2 | F5:1 A5:1 C6:1 F6:1 C6:2 A5:2 | F6:4 R:4')] });
  E.defTune('stroll', { bpm: 108, swing: .2, peak: .48, ch: 'Bb F Gm Eb.F Bb Dm Eb.F Bb', bass: ['oompah', 'bassp', .44], comp: ['offbeat', 'uke', .2, -.25], drums: 'brush', parts: [
    part('clar', .22, -.12, .9, 'F4:1 G4:1 A#4:2 D5:3 R:1 | C5:2 A4:2 F4:2 R:2 | D5:1 C5:1 A#4:2 G4:3 R:1 | G4:2 A#4:2 A4:2 C5:2 | F4:1 G4:1 A#4:2 F5:3 R:1 | D5:2 A4:2 D5:2 R:2 | D#5:2 D5:1 C5:1 A4:2 C5:2 | A#4:4 R:4'),
    part('marimba', .28, .2, 1, 'R:4 A#5:1 F5:1 D5:2 | R:4 A5:1 F5:1 C5:2 | R:4 G5:1 D5:1 A#4:2 | R:8 | R:4 A#5:1 F5:1 D5:2 | R:4 A5:1 F5:1 D5:2 | R:8 | R:2 F5:1 A#5:1 D6:2 R:2')] });
  E.defTune('cosy', { bpm: 76, peak: .42, ch: 'F Bb F C Dm Bb Gm.C F', bass: ['hold', 'bassp', .3], comp: ['arp', 'uke', .16, .2], drums: 'none', parts: [
    part('musicbox', .26, .1, 1, 'C5:1 D5:1 F5:2 A5:4 | G5:2 F5:2 D5:4 | C5:2 F5:2 A5:2 G5:2 | E5:6 R:2 | D5:1 E5:1 F5:2 A5:4 | A#5:2 A5:2 F5:4 | G5:2 A#5:2 G5:2 E5:2 | F5:6 R:2'),
    part('strings', .15, -.1, 1, 'A4:8 | A#4:8 | A4:8 | G4:8 | F4:8 | F4:8 | G4:4 E4:4 | F4:8')] });
  E.defTune('tick', { bpm: 126, peak: .48, ch: 'Gm Gm Cm D7 Gm Eb Cm.D7 Gm', bass: ['walk', 'bassp', .44], comp: ['offbeat', 'pizz', .18, .25], drums: 'tick', parts: [
    part('xylo', .24, .15, 1, 'G5:1 R:1 D5:1 R:1 A#4:2 R:2 | G5:1 R:1 D5:1 F5:1 G5:2 R:2 | D#5:1 R:1 C5:1 R:1 G4:2 R:2 | F#5:1 D5:1 A5:2 F#5:2 R:2 | G5:1 A5:1 A#5:2 G5:2 R:2 | G5:1 F5:1 D#5:2 A#4:2 R:2 | C5:1 D#5:1 G5:2 F#5:2 A5:2 | G5:2 R:6'),
    part('bassoon', .22, -.2, .6, 'R:4 G3:2 A#3:2 | R:4 G3:2 D4:2 | R:4 C4:2 D#4:2 | R:4 D4:2 C4:2 | R:4 G3:2 A#3:2 | R:4 D#4:2 A#3:2 | R:8 | R:4 G3:2 R:2')] });
  E.defTune('night', { bpm: 66, peak: .42, ch: 'F Am Bb C Dm Am Bb.C F', bass: ['hold', 'bassp', .24], comp: ['pad', 'strings', .14, 0], drums: 'none', parts: [
    part('glock', .17, .2, 1, 'R:2 C6:2 A5:4 | R:2 E5:2 C5:4 | R:2 F5:2 D5:2 A#5:2 | G5:6 R:2 | R:2 A5:2 F5:4 | R:2 C6:2 E5:4 | D5:2 F5:2 E5:2 G5:2 | F5:6 R:2'),
    part('clar', .13, -.2, 1, 'A4:8 | C5:4 E4:4 | F4:8 | E4:4 G4:4 | A4:6 D4:2 | E4:8 | F4:4 G4:4 | A4:8')] });
};
