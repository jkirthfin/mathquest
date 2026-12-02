export interface Trick {
  emoji: string;
  title: string;
  steps: string[];
  example: string;
}

export const TRICKS: Record<number, Trick> = {
  2: {
    emoji: '👯',
    title: 'Double it!',
    steps: ['Multiplying by 2 just means doubling.', 'Double 7 is 7 + 7.'],
    example: '2 × 7 = 7 + 7 = 14',
  },
  3: {
    emoji: '🔺',
    title: 'Double, then add one more',
    steps: ['Double the number.', 'Then add the number once more.'],
    example: '3 × 6 → double 6 = 12, plus 6 = 18',
  },
  4: {
    emoji: '👯‍♀️',
    title: 'Double-double',
    steps: ['Double the number.', 'Then double the answer again.'],
    example: '4 × 7 → double 7 = 14, double 14 = 28',
  },
  5: {
    emoji: '🖐️',
    title: 'Count the fingers',
    steps: [
      'Every answer ends in 0 or 5.',
      'Even number? Half of it, then a 0.',
      'Odd number? Half of the number before it, then a 5.',
    ],
    example: '5 × 8 → half of 8 is 4, add 0 → 40.  5 × 7 → half of 6 is 3, add 5 → 35',
  },
  6: {
    emoji: '🎲',
    title: 'Five and one more',
    steps: ['Do the ×5 first.', 'Then add the number once more.'],
    example: '6 × 7 → 5 × 7 = 35, plus 7 = 42',
  },
  7: {
    emoji: '🌈',
    title: 'Split the 7',
    steps: ['Break 7 into 5 + 2.', 'Do ×5 and ×2, then add them.'],
    example: '7 × 8 → 5 × 8 = 40, 2 × 8 = 16, 40 + 16 = 56',
  },
  8: {
    emoji: '🐙',
    title: 'Double three times',
    steps: ['Double the number.', 'Double it again.', 'Double it one more time.'],
    example: '8 × 6 → 12 → 24 → 48',
  },
  9: {
    emoji: '🤚',
    title: 'The finger trick',
    steps: [
      'Hold up all 10 fingers.',
      'To do 9 × 4, fold down the 4th finger.',
      'Fingers on the left = tens (3). Fingers on the right = ones (6).',
      'Bonus: the digits of every 9 answer add up to 9!',
    ],
    example: '9 × 4 = 36  (3 + 6 = 9)',
  },
  10: {
    emoji: '0️⃣',
    title: 'Add a zero',
    steps: ['Write the number, then put a 0 after it.'],
    example: '10 × 7 = 70',
  },
  11: {
    emoji: '🪞',
    title: 'Say it twice',
    steps: ['For 1 to 9, repeat the digit.', 'For 10 to 12 use the facts you know: 11 × 11 = 121, 11 × 12 = 132.'],
    example: '11 × 6 = 66',
  },
  12: {
    emoji: '🥚',
    title: 'Ten plus two',
    steps: ['Do ×10 first.', 'Then do ×2.', 'Add the two answers.'],
    example: '12 × 7 → 70 + 14 = 84',
  },
};
