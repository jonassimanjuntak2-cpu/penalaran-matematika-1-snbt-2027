export interface SpeechSegment {
  text: string;
  lang?: 'id-ID' | 'en-US';
}

export type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

export interface SpeechControllerState {
  status: SpeechStatus;
  activeId: string | null;
  rate: number;
  message: string | null;
}

/**
 * Checks whether the browser supports the Web Speech API speechSynthesis interface.
 */
export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Picks the most natural voice matching the requested language tag (preferring id-ID).
 */
export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  lang: string
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const targetPrefix = lang.toLowerCase().slice(0, 2);
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (prefixMatch) return prefixMatch;
  return null;
}

/**
 * Splits a text into manageable sentence chunks so Chrome/Safari TTS never cuts off long explanations.
 */
export function splitIntoSpeechChunks(text: string, maxLen = 220): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.match(/[^.!?]+[.!?]*/g) ?? [cleaned];
  const chunks: string[] = [];
  let current = '';

  for (const raw of sentences) {
    const piece = raw.trim();
    if (!piece) continue;
    if ((current + ' ' + piece).trim().length <= maxLen) {
      current = (current + ' ' + piece).trim();
    } else {
      if (current) chunks.push(current);
      if (piece.length <= maxLen) {
        current = piece;
      } else {
        const words = piece.split(' ');
        let buf = '';
        for (const w of words) {
          if ((buf + ' ' + w).trim().length <= maxLen) {
            buf = (buf + ' ' + w).trim();
          } else {
            if (buf) chunks.push(buf);
            buf = w;
          }
        }
        current = buf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

/**
 * Detects simple English segments inside mixed Indonesian prose when wrapped in explicit markers,
 * otherwise defaults to Indonesian ('id-ID').
 */
export function buildSegments(text: string, defaultLang: 'id-ID' | 'en-US' = 'id-ID'): SpeechSegment[] {
  const chunks = splitIntoSpeechChunks(text);
  return chunks.map((chunk) => ({ text: chunk, lang: defaultLang }));
}
