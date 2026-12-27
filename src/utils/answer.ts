import type { Question } from '../types';

/**
 * Normalizes a short-answer numeric input (strips whitespace, commas, units like 'km/jam' or 'jam').
 */
export function normalizeNumericInput(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/km\/jam|jam|cm|m|kg|liter/g, '')
    .replace(',', '.');
  return cleaned;
}

/**
 * Evaluates whether a student's answer is correct, wrong, or blank.
 */
export function evaluateAnswer(
  question: Question,
  rawAnswer: string | undefined
): 'correct' | 'wrong' | 'blank' {
  if (rawAnswer === undefined || rawAnswer.trim() === '') {
    return 'blank';
  }

  if (question.type === 'multiple_choice') {
    return rawAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase()
      ? 'correct'
      : 'wrong';
  }

  const normalizedUser = normalizeNumericInput(rawAnswer);
  const normalizedTarget = normalizeNumericInput(question.correctAnswer);

  if (normalizedUser === '') {
    return 'blank';
  }

  const userNum = Number(normalizedUser);
  const targetNum = Number(normalizedTarget);

  if (Number.isFinite(userNum) && Number.isFinite(targetNum)) {
    return Math.abs(userNum - targetNum) < 1e-9 ? 'correct' : 'wrong';
  }

  return normalizedUser === normalizedTarget ? 'correct' : 'wrong';
}

/**
 * Formats seconds into MM:SS or HH:MM:SS for the countdown timer and elapsed time display.
 */
export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Formats duration in Indonesian readable text (e.g., "42 menit 30 detik").
 */
export function formatDurationReadable(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;

  if (minutes === 0) {
    return `${seconds} detik`;
  }
  if (seconds === 0) {
    return `${minutes} menit`;
  }
  return `${minutes} menit ${seconds} detik`;
}
