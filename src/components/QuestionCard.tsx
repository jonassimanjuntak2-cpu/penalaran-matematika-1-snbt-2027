import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lightbulb,
  Lock,
  XCircle,
} from 'lucide-react';
import type { AppMode, Question } from '../types';
import type { SpeechStatus } from '../utils/speech';
import { evaluateAnswer } from '../utils/answer';
import { MathText } from './MathText';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: Question;
  mode: AppMode;
  isTryoutSubmitted: boolean;
  answer: string;
  tableMark: Record<number, 'Benar' | 'Salah'>;
  isFlagged: boolean;
  isExplanationOpen: boolean;
  onSelectOption: (questionId: number, optionKey: string) => void;
  onShortAnswerChange: (questionId: number, value: string) => void;
  onToggleTableMark: (questionId: number, rowIdx: number, val: 'Benar' | 'Salah') => void;
  onToggleFlag: (questionId: number) => void;
  onToggleExplanation: (questionId: number) => void;
  speechActiveId: string | null;
  speechStatus: SpeechStatus;
  speechRate: number;
  onPlaySpeech: (id: string, text: string) => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onStopSpeech: () => void;
  onRateChange: (rate: number) => void;
}

export function QuestionCard({
  question,
  mode,
  isTryoutSubmitted,
  answer,
  tableMark,
  isFlagged,
  isExplanationOpen,
  onSelectOption,
  onShortAnswerChange,
  onToggleTableMark,
  onToggleFlag,
  onToggleExplanation,
  speechActiveId,
  speechStatus,
  speechRate,
  onPlaySpeech,
  onPauseSpeech,
  onResumeSpeech,
  onStopSpeech,
  onRateChange,
}: QuestionCardProps) {
  const canShowFeedback = mode === 'latihan' || isTryoutSubmitted;
  const status = evaluateAnswer(question, answer);
  const showInstantFeedback = canShowFeedback && status !== 'blank';

  return (
    <article
      id={`soal-${question.id}`}
      aria-label={`Soal nomor ${question.id}`}
      className="wave-outline-card scroll-mt-24"
    >
      <div className="wave-outline-card__inner p-5 sm:p-6">
        {/* Top Metadata & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 mb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center rounded-lg bg-slate-900 text-white font-mono font-semibold text-sm px-2.5 py-1 tabular-nums">
              Soal {question.id}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {question.type === 'short_answer' ? 'Isian Singkat' : 'Pilihan Ganda'}
              <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
              {question.irt.difficultyLabel}
            </span>

            {showInstantFeedback && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                  status === 'correct' ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {status === 'correct' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Benar</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>Belum Tepat</span>
                  </>
                )}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NarratorBar
              id={`question-${question.id}`}
              label="Dengarkan Soal"
              text={question.narrationText}
              activeId={speechActiveId}
              status={speechStatus}
              rate={speechRate}
              onPlay={onPlaySpeech}
              onPause={onPauseSpeech}
              onResume={onResumeSpeech}
              onStop={onStopSpeech}
              onRateChange={onRateChange}
              compact
            />

            {mode === 'tryout' && !isTryoutSubmitted && (
              <button
                type="button"
                onClick={() => onToggleFlag(question.id)}
                aria-pressed={isFlagged}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isFlagged
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-amber-400 hover:bg-amber-50'
                }`}
              >
                <Flag className={`w-3.5 h-3.5 shrink-0 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                <span>{isFlagged ? 'Ragu-Ragu' : 'Tandai Ragu-Ragu'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Prompt */}
        <div className="text-[16px] sm:text-[17px] text-slate-900 leading-relaxed font-medium">
          <MathText text={question.prompt} />
        </div>

        {/* Numbered Sub-statements (e.g. Soal 3) */}
        {question.subStatements && question.subStatements.length > 0 && (
          <ol className="mt-3.5 space-y-2 text-[15px] sm:text-base text-slate-800 pl-1">
            {question.subStatements.map((sub, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-sm font-semibold text-blue-700 shrink-0 mt-0.5">
                  ({idx + 1})
                </span>
                <span className="leading-relaxed">
                  <MathText text={sub} />
                </span>
              </li>
            ))}
          </ol>
        )}

        {question.promptAfterSub && (
          <p className="mt-3.5 text-[16px] sm:text-[17px] font-medium text-slate-900 leading-relaxed">
            <MathText text={question.promptAfterSub} />
          </p>
        )}

        {/* Interactive Benar / Salah Statement Table (Soal 1, 8, 10, 15) */}
        {question.statementTable && (
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-sm sm:text-[15px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-3.5 py-2.5 text-left font-semibold text-slate-800">
                    {question.statementTable.headers[0]}
                  </th>
                  <th className="px-3 py-2.5 text-center font-semibold text-slate-800 w-20">
                    {question.statementTable.headers[1]}
                  </th>
                  <th className="px-3 py-2.5 text-center font-semibold text-slate-800 w-20">
                    {question.statementTable.headers[2]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {question.statementTable.rows.map((row, rIdx) => {
                  const chosen = tableMark[rIdx];
                  return (
                    <tr key={rIdx} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-3.5 py-3 text-slate-800 leading-snug">
                        <MathText text={row.statement} />
                      </td>
                      <td className="px-2 py-2.5 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onToggleTableMark(question.id, rIdx, 'Benar')}
                          disabled={isTryoutSubmitted}
                          aria-label={`Pernyataan ${rIdx + 1}: Benar`}
                          aria-pressed={chosen === 'Benar'}
                          className={`w-9 h-9 rounded-lg border font-semibold text-xs transition-colors ${
                            chosen === 'Benar'
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-white border-slate-300 text-slate-600 hover:border-blue-400'
                          } disabled:opacity-60`}
                        >
                          B
                        </button>
                      </td>
                      <td className="px-2 py-2.5 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onToggleTableMark(question.id, rIdx, 'Salah')}
                          disabled={isTryoutSubmitted}
                          aria-label={`Pernyataan ${rIdx + 1}: Salah`}
                          aria-pressed={chosen === 'Salah'}
                          className={`w-9 h-9 rounded-lg border font-semibold text-xs transition-colors ${
                            chosen === 'Salah'
                              ? 'bg-violet-600 border-violet-600 text-white'
                              : 'bg-white border-slate-300 text-slate-600 hover:border-violet-400'
                          } disabled:opacity-60`}
                        >
                          S
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="px-3.5 py-2 text-xs text-slate-500 bg-slate-50/60 border-t border-slate-100">
              Kamu dapat menandai kolom B/S sebagai corat-coret, lalu pilih opsi jawaban (A)–(E) di bawah.
            </p>
          </div>
        )}

        {/* Answer Options (Multiple Choice) */}
        {question.type === 'multiple_choice' && question.options && (
          <div
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            role="radiogroup"
            aria-label={`Pilihan jawaban soal ${question.id}`}
          >
            {question.options.map((opt) => {
              const isSelected = answer.toUpperCase() === opt.key;
              const isCorrectOption = canShowFeedback && opt.key === question.correctAnswer;
              const isWrongSelected =
                canShowFeedback && isSelected && opt.key !== question.correctAnswer;

              let cardClass =
                'bg-white border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
              let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';

              if (mode === 'tryout' && !isTryoutSubmitted && isSelected) {
                cardClass = 'bg-blue-50 border-blue-600 text-slate-900 ring-1 ring-blue-600';
                badgeClass = 'bg-blue-600 text-white border-blue-600';
              } else if (isWrongSelected) {
                cardClass = 'bg-red-50 border-red-500 text-red-950 ring-1 ring-red-400';
                badgeClass = 'bg-red-600 text-white border-red-600';
              } else if (isSelected && isCorrectOption) {
                cardClass = 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-500';
                badgeClass = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isTryoutSubmitted && isCorrectOption) {
                cardClass = 'bg-emerald-50/70 border-emerald-400 text-emerald-950';
                badgeClass = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isSelected) {
                cardClass = 'bg-blue-50 border-blue-600 text-slate-900 ring-1 ring-blue-600';
                badgeClass = 'bg-blue-600 text-white border-blue-600';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isTryoutSubmitted}
                  onClick={() => onSelectOption(question.id, opt.key)}
                  className={`flex items-center gap-3 w-full min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-default ${cardClass}`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border text-sm font-bold font-mono shrink-0 ${badgeClass}`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[15px] sm:text-base font-medium leading-snug flex-1">
                    <MathText text={opt.label} />
                  </span>
                  {isWrongSelected && (
                    <XCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                  )}
                  {(isSelected && isCorrectOption) || (isTryoutSubmitted && isCorrectOption) ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        )}

        {/* Short Answer Input (Soal 7 & Soal 20) */}
        {question.type === 'short_answer' && (
          <div className="mt-4">
            <label
              htmlFor={`short-answer-${question.id}`}
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Jawaban Anda ({question.shortAnswerUnit ?? 'bilangan cacah'})
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex items-center max-w-[240px] w-full">
                <input
                  id={`short-answer-${question.id}`}
                  type="text"
                  inputMode="numeric"
                  disabled={isTryoutSubmitted}
                  value={answer}
                  onChange={(e) => onShortAnswerChange(question.id, e.target.value)}
                  placeholder="Tulis angka..."
                  className={`w-full rounded-xl border px-4 py-3 text-base font-mono font-semibold text-slate-900 focus:outline-none focus:ring-2 transition-colors disabled:bg-slate-50 ${
                    showInstantFeedback
                      ? status === 'correct'
                        ? 'border-emerald-500 bg-emerald-50/40 focus:ring-emerald-400/30'
                        : 'border-red-400 bg-red-50/40 focus:ring-red-400/30'
                      : 'border-slate-300 bg-slate-50/70 focus:bg-white focus:border-blue-500 focus:ring-blue-500/20'
                  }`}
                />
                {question.shortAnswerUnit && (
                  <span className="ml-2.5 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0">
                    {question.shortAnswerUnit}
                  </span>
                )}
              </div>
              {question.shortAnswerHint && (
                <span className="text-xs text-slate-500">{question.shortAnswerHint}</span>
              )}
            </div>
            {canShowFeedback && status === 'wrong' && (
              <p className="mt-2 text-xs font-medium text-red-700">
                Jawaban yang benar: <span className="font-mono font-bold">{question.correctAnswer}</span>{' '}
                {question.shortAnswerUnit}
              </p>
            )}
          </div>
        )}

        {/* Explanation Toggle Footer */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {canShowFeedback ? (
            <button
              type="button"
              onClick={() => onToggleExplanation(question.id)}
              aria-expanded={isExplanationOpen}
              className="inline-flex items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3.5 py-2 text-sm font-semibold text-violet-800 hover:bg-violet-100 hover:border-violet-300 transition-colors"
            >
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{isExplanationOpen ? 'Tutup Pembahasan' : 'Buka Pembahasan'}</span>
              {isExplanationOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Pembahasan terbuka setelah Try Out dikumpulkan</span>
            </div>
          )}

          {canShowFeedback && answer && (
            <span className="text-xs text-slate-500 font-mono">
              Jawabanmu: <strong className="text-slate-800">{answer}</strong>
            </span>
          )}
        </div>

        {/* Full 8-part Structured Explanation Panel */}
        {canShowFeedback && isExplanationOpen && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-4 text-[15px] text-slate-800 leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-slate-500">Kunci Jawaban</p>
                <p className="text-base sm:text-lg font-bold text-emerald-700 mt-0.5">
                  <MathText text={question.explanation.answerKeyLabel} />
                </p>
              </div>
              <NarratorBar
                id={`explanation-${question.id}`}
                label="Dengarkan Pembahasan"
                text={question.explanation.narrationText}
                activeId={speechActiveId}
                status={speechStatus}
                rate={speechRate}
                onPlay={onPlaySpeech}
                onPause={onPauseSpeech}
                onResume={onResumeSpeech}
                onStop={onStopSpeech}
                onRateChange={onRateChange}
                compact
              />
            </div>

            <div>
              <h4 className="text-xs font-bold text-blue-800 mb-1">Konsep Utama</h4>
              <p>
                <MathText text={question.explanation.mainConcept} />
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-teal-800 mb-1.5">Informasi Penting dari Stimulus</h4>
              <ul className="space-y-1">
                {question.explanation.stimulusInfo.map((info, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-[0.55em] h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" aria-hidden="true" />
                    <span>
                      <MathText text={info} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-900">Pembahasan Langkah demi Langkah</h4>
              {question.explanation.steps.map((step, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-lg bg-white border border-slate-200/80 p-3 sm:p-3.5"
                >
                  <p className="text-sm font-semibold text-slate-900 mb-1">
                    <MathText text={step.title} />
                  </p>
                  <div className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    <MathText text={step.content} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-blue-50/80 border border-blue-200 p-3 sm:p-3.5">
              <h4 className="text-xs font-bold text-blue-900 mb-1">Cara Cepat &amp; Trik SNBT</h4>
              <div className="text-sm sm:text-[15px] text-blue-950 leading-relaxed">
                <MathText text={question.explanation.quickTrick} />
              </div>
            </div>

            {question.explanation.distractors && (
              <div>
                <h4 className="text-xs font-bold text-slate-700 mb-1">Mengapa Pilihan Lain Kurang Tepat</h4>
                <p className="text-sm text-slate-700">
                  <MathText text={question.explanation.distractors} />
                </p>
              </div>
            )}

            <div className="rounded-lg bg-amber-50/80 border border-amber-200 p-3 sm:p-3.5">
              <h4 className="text-xs font-bold text-amber-900 mb-1 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Kesalahan Umum yang Perlu Dihindari
              </h4>
              <p className="text-sm text-amber-950 leading-relaxed">
                <MathText text={question.explanation.commonMistakes} />
              </p>
            </div>

            {question.explanation.note && (
              <p className="text-xs text-slate-500 italic pt-1">
                Catatan naskah: <MathText text={question.explanation.note} />
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
