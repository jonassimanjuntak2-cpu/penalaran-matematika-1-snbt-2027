import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, PlayCircle, RotateCcw, Timer } from 'lucide-react';
import type { AppMode, SessionProgress } from '../types';
import { PDF_DURATION_MINUTES, PDF_TOTAL_QUESTIONS, QUESTION_GROUPS } from '../data/questions';
import { getQuoteForKey } from '../data/quotes';
import { formatDurationReadable } from '../utils/answer';
import { CoverArtwork } from './CoverArtwork';

interface CoverViewProps {
  initialName: string;
  savedLatihan: SessionProgress | null;
  savedTryout: SessionProgress | null;
  onStartFresh: (mode: AppMode, studentName: string, durationMinutes: number) => void;
  onResume: (mode: AppMode) => void;
  onRequestReset: (mode: AppMode) => void;
}

const TIMER_PRESETS = [
  { label: '42,5 mnt (PDF)', value: 42.5 },
  { label: '30 mnt', value: 30 },
  { label: '60 mnt', value: 60 },
  { label: '90 mnt', value: 90 },
];

export function CoverView({
  initialName,
  savedLatihan,
  savedTryout,
  onStartFresh,
  onResume,
  onRequestReset,
}: CoverViewProps) {
  const [studentName, setStudentName] = useState(initialName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [selectedMinutes, setSelectedMinutes] = useState<number>(PDF_DURATION_MINUTES);
  const [customMinutes, setCustomMinutes] = useState<string>('');
  const [showCustomTimer, setShowCustomTimer] = useState(false);

  const quotes = getQuoteForKey('cover');

  const hasLatihanResume =
    savedLatihan !== null &&
    (Object.keys(savedLatihan.answers).length > 0 || savedLatihan.currentSlideIndex > 0);
  const hasTryoutResume =
    savedTryout !== null &&
    (Object.keys(savedTryout.answers).length > 0 ||
      savedTryout.currentSlideIndex > 0 ||
      savedTryout.submitted);

  const getEffectiveDurationMinutes = (): number => {
    if (showCustomTimer && customMinutes.trim() !== '') {
      const n = Number(customMinutes.replace(',', '.'));
      if (Number.isFinite(n) && n >= 5 && n <= 240) {
        return n;
      }
    }
    return selectedMinutes;
  };

  const handleStart = (mode: AppMode) => {
    const trimmed = studentName.trim();
    if (!trimmed) {
      setNameError('Isi Nama Lengkap terlebih dahulu sebelum memulai.');
      return;
    }
    setNameError(null);
    onStartFresh(mode, trimmed, getEffectiveDurationMinutes());
  };

  return (
    <div className="min-h-screen math-grid-bg flex flex-col">
      {/* Compact Header */}
      <header className="w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="font-bold text-slate-900 text-sm sm:text-base tracking-tight truncate">
            Penalaran Matematika Gacor Mister Jonas 1
          </div>
          <p className="hidden md:block text-xs text-slate-600 truncate">
            “{quotes.header}”
          </p>
        </div>
      </header>

      {/* Main Cover Stage */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8">
        <div className="w-full max-w-6xl wave-outline-card">
          <div className="wave-outline-card__inner p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column: Title, PDF info, Form & CTAs */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-blue-700 mb-2">
                    Latihan &amp; Try Out SNBT 2027
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span className="text-slate-600 font-mono tabular-nums">
                      {PDF_TOTAL_QUESTIONS} soal
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span className="text-slate-600 font-mono tabular-nums">
                      {QUESTION_GROUPS.length} teks stimulus
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span className="text-slate-600 font-mono tabular-nums">
                      42,5 menit
                    </span>
                  </p>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-slate-900 tracking-tight leading-[1.12] [text-wrap:balance]">
                    Penalaran Matematika Gacor{' '}
                    <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-violet-600 bg-clip-text text-transparent">
                      Mister Jonas 1
                    </span>
                  </h1>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    Naskah asli lengkap {PDF_TOTAL_QUESTIONS} soal beserta stimulus visual, notasi KaTeX jernih, pembahasan langkah demi langkah, narator suara, dan estimasi skor IRT latihan.
                  </p>
                </div>

                {/* Student Name & Mode Actions */}
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="student-name-input"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="student-name-input"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (nameError && e.target.value.trim()) {
                          setNameError(null);
                        }
                      }}
                      placeholder="Contoh: Larasati Putri"
                      autoComplete="name"
                      className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                        nameError
                          ? 'border-red-400 focus:ring-red-500/30'
                          : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'
                      }`}
                    />
                    {nameError && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {nameError}
                      </p>
                    )}
                  </div>

                  {/* Timer Preset Selector for Try Out */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700">
                        <Timer className="w-4 h-4 text-teal-600 shrink-0" />
                        Durasi Try Out
                      </span>
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        Default PDF: 42,5 menit
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {TIMER_PRESETS.map((preset) => {
                        const active = !showCustomTimer && selectedMinutes === preset.value;
                        return (
                          <button
                            key={preset.value}
                            type="button"
                            onClick={() => {
                              setShowCustomTimer(false);
                              setSelectedMinutes(preset.value);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-teal-600 border-teal-600 text-white'
                                : 'bg-white border-slate-300 text-slate-700 hover:border-teal-400 hover:text-teal-700'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setShowCustomTimer((prev) => !prev)}
                        className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          showCustomTimer
                            ? 'bg-teal-600 border-teal-600 text-white'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-teal-400 hover:text-teal-700'
                        }`}
                      >
                        Atur Sendiri
                      </button>
                      {showCustomTimer && (
                        <div className="inline-flex items-center gap-1.5">
                          <input
                            type="number"
                            min={5}
                            max={240}
                            step={0.5}
                            value={customMinutes}
                            onChange={(e) => setCustomMinutes(e.target.value)}
                            placeholder="45"
                            aria-label="Durasi kustom dalam menit"
                            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                          <span className="text-xs text-slate-600">menit</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleStart('latihan')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                      <span>Mulai Latihan</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStart('tryout')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
                    >
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                      <span>Mulai Try Out</span>
                    </button>
                  </div>
                </div>

                {/* Resume Saved Progress Area (separate Latihan vs Try Out) */}
                {(hasLatihanResume || hasTryoutResume) && (
                  <div className="pt-4 border-t border-slate-200 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-500">
                      Progres tersimpan di perangkat ini
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {hasLatihanResume && savedLatihan && (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-3.5 py-2.5">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-blue-900 truncate">
                              Latihan · {Object.keys(savedLatihan.answers).length}/{PDF_TOTAL_QUESTIONS} terjawab
                            </p>
                            <p className="text-[11px] text-blue-700 truncate">
                              {savedLatihan.studentName} · Slide {savedLatihan.currentSlideIndex + 1}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onResume('latihan')}
                              aria-label="Lanjutkan Progres Latihan"
                              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                            >
                              <PlayCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>Lanjutkan</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRequestReset('latihan')}
                              aria-label="Reset Progres Latihan"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {hasTryoutResume && savedTryout && (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/60 px-3.5 py-2.5">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-teal-900 truncate">
                              Try Out · {savedTryout.submitted ? 'Selesai' : `${Object.keys(savedTryout.answers).length}/${PDF_TOTAL_QUESTIONS} terjawab`}
                            </p>
                            <p className="text-[11px] text-teal-700 truncate font-mono tabular-nums">
                              {savedTryout.studentName} ·{' '}
                              {savedTryout.submitted
                                ? 'Lihat hasil'
                                : `Sisa ${formatDurationReadable(savedTryout.remainingSeconds)}`}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onResume('tryout')}
                              aria-label="Lanjutkan Progres Try Out"
                              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap"
                            >
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              <span>{savedTryout.submitted ? 'Hasil' : 'Lanjutkan'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRequestReset('tryout')}
                              aria-label="Reset Progres Try Out"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Geometric & Mathematical Cover Illustration */}
              <div className="lg:col-span-5 flex flex-col">
                <CoverArtwork />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Compact Motivational Footer */}
      <footer className="w-full border-t border-slate-200/80 bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4 text-xs text-slate-600">
          <p className="truncate">“{quotes.footer}”</p>
          <span className="hidden sm:inline whitespace-nowrap shrink-0 text-slate-500">
            SNBT 2027 · Siap Ponsel &amp; Desktop
          </span>
        </div>
      </footer>
    </div>
  );
}
