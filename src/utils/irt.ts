import type { IrtResult, Question, ScoreBreakdownItem } from '../types';
import { evaluateAnswer } from './answer';

/**
 * Two-parameter logistic (2PL) probability of a correct response:
 * P(u = 1 | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const exponent = -a * (theta - b);
  if (exponent > 35) return 0;
  if (exponent < -35) return 1;
  return 1 / (1 + Math.exp(exponent));
}

/**
 * Expected A Posteriori (EAP) ability estimation with N(0, 1) prior
 * over a fine Gauss-grid [-4, 4].
 *
 * Blank answers are treated as incorrect (u = 0) so leaving items blank
 * reduces the estimated ability consistently, while avoiding numerical blowup
 * for all-correct or all-wrong response vectors.
 */
export function estimateThetaEAP(
  responses: Array<{ a: number; b: number; correct: boolean }>
): { theta: number; standardError: number } {
  const points = 81;
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const step = (maxTheta - minTheta) / (points - 1);

  const logPosteriors: number[] = new Array(points);
  const grid: number[] = new Array(points);
  let maxLogP = -Infinity;

  for (let i = 0; i < points; i++) {
    const theta = minTheta + i * step;
    grid[i] = theta;
    // Standard normal log-prior (constant omitted)
    let logP = -0.5 * theta * theta;

    for (const r of responses) {
      const p = probability2PL(theta, r.a, r.b);
      const clampedP = Math.min(1 - 1e-12, Math.max(1e-12, p));
      logP += r.correct ? Math.log(clampedP) : Math.log(1 - clampedP);
    }

    logPosteriors[i] = logP;
    if (logP > maxLogP) {
      maxLogP = logP;
    }
  }

  let weightSum = 0;
  let weightedTheta = 0;
  const weights: number[] = new Array(points);

  for (let i = 0; i < points; i++) {
    const w = Math.exp(logPosteriors[i] - maxLogP);
    weights[i] = w;
    weightSum += w;
    weightedTheta += w * grid[i];
  }

  const theta = weightSum > 0 ? weightedTheta / weightSum : 0;

  let weightedVar = 0;
  for (let i = 0; i < points; i++) {
    const diff = grid[i] - theta;
    weightedVar += weights[i] * diff * diff;
  }
  const standardError = weightSum > 0 ? Math.sqrt(weightedVar / weightSum) : 1;

  return {
    theta: Math.max(-4, Math.min(4, theta)),
    standardError,
  };
}

/**
 * Maps latent ability theta onto the [200, 800] practice score scale.
 * Linear anchor: theta = 0 -> 500, SD = 120, clamped smoothly to [200, 800].
 * Special boundary safeguards ensure 0/N maps clearly to 200 and N/N maps to 800.
 */
export function scaleThetaToScore(
  theta: number,
  correctCount: number,
  totalQuestions: number
): number {
  if (totalQuestions <= 0 || correctCount <= 0) {
    return 200;
  }
  if (correctCount >= totalQuestions) {
    return 800;
  }
  const raw = 500 + theta * 145;
  return Math.round(Math.max(200, Math.min(800, raw)));
}

/**
 * Computes full IRT 2PL practice score breakdown for a completed session.
 */
export function calculateIrtResult(
  questions: Question[],
  groupLabelMap: Record<string, string>,
  answers: Record<number, string>,
  elapsedSeconds: number
): IrtResult {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const responses: Array<{ a: number; b: number; correct: boolean }> = [];
  const items: ScoreBreakdownItem[] = [];
  const reviewQuestionIds: number[] = [];

  for (const q of questions) {
    const userAnswer = answers[q.id] ?? '';
    const status = evaluateAnswer(q, userAnswer);

    if (status === 'correct') {
      correctCount++;
    } else if (status === 'wrong') {
      wrongCount++;
      reviewQuestionIds.push(q.id);
    } else {
      blankCount++;
      reviewQuestionIds.push(q.id);
    }

    responses.push({
      a: q.irt.a,
      b: q.irt.b,
      correct: status === 'correct',
    });

    items.push({
      id: q.id,
      groupLabel: groupLabelMap[q.groupId] ?? q.groupId,
      type: q.type,
      userAnswer: userAnswer.trim(),
      correctAnswer: q.correctAnswer,
      status,
      difficultyLabel: q.irt.difficultyLabel,
      irtA: q.irt.a,
      irtB: q.irt.b,
    });
  }

  const totalQuestions = questions.length;
  const { theta, standardError } = estimateThetaEAP(responses);
  const scaledScore = scaleThetaToScore(theta, correctCount, totalQuestions);
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1000) / 10 : 0;
  const attempted = correctCount + wrongCount;
  const answeredAccuracyPercent =
    attempted > 0 ? Math.round((correctCount / attempted) * 1000) / 10 : 0;

  return {
    scaledScore,
    theta: Math.round(theta * 100) / 100,
    standardError: Math.round(standardError * 100) / 100,
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions,
    accuracyPercent,
    answeredAccuracyPercent,
    elapsedSeconds: Math.max(0, Math.floor(elapsedSeconds)),
    items,
    reviewQuestionIds,
  };
}
