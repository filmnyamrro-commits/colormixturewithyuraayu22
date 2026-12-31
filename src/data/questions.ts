export interface ColorMeta {
  name: string;
  hex: string;
  highlight: string;
  border: string;
  isLight?: boolean;
}

export const COLOR_PALETTE: Record<string, ColorMeta> = {
  Red: {
    name: 'Red',
    hex: '#EF4444',
    highlight: '#FCA5A5',
    border: '#B91C1C',
  },
  Yellow: {
    name: 'Yellow',
    hex: '#FACC15',
    highlight: '#FEF08A',
    border: '#CA8A04',
    isLight: true,
  },
  Blue: {
    name: 'Blue',
    hex: '#3B82F6',
    highlight: '#93C5FD',
    border: '#1D4ED8',
  },
  White: {
    name: 'White',
    hex: '#FFFFFF',
    highlight: '#F8FAFC',
    border: '#94A3B8',
    isLight: true,
  },
  Black: {
    name: 'Black',
    hex: '#1F2937',
    highlight: '#4B5563',
    border: '#030712',
  },
  Green: {
    name: 'Green',
    hex: '#22C55E',
    highlight: '#86EFAC',
    border: '#15803D',
  },
  Orange: {
    name: 'Orange',
    hex: '#F97316',
    highlight: '#FDBA74',
    border: '#C2410C',
  },
  Purple: {
    name: 'Purple',
    hex: '#9333EA',
    highlight: '#D8B4FE',
    border: '#6B21A8',
  },
  Pink: {
    name: 'Pink',
    hex: '#F472B6',
    highlight: '#FBCFE8',
    border: '#DB2777',
  },
  Gray: {
    name: 'Gray',
    hex: '#9CA3AF',
    highlight: '#E5E7EB',
    border: '#4B5563',
  },
  Brown: {
    name: 'Brown',
    hex: '#92400E',
    highlight: '#D97706',
    border: '#451A03',
  },
  'Light Blue': {
    name: 'Light Blue',
    hex: '#7DD3FC',
    highlight: '#E0F2FE',
    border: '#0284C7',
    isLight: true,
  },
  'Light Yellow': {
    name: 'Light Yellow',
    hex: '#FEF08A',
    highlight: '#FEFCE8',
    border: '#EAB308',
    isLight: true,
  },
  'Dark Red': {
    name: 'Dark Red',
    hex: '#881337',
    highlight: '#BE123C',
    border: '#4C0519',
  },
  'Light Green': {
    name: 'Light Green',
    hex: '#86EFAC',
    highlight: '#DCFCE7',
    border: '#16A34A',
    isLight: true,
  },
  'Dark Blue': {
    name: 'Dark Blue',
    hex: '#1E3A8A',
    highlight: '#3B82F6',
    border: '#172554',
  },
  Peach: {
    name: 'Peach',
    hex: '#FDBA74',
    highlight: '#FFEDD5',
    border: '#EA580C',
    isLight: true,
  },
  'Dark Green': {
    name: 'Dark Green',
    hex: '#14532D',
    highlight: '#166534',
    border: '#052E16',
  },
  Lavender: {
    name: 'Lavender',
    hex: '#C4B5FD',
    highlight: '#EDE9FE',
    border: '#7C3AED',
    isLight: true,
  },
  'Yellowish Green': {
    name: 'Yellowish Green',
    hex: '#A3E635',
    highlight: '#ECFCCB',
    border: '#4D7C0F',
    isLight: true,
  },
  'Red-Orange': {
    name: 'Red-Orange',
    hex: '#EA580C',
    highlight: '#FB923C',
    border: '#9A3412',
  },
  'Blue-Purple': {
    name: 'Blue-Purple',
    hex: '#5B21B6',
    highlight: '#8B5CF6',
    border: '#3B0764',
  },
};

export interface BaseQuestion {
  id: number;
  color1: string;
  color2: string;
  options: [string, string, string];
  correctAnswer: string;
}

export interface ShuffledQuestion {
  id: number;
  color1: string;
  color2: string;
  options: Array<{
    label: 'A' | 'B' | 'C';
    colorName: string;
  }>;
  correctAnswer: string;
}

export interface AnsweredRecord {
  question: ShuffledQuestion;
  selectedAnswer: string;
  isCorrect: boolean;
}

