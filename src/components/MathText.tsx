import { Fragment, useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'display-math'; value: string };

function renderKatexSafe(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

function tokenizeInline(input: string): Segment[] {
  const result: Segment[] = [];
  // Matches $$...$$, $...$, or **...**
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      result.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      result.push({ kind: 'display-math', value: token.slice(2, -2) });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      result.push({ kind: 'inline-math', value: token.slice(1, -1) });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      result.push({ kind: 'bold', value: token.slice(2, -2) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    result.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return result;
}

/**
 * Renders text with inline ($...$) and block ($$...$$) KaTeX formulas,
 * simple bold (**...**), and preserved line breaks / bullet lines.
 */
export function MathText({ text, className = '' }: MathTextProps) {
  const lines = useMemo(() => text.split('\n'), [text]);

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const isBullet = line.trimStart().startsWith('- ');
        const cleanLine = isBullet ? line.trimStart().slice(2) : line;
        const segments = tokenizeInline(cleanLine);

        const content = segments.map((seg, idx) => {
          if (seg.kind === 'display-math') {
            return (
              <span
                key={idx}
                className="block my-2 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: renderKatexSafe(seg.value, true) }}
              />
            );
          }
          if (seg.kind === 'inline-math') {
            return (
              <span
                key={idx}
                className="inline-block align-baseline"
                dangerouslySetInnerHTML={{ __html: renderKatexSafe(seg.value, false) }}
              />
            );
          }
          if (seg.kind === 'bold') {
            return (
              <strong key={idx} className="font-semibold text-slate-900">
                <MathText text={seg.value} />
              </strong>
            );
          }
          return <Fragment key={idx}>{seg.value}</Fragment>;
        });

        if (isBullet) {
          return (
            <span key={lineIdx} className="flex items-start gap-2 mt-1">
              <span className="mt-[0.55em] h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
              <span className="flex-1">{content}</span>
            </span>
          );
        }

        return (
          <Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {content}
          </Fragment>
        );
      })}
    </span>
  );
}
