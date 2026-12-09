export interface Shortcut {
  d: number;
  title: string;
  text: string;
  example: string;
}

/** Mental-maths shortcuts for dividing, for when the bus stop method is overkill. */
export const SHORTCUTS: Shortcut[] = [
  { d: 2, title: 'Halve it', text: 'Dividing by 2 is the same as halving.', example: '84 ÷ 2 → half of 80 is 40, half of 4 is 2 → 42' },
  { d: 4, title: 'Halve, then halve again', text: '4 is 2 × 2, so halve twice.', example: '52 ÷ 4 → 26 → 13' },
  { d: 8, title: 'Halve three times', text: '8 is 2 × 2 × 2, so halve three times.', example: '96 ÷ 8 → 48 → 24 → 12' },
  { d: 5, title: 'Double it, then drop a zero', text: 'Dividing by 5 is the same as doubling, then dividing by 10.', example: '85 ÷ 5 → 170 → 17' },
  { d: 10, title: 'Drop a zero', text: 'Take one zero off the end.', example: '460 ÷ 10 = 46' },
];
