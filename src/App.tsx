import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid2x2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
} from 'lucide-react';
import type { AppMode, AppScreen, SessionProgress, StimulusImage } from './types';
import {
  ALL_QUESTIONS,
  GROUP_LABEL_MAP,
  PDF_DURATION_SECONDS,
  PDF_TOTAL_QUESTIONS,
  QUESTION_GROUPS,
  getSlideIndexForQuestionId,
} from './data/questions';
import { getQuoteForKey } from './data/quotes';
import { formatDuration } from './utils/answer';
import { calculateIrtResult } from './utils/irt';
import {
  clearSessionProgress,
  createInitialProgress,
  loadSavedStudentName,
  loadSessionProgress,
  saveSessionProgress,
  saveStudentName,
} from './utils/storage';
import {
  buildSegments,
  isSpeechSupported,
  pickPreferredVoice,
  type SpeechStatus,
} from './utils/speech';
import { CoverView } from './components/CoverView';
import { StimulusCard } from './components/StimulusCard';
import { QuestionCard } from './components/QuestionCard';
import { ResultsView } from './components/ResultsView';
import { ModalDialog } from './components/ModalDialog';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('cover');
  const [savedLatihan, setSavedLatihan] = useState<SessionProgress | null>(() =>
    loadSessionProgress('latihan')
  );
  const [savedTryout, setSavedTryout] = useState<SessionProgress | null>(() =>
    loadSessionProgress('tryout')
  );
  const [savedName, setSavedName] = useState<string>(() => loadSavedStudentName());
  const [activeProgress, setActiveProgress] = useState<SessionProgress | null>(null);

  // UI modals & notices
  const [showMapModal, setShowMapModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [resetTargetMode, setResetTargetMode] = useState<AppMode | null>(null);
  const [zoomedImage, setZoomedImage] = useState<StimulusImage | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  // Web Speech API state
  const [speechActiveId, setSpeechActiveId] = useState<string | null>(null);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [speechRate, setSpeechRate] = useState<number>(1);
  const speechQueueRef = useRef<{ text: string; lang: 'id-ID' | 'en-US' }[]>([]);
  const speechIndexRef = useRef(0);
  const speechRateRef = useRef(1);
  const speechTokenRef = useRef(0);

  useEffect(() => {
    speechRateRef.current = speechRate;
  }, [speechRate]);

  // Optional ?autostart=1 convenience parameter (preserves Cover validation on normal visits)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const existing = loadSessionProgress('latihan');
      const next =
        existing ?? createInitialProgress('latihan', loadSavedStudentName() || 'Peserta SNBT', PDF_DURATION_SECONDS);
      setActiveProgress(next);
      setScreen('workspace');
    }
  }, []);

  // Fullscreen tracking
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Browser denied fullscreen silently without crashing
    }
  }, []);

  // Stop speech cleanly
  const stopSpeech = useCallback(() => {
    speechTokenRef.current += 1;
    speechQueueRef.current = [];
    speechIndexRef.current = 0;
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore safely
      }
    }
    setSpeechActiveId(null);
    setSpeechStatus('idle');
  }, []);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      if (isSpeechSupported()) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  const speakNextChunk = useCallback((token: number, id: string) => {
    if (token !== speechTokenRef.current) return;
    const queue = speechQueueRef.current;
    const idx = speechIndexRef.current;
    if (idx >= queue.length) {
      setSpeechActiveId(null);
      setSpeechStatus('idle');
      return;
    }

    const seg = queue[idx];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    const lang = seg.lang ?? 'id-ID';
    utterance.lang = lang;
    utterance.rate = speechRateRef.current;
    utterance.pitch = 1.0;

    try {
      const voices = window.speechSynthesis.getVoices();
      const preferred = pickPreferredVoice(voices, lang);
      if (preferred) utterance.voice = preferred;
    } catch {
      // Use browser default voice
    }

    utterance.onend = () => {
      if (token !== speechTokenRef.current) return;
      speechIndexRef.current += 1;
      speakNextChunk(token, id);
    };
    utterance.onerror = () => {
      if (token !== speechTokenRef.current) return;
      setSpeechActiveId(null);
      setSpeechStatus('idle');
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeechActiveId(null);
      setSpeechStatus('idle');
      setSpeechNotice('Narator suara tidak dapat dijalankan di browser ini.');
    }
  }, []);

  const handlePlaySpeech = useCallback(
    (id: string, text: string) => {
      if (!isSpeechSupported()) {
        setSpeechNotice('Maaf, fitur narator suara tidak didukung di browser ini.');
        return;
      }
      setSpeechNotice(null);
      stopSpeech();
      const token = speechTokenRef.current + 1;
      speechTokenRef.current = token;

      const segments = buildSegments(text, 'id-ID');
      if (segments.length === 0) return;

      speechQueueRef.current = segments.map((s) => ({ text: s.text, lang: s.lang ?? 'id-ID' }));
      speechIndexRef.current = 0;
      setSpeechActiveId(id);
      setSpeechStatus('speaking');

      // Slight tick after cancel() improves reliability in Chromium
      window.setTimeout(() => {
        speakNextChunk(token, id);
      }, 40);
    },
    [speakNextChunk, stopSpeech]
  );

  const handlePauseSpeech = useCallback(() => {
    if (!isSpeechSupported()) return;
    try {
      window.speechSynthesis.pause();
      setSpeechStatus('paused');
    } catch {
      // Ignore
    }
  }, []);

  const handleResumeSpeech = useCallback(() => {
    if (!isSpeechSupported()) return;
    try {
      window.speechSynthesis.resume();
      setSpeechStatus('speaking');
    } catch {
      // Ignore
    }
  }, []);

  // Auto-hide speech notice after 4 seconds
  useEffect(() => {
    if (!speechNotice) return;
    const t = window.setTimeout(() => setSpeechNotice(null), 4000);
    return () => window.clearTimeout(t);
  }, [speechNotice]);

  // Persist activeProgress whenever it updates
  useEffect(() => {
    if (!activeProgress) return;
    saveSessionProgress(activeProgress);
    if (activeProgress.mode === 'latihan') {
      setSavedLatihan(activeProgress);
    } else {
      setSavedTryout(activeProgress);
    }
  }, [activeProgress]);

  // Stop narration when changing screen or slide
  const currentSlideIndex = activeProgress?.currentSlideIndex ?? 0;
  useEffect(() => {
    stopSpeech();
  }, [screen, currentSlideIndex, stopSpeech]);

  // Elapsed timer (Latihan & active Try Out) + Countdown timer (active Try Out)
  const submitTryout = useCallback((auto: boolean) => {
    stopSpeech();
    setShowFinishModal(false);
    setActiveProgress((prev) => {
      if (!prev || prev.submitted) return prev;
      return {
        ...prev,
        submitted: true,
        submittedAt: new Date().toISOString(),
        autoSubmitted: auto,
      };
    });
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopSpeech]);

  useEffect(() => {
    if (screen !== 'workspace' || !activeProgress) return;
    if (activeProgress.mode === 'tryout' && activeProgress.submitted) return;

    const timer = window.setInterval(() => {
      setActiveProgress((prev) => {
        if (!prev) return prev;
        if (prev.mode === 'tryout' && prev.submitted) return prev;

        const nextElapsed = prev.elapsedSeconds + 1;
        if (prev.mode === 'tryout') {
          const nextRemaining = Math.max(0, prev.remainingSeconds - 1);
          if (nextRemaining === 0) {
            return {
              ...prev,
              elapsedSeconds: nextElapsed,
              remainingSeconds: 0,
              submitted: true,
              submittedAt: new Date().toISOString(),
              autoSubmitted: true,
            };
          }
          return {
            ...prev,
            elapsedSeconds: nextElapsed,
            remainingSeconds: nextRemaining,
          };
        }
        return {
          ...prev,
          elapsedSeconds: nextElapsed,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, activeProgress?.mode, activeProgress?.submitted]);

  // Redirect to results screen if Try Out just auto-submitted
  useEffect(() => {
    if (
      screen === 'workspace' &&
      activeProgress?.mode === 'tryout' &&
      activeProgress.submitted &&
      activeProgress.autoSubmitted
    ) {
      stopSpeech();
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [screen, activeProgress?.mode, activeProgress?.submitted, activeProgress?.autoSubmitted, stopSpeech]);

  // Cover handlers
  const handleStartFresh = (mode: AppMode, studentName: string, durationMinutes: number) => {
    stopSpeech();
    saveStudentName(studentName);
    setSavedName(studentName);
    const durationSec = Math.round(durationMinutes * 60);
    const fresh = createInitialProgress(mode, studentName, durationSec);
    saveSessionProgress(fresh);
    if (mode === 'latihan') setSavedLatihan(fresh);
    else setSavedTryout(fresh);
    setActiveProgress(fresh);
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleResume = (mode: AppMode) => {
    stopSpeech();
    const target = mode === 'latihan' ? savedLatihan : savedTryout;
    if (!target) return;
    setActiveProgress(target);
    if (mode === 'tryout' && target.submitted) {
      setScreen('results');
    } else {
      setScreen('workspace');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleConfirmReset = () => {
    if (!resetTargetMode) return;
    stopSpeech();
    clearSessionProgress(resetTargetMode);
    if (resetTargetMode === 'latihan') setSavedLatihan(null);
    else setSavedTryout(null);

    if (activeProgress && activeProgress.mode === resetTargetMode) {
      setActiveProgress(null);
      setScreen('cover');
    }
    setResetTargetMode(null);
  };

  // Question interaction handlers
  const handleSelectOption = useCallback((questionId: number, optionKey: string) => {
    setActiveProgress((prev) => {
      if (!prev || (prev.mode === 'tryout' && prev.submitted)) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: optionKey,
        },
      };
    });
  }, []);

  const handleShortAnswerChange = useCallback((questionId: number, value: string) => {
    setActiveProgress((prev) => {
      if (!prev || (prev.mode === 'tryout' && prev.submitted)) return prev;
      const nextAnswers = { ...prev.answers };
      if (value.trim() === '') {
        delete nextAnswers[questionId];
      } else {
        nextAnswers[questionId] = value;
      }
      return {
        ...prev,
        answers: nextAnswers,
      };
    });
  }, []);

  const handleToggleTableMark = useCallback(
    (questionId: number, rowIdx: number, val: 'Benar' | 'Salah') => {
      setActiveProgress((prev) => {
        if (!prev || (prev.mode === 'tryout' && prev.submitted)) return prev;
        const prevRows = prev.tableMarks[questionId] ?? {};
        const nextRows = { ...prevRows, [rowIdx]: val };
        const nextMarks = { ...prev.tableMarks, [questionId]: nextRows };

        // Auto-match A-E option when all 3 rows are marked B/S
        const q = ALL_QUESTIONS.find((item) => item.id === questionId);
        let nextAnswers = prev.answers;
        if (q?.statementTable && q.options && q.statementTable.rows.length === 3) {
          if (nextRows[0] && nextRows[1] && nextRows[2]) {
            const pattern =
              (nextRows[0] === 'Benar' ? 'B' : 'S') +
              (nextRows[1] === 'Benar' ? 'B' : 'S') +
              (nextRows[2] === 'Benar' ? 'B' : 'S');
            const matchedOpt = q.options.find((o) => o.label.trim().toUpperCase() === pattern);
            if (matchedOpt) {
              nextAnswers = { ...prev.answers, [questionId]: matchedOpt.key };
            }
          }
        }

        return {
          ...prev,
          tableMarks: nextMarks,
          answers: nextAnswers,
        };
      });
    },
    []
  );

  const handleToggleFlag = useCallback((questionId: number) => {
    setActiveProgress((prev) => {
      if (!prev) return prev;
      const exists = prev.flagged.includes(questionId);
      const nextFlagged = exists
        ? prev.flagged.filter((id) => id !== questionId)
        : [...prev.flagged, questionId];
      return {
        ...prev,
        flagged: nextFlagged,
      };
    });
  }, []);

  const handleToggleExplanation = useCallback((questionId: number) => {
    setActiveProgress((prev) => {
      if (!prev) return prev;
      const exists = prev.revealedExplanations.includes(questionId);
      const nextRevealed = exists
        ? prev.revealedExplanations.filter((id) => id !== questionId)
        : [...prev.revealedExplanations, questionId];
      return {
        ...prev,
        revealedExplanations: nextRevealed,
      };
    });
  }, []);

  const goToSlide = useCallback((index: number) => {
    const safeIdx = Math.max(0, Math.min(QUESTION_GROUPS.length - 1, index));
    setActiveProgress((prev) => {
      if (!prev) return prev;
      return { ...prev, currentSlideIndex: safeIdx };
    });
    setShowMapModal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const jumpToQuestion = useCallback((questionId: number, openExplanation = false) => {
    const slideIdx = getSlideIndexForQuestionId(questionId);
    if (slideIdx < 0) return;
    setActiveProgress((prev) => {
      if (!prev) return prev;
      const revealed = openExplanation && !prev.revealedExplanations.includes(questionId)
        ? [...prev.revealedExplanations, questionId]
        : prev.revealedExplanations;
      return {
        ...prev,
        currentSlideIndex: slideIdx,
        revealedExplanations: revealed,
      };
    });
    setShowMapModal(false);
    setScreen('workspace');
    window.setTimeout(() => {
      const el = document.getElementById(`soal-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  }, []);

  // Computed counts & IRT result
  const answeredCount = useMemo(() => {
    if (!activeProgress) return 0;
    return ALL_QUESTIONS.filter((q) => (activeProgress.answers[q.id] ?? '').trim() !== '').length;
  }, [activeProgress]);

  const unansweredCount = PDF_TOTAL_QUESTIONS - answeredCount;
  const flaggedCount = activeProgress?.flagged.length ?? 0;

  const irtResult = useMemo(() => {
    if (!activeProgress) return null;
    return calculateIrtResult(
      ALL_QUESTIONS,
      GROUP_LABEL_MAP,
      activeProgress.answers,
      activeProgress.elapsedSeconds
    );
  }, [activeProgress]);

  // Render Cover View
  if (screen === 'cover' || !activeProgress) {
    return (
      <>
        <CoverView
          initialName={savedName}
          savedLatihan={savedLatihan}
          savedTryout={savedTryout}
          onStartFresh={handleStartFresh}
          onResume={handleResume}
          onRequestReset={(mode) => setResetTargetMode(mode)}
        />
        <ModalDialog
          open={resetTargetMode !== null}
          title="Reset Progres Pengerjaan?"
          onClose={() => setResetTargetMode(null)}
        >
          <p className="text-sm text-slate-600 leading-relaxed">
            Seluruh jawaban, posisi slide, status ragu-ragu, dan waktu tersimpan untuk mode{' '}
            <strong className="text-slate-900">
              {resetTargetMode === 'latihan' ? 'Latihan' : 'Try Out'}
            </strong>{' '}
            akan dihapus. Bank soal, stimulus, kunci jawaban, dan pembahasan tetap aman.
          </p>
          <div className="mt-5 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setResetTargetMode(null)}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="px-4 py-2 rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Ya, Reset Progres
            </button>
          </div>
        </ModalDialog>
      </>
    );
  }

  // Render Results View
  if (screen === 'results' && irtResult) {
    return (
      <>
        <ResultsView
          progress={activeProgress}
          result={irtResult}
          onJumpToQuestion={(qid) => jumpToQuestion(qid, true)}
          onBackToCover={() => {
            stopSpeech();
            setScreen('cover');
          }}
          onRequestReset={() => setResetTargetMode(activeProgress.mode)}
        />
        <ModalDialog
          open={resetTargetMode !== null}
          title="Reset Progres Pengerjaan?"
          onClose={() => setResetTargetMode(null)}
        >
          <p className="text-sm text-slate-600 leading-relaxed">
            Apakah kamu yakin ingin menghapus seluruh progres mode{' '}
            <strong className="text-slate-900">
              {resetTargetMode === 'latihan' ? 'Latihan' : 'Try Out'}
            </strong>{' '}
            dan mengulang dari awal?
          </p>
          <div className="mt-5 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setResetTargetMode(null)}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="px-4 py-2 rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Ya, Reset
            </button>
          </div>
        </ModalDialog>
      </>
    );
  }

  // Active Quiz Workspace (Grouped Slide)
  const group = QUESTION_GROUPS[activeProgress.currentSlideIndex] ?? QUESTION_GROUPS[0];
  const quotes = getQuoteForKey(group.id);
  const progressPercent = Math.round((answeredCount / PDF_TOTAL_QUESTIONS) * 100);
  const isTryoutActive = activeProgress.mode === 'tryout' && !activeProgress.submitted;
  const isTimerLow = isTryoutActive && activeProgress.remainingSeconds <= 300;
  const isFirstSlide = activeProgress.currentSlideIndex === 0;
  const isLastSlide = activeProgress.currentSlideIndex === QUESTION_GROUPS.length - 1;

  return (
    <div className="min-h-screen math-grid-bg flex flex-col">
      {/* Compact Sticky Header (mobile-friendly <= 15% viewport height) */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_12px_-8px_rgba(15,23,42,0.2)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Home & App Name / Slide Info */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setScreen('cover');
              }}
              aria-label="Kembali ke Cover"
              className="p-2 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors shrink-0"
            >
              <Home className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate leading-tight">
                PM Gacor Mister Jonas 1
              </p>
              <p className="text-[11px] text-slate-500 font-mono tabular-nums whitespace-nowrap leading-tight">
                Slide {activeProgress.currentSlideIndex + 1}/{QUESTION_GROUPS.length}
                <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                {answeredCount}/{PDF_TOTAL_QUESTIONS} soal
                <span className="hidden sm:inline mx-1.5 text-slate-300" aria-hidden="true">·</span>
                <span className="hidden sm:inline font-sans font-medium text-blue-700">
                  {activeProgress.mode === 'latihan' ? 'Latihan' : activeProgress.submitted ? 'Tinjauan' : 'Try Out'}
                </span>
              </p>
            </div>
          </div>

          {/* Center: Unique Motivational Quote (desktop) */}
          <p className="hidden xl:block text-xs text-slate-600 truncate max-w-sm">
            “{quotes.header}”
          </p>

          {/* Right: Timer / Fullscreen / Reset / Finish */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isTryoutActive && (
              <div
                aria-label="Sisa waktu Try Out"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs sm:text-sm font-mono font-bold tabular-nums whitespace-nowrap ${
                  isTimerLow
                    ? 'bg-red-50 border-red-400 text-red-700'
                    : 'bg-teal-50 border-teal-300 text-teal-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{formatDuration(activeProgress.remainingSeconds)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setResetTargetMode(activeProgress.mode)}
              aria-label="Reset Progres"
              title="Reset Progres"
              className="p-2 rounded-lg text-slate-600 hover:text-red-700 hover:bg-red-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {isTryoutActive ? (
              <button
                type="button"
                onClick={() => setShowFinishModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Selesai Try Out</span>
                <span className="sm:hidden">Selesai</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setScreen('results');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Lihat Skor</span>
                <span className="sm:hidden">Skor</span>
              </button>
            )}
          </div>
        </div>

        {/* Hairline Progress Track */}
        <div className="h-0.5 w-full bg-slate-200/70">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-teal-500 to-violet-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Brief TTS Unsupported Notice */}
      {speechNotice && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-3">
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs sm:text-sm text-amber-900"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{speechNotice}</span>
          </div>
        </div>
      )}

      {/* Quick Slide Tabs + Header Quote on smaller screens */}
      <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 pb-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {QUESTION_GROUPS.map((g, idx) => {
            const active = idx === activeProgress.currentSlideIndex;
            const groupDone = g.questions.filter(
              (q) => (activeProgress.answers[q.id] ?? '').trim() !== ''
            ).length;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-700'
                }`}
              >
                {g.label}
                <span
                  className={`ml-1.5 font-mono tabular-nums ${
                    active ? 'text-teal-300' : 'text-slate-400'
                  }`}
                >
                  {groupDone}/{g.questions.length}
                </span>
              </button>
            );
          })}
        </div>

        <p className="xl:hidden text-[11px] sm:text-xs text-slate-500 italic">
          “{quotes.header}”
        </p>
      </div>

      {/* Main Grouped Slide Content (Stimulus stays together with all related questions) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Stimulus Column (sticky on desktop so it stays visible while scrolling questions) */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-1">
            <StimulusCard
              group={group}
              speechActiveId={speechActiveId}
              speechStatus={speechStatus}
              speechRate={speechRate}
              onPlaySpeech={handlePlaySpeech}
              onPauseSpeech={handlePauseSpeech}
              onResumeSpeech={handleResumeSpeech}
              onStopSpeech={stopSpeech}
              onRateChange={setSpeechRate}
              onZoomImage={(img) => setZoomedImage(img)}
            />
          </div>

          {/* Questions Column */}
          <div className="lg:col-span-7 space-y-5">
            {group.questions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                mode={activeProgress.mode}
                isTryoutSubmitted={activeProgress.submitted}
                answer={activeProgress.answers[question.id] ?? ''}
                tableMark={activeProgress.tableMarks[question.id] ?? {}}
                isFlagged={activeProgress.flagged.includes(question.id)}
                isExplanationOpen={activeProgress.revealedExplanations.includes(question.id)}
                onSelectOption={handleSelectOption}
                onShortAnswerChange={handleShortAnswerChange}
                onToggleTableMark={handleToggleTableMark}
                onToggleFlag={handleToggleFlag}
                onToggleExplanation={handleToggleExplanation}
                speechActiveId={speechActiveId}
                speechStatus={speechStatus}
                speechRate={speechRate}
                onPlaySpeech={handlePlaySpeech}
                onPauseSpeech={handlePauseSpeech}
                onResumeSpeech={handleResumeSpeech}
                onStopSpeech={stopSpeech}
                onRateChange={setSpeechRate}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Compact Sticky Navigation Footer */}
      <footer className="sticky bottom-0 z-20 w-full bg-white/95 backdrop-blur-md border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2.5 flex items-center justify-between gap-1.5 sm:gap-4">
          <button
            type="button"
            disabled={isFirstSlide}
            onClick={() => goToSlide(activeProgress.currentSlideIndex - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Sebelumnya</span>
            <span className="sm:hidden">Prev</span>
          </button>

          <div className="flex flex-col items-center gap-0.5 min-w-0">
            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap"
            >
              <Grid2x2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Daftar Soal ({answeredCount}/{PDF_TOTAL_QUESTIONS})</span>
            </button>
            <p className="hidden lg:block text-[11px] text-slate-500 truncate max-w-md">
              “{quotes.footer}”
            </p>
          </div>

          {!isLastSlide ? (
            <button
              type="button"
              onClick={() => goToSlide(activeProgress.currentSlideIndex + 1)}
              className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Berikutnya</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ) : isTryoutActive ? (
            <button
              type="button"
              onClick={() => setShowFinishModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Kumpulkan</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setScreen('results');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0" />
              <span>Lihat Hasil</span>
            </button>
          )}
        </div>
      </footer>

      {/* Question Number Map Modal */}
      <ModalDialog
        open={showMapModal}
        title="Navigasi Nomor Soal (1–20)"
        onClose={() => setShowMapModal(false)}
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-600" /> Sudah dijawab ({answeredCount})
            </span>
            {activeProgress.mode === 'tryout' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-400" /> Ragu-ragu ({flaggedCount})
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-white border border-slate-300" /> Belum dijawab ({unansweredCount})
            </span>
          </div>

          <div className="space-y-3">
            {QUESTION_GROUPS.map((g) => (
              <div key={g.id}>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  {g.label} · {g.title}
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                  {g.questions.map((q) => {
                    const isAnswered = (activeProgress.answers[q.id] ?? '').trim() !== '';
                    const isFlagged = activeProgress.flagged.includes(q.id);
                    let cls = 'bg-white border-slate-300 text-slate-700 hover:border-blue-400';
                    if (isFlagged && isTryoutActive) {
                      cls = 'bg-amber-100 border-amber-400 text-amber-900 font-bold';
                    } else if (isAnswered) {
                      cls = 'bg-blue-600 border-blue-600 text-white font-bold';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => jumpToQuestion(q.id, false)}
                        className={`relative h-11 rounded-xl border font-mono text-sm transition-colors flex items-center justify-center gap-1 ${cls}`}
                      >
                        <span>{q.id}</span>
                        {isFlagged && isTryoutActive && (
                          <Flag className="w-3 h-3 fill-amber-500 text-amber-700" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ModalDialog>

      {/* Try Out Finish Confirmation Modal */}
      <ModalDialog
        open={showFinishModal}
        title="Selesaikan Try Out?"
        onClose={() => setShowFinishModal(false)}
      >
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>
            Ringkasan pengerjaan saat ini:
          </p>
          <ul className="space-y-1.5 font-mono text-sm bg-slate-50 rounded-xl p-3.5 border border-slate-200">
            <li className="flex justify-between">
              <span className="font-sans text-slate-600">Sudah dijawab</span>
              <strong className="text-blue-700">{answeredCount} soal</strong>
            </li>
            <li className="flex justify-between">
              <span className="font-sans text-slate-600">Belum dijawab</span>
              <strong className={unansweredCount > 0 ? 'text-red-600' : 'text-emerald-700'}>
                {unansweredCount} soal
              </strong>
            </li>
            <li className="flex justify-between">
              <span className="font-sans text-slate-600">Ditandai ragu-ragu</span>
              <strong className={flaggedCount > 0 ? 'text-amber-700' : 'text-slate-700'}>
                {flaggedCount} soal
              </strong>
            </li>
            <li className="flex justify-between">
              <span className="font-sans text-slate-600">Sisa waktu</span>
              <strong>{formatDuration(activeProgress.remainingSeconds)}</strong>
            </li>
          </ul>
          {unansweredCount > 0 && (
            <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
              Masih ada {unansweredCount} soal kosong. Setelah dikumpulkan, jawaban tidak dapat diubah lagi dan pembahasan akan langsung dibuka.
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setShowFinishModal(false)}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Kembali Mengerjakan
          </button>
          <button
            type="button"
            onClick={() => submitTryout(false)}
            className="px-4 py-2 rounded-lg bg-teal-600 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            Ya, Kumpulkan
          </button>
        </div>
      </ModalDialog>

      {/* Reset Confirmation Modal */}
      <ModalDialog
        open={resetTargetMode !== null}
        title="Reset Progres Pengerjaan?"
        onClose={() => setResetTargetMode(null)}
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          Seluruh jawaban, posisi slide, status ragu-ragu, dan sisa waktu untuk mode{' '}
          <strong className="text-slate-900">
            {resetTargetMode === 'latihan' ? 'Latihan' : 'Try Out'}
          </strong>{' '}
          akan dihapus. Bank soal, stimulus, kunci jawaban, dan pembahasan tidak terpengaruh.
        </p>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setResetTargetMode(null)}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmReset}
            className="px-4 py-2 rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
          >
            Ya, Reset Progres
          </button>
        </div>
      </ModalDialog>

      {/* Stimulus Image Zoom Lightbox */}
      <ModalDialog
        open={zoomedImage !== null}
        title={zoomedImage?.caption ?? 'Detail Gambar Stimulus'}
        onClose={() => setZoomedImage(null)}
        maxWidthClass="max-w-3xl"
      >
        {zoomedImage && (
          <div className="space-y-3">
            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[70vh] object-contain mx-auto rounded-lg bg-white border border-slate-200 p-2"
            />
            <p className="text-xs text-slate-600 text-center">{zoomedImage.alt}</p>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
