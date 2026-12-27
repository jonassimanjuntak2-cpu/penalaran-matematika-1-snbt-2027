/**
 * Kutipan motivasi humoris bertema matematika & SNBT 2027.
 * Header dan footer memakai slot indeks yang berbeda agar tidak ada pengulangan dalam satu sesi.
 */
export interface QuotePair {
  header: string;
  footer: string;
}

export const SESSION_QUOTES: Record<string, QuotePair> = {
  cover: {
    header: 'SNBT 2027: yang dicari kampus impian, bukan alasan.',
    footer: 'Pelan-pelan asal tepat, bukan asal cepat.',
  },
  'teks-1': {
    header: 'Integral boleh sulit, menyerah jangan jadi variabel tetap.',
    footer: 'Diskon beruntun itu 1 − (1−a)(1−b), bukan harapan palsu.',
  },
  'teks-2': {
    header: 'Kalau x belum ketemu, jangan malah kehilangan arah.',
    footer: 'Jarak ke PTN impian mengecil tiap kamu teliti menghitung waktu.',
  },
  'teks-3': {
    header: 'Sudut boleh tumpul, logika harus tetap lancip.',
    footer: 'Kap lampu saja perlu kerangka kuat, apalagi masa depanmu.',
  },
  'teks-4': {
    header: 'Diagram lingkaran berputar terus, jangan ikut pusing dulu.',
    footer: 'Hitung persen dengan tenang, biar nggak salah hitung rezeki.',
  },
  'teks-5': {
    header: 'Eksponen naik cepat, semangat belajar jangan malah meluruh.',
    footer: 'Fokus di sini: yang bersinggungan itu dua lingkaran, bukan egomu.',
  },
  results: {
    header: 'Skor latihan itu kompas evaluasi, bukan vonis akhir.',
    footer: 'Satu soal dipahami hari ini, satu kursi PTN makin dekat besok.',
  },
};

export function getQuoteForKey(key: string): QuotePair {
  return (
    SESSION_QUOTES[key] ?? {
      header: 'Matematika tidak butuh keberuntungan, cukup ketelitian.',
      footer: 'Setiap coretan hari ini adalah tabungan skor SNBT 2027.',
    }
  );
}
