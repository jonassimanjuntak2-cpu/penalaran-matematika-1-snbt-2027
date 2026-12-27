import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, GROUP_LABEL_MAP, PDF_DURATION_SECONDS, PDF_TOTAL_QUESTIONS, QUESTION_GROUPS } from '../data/questions';
import { evaluateAnswer, formatDuration, formatDurationReadable } from './answer';
import { calculateIrtResult, estimateThetaEAP, probability2PL, scaleThetaToScore } from './irt';
import { createInitialProgress, parseSessionProgress } from './storage';
import { SESSION_QUOTES } from '../data/quotes';

test('PDF question bank integrity: exactly 20 questions across 5 groups in exact order', () => {
  assert.equal(QUESTION_GROUPS.length, 5);
  assert.equal(ALL_QUESTIONS.length, PDF_TOTAL_QUESTIONS);
  assert.equal(PDF_DURATION_SECONDS, 2550); // 42.5 minutes

  const ids = ALL_QUESTIONS.map((q) => q.id);
  assert.deepEqual(ids, Array.from({ length: 20 }, (_, i) => i + 1));

  // Verify every group range
  assert.deepEqual(QUESTION_GROUPS[0].questions.map((q) => q.id), [1, 2, 3, 4]);
  assert.deepEqual(QUESTION_GROUPS[1].questions.map((q) => q.id), [5, 6, 7, 8]);
  assert.deepEqual(QUESTION_GROUPS[2].questions.map((q) => q.id), [9, 10, 11, 12]);
  assert.deepEqual(QUESTION_GROUPS[3].questions.map((q) => q.id), [13, 14, 15, 16]);
  assert.deepEqual(QUESTION_GROUPS[4].questions.map((q) => q.id), [17, 18, 19, 20]);
});

test('Every question has complete explanation and narration text', () => {
  for (const q of ALL_QUESTIONS) {
    assert.ok(q.explanation.answerKeyLabel.length > 0, `Q${q.id} missing answerKeyLabel`);
    assert.ok(q.explanation.mainConcept.length > 0, `Q${q.id} missing mainConcept`);
    assert.ok(q.explanation.stimulusInfo.length > 0, `Q${q.id} missing stimulusInfo`);
    assert.ok(q.explanation.steps.length > 0, `Q${q.id} missing steps`);
    assert.ok(q.explanation.quickTrick.length > 0, `Q${q.id} missing quickTrick`);
    assert.ok(q.explanation.commonMistakes.length > 0, `Q${q.id} missing commonMistakes`);
    assert.ok(q.narrationText.length > 20, `Q${q.id} missing narrationText`);
    assert.ok(q.explanation.narrationText.length > 20, `Q${q.id} missing explanation narration`);
  }
});

test('Session quotes are unique between header and footer and across slides', () => {
  const allQuoteStrings: string[] = [];
  for (const pair of Object.values(SESSION_QUOTES)) {
    allQuoteStrings.push(pair.header, pair.footer);
  }
  const uniqueSet = new Set(allQuoteStrings);
  assert.equal(uniqueSet.size, allQuoteStrings.length);
});

test('Verified PDF answer evaluation (MC and short answers)', () => {
  const q1 = ALL_QUESTIONS.find((q) => q.id === 1)!;
  assert.equal(evaluateAnswer(q1, 'D'), 'correct');
  assert.equal(evaluateAnswer(q1, 'd'), 'correct');
  assert.equal(evaluateAnswer(q1, 'A'), 'wrong');
  assert.equal(evaluateAnswer(q1, ''), 'blank');

  const q7 = ALL_QUESTIONS.find((q) => q.id === 7)!;
  assert.equal(evaluateAnswer(q7, '40'), 'correct');
  assert.equal(evaluateAnswer(q7, ' 40 km/jam '), 'correct');
  assert.equal(evaluateAnswer(q7, '45'), 'wrong');
  assert.equal(evaluateAnswer(q7, '   '), 'blank');

  const q20 = ALL_QUESTIONS.find((q) => q.id === 20)!;
  assert.equal(evaluateAnswer(q20, '8'), 'correct');
  assert.equal(evaluateAnswer(q20, '8 jam'), 'correct');
  assert.equal(evaluateAnswer(q20, '6'), 'wrong');
});

