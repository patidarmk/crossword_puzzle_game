export interface CrosswordClue {
  number: number;
  text: string;
  answer: string;
  direction: 'across' | 'down';
  row: number;
  col: number;
}

export interface CrosswordPuzzle {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  theme?: string;
  size: number;
  clues: CrosswordClue[];
  solution: string[][];
}

export const crosswordPuzzles: CrosswordPuzzle[] = [
  // Easy puzzles
  {
    id: 'easy-1',
    title: 'Simple Words',
    difficulty: 'easy',
    size: 5,
    clues: [
      { number: 1, text: 'Opposite of hot', answer: 'COLD', direction: 'across', row: 0, col: 0 },
      { number: 2, text: 'Animal that barks', answer: 'DOG', direction: 'down', row: 0, col: 1 },
      { number: 3, text: 'Color of grass', answer: 'GREEN', direction: 'across', row: 2, col: 0 },
      { number: 4, text: 'Flying insect', answer: 'BEE', direction: 'down', row: 2, col: 2 },
    ],
    solution: [
      ['C', 'O', 'L', 'D', ''],
      ['', 'O', '', '', ''],
      ['G', 'R', 'E', 'E', 'N'],
      ['', 'E', '', '', ''],
      ['', '', '', '', '']
    ]
  },
  {
    id: 'easy-2',
    title: 'Everyday Items',
    difficulty: 'easy',
    size: 6,
    clues: [
      { number: 1, text: 'You write with it', answer: 'PEN', direction: 'across', row: 0, col: 0 },
      { number: 2, text: 'Used to open doors', answer: 'KEY', direction: 'down', row: 0, col: 2 },
      { number: 3, text: 'Brightens a room', answer: 'LAMP', direction: 'across', row: 2, col: 1 },
      { number: 4, text: 'Tells time', answer: 'CLOCK', direction: 'down', row: 1, col: 4 },
    ],
    solution: [
      ['P', 'E', 'N', '', '', ''],
      ['', '', 'E', '', 'C', ''],
      ['', 'L', 'A', 'M', 'P', ''],
      ['', '', 'Y', '', 'O', ''],
      ['', '', '', '', 'C', ''],
      ['', '', '', '', 'K', '']
    ]
  },
  // Medium puzzles
  {
    id: 'medium-1',
    title: 'Food & Drink',
    difficulty: 'medium',
    theme: 'Food',
    size: 8,
    clues: [
      { number: 1, text: 'Italian noodle dish', answer: 'PASTA', direction: 'across', row: 0, col: 0 },
      { number: 2, text: 'Morning beverage', answer: 'COFFEE', direction: 'down', row: 0, col: 2 },
      { number: 3, text: 'Green vegetable', answer: 'BROCCOLI', direction: 'across', row: 2, col: 0 },
      { number: 4, text: 'Dairy product', answer: 'CHEESE', direction: 'down', row: 2, col: 4 },
      { number: 5, text: 'Sweet fruit', answer: 'APPLE', direction: 'across', row: 4, col: 3 },
    ],
    solution: [
      ['P', 'A', 'S', 'T', 'A', '', '', ''],
      ['', '', 'O', '', '', '', '', ''],
      ['B', 'R', 'O', 'C', 'C', 'O', 'L', 'I'],
      ['', '', 'F', '', 'H', '', '', ''],
      ['', '', 'F', '', 'E', 'A', 'P', 'P'],
      ['', '', 'E', '', 'S', '', 'L', ''],
      ['', '', 'E', '', 'E', '', 'E', ''],
      ['', '', '', '', '', '', '', '']
    ]
  },
  // Hard puzzles
  {
    id: 'hard-1',
    title: 'Advanced Vocabulary',
    difficulty: 'hard',
    size: 10,
    clues: [
      { number: 1, text: 'Extremely large', answer: 'ENORMOUS', direction: 'across', row: 0, col: 0 },
      { number: 2, text: 'Scientific study of life', answer: 'BIOLOGY', direction: 'down', row: 0, col: 3 },
      { number: 3, text: 'Complex system', answer: 'MECHANISM', direction: 'across', row: 2, col: 1 },
      { number: 4, text: 'Philosophical concept', answer: 'EXISTENCE', direction: 'down', row: 1, col: 6 },
      { number: 5, text: 'Mathematical term', answer: 'EQUATION', direction: 'across', row: 6, col: 0 },
    ],
    solution: [
      ['E', 'N', 'O', 'R', 'M', 'O', 'U', 'S', '', ''],
      ['', '', '', 'I', '', '', 'X', '', '', ''],
      ['', 'M', 'E', 'C', 'H', 'A', 'N', 'I', 'S', 'M'],
      ['', '', '', 'O', '', '', 'I', '', '', ''],
      ['', '', '', 'L', '', '', 'S', '', '', ''],
      ['', '', '', 'O', '', '', 'T', '', '', ''],
      ['E', 'Q', 'U', 'A', 'T', 'I', 'O', 'N', '', ''],
      ['', '', '', 'G', '', '', 'N', '', '', ''],
      ['', '', '', 'Y', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '']
    ]
  }
];

export const getDailyPuzzle = (): CrosswordPuzzle => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const puzzleIndex = dayOfYear % crosswordPuzzles.length;
  return crosswordPuzzles[puzzleIndex];
};

export const getPuzzlesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): CrosswordPuzzle[] => {
  return crosswordPuzzles.filter(p => p.difficulty === difficulty);
};