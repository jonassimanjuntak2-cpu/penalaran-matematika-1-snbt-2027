import { useState } from 'react';
import { ImageOff, ZoomIn } from 'lucide-react';
import type { QuestionGroup, StimulusImage } from '../types';
import type { SpeechStatus } from '../utils/speech';
import { NarratorBar } from './NarratorBar';

interface StimulusCardProps {
  group: QuestionGroup;
  speechActiveId: string | null;
  speechStatus: SpeechStatus;
  speechRate: number;
  onPlaySpeech: (id: string, text: string) => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onStopSpeech: () => void;
  onRateChange: (rate: number) => void;
  onZoomImage: (image: StimulusImage) => void;
}

export function StimulusCard({
  group,
  speechActiveId,
  speechStatus,
  speechRate,
  onPlaySpeech,
  onPauseSpeech,
  onResumeSpeech,
  onStopSpeech,
  onRateChange,
  onZoomImage,
}: StimulusCardProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-label={`Stimulus ${group.label}`}
      className="wave-outline-card wave-outline-card--teal"
    >
      <div className="wave-outline-card__inner p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              {group.label}
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600 font-medium">{group.questionRangeLabel}</span>
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 leading-snug">
              {group.title}
            </h2>
          </div>

          <NarratorBar
            id={`stimulus-${group.id}`}
            label="Dengarkan Stimulus"
            text={group.narrationText}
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

        <div className="space-y-4 text-[15px] sm:text-base text-slate-800 leading-relaxed">
          {group.stimulusBlocks.map((block, idx) => {
            if (block.kind === 'paragraph' && block.text) {
              return (
                <p key={idx} className="text-slate-800 leading-relaxed selection:bg-amber-200 selection:text-slate-900">
                  {block.text}
                </p>
              );
            }

            if (block.kind === 'table' && block.table) {
              return (
                <div key={idx} className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {block.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-2.5 py-2 font-semibold text-slate-800 leading-tight"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {block.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-blue-50/40 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-2.5 py-2.5 leading-snug ${
                                cIdx === 0
                                  ? 'font-medium text-slate-900'
                                  : 'text-slate-700 font-mono tabular-nums text-[12px] sm:text-[12.5px]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }

            if (block.kind === 'image' && block.image) {
              const img = block.image;
              const isFailed = failedImages[img.src];
              return (
                <figure key={idx} className="flex flex-col items-center">
                  {!isFailed ? (
                    <button
                      type="button"
                      onClick={() => onZoomImage(img)}
                      aria-label={`Perbesar gambar: ${img.caption ?? img.alt}`}
                      className={`group relative w-full ${img.maxWidthClass ?? 'max-w-md'} rounded-xl border border-slate-200 bg-white p-2.5 hover:border-blue-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [img.src]: true }))
                        }
                        className="w-full h-auto rounded-lg object-contain mx-auto"
                      />
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-500 group-hover:text-blue-700 transition-colors">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Klik untuk memperbesar</span>
                      </span>
                    </button>
                  ) : (
                    <div className="w-full max-w-md rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500">
                      <ImageOff className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                      <p className="text-sm font-medium text-slate-700">{img.caption ?? 'Gambar stimulus'}</p>
                      <p className="text-xs mt-1">{img.alt}</p>
                    </div>
                  )}
                  {img.caption && !isFailed && (
                    <figcaption className="mt-1.5 text-xs text-slate-500 text-center">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            return null;
          })}
        </div>
      </div>
    </section>
  );
}
