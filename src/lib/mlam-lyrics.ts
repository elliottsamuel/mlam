/** Word-timed lyrics for the Market like a Mystic track (take 2, 1:13): [start s, end s, word]. */
export const MLAM_LYRICS: ReadonlyArray<readonly [number, number, string]> = [
  // Intro chant (a soft background vocal), timed to where each word starts in take 2.
  [8.02, 8.62, "market"],
  [8.65, 8.95, "like"],
  [8.97, 9.22, "a"],
  [9.24, 9.70, "mystic"],
  [17.06, 17.70, "market"],
  [17.82, 18.08, "market"],
  [18.12, 18.50, "market"],
  [18.55, 18.98, "market"],
  [18.98, 19.26, "like"],
  [19.26, 19.40, "a"],
  [19.40, 19.85, "mystic"],
  [19.85, 20.23, "market"],
  [20.23, 20.47, "like"],
  [20.47, 20.60, "a"],
  [20.60, 20.86, "mystic"],
  [20.98, 21.53, "market"],
  [21.53, 22.32, "market"],
  [22.32, 22.62, "market"],
  [22.62, 22.86, "like"],
  [22.86, 23.02, "a"],
  [23.02, 23.35, "mystic"],
  [23.91, 24.04, "I"],
  [24.04, 24.18, "was"],
  [24.18, 24.44, "feeling"],
  [24.44, 24.72, "kinda"],
  [24.72, 25.05, "low"],
  [25.05, 25.39, "down"],
  [25.39, 25.63, "low"],
  [25.63, 26.00, "down"],
  [26.00, 26.42, "because"],
  [26.42, 26.65, "I"],
  [26.65, 26.95, "couldn’t"],
  [26.95, 27.09, "get"],
  [27.09, 27.58, "attention"],
  [27.58, 28.00, "attention"],
  [28.65, 28.85, "for"],
  [28.85, 29.01, "my"],
  [29.01, 29.26, "brand"],
  [29.26, 29.50, "new"],
  [29.50, 30.02, "invention"],
  [30.06, 30.62, "invention"],
  [30.62, 31.26, "invention"],
  [31.26, 31.90, "invention"],
  [32.27, 32.47, "that"],
  [32.47, 32.64, "I"],
  [32.64, 32.88, "made"],
  [32.88, 33.12, "to"],
  [33.12, 33.34, "save"],
  [33.34, 33.65, "the"],
  [33.65, 33.85, "earth"],
  [33.85, 34.33, "earth"],
  [34.72, 34.92, "now"],
  [34.92, 35.27, "feeling"],
  [35.27, 35.55, "low"],
  [35.55, 35.87, "self"],
  [35.87, 36.22, "worth"],
  [36.22, 36.80, "worth"],
  [36.80, 37.03, "worth"],
  [37.03, 37.39, "worth"],
  [37.39, 37.59, "worth"],
  [38.00, 38.18, "so"],
  [38.18, 38.38, "I’m"],
  [38.38, 38.56, "gonna"],
  [38.56, 39.01, "market"],
  [39.31, 39.76, "market"],
  [39.76, 40.10, "market"],
  [40.10, 40.32, "like"],
  [40.32, 40.47, "a"],
  [40.47, 40.73, "mystic"],
  [40.93, 41.34, "market"],
  [41.58, 42.17, "market"],
  [42.17, 42.49, "market"],
  [42.49, 42.75, "like"],
  [42.75, 42.87, "a"],
  [42.87, 43.10, "mystic"],
  [43.32, 43.72, "market"],
  [43.97, 44.57, "market"],
  [44.57, 44.92, "market"],
  [44.92, 45.16, "like"],
  [45.16, 45.26, "a"],
  [45.26, 45.55, "mystic"],
  [45.77, 46.17, "market"],
  [46.42, 46.98, "market"],
  [46.98, 47.31, "market"],
  [47.31, 47.55, "like"],
  [47.55, 47.69, "a"],
  [47.69, 48.18, "mystic"],
  // background vocal: a held, echoing "market"
  [48.20, 50.00, "market"],
  [52.70, 53.40, "market"],
  [53.80, 54.30, "market"],
  [54.44, 55.90, "market"],
  [55.96, 57.10, "like"],
  [57.16, 57.34, "a"],
  [57.34, 57.90, "mystic"],
];

/** The opening headline, one slot per word; lyric words replace these slots while sung. */
export const MLAM_HEADLINE = ['What', 'if', 'your', 'brand', 'felt', 'like', 'this?'] as const;

/** Cues walk through the phrase in reading order so the eye follows them. */
const ORDER = MLAM_HEADLINE.map((_, index) => index);
export const lyricSlot = (index: number) => ORDER[index % ORDER.length] ?? 0;

/** Index of the lyric being sung at time t (seconds), or -1 between words. */
export function activeLyric(t: number): number {
  for (let i = 0; i < MLAM_LYRICS.length; i++) {
    const cue = MLAM_LYRICS[i];
    if (!cue) continue;
    const [s, e] = cue;
    const next = MLAM_LYRICS[i + 1]?.[0] ?? Infinity;
    if (t >= s && t < Math.min(Math.max(e, s + 0.18) + 0.35, next)) return i;
    if (t < s) break;
  }
  return -1;
}

/** Match sung brand words without changing the surrounding sentence layout. */
export function brandLyricWord(cue: number) {
  const word = MLAM_LYRICS[cue]?.[2].toLowerCase();
  return word && ['market', 'like', 'a', 'mystic'].includes(word) ? word : null;
}
