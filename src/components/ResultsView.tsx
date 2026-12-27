import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import type { IrtResult, SessionProgress } from '../types';
import { formatDurationReadable } from '../utils/answer';
import { getQuoteForKey } from '../data/quotes';

interface ResultsViewProps {
  progress: SessionProgress;
  result: IrtResult;
  onJumpToQuestion: (questionId: number) => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

export function ResultsView({
  progress,
  result,
  onJumpToQuestion,
  onBackToCover,
  onRequestReset,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<'all' | 'review'>('all');
  const quotes = getQuoteForKey('results');

  const gaugePercent = useMemo(() => {
    return Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));
  }, [result.scaledScore]);

  const displayedItems = useMemo(() => {
    if (filter === 'review') {
      return result.items.filter((item) => item.status !== 'correct');
    }
    return result.items;
  }, [filter, result.items]);

  const scoreDescriptor =
    result.scaledScore >= 700
      ? 'Sangat Kuat'
      : result.scaledScore >= 600
      ? 'Mantap'
      : result.scaledScore >= 500
      ? 'Cukup Baik'
      : 'Perlu Penguatan';

  return (
    <div className="min-h-screen math-grid-bg flex flex-col">
      <header className="sticky top-0 z-20 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Beranda</span>
          </button>
          <p className="hidden md:block text-xs text-slate-600 truncate">“{quotes.header}”</p>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-red-300 hover:text-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Main IRT Summary Card */}
        <section className="wave-outline-card">
          <div className="wave-outline-card__inner p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  Hasil {progress.mode === 'tryout' ? 'Try Out' : 'Latihan'}
                  <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-600">{progress.studentName}</span>
                  {progress.autoSubmitted && (
                    <>
                      <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                      <span className="text-amber-700">Dikumpulkan otomatis saat waktu habis</span>
                    </>
                  )}
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Estimasi Skor IRT Latihan
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
                  Skala 200–800 dihitung dengan model 2PL IRT (estimasi kemampuan EAP <span className="font-mono">θ = {result.theta.toFixed(2)}</span>, SE = <span className="font-mono">{result.standardError.toFixed(2)}</span>).
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end shrink-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold font-mono tabular-nums bg-gradient-to-r from-blue-600 via-teal-600 to-violet-600 bg-clip-text text-transparent">
                    {result.scaledScore}
                  </span>
                  <span className="text-sm font-mono text-slate-400">/ 800</span>
                </div>
                <span className="text-sm font-semibold text-teal-700 mt-1">
                  {scoreDescriptor}
                </span>
              </div>
            </div>

            {/* 200-800 Scale Bar */}
            <div className="mt-6">
              <div className="relative h-3 rounded-full bg-gradient-to-r from-red-200 via-amber-200 via-teal-300 to-blue-500 overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 w-1.5 -ml-[3px] rounded-full bg-slate-900 ring-2 ring-white"
                  style={{ left: `${gaugePercent}%` }}
                  aria-hidden="true"
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                <span>200</span>
                <span>350</span>
                <span>500</span>
                <span>650</span>
                <span>800</span>
              </div>
            </div>

            {/* Key Stats Strip */}
            <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Benar
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-0.5">
                  {result.correctCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5 text-red-600" /> Salah
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-red-700 mt-0.5">
                  {result.wrongCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <MinusCircle className="w-3.5 h-3.5 text-slate-500" /> Kosong
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-700 mt-0.5">
                  {result.blankCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <Target className="w-3.5 h-3.5 text-blue-600" /> Akurasi
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums text-blue-700 mt-0.5">
                  {result.accuracyPercent}%
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-violet-600" /> Waktu
                </p>
                <p className="text-base sm:text-lg font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {formatDurationReadable(result.elapsedSeconds)}
                </p>
              </div>
            </div>

            {/* Honest IRT Assumption Note */}
            <p className="mt-5 text-xs text-slate-500 leading-relaxed bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
              <strong className="text-slate-700">Catatan Skor Estimasi:</strong> Skor ini bukan skor resmi SNBT maupun hasil kalibrasi resmi BPPP/SNPMB. Parameter tingkat kesulitan (<span className="font-mono">b</span>) dan daya pembeda (<span className="font-mono">a</span>) tiap soal menggunakan asumsi awal untuk latihan mandiri. Jawaban kosong dihitung sebagai belum benar (<span className="font-mono">u = 0</span>) pada model 2PL IRT.
            </p>
          </div>
        </section>

        {/* Review & Diagnostic Table */}
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Rincian Jawaban &amp; Daftar Pelajari Ulang
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {result.reviewQuestionIds.length > 0
                  ? `${result.reviewQuestionIds.length} soal perlu dipelajari ulang. Klik soal untuk langsung membuka pembahasan.`
                  : 'Seluruh 20 soal dijawab benar! Klik soal mana pun untuk meninjau pembahasan.'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua ({result.totalQuestions})
              </button>
              <button
                type="button"
                onClick={() => setFilter('review')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === 'review'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Perlu Diulang ({result.reviewQuestionIds.length})
              </button>
            </div>
          </div>

          {displayedItems.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center text-emerald-900">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-600" />
              <p className="font-semibold">Tidak ada soal salah atau kosong!</p>
              <p className="text-sm text-emerald-700 mt-1">
                Luar biasa, semua jawabanmu tepat.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <th className="px-3.5 py-2.5 font-semibold">Soal</th>
                    <th className="px-3.5 py-2.5 font-semibold">Kelompok</th>
                    <th className="px-3.5 py-2.5 font-semibold">Status</th>
                    <th className="px-3.5 py-2.5 font-semibold">Jawabanmu</th>
                    <th className="px-3.5 py-2.5 font-semibold">Kunci</th>
                    <th className="px-3.5 py-2.5 font-semibold">Bobot IRT (a, b)</th>
                    <th className="px-3.5 py-2.5 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {displayedItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-3.5 py-2.5 font-mono font-bold text-slate-900 tabular-nums">
                        #{item.id}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600 whitespace-nowrap">
                        {item.groupLabel}
                      </td>
                      <td className="px-3.5 py-2.5 whitespace-nowrap">
                        {item.status === 'correct' && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Benar
                          </span>
                        )}
                        {item.status === 'wrong' && (
                          <span className="inline-flex items-center gap-1 text-red-700 font-semibold text-xs">
                            <XCircle className="w-3.5 h-3.5" /> Salah
                          </span>
                        )}
                        {item.status === 'blank' && (
                          <span className="inline-flex items-center gap-1 text-slate-500 font-semibold text-xs">
                            <MinusCircle className="w-3.5 h-3.5" /> Kosong
                          </span>
                        )}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono text-slate-800">
                        {item.userAnswer || '—'}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono font-semibold text-emerald-700">
                        {item.correctAnswer}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {item.difficultyLabel} ({item.irtA.toFixed(2)}, {item.irtB >= 0 ? '+' : ''}
                        {item.irtB.toFixed(2)})
                      </td>
                      <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onJumpToQuestion(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-violet-50 border border-violet-200 px-2.5 py-1 text-xs font-semibold text-violet-800 hover:bg-violet-100 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Bahasan</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer className="w-full border-t border-slate-200/80 bg-white/85">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4 text-xs text-slate-600">
          <p className="truncate">“{quotes.footer}”</p>
          <span className="hidden sm:inline whitespace-nowrap shrink-0 text-slate-500">
            Estimasi IRT Latihan · 200–800
          </span>
        </div>
      </footer>
    </div>
  );
}
