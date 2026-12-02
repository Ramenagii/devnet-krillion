// src/types/game.ts
export type QuestionCategory =
  | 'architecture'
  | 'cicd'
  | 'observability'
  | 'incidents'
  | 'tooling'
  | 'security'
  | 'culture';

export interface Question {
  id: string;
  prompt: string;
  validAnswers: string[];
  category: QuestionCategory;
  difficulty: 1 | 2 | 3;
}

export interface Answer {
  questionId: string;
  answerText: string;
  matchedAnswer: string | null;
  isCorrect: boolean;
  points: number;
  frequency: number;
  tier: RarityTier;
  submittedAt: number;
}

export type RarityTier = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface Player {
  id: string;
  displayName: string;
  avatarSeed: string;
  isHost: boolean;
  depth: number;
  answers: Answer[];
}

export interface Room {
  code: string;
  id: string;
  hostId: string;
  status: 'waiting' | 'active' | 'finished';
  currentQuestionIndex: number;
  players: Player[];
  questions: Question[];
  startedAt: number | null;
  finishedAt: number | null;
}

export interface DailyCompletion {
  date: string;
  totalPoints: number;
  maxPossiblePoints: number;
  depthMetres: number;
  zone: string;
  answers: Answer[];
  completedAt: number;
}

export interface GameState {
  // Daily Dive
  dailyQuestions: Question[];
  dailyAnswers: Answer[];
  dailyCurrentIndex: number;
  dailyTimerEndsAt: number | null;
  dailyStatus: 'idle' | 'playing' | 'submitting' | 'complete';
  dailyResult: DailyCompletion | null;

  // Battle Room
  room: Room | null;
  battleCurrentIndex: number;
  battleTimerEndsAt: number | null;
  battleStatus: 'idle' | 'joining' | 'waiting' | 'playing' | 'scoring' | 'complete';
  battleAnswers: Map<string, Answer[]>; // playerId -> answers

  // Guest identity
  guestId: string;
  displayName: string;
}

export interface DepthZone {
  min: number;
  max: number;
  label: string;
  color: string;
}

export const DEPTH_ZONES: DepthZone[] = [
  { min: 0, max: 450, label: 'SURFACE', color: '#38bdf8' },
  { min: 450, max: 1000, label: 'TWILIGHT ZONE', color: '#60a5fa' },
  { min: 1000, max: 1650, label: 'MIDNIGHT WATERS', color: '#818cf8' },
  { min: 1650, max: 2400, label: 'THE SILENT ENGINE', color: '#a78bfa' },
  { min: 2400, max: 3800, label: 'TRENCH CODE', color: '#d946ef' },
  { min: 3800, max: Infinity, label: 'ABYSS', color: '#fb7185' },
];

export const RARITY_POINTS: Record<RarityTier, number> = {
  common: 10,
  uncommon: 25,
  rare: 50,
  epic: 100,
  legendary: 200,
};

export const RARITY_LABELS: Record<RarityTier, string> = {
  common: 'COMMON',
  uncommon: 'UNCOMMON',
  rare: 'RARE',
  epic: 'EPIC',
  legendary: 'LEGENDARY',
};

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  architecture: 'Architecture',
  cicd: 'CI/CD',
  observability: 'Observability',
  incidents: 'Incidents',
  tooling: 'Tooling',
  security: 'Security',
  culture: 'Culture',
};