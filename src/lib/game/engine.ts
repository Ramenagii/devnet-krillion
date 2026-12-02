// src/lib/game/engine.ts
import { Question, Answer, RarityTier, RARITY_POINTS, DEPTH_ZONES } from '@/types/game';

export function normalizeAnswer(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function matchAnswer(answerText: string, question: Question): string | null {
  const normalized = normalizeAnswer(answerText);
  for (const valid of question.validAnswers) {
    if (normalizeAnswer(valid) === normalized) return valid;
  }
  // Fuzzy: check if normalized is a substring or close match
  for (const valid of question.validAnswers) {
    const v = normalizeAnswer(valid);
    if (v.includes(normalized) || normalized.includes(v)) return valid;
  }
  return null;
}

export function computeFrequency(answerText: string, allAnswers: string[]): number {
  if (allAnswers.length === 0) return 0;
  const normalized = normalizeAnswer(answerText);
  const count = allAnswers.filter(a => normalizeAnswer(a) === normalized).length;
  return count / allAnswers.length;
}

export function getRarityTier(frequency: number): RarityTier {
  if (frequency > 0.5) return 'common';
  if (frequency > 0.25) return 'uncommon';
  if (frequency > 0.1) return 'rare';
  if (frequency > 0.05) return 'epic';
  return 'legendary';
}

export function scoreAnswer(
  answerText: string,
  question: Question,
  allAnswers: string[]
): Answer {
  const matched = matchAnswer(answerText, question);
  const isCorrect = matched !== null;
  const frequency = computeFrequency(answerText, allAnswers);
  const tier = getRarityTier(frequency);
  const basePoints = RARITY_POINTS[tier];
  const points = isCorrect ? Math.round(basePoints * (1 - frequency)) : 0;

  return {
    questionId: question.id,
    answerText,
    matchedAnswer: matched,
    isCorrect,
    points,
    frequency,
    tier,
    submittedAt: Date.now(),
  };
}

export function getDepthZone(depth: number) {
  return DEPTH_ZONES.find(z => depth >= z.min && depth < z.max) || DEPTH_ZONES[DEPTH_ZONES.length - 1];
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function generateGuestId(): string {
  return 'guest_' + Math.random().toString(36).substring(2, 15);
}

export function generateAvatarSeed(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}