import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { SpeechStatus } from '../utils/speech';

interface NarratorBarProps {
  id: string;
  label: string;
  text: string;
  activeId: string | null;
  status: SpeechStatus;
  rate: number;
  onPlay: (id: string, text: string) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRateChange: (rate: number) => void;
  compact?: boolean;
}

const RATES = [0.85, 1, 1.15, 1.3];

export function NarratorBar({
  id,
  label,
  text,
  activeId,
  status,
  rate,
  onPlay,
  onPause,
  onResume,
  onStop,
  onRateChange,
  compact = false,
}: NarratorBarProps) {
  const isThisActive = activeId === id && (status === 'speaking' || status === 'paused');
  const isPaused = activeId === id && status === 'paused';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!isThisActive ? (
        <button
          type="button"
          onClick={() => onPlay(id, text)}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/80 text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition-colors font-medium whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
          }`}
          aria-label={label}
        >
          <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>{label}</span>
        </button>
      ) : (
        <div className="inline-flex items-center gap-1.5">
          {isPaused ? (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition-colors text-xs font-medium whitespace-nowrap shrink-0"
              aria-label={`Lanjutkan narasi: ${label}`}
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>Lanjutkan</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-xs font-medium whitespace-nowrap shrink-0"
              aria-label={`Jeda narasi: ${label}`}
            >
              <Pause className="w-3.5 h-3.5 shrink-0" />
              <span>Jeda</span>
            </button>
          )}
          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors text-xs font-medium whitespace-nowrap shrink-0"
            aria-label={`Hentikan narasi: ${label}`}
          >
            <Square className="w-3 h-3 fill-current shrink-0" />
            <span>Berhenti</span>
          </button>
        </div>
      )}

      {isThisActive && (
        <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 whitespace-nowrap shrink-0">
          <span>Kecepatan:</span>
          <select
            value={rate}
            onChange={(e) => onRateChange(Number(e.target.value))}
            aria-label="Kecepatan baca narator"
            className="rounded-md border border-slate-300 bg-white px-1.5 py-1 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
