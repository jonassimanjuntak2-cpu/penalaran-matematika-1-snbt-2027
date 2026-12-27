export type AppMode = 'latihan' | 'tryout';

export type AppScreen = 'cover' | 'workspace' | 'results';

export type QuestionType = 'multiple_choice' | 'short_answer';

export interface StimulusImage {
  src: string;
  alt: string;
  caption?: string;
  maxWidthClass?: string;
}

export interface StimulusTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface StimulusBlock {
  kind: 'paragraph' | 'table' | 'image';
  text?: string;
  table?: StimulusTable;
  image?: StimulusImage;
}

export interface QuestionGroup {
  id: string;
  label: string;
  title: string;
  questionRangeLabel: string;
  stimulusBlocks: StimulusBlock[];
  narrationText: string;
  questions: Question[];
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string; // Supports inline KaTeX with $...$
}

export interface StatementTable {
  headers: string[];
  rows: {
    statement: string;
    expected?: 'Benar' | 'Salah';
  }[];
}

export interface Explanation {
  answerKeyLabel: string;
  mainConcept: string;
  stimulusInfo: string[];
  steps: {
    title: string;
    content: string; // Supports inline/display KaTeX
  }[];
  quickTrick: string;
  distractors?: string;
  commonMistakes: string;
  note?: string;
  narrationText: string;
}

export interface IrtParams {
  /** Daya pembeda (discrimination parameter a) - asumsi awal simulasi */
  a: number;
  /** Tingkat kesulitan (difficulty parameter b) - asumsi awal simulasi */
  b: number;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sulit';
}

export interface Question {
  id: number;
  groupId: string;
  type: QuestionType;
  prompt: string; // Supports inline KaTeX with $...$
  subStatements?: string[]; // Numbered (1), (2), (3), (4) items if any
  promptAfterSub?: string; // Concluding question sentence after (1)-(4)
  statementTable?: StatementTable;
  options?: QuestionOption[];
  correctAnswer: string; // 'A'..'E' for multiple_choice, integer string e.g. '40' for short_answer
  shortAnswerUnit?: string;
  shortAnswerHint?: string;
  irt: IrtParams;
  explanation: Explanation;
  narrationText: string;
}

export interface SessionProgress {
  mode: AppMode;
  studentName: string;
  currentSlideIndex: number;
  answers: Record<number, string>;
  /** Optional interactive scratch marks for Benar/Salah statement tables */
  tableMarks: Record<number, Record<number, 'Benar' | 'Salah'>>;
  flagged: number[];
  revealedExplanations: number[];
  /** Try Out duration in seconds */
  durationSeconds: number;
  /** Remaining seconds for Try Out */
  remainingSeconds: number;
  /** Elapsed active seconds */
  elapsedSeconds: number;
  startedAt: string;
  submitted: boolean;
  submittedAt?: string;
  autoSubmitted?: boolean;
}

export interface ScoreBreakdownItem {
  id: number;
  groupLabel: string;
  type: QuestionType;
  userAnswer: string;
  correctAnswer: string;
  status: 'correct' | 'wrong' | 'blank';
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sulit';
  irtA: number;
  irtB: number;
}

export interface IrtResult {
  scaledScore: number; // 200 - 800
  theta: number; // estimated ability [-4, 4]
  standardError: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  answeredAccuracyPercent: number;
  elapsedSeconds: number;
  items: ScoreBreakdownItem[];
  reviewQuestionIds: number[];
}