test('2PL IRT scoring monotonicity, boundary guarantees, and blank handling', () => {
  assert.ok(Math.abs(probability2PL(0, 1, 0) - 0.5) < 1e-9);
  assert.ok(probability2PL(2, 1.2, 0) > probability2PL(-2, 1.2, 0));

  const allCorrect: Record<number, string> = {};
  const allWrong: Record<number, string> = {};
  const halfCorrectEasy: Record<number, string> = {};
  const halfCorrectHard: Record<number, string> = {};

  for (const q of ALL_QUESTIONS) {
    allCorrect[q.id] = q.correctAnswer;
    allWrong[q.id] = q.type === 'multiple_choice' ? (q.correctAnswer === 'A' ? 'B' : 'A') : '999';
  }

  // Sort by difficulty b ascending
  const byDiff = [...ALL_QUESTIONS].sort((x, y) => x.irt.b - y.irt.b);
  byDiff.slice(0, 10).forEach((q) => (halfCorrectEasy[q.id] = q.correctAnswer));
  byDiff.slice(10).forEach((q) => (halfCorrectHard[q.id] = q.correctAnswer));

  const resAllCorrect = calculateIrtResult(ALL_QUESTIONS, GROUP_LABEL_MAP, allCorrect, 1200);
  const resAllWrong = calculateIrtResult(ALL_QUESTIONS, GROUP_LABEL_MAP, allWrong, 1200);
  const resAllBlank = calculateIrtResult(ALL_QUESTIONS, GROUP_LABEL_MAP, {}, 100);
  const resEasy = calculateIrtResult(ALL_QUESTIONS, GROUP_LABEL_MAP, halfCorrectEasy, 1500);
  const resHard = calculateIrtResult(ALL_QUESTIONS, GROUP_LABEL_MAP, halfCorrectHard, 1500);

  assert.equal(resAllCorrect.scaledScore, 800);
  assert.equal(resAllWrong.scaledScore, 200);
  assert.equal(resAllBlank.scaledScore, 200);
  assert.equal(resAllBlank.blankCount, 20);
  assert.equal(resAllBlank.correctCount, 0);
  assert.equal(resAllBlank.wrongCount, 0);
  assert.equal(resAllCorrect.reviewQuestionIds.length, 0);
  assert.equal(resAllBlank.reviewQuestionIds.length, 20);

  // Answering harder items with higher discrimination yields higher 2PL ability than equal count of easy items
  assert.ok(resHard.theta > resEasy.theta, `Expected hard theta ${resHard.theta} > easy theta ${resEasy.theta}`);
  assert.ok(resHard.scaledScore >= resEasy.scaledScore);
  assert.ok(resEasy.scaledScore >= 200 && resEasy.scaledScore <= 800);
  assert.ok(resHard.scaledScore >= 200 && resHard.scaledScore <= 800);

  // Direct check on estimator stability
  const est = estimateThetaEAP([{ a: 1.2, b: 0, correct: true }]);
  assert.ok(Number.isFinite(est.theta) && est.theta > 0);
  assert.equal(scaleThetaToScore(0, 10, 20), 500);
});

test('Safe localStorage progress parsing rejects malformed data gracefully', () => {
  assert.equal(parseSessionProgress(null, 'latihan'), null);
  assert.equal(parseSessionProgress('{invalid-json', 'latihan'), null);
  assert.equal(parseSessionProgress(JSON.stringify({ mode: 'tryout' }), 'latihan'), null);

  const valid = createInitialProgress('tryout', 'Jonas', 2550);
  valid.answers[1] = 'D';
  valid.flagged = [3, 7, 7];
  const parsed = parseSessionProgress(JSON.stringify(valid), 'tryout');
  assert.ok(parsed);
  assert.equal(parsed.studentName, 'Jonas');
  assert.equal(parsed.answers[1], 'D');
  assert.deepEqual(parsed.flagged, [3, 7]);
  assert.equal(parsed.remainingSeconds, 2550);
});

test('Time formatting helpers produce clean Indonesian output', () => {
  assert.equal(formatDuration(2550), '42:30');
  assert.equal(formatDuration(3665), '01:01:05');
  assert.equal(formatDurationReadable(2550), '42 menit 30 detik');
  assert.equal(formatDurationReadable(1800), '30 menit');
});
