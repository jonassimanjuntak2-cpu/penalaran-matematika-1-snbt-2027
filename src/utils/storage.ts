import type { AppMode, SessionProgress } from '../types';

export const STORAGE_KEYS: Record<AppMode, string> = {
  latihan: 'pm_gacor_jonas1_latihan_v1',
  tryout: 'pm_gacor_jonas1_tryout_v1',
};

export const STUDENT_NAME_KEY = 'pm_gacor_jonas1_student_name_v1';

/** Default duration from PDF header: "Waktu : 42,5 menit" = 2550 seconds */
export const DEFAULT_PDF_DURATION_SECONDS = 42.5 * 60;

export function createInitialProgress(
  mode: AppMode,
  studentName: string,
  durationSeconds: number = DEFAULT_PDF_DURATION_SECONDS
): SessionProgress {
  return {
    mode,
    studentName: studentName.trim(),
    currentSlideIndex: 0,
    answers: {},
    tableMarks: {},
    flagged: [],
    revealedExplanations: [],
    durationSeconds,
    remainingSeconds: durationSeconds,
    elapsedSeconds: 0,
    startedAt: new Date().toISOString(),
    submitted: false,
  };
}

/**
 * Safely parses unknown JSON into a validated SessionProgress object.
 * Returns null if missing, malformed, or incompatible so the app never crashes.
 */
export function parseSessionProgress(raw: string | null, expectedMode: AppMode): SessionProgress | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SessionProgress>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.mode !== expectedMode) return null;
    if (typeof parsed.studentName !== 'string') return null;
    if (typeof parsed.currentSlideIndex !== 'number' || !Number.isFinite(parsed.currentSlideIndex)) {
      return null;
    }

    const answers: Record<number, string> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const id = Number(k);
        if (Number.isInteger(id) && id > 0 && typeof v === 'string') {
          answers[id] = v;
        }
      }
    }

    const tableMarks: Record<number, Record<number, 'Benar' | 'Salah'>> = {};
    if (parsed.tableMarks && typeof parsed.tableMarks === 'object') {
      for (const [qidStr, rowObj] of Object.entries(parsed.tableMarks)) {
        const qid = Number(qidStr);
        if (!Number.isInteger(qid) || qid <= 0 || !rowObj || typeof rowObj !== 'object') continue;
        tableMarks[qid] = {};
        for (const [rowIdxStr, val] of Object.entries(rowObj as Record<string, unknown>)) {
          const rowIdx = Number(rowIdxStr);
          if (Number.isInteger(rowIdx) && (val === 'Benar' || val === 'Salah')) {
            tableMarks[qid][rowIdx] = val;
          }
        }
      }
    }

    const flagged = Array.isArray(parsed.flagged)
      ? parsed.flagged.filter((x): x is number => typeof x === 'number' && Number.isInteger(x))
      : [];

    const revealedExplanations = Array.isArray(parsed.revealedExplanations)
      ? parsed.revealedExplanations.filter(
          (x): x is number => typeof x === 'number' && Number.isInteger(x)
        )
      : [];

    const durationSeconds =
      typeof parsed.durationSeconds === 'number' &&
      Number.isFinite(parsed.durationSeconds) &&
      parsed.durationSeconds >= 60
        ? parsed.durationSeconds
        : DEFAULT_PDF_DURATION_SECONDS;

    const remainingSeconds =
      typeof parsed.remainingSeconds === 'number' && Number.isFinite(parsed.remainingSeconds)
        ? Math.max(0, Math.min(durationSeconds, parsed.remainingSeconds))
        : durationSeconds;

    const elapsedSeconds =
      typeof parsed.elapsedSeconds === 'number' && Number.isFinite(parsed.elapsedSeconds)
        ? Math.max(0, parsed.elapsedSeconds)
        : 0;

    return {
      mode: expectedMode,
      studentName: parsed.studentName,
      currentSlideIndex: Math.max(0, Math.floor(parsed.currentSlideIndex)),
      answers,
      tableMarks,
      flagged: Array.from(new Set(flagged)),
      revealedExplanations: Array.from(new Set(revealedExplanations)),
      durationSeconds,
      remainingSeconds,
      elapsedSeconds,
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : new Date().toISOString(),
      submitted: Boolean(parsed.submitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : undefined,
      autoSubmitted: Boolean(parsed.autoSubmitted),
    };
  } catch {
    return null;
  }
}

export function loadSessionProgress(mode: AppMode): SessionProgress | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseSessionProgress(window.localStorage.getItem(STORAGE_KEYS[mode]), mode);
  } catch {
    return null;
  }
}

export function saveSessionProgress(progress: SessionProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEYS[progress.mode], JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode failures safely
  }
}

export function clearSessionProgress(mode: AppMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS[mode]);
  } catch {
    // Ignore safely
  }
}

export function loadSavedStudentName(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(STUDENT_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveStudentName(name: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDENT_NAME_KEY, name.trim());
  } catch {
    // Ignore safely
  }
}