// Exact 20 questions required by the Color Mixing Adventure! specification
export const BASE_QUESTIONS: BaseQuestion[] = [
  { id: 1, color1: 'Red', color2: 'Yellow', options: ['Green', 'Orange', 'Purple'], correctAnswer: 'Orange' },
  { id: 2, color1: 'Blue', color2: 'Yellow', options: ['Green', 'Orange', 'Pink'], correctAnswer: 'Green' },
  { id: 3, color1: 'Red', color2: 'Blue', options: ['Brown', 'Orange', 'Purple'], correctAnswer: 'Purple' },
  { id: 4, color1: 'White', color2: 'Red', options: ['Pink', 'Green', 'Black'], correctAnswer: 'Pink' },
  { id: 5, color1: 'Black', color2: 'White', options: ['Yellow', 'Gray', 'Orange'], correctAnswer: 'Gray' },
  { id: 6, color1: 'Red', color2: 'White', options: ['Blue', 'Pink', 'Green'], correctAnswer: 'Pink' },
  { id: 7, color1: 'Yellow', color2: 'Red', options: ['Orange', 'Purple', 'Gray'], correctAnswer: 'Orange' },
  { id: 8, color1: 'Yellow', color2: 'Blue', options: ['Pink', 'Brown', 'Green'], correctAnswer: 'Green' },
  { id: 9, color1: 'Blue', color2: 'Red', options: ['Purple', 'Green', 'Orange'], correctAnswer: 'Purple' },
  { id: 10, color1: 'Blue', color2: 'White', options: ['Brown', 'Light Blue', 'Red'], correctAnswer: 'Light Blue' },
  { id: 11, color1: 'Red', color2: 'Yellow', options: ['Purple', 'Orange', 'Green'], correctAnswer: 'Orange' },
  { id: 12, color1: 'Yellow', color2: 'White', options: ['Light Yellow', 'Black', 'Purple'], correctAnswer: 'Light Yellow' },
  { id: 13, color1: 'Red', color2: 'Black', options: ['Pink', 'Dark Red', 'Light Blue'], correctAnswer: 'Dark Red' },
  { id: 14, color1: 'Green', color2: 'White', options: ['Light Green', 'Orange', 'Purple'], correctAnswer: 'Light Green' },
  { id: 15, color1: 'Blue', color2: 'Black', options: ['Yellow', 'Dark Blue', 'Pink'], correctAnswer: 'Dark Blue' },
  { id: 16, color1: 'Orange', color2: 'White', options: ['Peach', 'Green', 'Black'], correctAnswer: 'Peach' },
  { id: 17, color1: 'Purple', color2: 'White', options: ['Dark Green', 'Lavender', 'Orange'], correctAnswer: 'Lavender' },
  { id: 18, color1: 'Green', color2: 'Yellow', options: ['Yellowish Green', 'Purple', 'Gray'], correctAnswer: 'Yellowish Green' },
  { id: 19, color1: 'Orange', color2: 'Red', options: ['Blue', 'Red-Orange', 'Green'], correctAnswer: 'Red-Orange' },
  { id: 20, color1: 'Purple', color2: 'Blue', options: ['Pink', 'Yellow', 'Blue-Purple'], correctAnswer: 'Blue-Purple' },
];

const OPTION_LABELS: Array<'A' | 'B' | 'C'> = ['A', 'B', 'C'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateShuffledQuestions(): ShuffledQuestion[] {
  return shuffleArray(BASE_QUESTIONS).map((q) => {
    const shuffledOptions = shuffleArray([...q.options]).map((colorName, idx) => ({
      label: OPTION_LABELS[idx],
      colorName,
    }));
    return {
      id: q.id,
      color1: q.color1,
      color2: q.color2,
      options: shuffledOptions,
      correctAnswer: q.correctAnswer,
    };
  });
}

export type GradeKey = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C';

export interface GradeResult {
  score: number;
  percentage: number;
  grade: GradeKey;
  remark: string;
  accentHex: string;
  accentBg: string;
}

export function calculateGradeResult(correctCount: number, totalQuestions: number): GradeResult {
  const score = correctCount * 5;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  if (score >= 95) {
    return {
      score,
      percentage,
      grade: 'A+',
      remark: 'Outstanding! You are a Color Mixing Superstar!',
      accentHex: '#047857',
      accentBg: '#ECFDF5',
    };
  }
  if (score >= 85) {
    return {
      score,
      percentage,
      grade: 'A',
      remark: 'Excellent work! You know your colors very well!',
      accentHex: '#0369A1',
      accentBg: '#F0F9FF',
    };
  }
  if (score >= 75) {
    return {
      score,
      percentage,
      grade: 'A-',
      remark: 'Great job! You are becoming a color expert!',
      accentHex: '#4338CA',
      accentBg: '#EEF2FF',
    };
  }
  if (score >= 65) {
    return {
      score,
      percentage,
      grade: 'B+',
      remark: 'Good work! Keep practicing and discovering new colors!',
      accentHex: '#7E22CE',
      accentBg: '#FAF5FF',
    };
  }
  if (score >= 55) {
    return {
      score,
      percentage,
      grade: 'B',
      remark: 'Nice try! You are learning more about colors every day!',
      accentHex: '#B45309',
      accentBg: '#FFFBEB',
    };
  }
  if (score >= 45) {
    return {
      score,
      percentage,
      grade: 'B-',
      remark: 'Keep going! Every little step helps you learn!',
      accentHex: '#C2410C',
      accentBg: '#FFF7ED',
    };
  }
  return {
    score,
    percentage,
    grade: 'C',
    remark: "Don't give up! Let's practice mixing colors again!",
    accentHex: '#BE123C',
    accentBg: '#FFF1F2',
  };
}
