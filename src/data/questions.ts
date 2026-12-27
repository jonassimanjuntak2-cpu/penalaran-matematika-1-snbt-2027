import type { Question, QuestionGroup } from '../types';

/**
 * Bank soal Penalaran Matematika Gacor Mister Jonas 1.
 * Disalin secara presisi 100% dari PDF "Penalaran_Matematika_1_728c74c4.pdf":
 * - Jumlah soal : 20 soal
 * - Kelompok    : 5 teks stimulus (Teks 1–5)
 * - Waktu PDF   : 42,5 menit
 *
 * Parameter IRT (a, b) adalah parameter asumsi awal untuk simulasi latihan
 * karena belum dikalibrasi secara empiris dari populasi peserta resmi.
 */
export const PDF_TOTAL_QUESTIONS = 20;
export const PDF_DURATION_MINUTES = 42.5;
export const PDF_DURATION_SECONDS = PDF_DURATION_MINUTES * 60;

export const QUESTION_GROUPS: QuestionGroup[] = [
  /* ========================================================================
   * TEKS 1 — SOAL 1 s.d. 4 (Diskon Toko PROSUS & Toko INTEN)
   * ======================================================================== */
  {
    id: 'teks-1',
    label: 'TEKS 1',
    title: 'Promo Diskon Tahun Baru',
    questionRangeLabel: 'Soal 1–4',
    stimulusBlocks: [
      {
        kind: 'paragraph',
        text: 'Menjelang tahun baru, Toko “PROSUS” dan Toko “INTEN” memberikan diskon untuk menarik pelanggan. Untuk pembelian 1 jenis barang yang sama, diskon yang ditawarkan kedua toko tersebut adalah sebagai berikut:',
      },
      {
        kind: 'table',
        table: {
          headers: ['Jenis Barang', 'Harga', 'Toko Prosus', 'Toko INTEN'],
          rows: [
            ['Celana Panjang', 'Rp. 1.000.000,00', 'Diskon 25%', 'Diskon 20% + 10%'],
            ['Baju Lengan Pendek', 'Rp. 800.000,00', 'Diskon 40%', 'Diskon 30% + 20%'],
            ['Sepatu', 'Rp. 1.500.000,00', 'Diskon 20% + 20%', 'Diskon 35%'],
            ['Jaket', 'Rp. 1.200.000,00', 'Diskon 50%', 'Diskon 30% + 20%'],
          ],
        },
      },
    ],
    narrationText:
      'Teks 1. Menjelang tahun baru, Toko Prosus dan Toko Inten memberikan diskon untuk menarik pelanggan. Untuk pembelian 1 jenis barang yang sama, diskon yang ditawarkan adalah sebagai berikut. Pertama, Celana Panjang, harga satu juta rupiah, diskon di Toko Prosus 25 persen, di Toko Inten 20 persen ditambah 10 persen. Kedua, Baju Lengan Pendek, harga delapan ratus ribu rupiah, diskon di Toko Prosus 40 persen, di Toko Inten 30 persen ditambah 20 persen. Ketiga, Sepatu, harga satu juta lima ratus ribu rupiah, diskon di Toko Prosus 20 persen ditambah 20 persen, di Toko Inten 35 persen. Keempat, Jaket, harga satu juta dua ratus ribu rupiah, diskon di Toko Prosus 50 persen, di Toko Inten 30 persen ditambah 20 persen.',
    questions: [
      {
        id: 1,
        groupId: 'teks-1',
        type: 'multiple_choice',
        prompt:
          'Larasati hendak membeli sebuah celana panjang, sebuah baju lengan pendek, dan sepasang sepatu yang ditawarkan kedua toko tersebut.',
        statementTable: {
          headers: ['Pernyataan', 'Benar', 'Salah'],
          rows: [
            {
              statement:
                'Larasati akan mendapatkan harga termurah bila membeli celana panjang, baju lengan pendek dan Sepatu dari toko INTEN saja.',
              expected: 'Salah',
            },
            {
              statement:
                'Larasati akan mendapatkan harga termurah bila membeli celana panjang dan baju lengan pendek dari toko INTEN sedangkan sepatu dari toko PROSUS.',
              expected: 'Benar',
            },
            {
              statement:
                'Larasati akan mendapatkan harga termurah bila membeli celana panjang, baju lengan pendek, dan sepatu dari toko PROSUS saja.',
              expected: 'Salah',
            },
          ],
        },
        options: [
          { key: 'A', label: 'BBB' },
          { key: 'B', label: 'BBS' },
          { key: 'C', label: 'SSB' },
          { key: 'D', label: 'SBS' },
          { key: 'E', label: 'SBB' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.05, b: -0.35, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 1. Larasati hendak membeli sebuah celana panjang, sebuah baju lengan pendek, dan sepasang sepatu yang ditawarkan kedua toko tersebut. Tentukan Benar atau Salah untuk ketiga pernyataan berikut. Pernyataan 1: Larasati akan mendapatkan harga termurah bila membeli celana panjang, baju lengan pendek, dan sepatu dari toko Inten saja. Pernyataan 2: Larasati akan mendapatkan harga termurah bila membeli celana panjang dan baju lengan pendek dari toko Inten sedangkan sepatu dari toko Prosus. Pernyataan 3: Larasati akan mendapatkan harga termurah bila membeli celana panjang, baju lengan pendek, dan sepatu dari toko Prosus saja. Pilihan A: B B B. Pilihan B: B B S. Pilihan C: S S B. Pilihan D: S B S. Pilihan E: S B B.',
        explanation: {
          answerKeyLabel: '(D) SBS',
          mainConcept: 'Diskon tunggal dan diskon beruntun (diskon ganda).',
          stimulusInfo: [
            'Diskon beruntun $d_1\\% + d_2\\%$ berarti harga akhir $= (1 - d_1)(1 - d_2) \\times \\text{Harga awal}$, bukan dijumlahkan langsung.',
            'Celana panjang: Rp1.000.000 (Prosus 25%, Inten 20% + 10%).',
            'Baju lengan pendek: Rp800.000 (Prosus 40%, Inten 30% + 20%).',
            'Sepatu: Rp1.500.000 (Prosus 20% + 20%, Inten 35%).',
          ],
          steps: [
            {
              title: '1. Bandingkan harga Celana Panjang',
              content:
                'Prosus: $0{,}75 \\times 1.000.000 = \\text{Rp}750.000$.\nInten: $0{,}80 \\times 0{,}90 \\times 1.000.000 = 0{,}72 \\times 1.000.000 = \\text{Rp}720.000$.\nTermurah di **Toko INTEN**.',
            },
            {
              title: '2. Bandingkan harga Baju Lengan Pendek',
              content:
                'Prosus: $0{,}60 \\times 800.000 = \\text{Rp}480.000$.\nInten: $0{,}70 \\times 0{,}80 \\times 800.000 = 0{,}56 \\times 800.000 = \\text{Rp}448.000$.\nTermurah di **Toko INTEN**.',
            },
            {
              title: '3. Bandingkan harga Sepatu',
              content:
                'Prosus: $0{,}80 \\times 0{,}80 \\times 1.500.000 = 0{,}64 \\times 1.500.000 = \\text{Rp}960.000$.\nInten: $0{,}65 \\times 1.500.000 = \\text{Rp}975.000$.\nTermurah di **Toko PROSUS**.',
            },
            {
              title: '4. Evaluasi ketiga pernyataan',
              content:
                '- Pernyataan 1 (**Salah**): sepatu lebih murah di PROSUS, bukan INTEN.\n- Pernyataan 2 (**Benar**): celana & baju di INTEN, sepatu di PROSUS.\n- Pernyataan 3 (**Salah**): celana & baju lebih murah di INTEN.',
            },
          ],
          quickTrick:
            'Cukup bandingkan persentase bayarnya saja tanpa mengalikan harga rupiah! Celana: $75\\%$ vs $72\\%$ (Inten menang). Baju: $60\\%$ vs $56\\%$ (Inten menang). Sepatu: $64\\%$ vs $65\\%$ (Prosus menang). Urutannya langsung **SBS (D)**.',
          distractors:
            'Opsi (A), (B), (E) keliru menilai pernyataan 1 atau 3 sebagai Benar; opsi (C) terbalik karena menganggap semua barang termurah di Prosus.',
          commonMistakes:
            'Menjumlahkan diskon beruntun secara langsung, misalnya mengira $20\\% + 20\\% = 40\\%$ atau $30\\% + 20\\% = 50\\%$. Padahal diskon kedua dihitung dari harga setelah diskon pertama.',
          narrationText:
            'Pembahasan soal 1. Kunci jawaban adalah D, yaitu Salah, Benar, Salah. Konsep utamanya adalah diskon beruntun. Ingat, diskon beruntun tidak dijumlahkan langsung, melainkan dikalikan faktor bayarnya. Untuk celana panjang, Prosus bayar 75 persen, Inten bayar 0,8 kali 0,9 yaitu 72 persen, jadi Inten lebih murah. Untuk baju lengan pendek, Prosus bayar 60 persen, Inten bayar 0,7 kali 0,8 yaitu 56 persen, jadi Inten lebih murah. Untuk sepatu, Prosus bayar 0,8 kali 0,8 yaitu 64 persen, Inten bayar 65 persen, jadi Prosus lebih murah. Maka pernyataan pertama salah, pernyataan kedua benar, dan pernyataan ketiga salah. Jawabannya adalah D.',
        },
      },
      {
        id: 2,
        groupId: 'teks-1',
        type: 'multiple_choice',
        prompt:
          'Harga termurah yang harus disediakan seorang pelanggan untuk membeli sebuah celana panjang, sebuah baju lengan pendek, dan sebuah jaket yang ditawarkan kedua toko tersebut adalah ...',
        options: [
          { key: 'A', label: 'Rp 1.932.000,00' },
          { key: 'B', label: 'Rp 1.768.000,00' },
          { key: 'C', label: 'Rp 1.576.000,00' },
          { key: 'D', label: 'Rp 1.482.000,00' },
          { key: 'E', label: 'Rp 1.432.000,00' },
        ],
        correctAnswer: 'B',
        irt: { a: 0.95, b: -0.55, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 2. Harga termurah yang harus disediakan seorang pelanggan untuk membeli sebuah celana panjang, sebuah baju lengan pendek, dan sebuah jaket yang ditawarkan kedua toko tersebut adalah titik-titik. A: 1.932.000 rupiah. B: 1.768.000 rupiah. C: 1.576.000 rupiah. D: 1.482.000 rupiah. E: 1.432.000 rupiah.',
        explanation: {
          answerKeyLabel: '(B) Rp 1.768.000,00',
          mainConcept: 'Optimasi biaya belanja dengan memilih harga diskon terendah tiap barang.',
          stimulusInfo: [
            'Dari analisis soal 1, harga termurah celana panjang = Rp720.000 (INTEN) dan baju lengan pendek = Rp448.000 (INTEN).',
            'Jaket harga awal Rp1.200.000: Prosus diskon 50%, Inten diskon 30% + 20%.',
          ],
          steps: [
            {
              title: '1. Cari harga termurah Jaket',
              content:
                'Prosus: $50\\% \\times 1.200.000 = \\text{Rp}600.000$.\nInten: $0{,}70 \\times 0{,}80 \\times 1.200.000 = 0{,}56 \\times 1.200.000 = \\text{Rp}672.000$.\nJadi harga jaket termurah ada di **Toko PROSUS (Rp600.000)**.',
            },
            {
              title: '2. Jumlahkan ketiga harga termurah',
              content:
                '$$\\text{Total} = 720.000 + 448.000 + 600.000 = \\text{Rp}1.768.000{,}00$$',
            },
          ],
          quickTrick:
            'Lihat digit ribuan terakhir! $720 + 448 + 600$ berakhiran **8** (`...68.000`). Satu-satunya pilihan berakhiran `68.000` adalah **(B) Rp1.768.000,00**.',
          distractors:
            '(A) Rp1.932.000 terlalu besar karena memakai harga kurang optimal; (C)–(E) salah mengira diskon beruntun dijumlahkan langsung sehingga potongan terlalu besar.',
          commonMistakes:
            'Menganggap diskon Jaket di Inten ($30\\% + 20\\%$) sama dengan diskon $50\\%$ di Prosus. Padahal diskon efektif Inten hanya $44\\%$.',
          narrationText:
            'Pembahasan soal 2. Kunci jawaban adalah B, yaitu 1 juta 768 ribu rupiah. Harga termurah celana panjang ada di Inten yaitu 720 ribu rupiah. Harga termurah baju lengan pendek ada di Inten yaitu 448 ribu rupiah. Untuk jaket, Prosus diskon 50 persen menjadi 600 ribu rupiah, sedangkan Inten diskon 30 persen lalu 20 persen sehingga bayar 56 persen yaitu 672 ribu rupiah. Maka total harga termurah adalah 720 ribu ditambah 448 ribu ditambah 600 ribu, sama dengan 1 juta 768 ribu rupiah.',
        },
      },
      {
        id: 3,
        groupId: 'teks-1',
        type: 'multiple_choice',
        prompt:
          'Fatya ingin membelanjakan uangnya sebesar Rp 2.000.000,00 dengan membeli celana panjang, baju lengan pendek, atau jaket',
        subStatements: [
          'sebuah celana panjang dari toko INTEN dan 3 buah baju lengan pendek dari toko PROSUS',
          'sebuah jaket dari Toko PROSUS, dan dua buah baju lengan pendek dari toko INTEN',
          'sebuah jaket dari Toko INTEN dan dua buah celana panjang dari toko PROSUS',
          'sebuah jaket , sebuah celana panjang, dan sebuah baju lengan pendek dari Toko INTEN.',
        ],
        promptAfterSub: 'Dari pernyataan diatas, barang yang bisa Fatya peroleh adalah...',
        options: [
          { key: 'A', label: '1, 2, dan 3' },
          { key: 'B', label: '1 dan 3' },
          { key: 'C', label: '2 dan 4' },
          { key: 'D', label: '4' },
          { key: 'E', label: '1, 2, 3, dan 4' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.15, b: -0.1, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 3. Fatya ingin membelanjakan uangnya sebesar dua juta rupiah dengan membeli celana panjang, baju lengan pendek, atau jaket. Pernyataan 1: sebuah celana panjang dari toko Inten dan 3 buah baju lengan pendek dari toko Prosus. Pernyataan 2: sebuah jaket dari Toko Prosus, dan dua buah baju lengan pendek dari toko Inten. Pernyataan 3: sebuah jaket dari Toko Inten dan dua buah celana panjang dari toko Prosus. Pernyataan 4: sebuah jaket, sebuah celana panjang, dan sebuah baju lengan pendek dari Toko Inten. Dari pernyataan di atas, barang yang bisa Fatya peroleh adalah titik-titik. A: 1, 2, dan 3. B: 1 dan 3. C: 2 dan 4. D: 4. E: 1, 2, 3, dan 4.',
        explanation: {
          answerKeyLabel: '(C) 2 dan 4',
          mainConcept: 'Evaluasi kendala anggaran (total belanja $\\le \\text{Rp}2.000.000$).',
          stimulusInfo: [
            'Celana Panjang: Prosus Rp750.000 | Inten Rp720.000.',
            'Baju Lengan Pendek: Prosus Rp480.000 | Inten Rp448.000.',
            'Jaket: Prosus Rp600.000 | Inten Rp672.000.',
          ],
          steps: [
            {
              title: '1. Cek kombinasi (1)',
              content:
                '$720.000 + 3(480.000) = 720.000 + 1.440.000 = \\text{Rp}2.160.000 > \\text{Rp}2.000.000$ (**Tidak bisa**).',
            },
            {
              title: '2. Cek kombinasi (2)',
              content:
                '$600.000 + 2(448.000) = 600.000 + 896.000 = \\text{Rp}1.496.000 \\le \\text{Rp}2.000.000$ (**Bisa**).',
            },
            {
              title: '3. Cek kombinasi (3)',
              content:
                '$672.000 + 2(750.000) = 672.000 + 1.500.000 = \\text{Rp}2.172.000 > \\text{Rp}2.000.000$ (**Tidak bisa**).',
            },
            {
              title: '4. Cek kombinasi (4)',
              content:
                '$672.000 + 720.000 + 448.000 = \\text{Rp}1.840.000 \\le \\text{Rp}2.000.000$ (**Bisa**).',
            },
          ],
          quickTrick:
            'Uji pernyataan **(1)** lebih dulu: $720\\text{ rb} + 1.440\\text{ rb}$ jelas lewat $2\\text{ juta}$. Itu langsung mengeliminasi opsi (A), (B), dan (E). Lalu cek **(2)**: $600\\text{ rb} + <900\\text{ rb} < 2\\text{ juta}$, jadi jawabannya pasti **(C) 2 dan 4** tanpa perlu repot hitung (3) dan (4)!',
          distractors:
            '(A), (B), dan (E) memuat kombinasi (1) atau (3) yang melampaui anggaran Rp2.000.000; (D) mengabaikan kombinasi (2) yang jauh di bawah anggaran.',
          commonMistakes:
            'Salah mengambil harga toko (misalnya memakai harga baju Inten untuk pernyataan 1 yang seharusnya dari toko Prosus).',
          narrationText:
            'Pembahasan soal 3. Kunci jawaban adalah C, yaitu 2 dan 4. Anggaran Fatya adalah dua juta rupiah. Kombinasi 1: 720 ribu ditambah 3 kali 480 ribu sama dengan 2 juta 160 ribu, melebihi anggaran. Kombinasi 2: 600 ribu ditambah 2 kali 448 ribu sama dengan 1 juta 496 ribu, masih cukup. Kombinasi 3: 672 ribu ditambah 2 kali 750 ribu sama dengan 2 juta 172 ribu, melebihi anggaran. Kombinasi 4: 672 ribu ditambah 720 ribu ditambah 448 ribu sama dengan 1 juta 840 ribu, masih cukup. Jadi jawabannya C, 2 dan 4.',
        },
      },
      {
        id: 4,
        groupId: 'teks-1',
        type: 'multiple_choice',
        prompt:
          'Nindya hendak membeli satu pasang sepatu dan sebuah jaket dari toko PROSUS. Toko tersebut membebankan pajak 10% dari harga total pembelian setelah dipotong diskon. Nindya harus membayar sebesar ...',
        options: [
          { key: 'A', label: 'Rp 1.732.500,00' },
          { key: 'B', label: 'Rp 1.716.000,00' },
          { key: 'C', label: 'Rp 1.560.000,00' },
          { key: 'D', label: 'Rp 1.528.000,00' },
          { key: 'E', label: 'Rp 1.404.000,00' },
        ],
        correctAnswer: 'B',
        irt: { a: 0.9, b: -0.6, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 4. Nindya hendak membeli satu pasang sepatu dan sebuah jaket dari toko Prosus. Toko tersebut membebankan pajak 10 persen dari harga total pembelian setelah dipotong diskon. Nindya harus membayar sebesar titik-titik. A: 1.732.500 rupiah. B: 1.716.000 rupiah. C: 1.560.000 rupiah. D: 1.528.000 rupiah. E: 1.404.000 rupiah.',
        explanation: {
          answerKeyLabel: '(B) Rp 1.716.000,00',
          mainConcept: 'Diskon beruntun diikuti penambahan pajak $10\\%$ ($\\times 1{,}1$).',
          stimulusInfo: [
            'Sepatu di PROSUS: Rp1.500.000, diskon $20\\% + 20\\%$.',
            'Jaket di PROSUS: Rp1.200.000, diskon $50\\%$.',
            'Pajak: $10\\%$ dari subtotal setelah diskon.',
          ],
          steps: [
            {
              title: '1. Hitung harga setelah diskon di Toko PROSUS',
              content:
                'Sepatu: $0{,}80 \\times 0{,}80 \\times 1.500.000 = \\text{Rp}960.000$.\nJaket: $0{,}50 \\times 1.200.000 = \\text{Rp}600.000$.',
            },
            {
              title: '2. Hitung subtotal sebelum pajak',
              content: '$960.000 + 600.000 = \\text{Rp}1.560.000$.',
            },
            {
              title: '3. Tambahkan pajak 10%',
              content:
                '$$\\text{Pajak} = 10\\% \\times 1.560.000 = \\text{Rp}156.000$$\n$$\\text{Total bayar} = 1.560.000 + 156.000 = \\text{Rp}1.716.000{,}00$$',
            },
          ],
          quickTrick:
            'Pajak $10\\%$ artinya kalikan $1{,}1$: $156 + 15{,}6$ (dalam puluhan ribu) $= 171{,}6 \\rightarrow \\text{Rp}1.716.000{,}00$.',
          distractors:
            '(C) Rp1.560.000 lupa menambahkan pajak; (E) Rp1.404.000 justru mengurangkan 10% alih-alih menambahkan pajak; (A) Rp1.732.500 memakai harga sepatu toko INTEN.',
          commonMistakes:
            'Mengurangi subtotal dengan 10% (dianggap diskon lagi) atau salah memakai harga sepatu toko INTEN (Rp975.000).',
          narrationText:
            'Pembahasan soal 4. Kunci jawaban adalah B, yaitu 1 juta 716 ribu rupiah. Di toko Prosus, harga sepatu setelah diskon 20 persen ditambah 20 persen adalah 960 ribu rupiah. Harga jaket setelah diskon 50 persen adalah 600 ribu rupiah. Subtotalnya menjadi 1 juta 560 ribu rupiah. Pajak 10 persennya adalah 156 ribu rupiah. Jadi total yang harus dibayar Nindya adalah 1 juta 716 ribu rupiah.',
        },
      },
    ],
  },

  /* ========================================================================
   * TEKS 2 — SOAL 5 s.d. 8 (Perjalanan Adwa ke Sekolah)
   * ======================================================================== */
  {
    id: 'teks-2',
    label: 'TEKS 2',
    title: 'Perjalanan Adwa ke Sekolah',
    questionRangeLabel: 'Soal 5–8',
    stimulusBlocks: [
      {
        kind: 'paragraph',
        text: 'Adwa pergi ke sekolah pukul 06.15 wib setiap pagi. Jika dia menggunakan motor dengan kecepatan 30 km/jam, maka dia tiba di sekolah terlambat 10 menit. Jika dia menggunakan motor dengan kecepatan 50 km/jam, maka dia tiba di sekolah 6 menit sebelum jam masuk sekolah dimulai.',
      },
    ],
    narrationText:
      'Teks 2. Adwa pergi ke sekolah pukul 06.15 WIB setiap pagi. Jika dia menggunakan motor dengan kecepatan 30 kilometer per jam, maka dia tiba di sekolah terlambat 10 menit. Jika dia menggunakan motor dengan kecepatan 50 kilometer per jam, maka dia tiba di sekolah 6 menit sebelum jam masuk sekolah dimulai.',
    questions: [
      {
        id: 5,
        groupId: 'teks-2',
        type: 'multiple_choice',
        prompt: 'Jarak antara rumah Adwa dengan sekolahnya adalah',
        options: [
          { key: 'A', label: '30 km' },
          { key: 'B', label: '24 km' },
          { key: 'C', label: '20 km' },
          { key: 'D', label: '18 km' },
          { key: 'E', label: '15 km' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.0, b: -0.25, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 5. Jarak antara rumah Adwa dengan sekolahnya adalah titik-titik. A: 30 kilometer. B: 24 kilometer. C: 20 kilometer. D: 18 kilometer. E: 15 kilometer.',
        explanation: {
          answerKeyLabel: '(C) 20 km',
          mainConcept: 'Hubungan jarak, kecepatan, dan waktu ($s = v \\cdot t$).',
          stimulusInfo: [
            '$v_1 = 30\\text{ km/jam}$ tiba terlambat $10$ menit ($+\\frac{1}{6}$ jam).',
            '$v_2 = 50\\text{ km/jam}$ tiba lebih awal $6$ menit ($-\\frac{1}{10}$ jam).',
            'Selisih waktu tempuh kedua skenario $= 10 + 6 = 16$ menit $= \\frac{16}{60}$ jam.',
          ],
          steps: [
            {
              title: '1. Misalkan $t$ = waktu tempuh tepat waktu (dalam jam)',
              content:
                'Karena jarak sama ($s = v \\cdot t$):\n$$30\\left(t + \\frac{10}{60}\\right) = 50\\left(t - \\frac{6}{60}\\right)$$',
            },
            {
              title: '2. Selesaikan persamaan untuk $t$',
              content:
                '$$30t + 5 = 50t - 5$$\n$$20t = 10 \\implies t = \\frac{1}{2}\\text{ jam} = 30\\text{ menit}$$',
            },
            {
              title: '3. Hitung jarak $s$',
              content:
                '$$s = 30\\left(\\frac{1}{2} + \\frac{1}{6}\\right) = 30 \\cdot \\frac{4}{6} = 20\\text{ km}$$',
            },
          ],
          quickTrick:
            'Pakai rumus jarak selisih waktu:\n$$s = \\frac{v_1 \\cdot v_2}{v_2 - v_1} \\times \\Delta t = \\frac{30 \\cdot 50}{50 - 30} \\times \\frac{16}{60} = \\frac{1500}{20} \\times \\frac{4}{15} = 20\\text{ km}$$',
          distractors:
            'Opsi selain 20 km tidak menghasilkan selisih waktu 16 menit (contoh: jika $s=30$, selisih $1\\text{ jam} - 36\\text{ menit} = 24\\text{ menit}$, bukan 16 menit).',
          commonMistakes:
            'Mengurangi $10 - 6 = 4$ menit alih-alih menjumlahkan $10 + 6 = 16$ menit (karena satu terlambat dan satu lebih awal), serta lupa mengubah menit menjadi jam.',
          narrationText:
            'Pembahasan soal 5. Kunci jawaban adalah C, yaitu 20 kilometer. Selisih waktu antara terlambat 10 menit dan lebih awal 6 menit adalah 16 menit, atau 16 per 60 jam. Dengan menyamakan jarak: 30 dikali t ditambah 1 per 6 sama dengan 50 dikali t dikurang 1 per 10. Kita dapatkan t sama dengan setengah jam, atau 30 menit. Maka jaraknya adalah 30 dikali setengah ditambah 5, yaitu 20 kilometer.',
        },
      },
      {
        id: 6,
        groupId: 'teks-2',
        type: 'multiple_choice',
        prompt: 'Jam masuk di sekolah Adwa dimulai pukul...',
        options: [
          { key: 'A', label: '06.45 wib' },
          { key: 'B', label: '06.50 wib' },
          { key: 'C', label: '06.55 wib' },
          { key: 'D', label: '07.00 wib' },
          { key: 'E', label: '07.10 wib' },
        ],
        correctAnswer: 'A',
        irt: { a: 0.9, b: -0.45, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 6. Jam masuk di sekolah Adwa dimulai pukul titik-titik. A: 06.45 WIB. B: 06.50 WIB. C: 06.55 WIB. D: 07.00 WIB. E: 07.10 WIB.',
        explanation: {
          answerKeyLabel: '(A) 06.45 wib',
          mainConcept: 'Penjumlahan waktu berangkat dengan waktu tempuh tepat waktu.',
          stimulusInfo: [
            'Jam berangkat: pukul 06.15 WIB.',
            'Dari soal 5: $s = 20\\text{ km}$ dan waktu tempuh tepat waktu $t = 30\\text{ menit}$.',
          ],
          steps: [
            {
              title: '1. Verifikasi dengan kecepatan 30 km/jam',
              content:
                '$t_1 = \\frac{20}{30} = \\frac{2}{3}\\text{ jam} = 40\\text{ menit}$.\nTiba pukul $06.15 + 40\\text{ menit} = 06.55\\text{ WIB}$ (terlambat 10 menit), maka jam masuk $= 06.55 - 10\\text{ menit} = \\mathbf{06.45\\text{ WIB}}$.',
            },
            {
              title: '2. Cek silang dengan kecepatan 50 km/jam',
              content:
                '$t_2 = \\frac{20}{50} = 0{,}4\\text{ jam} = 24\\text{ menit}$.\nTiba pukul $06.15 + 24\\text{ menit} = 06.39\\text{ WIB}$ (6 menit lebih awal), maka jam masuk $= 06.39 + 6\\text{ menit} = \\mathbf{06.45\\text{ WIB}}$.',
            },
          ],
          quickTrick:
            'Karena di soal 5 sudah ketemu $t = 30$ menit, langsung tambahkan ke $06.15 \\rightarrow \\mathbf{06.45\\text{ WIB}}$!',
          distractors:
            '(C) 06.55 adalah jam tiba saat kecepatan 30 km/jam (belum dikurangi 10 menit terlambat).',
          commonMistakes:
            'Lupa mengurangkan 10 menit saat menggunakan skenario terlambat, atau salah menambahkan 6 menit menjadi mengurangkan 6 menit.',
          narrationText:
            'Pembahasan soal 6. Kunci jawaban adalah A, yaitu pukul 06.45 WIB. Adwa berangkat pukul 06.15. Karena waktu tempuh ideal agar tepat waktu adalah 30 menit, maka jam masuk sekolahnya adalah 06.15 ditambah 30 menit, sama dengan pukul 06.45 WIB.',
        },
      },
      {
        id: 7,
        groupId: 'teks-2',
        type: 'short_answer',
        prompt:
          'Kecepatan yang harus Adwa tempuh agar tiba tepat waktu di sekolahnya adalah ......km/jam. (tulislah jawaban anda dalam bilangan cacah)',
        correctAnswer: '40',
        shortAnswerUnit: 'km/jam',
        shortAnswerHint: 'Masukkan bilangan cacah saja, contoh: 40',
        irt: { a: 1.1, b: 0.05, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 7, isian singkat. Kecepatan yang harus Adwa tempuh agar tiba tepat waktu di sekolahnya adalah titik-titik kilometer per jam. Tulislah jawaban anda dalam bilangan cacah.',
        explanation: {
          answerKeyLabel: '40 (km/jam)',
          mainConcept: 'Kecepatan rata-rata ($v = \\frac{s}{t}$).',
          stimulusInfo: [
            'Jarak rumah ke sekolah $s = 20\\text{ km}$.',
            'Waktu tempuh agar tepat waktu $t = 30\\text{ menit} = 0{,}5\\text{ jam}$.',
          ],
          steps: [
            {
              title: '1. Substitusi ke rumus kecepatan',
              content: '$$v = \\frac{s}{t} = \\frac{20\\text{ km}}{0{,}5\\text{ jam}} = \\mathbf{40\\text{ km/jam}}$$',
            },
          ],
          quickTrick:
            'Setengah jam menempuh 20 km berarti 1 jam menempuh $2 \\times 20 = \\mathbf{40\\text{ km/jam}}$!',
          commonMistakes:
            'Menulis rata-rata aritmetika $\\frac{30+50}{2} = 40$ kebetulan sama di angka ini, tetapi hati-hati: jika selisih terlambat dan lebih awalnya berbeda, rata-rata aritmetika TIDAK berlaku! Selalu gunakan $v = s/t$.',
          note: 'Di soal ini kebetulan $40$ juga tepat di tengah $30$ dan $50$ karena perbandingan $30\\times 40 = 1200$ dan $50\\times 24 = 1200$ menghasilkan $t_{\\text{tepat}} = \\frac{t_1 + t_2}{2}$? Tidak, $t_1 = 40, t_2 = 24, t_{\\text{tepat}} = 30$ (rata-rata harmonik dari kecepatan tidak sama dengan rata-rata biasa kecuali kasus khusus!). Di sini $v = 20 / 0{,}5 = 40\\text{ km/jam}$ eksak.',
          narrationText:
            'Pembahasan soal 7. Kunci jawaban adalah 40 kilometer per jam. Jarak rumah Adwa ke sekolah adalah 20 kilometer, dan waktu tempuh tepat waktunya adalah 0,5 jam atau 30 menit. Jadi kecepatan sama dengan jarak dibagi waktu, yaitu 20 dibagi 0,5, sama dengan 40 kilometer per jam.',
        },
      },
      {
        id: 8,
        groupId: 'teks-2',
        type: 'multiple_choice',
        prompt: 'Klik pada kolom yang sesuai untuk tiap pernyataan berikut.',
        statementTable: {
          headers: ['Pernyataan', 'Benar', 'Salah'],
          rows: [
            {
              statement:
                'Kecepatan yang harus Adwa tempuh agar tiba tepat waktu di sekolah adalah 45 km/jam.',
              expected: 'Salah',
            },
            {
              statement:
                'Jika Adwa mengendarai motor dengan kecepatan 48 km/jam dia tiba 5 menit sebelum jam masuk sekolah dimulai.',
              expected: 'Benar',
            },
            {
              statement:
                'Jika Adwa mengendarai motor dengan kecepatan 32 km/jam dia akan terlambat 6 menit .',
              expected: 'Salah',
            },
          ],
        },
        options: [
          { key: 'A', label: 'BBS' },
          { key: 'B', label: 'BSB' },
          { key: 'C', label: 'SBS' },
          { key: 'D', label: 'SSB' },
          { key: 'E', label: 'SSS' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.25, b: 0.25, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 8. Klik pada kolom yang sesuai untuk tiap pernyataan berikut. Pernyataan 1: Kecepatan yang harus Adwa tempuh agar tiba tepat waktu di sekolah adalah 45 kilometer per jam. Pernyataan 2: Jika Adwa mengendarai motor dengan kecepatan 48 kilometer per jam dia tiba 5 menit sebelum jam masuk sekolah dimulai. Pernyataan 3: Jika Adwa mengendarai motor dengan kecepatan 32 kilometer per jam dia akan terlambat 6 menit. Pilihan A: B B S. Pilihan B: B S B. Pilihan C: S B S. Pilihan D: S S B. Pilihan E: S S S.',
        explanation: {
          answerKeyLabel: '(C) SBS',
          mainConcept: 'Menghitung waktu tempuh $t = \\frac{s}{v}$ dalam satuan menit untuk berbagai kecepatan.',
          stimulusInfo: [
            'Jarak $s = 20\\text{ km}$.',
            'Waktu tepat waktu $t_{\\text{ideal}} = 30\\text{ menit}$.',
          ],
          steps: [
            {
              title: '1. Cek Pernyataan 1',
              content:
                'Dari soal 7, kecepatan tepat waktu adalah $40\\text{ km/jam}$, bukan $45\\text{ km/jam}$ (**Salah**).',
            },
            {
              title: '2. Cek Pernyataan 2 ($v = 48\\text{ km/jam}$)',
              content:
                '$$t = \\frac{20}{48} \\times 60\\text{ menit} = \\frac{5}{12} \\times 60 = 25\\text{ menit}$$\nKarena $30 - 25 = 5\\text{ menit}$ lebih cepat (**Benar**).',
            },
            {
              title: '3. Cek Pernyataan 3 ($v = 32\\text{ km/jam}$)',
              content:
                '$$t = \\frac{20}{32} \\times 60\\text{ menit} = \\frac{5}{8} \\times 60 = 37{,}5\\text{ menit}$$\nArtinya terlambat $37{,}5 - 30 = 7{,}5\\text{ menit}$, bukan $6\\text{ menit}$ (**Salah**).',
            },
          ],
          quickTrick:
            'Ubah kecepatan ke menit per 20 km memakai $t = \\frac{1200}{v}$ menit! $1200 / 48 = 25$ (pas 5 menit lebih awal!). $1200 / 32 = 37{,}5$ (terlambat $7{,}5$ menit, bukan 6). Jadi langsung **SBS (C)**.',
          distractors:
            '(A) dan (B) salah pada pernyataan 1; (D) dan (E) keliru menghitung waktu tempuh pada kecepatan 48 atau 32 km/jam.',
          commonMistakes:
            'Menebak perbandingan linear antara kecepatan dan keterlambatan, padahal waktu berbanding **terbalik** dengan kecepatan.',
          narrationText:
            'Pembahasan soal 8. Kunci jawaban adalah C, yaitu Salah, Benar, Salah. Pernyataan 1 salah karena kecepatan tepat waktu adalah 40 kilometer per jam, bukan 45. Pernyataan 2 benar karena dengan 48 kilometer per jam, waktu tempuhnya adalah 20 per 48 kali 60 sama dengan 25 menit, yaitu 5 menit lebih awal dari 30 menit. Pernyataan 3 salah karena dengan 32 kilometer per jam, waktu tempuhnya adalah 37,5 menit, artinya terlambat 7,5 menit, bukan 6 menit.',
        },
      },
    ],
  },

  /* ========================================================================
   * TEKS 3 — SOAL 9 s.d. 12 (Kap Lampu Reva / Limas Terpancung)
   * ======================================================================== */
  {
    id: 'teks-3',
    label: 'TEKS 3',
    title: 'Kap Lampu Limas Terpancung',
    questionRangeLabel: 'Soal 9–12',
    stimulusBlocks: [
      {
        kind: 'paragraph',
        text: 'Reva berencana membuat sebuah kap lampu dari bahan bahan yang ada di rumah. Reva membuat kerangkanya dengan bahan kawat dan penutupnya dengan kain yang sudah tidak terpakai.',
      },
      {
        kind: 'image',
        image: {
          src: '/assets/stimuli/teks3_kap_lampu.png',
          alt: 'Foto ilustrasi kap lampu berbentuk limas persegi terpancung dari dokumen PDF',
          caption: 'Ilustrasi bentuk kap lampu',
          maxWidthClass: 'max-w-[260px]',
        },
      },
      {
        kind: 'paragraph',
        text: 'Reva berpikir bentuk kap lampu tersebut merupakan limas persegi yang dipotong sejajar alas. Kemudian dianya menggambar rancangan kap lampu sebagai berikut',
      },
      {
        kind: 'image',
        image: {
          src: '/assets/stimuli/teks3_diagram_limas.png',
          alt: 'Diagram limas persegi beraturan dipotong sejajar alas menjadi Bagian I (puncak T, rusuk tegak 10 cm) dan Bagian II (ABCD.EFGH, rusuk tegak AE 20 cm, sisi alas AB 36 cm)',
          caption: 'Rancangan geometri kap lampu (sumber asli PDF)',
          maxWidthClass: 'max-w-[380px]',
        },
      },
      {
        kind: 'paragraph',
        text: 'Kap lampu yang dibuatnya seperti gambar bagian II karena sesuai dengan model kap lampu yang diinginkannya.',
      },
    ],
    narrationText:
      'Teks 3. Reva berencana membuat sebuah kap lampu dari bahan-bahan yang ada di rumah. Reva membuat kerangkanya dengan bahan kawat dan penutupnya dengan kain yang sudah tidak terpakai. Reva berpikir bentuk kap lampu tersebut merupakan limas persegi yang dipotong sejajar alas. Pada gambar rancangan, terdapat dua bagian. Bagian 1 di atas adalah limas kecil dengan puncak T dan rusuk tegak 10 sentimeter. Bagian 2 di bawah adalah kap lampu berbentuk limas terpancung A B C D titik E F G H, dengan rusuk tegak A E sepanjang 20 sentimeter, dan panjang sisi alas persegi A B sepanjang 36 sentimeter. Kap lampu yang dibuatnya seperti gambar bagian 2.',
    questions: [
      {
        id: 9,
        groupId: 'teks-3',
        type: 'multiple_choice',
        prompt: 'Volume kap lampu yang dibuat adalah ...... $cm^3$',
        options: [
          { key: 'A', label: '$2.496\\sqrt{7}$' },
          { key: 'B', label: '$1.682\\sqrt{7}$' },
          { key: 'C', label: '$1.482$' },
          { key: 'D', label: '$936\\sqrt{7}$' },
          { key: 'E', label: '$1.028$' },
        ],
        correctAnswer: 'A',
        irt: { a: 1.35, b: 0.95, difficultyLabel: 'Sulit' },
        narrationText:
          'Soal nomor 9. Volume kap lampu yang dibuat adalah titik-titik sentimeter kubik. A: 2.496 akar 7. B: 1.682 akar 7. C: 1.482. D: 936 akar 7. E: 1.028.',
        explanation: {
          answerKeyLabel: '(A) $2.496\\sqrt{7}$',
          mainConcept: 'Kesebangunan bangun ruang dan volume limas persegi ($V = \\frac{1}{3} L_{\\text{alas}} \\cdot t$).',
          stimulusInfo: [
            'Rusuk tegak limas kecil (Bagian I) $= 10\\text{ cm}$.',
            'Rusuk tegak kap lampu (Bagian II) $= 20\\text{ cm}$, sehingga rusuk tegak limas utuh $TA = 10 + 20 = 30\\text{ cm}$.',
            'Panjang sisi alas persegi besar $AB = 36\\text{ cm}$.',
          ],
          steps: [
            {
              title: '1. Cari sisi atas ($EF$) dengan kesebangunan',
              content:
                'Rasio skala limas kecil terhadap limas utuh:\n$$k = \\frac{10}{10 + 20} = \\frac{1}{3}$$\nMaka sisi atas $EF = \\frac{1}{3} \\times 36 = 12\\text{ cm}$.',
            },
            {
              title: '2. Cari tinggi limas utuh ($T_{\\text{utuh}}$)',
              content:
                'Diagonal alas $AC = 36\\sqrt{2}\\text{ cm}$, setengah diagonal $= 18\\sqrt{2}\\text{ cm}$.\n$$T_{\\text{utuh}} = \\sqrt{30^2 - (18\\sqrt{2})^2} = \\sqrt{900 - 648} = \\sqrt{252} = 6\\sqrt{7}\\text{ cm}$$',
            },
            {
              title: '3. Hitung volume limas terpancung',
              content:
                '$$V_{\\text{utuh}} = \\frac{1}{3} \\times 36^2 \\times 6\\sqrt{7} = 2.592\\sqrt{7}\\text{ cm}^3$$\nKarena skala $k = \\frac{1}{3}$, rasio volume $k^3 = \\frac{1}{27}$:\n$$V_{\\text{kap}} = \\left(1 - \\frac{1}{27}\\right) V_{\\text{utuh}} = \\frac{26}{27} \\times 2.592\\sqrt{7} = \\mathbf{2.496\\sqrt{7}\\text{ cm}^3}$$',
            },
          ],
          quickTrick:
            'Pakai rasio volume $\\frac{V_1}{V_{\\text{utuh}}} = \\left(\\frac{10}{30}\\right)^3 = \\frac{1}{27}$! Jadi $V_{\\text{kap}} = \\frac{26}{27} V_{\\text{utuh}}$. Lihat angka $26$: hanya $2.496$ yang habis dibagi $26$ ($2.496 / 26 = 96$)! Langsung ketemu **(A)**.',
          distractors:
            '(D) $936\\sqrt{7}$ muncul jika salah menggunakan rumus tinggi atau faktor skala; (C) dan (E) tidak memuat $\\sqrt{7}$ padahal tinggi limas irasional.',
          commonMistakes:
            'Menggunakan rasio rusuk $10:20 = 1:2$ (sehingga mengira $k = 1/2$), padahal kesebangunan harus membandingkan bagian kecil terhadap **limas utuh** ($10:30 = 1:3$).',
          narrationText:
            'Pembahasan soal 9. Kunci jawaban adalah A, yaitu 2.496 akar 7. Rusuk tegak limas kecil adalah 10 sentimeter dan rusuk tegak limas utuh adalah 10 ditambah 20, sama dengan 30 sentimeter. Jadi faktor skalanya adalah 1 per 3. Setengah diagonal alas persegi 36 sentimeter adalah 18 akar 2. Dengan Pythagoras, tinggi limas utuh adalah akar dari 900 dikurang 648, yaitu akar 252 atau 6 akar 7 sentimeter. Volume limas utuh adalah 2.592 akar 7. Karena rasio volume bagian kecil adalah 1 per 3 pangkat 3 yaitu 1 per 27, maka volume kap lampu adalah 26 per 27 dikali 2.592 akar 7, sama dengan 2.496 akar 7 sentimeter kubik.',
        },
      },
      {
        id: 10,
        groupId: 'teks-3',
        type: 'multiple_choice',
        prompt: 'Klik pada kolom yang sesuai untuk tiap pernyataan berikut.',
        statementTable: {
          headers: ['Pernyataan', 'Benar', 'Salah'],
          rows: [
            {
              statement: 'Panjang kawat yang diperlukan Reva adalah 136 cm.',
              expected: 'Salah',
            },
            {
              statement: 'Luas kap lampu yang tidak tertutup kain adalah 1.440 $cm^2$.',
              expected: 'Benar',
            },
            {
              statement:
                'Potongan kain yang digunakan untuk menutup kap lampu berbentuk trapezium siku-siku.',
              expected: 'Salah',
            },
          ],
        },
        options: [
          { key: 'A', label: 'BBS' },
          { key: 'B', label: 'BSS' },
          { key: 'C', label: 'SBS' },
          { key: 'D', label: 'SBB' },
          { key: 'E', label: 'SSS' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.2, b: 0.4, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 10. Klik pada kolom yang sesuai untuk tiap pernyataan berikut. Pernyataan 1: Panjang kawat yang diperlukan Reva adalah 136 sentimeter. Pernyataan 2: Luas kap lampu yang tidak tertutup kain adalah 1.440 sentimeter persegi. Pernyataan 3: Potongan kain yang digunakan untuk menutup kap lampu berbentuk trapesium siku-siku. Pilihan A: B B S. Pilihan B: B S S. Pilihan C: S B S. Pilihan D: S B B. Pilihan E: S S S.',
        explanation: {
          answerKeyLabel: '(C) SBS',
          mainConcept: 'Unsur-unsur limas persegi terpancung (rusuk kerangka, bidang terbuka, dan bentuk sisi tegak).',
          stimulusInfo: [
            'Sisi alas persegi $AB = 36\\text{ cm}$ (4 rusuk).',
            'Sisi atas persegi $EF = 12\\text{ cm}$ (4 rusuk).',
            'Rusuk tegak $AE = 20\\text{ cm}$ (4 rusuk).',
          ],
          steps: [
            {
              title: '1. Cek Pernyataan 1 (Panjang kawat)',
              content:
                'Total rusuk kerangka $= 4(36) + 4(12) + 4(20) = 144 + 48 + 80 = 272\\text{ cm}$.\nJadi $136\\text{ cm}$ adalah **Salah** (itu hanya setengah keliling kerangka).',
            },
            {
              title: '2. Cek Pernyataan 2 (Bidang tidak tertutup kain)',
              content:
                'Yang terbuka adalah alas bawah dan tutup atas:\n$$L_{\\text{terbuka}} = 36^2 + 12^2 = 1.296 + 144 = \\mathbf{1.440\\text{ cm}^2}$$\nJadi pernyataan ini **Benar**.',
            },
            {
              title: '3. Cek Pernyataan 3 (Bentuk sisi kain)',
              content:
                'Karena limas persegi beraturan simetris, kedua kaki miring sisi tegaknya sama panjang ($20\\text{ cm}$). Maka bentuknya adalah **trapesium sama kaki**, bukan trapesium siku-siku (**Salah**).',
            },
          ],
          quickTrick:
            'Pernyataan 1 menjebak dengan angka $272/2 = 136$, dan pernyataan 3 jelas salah karena kap lampu simetris (sama kaki). Yang tersisa hanya **SBS (C)**!',
          distractors:
            '(A) dan (B) tertipu angka setengah kerangka 136 cm; (D) keliru mengira sisi tegak trapesium siku-siku.',
          commonMistakes:
            'Menjumlahkan hanya 2 sisi alas + 2 sisi atas + 2 rusuk tegak, atau mengira semua trapesium pada gambar perspektif itu siku-siku.',
          narrationText:
            'Pembahasan soal 10. Kunci jawaban adalah C, yaitu Salah, Benar, Salah. Panjang kawat total adalah 4 kali 36 ditambah 4 kali 12 ditambah 4 kali 20, sama dengan 272 sentimeter, bukan 136. Jadi pernyataan 1 salah. Luas yang tidak tertutup kain adalah luas alas ditambah luas tutup atas, yaitu 36 kuadrat ditambah 12 kuadrat, sama dengan 1.296 ditambah 144 yaitu 1.440 sentimeter persegi. Jadi pernyataan 2 benar. Potongan kain berbentuk trapesium sama kaki, bukan siku-siku, sehingga pernyataan 3 salah.',
        },
      },
      {
        id: 11,
        groupId: 'teks-3',
        type: 'multiple_choice',
        prompt: 'Luas kain yang diperlukan Reva untuk membuat kap lampu tersebut adalah ......$cm^2$',
        options: [
          { key: 'A', label: '1682' },
          { key: 'B', label: '1536' },
          { key: 'C', label: '1482' },
          { key: 'D', label: '1120' },
          { key: 'E', label: '768' },
        ],
        correctAnswer: 'B',
        irt: { a: 1.15, b: 0.3, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 11. Luas kain yang diperlukan Reva untuk membuat kap lampu tersebut adalah titik-titik sentimeter persegi. A: 1.682. B: 1.536. C: 1.482. D: 1.120. E: 768.',
        explanation: {
          answerKeyLabel: '(B) 1536',
          mainConcept: 'Luas permukaan sisi tegak (4 trapesium sama kaki).',
          stimulusInfo: [
            'Sisi sejajar atas $EF = 12\\text{ cm}$, bawah $AB = 36\\text{ cm}$.',
            'Kaki miring $AE = BF = 20\\text{ cm}$.',
          ],
          steps: [
            {
              title: '1. Cari tinggi trapesium ($t_{\\text{trap}}$)',
              content:
                'Selisih proyeksi sisi bawah dan atas: $\\frac{36 - 12}{2} = 12\\text{ cm}$.\n$$t_{\\text{trap}} = \\sqrt{20^2 - 12^2} = \\sqrt{400 - 144} = \\sqrt{256} = 16\\text{ cm}$$',
            },
            {
              title: '2. Hitung luas 1 sisi trapesium',
              content:
                '$$L_1 = \\frac{(12 + 36)}{2} \\times 16 = 24 \\times 16 = 384\\text{ cm}^2$$',
            },
            {
              title: '3. Kalikan 4 sisi tegak',
              content: '$$L_{\\text{kain}} = 4 \\times 384 = \\mathbf{1.536\\text{ cm}^2}$$',
            },
          ],
          quickTrick:
            'Kenali tripel Pythagoras $(12, 16, 20) = 4 \\times (3, 4, 5)$, jadi tingginya langsung $16$! Luas 4 trapesium $= 2(12 + 36) \\times 16 = 96 \\times 16 = \\mathbf{1.536}$.',
          distractors:
            '(E) $768$ adalah setengahnya ($1.536/2$), terjadi jika lupa dikali 4 atau salah mengali $2$ alih-alih $4$.',
          commonMistakes:
            'Menggunakan rusuk miring $20\\text{ cm}$ atau tinggi ruang kap lampu ($4\\sqrt{7}$) sebagai tinggi trapesium, padahal yang dipakai harus tinggi pada **bidang miring** ($16\\text{ cm}$).',
          narrationText:
            'Pembahasan soal 11. Kunci jawaban adalah B, yaitu 1.536 sentimeter persegi. Setiap sisi kain berbentuk trapesium sama kaki dengan sisi sejajar 12 dan 36 sentimeter serta kaki miring 20 sentimeter. Selisih setengah alasnya adalah 12 sentimeter. Dengan tripel Pythagoras 12, 16, 20, tinggi trapesiumnya adalah 16 sentimeter. Luas satu trapesium adalah setengah dikali 12 tambah 36 dikali 16, yaitu 384 sentimeter persegi. Dikali 4 sisi menjadi 1.536 sentimeter persegi.',
        },
      },
      {
        id: 12,
        groupId: 'teks-3',
        type: 'multiple_choice',
        prompt:
          'Reva hendak mencat kain penutup kap lampu. Harga satu kaleng cat adalah Rp20.000,00 untuk ukuran luas $50\\,cm^2$. Pengeluaran Reva untuk membeli cat sebesar ...',
        options: [
          { key: 'A', label: 'Rp 480.00,00' },
          { key: 'B', label: 'Rp 540.000,00' },
          { key: 'C', label: 'Rp 600.000,00' },
          { key: 'D', label: 'Rp620.000,00' },
          { key: 'E', label: 'Rp640.000,00' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.15, b: 0.35, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 12. Reva hendak mencat kain penutup kap lampu. Harga satu kaleng cat adalah dua puluh ribu rupiah untuk ukuran luas 50 sentimeter persegi. Pengeluaran Reva untuk membeli cat sebesar titik-titik. A: 480 ribu rupiah. B: 540 ribu rupiah. C: 600 ribu rupiah. D: 620 ribu rupiah. E: 640 ribu rupiah.',
        explanation: {
          answerKeyLabel: '(D) Rp620.000,00',
          mainConcept: 'Pembulatan ke atas (*ceiling*) pada konteks pembelian barang satuan utuh.',
          stimulusInfo: [
            'Dari soal 11: luas kain $= 1.536\\text{ cm}^2$.',
            '1 kaleng cat cukup untuk $50\\text{ cm}^2$, harga Rp20.000,00/kaleng.',
          ],
          steps: [
            {
              title: '1. Hitung jumlah kaleng cat yang dibutuhkan',
              content:
                '$$\\text{Kaleng} = \\frac{1.536}{50} = 30{,}72\\text{ kaleng}$$',
            },
            {
              title: '2. Bulatkan ke atas ke bilangan bulat utuh',
              content:
                'Karena 30 kaleng hanya cukup untuk $1.500\\text{ cm}^2$ (masih kurang $36\\text{ cm}^2$) dan cat dijual per kaleng utuh, Reva wajib membeli **31 kaleng**.',
            },
            {
              title: '3. Hitung total pengeluaran',
              content: '$$31 \\times \\text{Rp}20.000{,}00 = \\mathbf{\\text{Rp}620.000{,}00}$$',
            },
          ],
          quickTrick:
            '$1.500 / 50 = 30$ kaleng. Karena $1.536$ sedikit di atas $1.500$, langsung tambah 1 kaleng menjadi **31 kaleng** $\\times 20\\text{ rb} = \\mathbf{\\text{Rp}620.000{,}00}$.',
          distractors:
            '(C) Rp600.000 hanya membeli 30 kaleng sehingga kurang untuk sisa $36\\text{ cm}^2$; (E) Rp640.000 berlebih (32 kaleng).',
          commonMistakes:
            'Membulatkan ke bawah menjadi 30 kaleng atau lupa bahwa cat tidak bisa dibeli eceran 0,72 kaleng.',
          note: 'Pada opsi (A) naskah asli PDF tertulis "Rp 480.00,00" (salah ketik dari penulis naskah PDF untuk 480.000,00). Teks dipertahankan apa adanya sesuai PDF.',
          narrationText:
            'Pembahasan soal 12. Kunci jawaban adalah D, yaitu 620 ribu rupiah. Luas kain yang akan dicat adalah 1.536 sentimeter persegi. Dibagi cakupan satu kaleng yaitu 50 sentimeter persegi, hasilnya 30,72 kaleng. Karena cat harus dibeli per kaleng utuh, maka kita bulatkan ke atas menjadi 31 kaleng. Total biaya adalah 31 dikali 20 ribu, sama dengan 620 ribu rupiah.',
        },
      },
    ],
  },

  /* ========================================================================
   * TEKS 4 — SOAL 13 s.d. 16 (Sentra Perajin Tahu & Tempe)
   * ======================================================================== */
  {
    id: 'teks-4',
    label: 'TEKS 4',
    title: 'Sentra Perajin Tahu dan Tempe',
    questionRangeLabel: 'Soal 13–16',
    stimulusBlocks: [
      {
        kind: 'paragraph',
        text: 'Setiap hari sentra perajin tahu dan tempe membutuhkan bahan baku kedelai. Data kebutuhan bahan baku kedelai dalam satuan kilogram selama 3 hari digambarkan dalam diagram berikut',
      },
      {
        kind: 'image',
        image: {
          src: '/assets/stimuli/teks4_pie_kedelai.png',
          alt: 'Diagram lingkaran kebutuhan bahan baku kedelai selama 3 hari: Hari ke-1 = 1.000 kg, Hari ke-2 = 1.500 kg, Hari ke-3 = 2.000 kg',
          caption: 'Diagram lingkaran kebutuhan kedelai (kg)',
          maxWidthClass: 'max-w-[300px]',
        },
      },
      {
        kind: 'image',
        image: {
          src: '/assets/stimuli/teks4_flowchart_kedelai.png',
          alt: 'Diagram alur pengolahan kedelai: Impor (Ya) -> Pembuatan tempe -> Ukuran 500 gram? (Ya: Tempe 500 gram, Tidak: Tempe 250 gram). Nonimpor (Tidak) -> Tahu? (Ya: Pembuatan tahu -> tahu potong, Tidak: Pembuatan susu kedelai -> susu kedelai).',
          caption: 'Diagram alur pengolahan bahan baku kedelai (sumber asli PDF)',
          maxWidthClass: 'max-w-[460px]',
        },
      },
      {
        kind: 'paragraph',
        text: 'Sejumlah 50% bahan baku kedelai merupakan produk nonimpor dan 60% diantaranya digunakan untuk pembuatan tahu. Setiap 1 kg kedelai akan menghasilkan 50 potong tahu dan 1 kg kedelai akan menghasilkan 3 bungkus tempe dengan ukuran 500 gram atau 6 bungkus tempe ukuran 250 gram. Adapun 1 kg kedelai dapat menghasilkan 10 liter susu kedelai.',
      },
    ],
    narrationText:
      'Teks 4. Setiap hari sentra perajin tahu dan tempe membutuhkan bahan baku kedelai. Pada diagram lingkaran, kebutuhan bahan baku kedelai selama 3 hari adalah: Hari ke-1 sebanyak 1.000 kilogram, Hari ke-2 sebanyak 1.500 kilogram, dan Hari ke-3 sebanyak 2.000 kilogram. Pada diagram alur, bahan baku kedelai dibagi menjadi impor dan nonimpor. Kedelai impor digunakan untuk pembuatan tempe ukuran 500 gram dan 250 gram. Kedelai nonimpor dibagi untuk pembuatan tahu potong dan susu kedelai. Sejumlah 50 persen bahan baku kedelai merupakan produk nonimpor dan 60 persen di antaranya digunakan untuk pembuatan tahu. Setiap 1 kilogram kedelai menghasilkan 50 potong tahu, atau 3 bungkus tempe ukuran 500 gram, atau 6 bungkus tempe ukuran 250 gram, atau 10 liter susu kedelai.',
    questions: [
      {
        id: 13,
        groupId: 'teks-4',
        type: 'multiple_choice',
        prompt: 'Total produksi susu kedelai dalam tiga hari adalah....liter.',
        options: [
          { key: 'A', label: '8.000' },
          { key: 'B', label: '8.500' },
          { key: 'C', label: '9.000' },
          { key: 'D', label: '9.500' },
          { key: 'E', label: '10.000' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.0, b: -0.2, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 13. Total produksi susu kedelai dalam tiga hari adalah titik-titik liter. A: 8.000. B: 8.500. C: 9.000. D: 9.500. E: 10.000.',
        explanation: {
          answerKeyLabel: '(C) 9.000',
          mainConcept: 'Persentase bertingkat dari diagram alur (*flowchart*) dan diagram lingkaran.',
          stimulusInfo: [
            'Total kedelai 3 hari $= 1.000 + 1.500 + 2.000 = 4.500\\text{ kg}$.',
            'Nonimpor $= 50\\%$ dari total kedelai.',
            'Dari nonimpor, $60\\%$ untuk tahu, sehingga sisanya $40\\%$ untuk susu kedelai.',
            'Hasil susu kedelai $= 10\\text{ liter/kg}$.',
          ],
          steps: [
            {
              title: '1. Cari persentase bahan baku susu kedelai',
              content:
                '$$\\text{Susu} = 40\\% \\times 50\\% = \\mathbf{20\\%}\\text{ dari total kedelai}$$',
            },
            {
              title: '2. Hitung massa kedelai untuk susu dalam 3 hari',
              content:
                '$$20\\% \\times 4.500\\text{ kg} = 900\\text{ kg}$$',
            },
            {
              title: '3. Konversi ke liter susu kedelai',
              content: '$$900 \\times 10\\text{ liter} = \\mathbf{9.000\\text{ liter}}$$',
            },
          ],
          quickTrick:
            '$20\\% \\times 10 = 2$ liter per 1 kg kedelai total! Jadi total susu $= 2 \\times 4.500 = \\mathbf{9.000\\text{ liter}}$.',
          distractors:
            'Opsi lain muncul bila salah menjumlahkan total kedelai atau keliru mengambil persentase nonimpor/tahu.',
          commonMistakes:
            'Mengira $40\\%$ langsung dari total kedelai (bukan $40\\%$ dari $50\\%$ nonimpor), sehingga hasilnya terdobel menjadi $18.000$.',
          narrationText:
            'Pembahasan soal 13. Kunci jawaban adalah C, yaitu 9.000 liter. Total kedelai dalam tiga hari adalah 1.000 ditambah 1.500 ditambah 2.000, sama dengan 4.500 kilogram. Kedelai nonimpor adalah 50 persen, dan 60 persennya dipakai untuk tahu, maka sisa 40 persen dari 50 persen yaitu 20 persen dipakai untuk susu kedelai. Jadi massa kedelai untuk susu adalah 20 persen kali 4.500, yaitu 900 kilogram. Karena 1 kilogram menghasilkan 10 liter, total produksinya adalah 9.000 liter.',
        },
      },
      {
        id: 14,
        groupId: 'teks-4',
        type: 'multiple_choice',
        prompt:
          'Sebanyak 10% tempe ukuran 250 gram dan 20% tempe ukuran 500 gram masing masing tidak terjual atau rusak setiap harinya. Jika pada hari pertama banyaknya kedelai yang digunakan untuk membuat tempe berukuran 500 gram sama dengan yang digunakan untuk membuat tempe berukuran 250 gram dan harga jual tempe Rp 500,00 per 50 gram, penghasilan perajin dari penjualan tempe pada hari pertama adalah ... juta rupiah.',
        options: [
          { key: 'A', label: '7.500' },
          { key: 'B', label: '7.250' },
          { key: 'C', label: '6.750' },
          { key: 'D', label: '6.500' },
          { key: 'E', label: '6.375' },
        ],
        correctAnswer: 'E',
        irt: { a: 1.3, b: 0.75, difficultyLabel: 'Sulit' },
        narrationText:
          'Soal nomor 14. Sebanyak 10 persen tempe ukuran 250 gram dan 20 persen tempe ukuran 500 gram masing-masing tidak terjual atau rusak setiap harinya. Jika pada hari pertama banyaknya kedelai yang digunakan untuk membuat tempe berukuran 500 gram sama dengan yang digunakan untuk membuat tempe berukuran 250 gram dan harga jual tempe 500 rupiah per 50 gram, penghasilan perajin dari penjualan tempe pada hari pertama adalah titik-titik juta rupiah. A: 7,500. B: 7,250. C: 6,750. D: 6,500. E: 6,375.',
        explanation: {
          answerKeyLabel: '(E) 6.375 (yakni 6,375 juta rupiah = Rp6.375.000)',
          mainConcept: 'Perhitungan produksi bersih setelah susut/rusak dan pendapatan penjualan.',
          stimulusInfo: [
            'Hari ke-1 total kedelai $= 1.000\\text{ kg}$. Impor (tempe) $= 50\\% \\times 1.000 = 500\\text{ kg}$.',
            'Dibagi sama rata: $250\\text{ kg}$ untuk tempe $500\\text{ g}$ dan $250\\text{ kg}$ untuk tempe $250\\text{ g}$.',
            '1 kg kedelai $= 3$ bungkus tempe $500\\text{ g}$ atau $6$ bungkus tempe $250\\text{ g}$.',
            'Harga jual Rp500 per 50 g $\\Rightarrow$ tempe $500\\text{ g}$ = Rp5.000/bks, tempe $250\\text{ g}$ = Rp2.500/bks.',
          ],
          steps: [
            {
              title: '1. Hitung jumlah bungkus tempe terjual (setelah rusak)',
              content:
                '- Tempe $500\\text{ g}$: diproduksi $250 \\times 3 = 750$ bks. Rusak $20\\% \\Rightarrow$ terjual $80\\% \\times 750 = 600$ bks.\n- Tempe $250\\text{ g}$: diproduksi $250 \\times 6 = 1.500$ bks. Rusak $10\\% \\Rightarrow$ terjual $90\\% \\times 1.500 = 1.350$ bks.',
            },
            {
              title: '2. Hitung pendapatan masing-masing ukuran',
              content:
                '- Tempe $500\\text{ g}$: $600 \\times \\text{Rp}5.000 = \\text{Rp}3.000.000$.\n- Tempe $250\\text{ g}$: $1.350 \\times \\text{Rp}2.500 = \\text{Rp}3.375.000$.',
            },
            {
              title: '3. Jumlahkan total penghasilan',
              content:
                '$$\\text{Total} = 3.000.000 + 3.375.000 = \\mathbf{\\text{Rp}6.375.000 = 6{,}375\\text{ juta rupiah}}$$',
            },
          ],
          quickTrick:
            'Nilai jual kotor tiap 250 kg kedelai sama: $250 \\times 1.500\\text{ g} \\times \\text{Rp}10/\\text{g} = \\text{Rp}3{,}75\\text{ juta}$! Jadi yang terjual: $(0{,}8 + 0{,}9) \\times 3{,}75 = 1{,}7 \\times 3{,}75 = \\mathbf{6{,}375\\text{ juta rupiah}}$.',
          distractors:
            '(A) $7.500$ ($7{,}5$ juta) adalah pendapatan kotor sebelum dikurangi tempe yang rusak/tidak terjual.',
          commonMistakes:
            'Menukar persentase rusak (10% untuk 500 g dan 20% untuk 250 g), sehingga hasil menjadi Rp6.750.000 (opsi C).',
          note: 'Pada naskah asli PDF, tanda koma desimal untuk jutaan rupiah ditulis menggunakan titik (`6.375` yang dimaksud adalah `6,375 juta rupiah` atau Rp6.375.000). Penulisan opsi dipertahankan sesuai PDF.',
          narrationText:
            'Pembahasan soal 14. Kunci jawaban adalah E, yaitu 6,375 juta rupiah. Pada hari pertama, total kedelai tempe adalah 500 kilogram, dibagi rata 250 kilogram untuk tempe 500 gram dan 250 kilogram untuk tempe 250 gram. Masing-masing bernilai jual kotor 3,75 juta rupiah. Karena 20 persen tempe 500 gram rusak, tersisa 80 persen yaitu 3 juta rupiah. Karena 10 persen tempe 250 gram rusak, tersisa 90 persen yaitu 3 juta 375 ribu rupiah. Total penghasilannya adalah 6 juta 375 ribu rupiah, atau 6,375 juta rupiah.',
        },
      },
      {
        id: 15,
        groupId: 'teks-4',
        type: 'multiple_choice',
        prompt: 'Berdasarkan informasi diatas, kliklah jawaban dari pilihan yang tersedia pada setiap baris.',
        statementTable: {
          headers: ['Pernyataan', 'Benar', 'Salah'],
          rows: [
            {
              statement:
                'Banyaknya bahan baku untuk produksi tempe pada hari kedua adalah 750 kg kedelai.',
              expected: 'Benar',
            },
            {
              statement:
                'Banyaknya bahan baku untuk produksi tahu pada hari pertama kurang dari 50% bahan baku untuk tempe dihari yang sama.',
              expected: 'Salah',
            },
            {
              statement:
                'Banyaknya bahan baku untuk susu kedelai pada hari ketiga kurang dari jumlah bahan baku dua hari sebelumnya.',
              expected: 'Benar',
            },
          ],
        },
        options: [
          { key: 'A', label: 'BBS' },
          { key: 'B', label: 'BSB' },
          { key: 'C', label: 'BSS' },
          { key: 'D', label: 'SBS' },
          { key: 'E', label: 'SSB' },
        ],
        correctAnswer: 'B',
        irt: { a: 1.15, b: 0.15, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 15. Berdasarkan informasi di atas, kliklah jawaban dari pilihan yang tersedia pada setiap baris. Pernyataan 1: Banyaknya bahan baku untuk produksi tempe pada hari kedua adalah 750 kilogram kedelai. Pernyataan 2: Banyaknya bahan baku untuk produksi tahu pada hari pertama kurang dari 50 persen bahan baku untuk tempe di hari yang sama. Pernyataan 3: Banyaknya bahan baku untuk susu kedelai pada hari ketiga kurang dari jumlah bahan baku dua hari sebelumnya. Pilihan A: B B S. Pilihan B: B S B. Pilihan C: B S S. Pilihan D: S B S. Pilihan E: S S B.',
        explanation: {
          answerKeyLabel: '(B) BSB',
          mainConcept: 'Membaca proporsi tiap produk (tempe 50%, tahu 30%, susu 20%) per hari.',
          stimulusInfo: [
            'Proporsi tetap tiap hari: Tempe $50\\%$, Tahu $30\\%$, Susu $20\\%$.',
            'Total kedelai: Hari 1 = 1.000 kg, Hari 2 = 1.500 kg, Hari 3 = 2.000 kg.',
          ],
          steps: [
            {
              title: '1. Cek Pernyataan 1',
              content: 'Tempe hari ke-2 $= 50\\% \\times 1.500 = \\mathbf{750\\text{ kg}}$ (**Benar**).',
            },
            {
              title: '2. Cek Pernyataan 2',
              content:
                'Tahu hari ke-1 $= 30\\% \\times 1.000 = 300\\text{ kg}$.\n$50\\%$ tempe hari ke-1 $= 50\\% \\times 500 = 250\\text{ kg}$.\nKarena $300 > 250$, pernyataan ini **Salah**.',
            },
            {
              title: '3. Cek Pernyataan 3',
              content:
                'Susu hari ke-3 $= 20\\% \\times 2.000 = 400\\text{ kg}$.\nJumlah susu hari ke-1 + ke-2 $= 20\\% \\times (1.000 + 1.500) = 500\\text{ kg}$.\nKarena $400 < 500$, pernyataan ini **Benar**.',
            },
          ],
          quickTrick:
            'Karena persentase tiap produk tetap setiap hari, langsung bandingkan proporsinya! P2: $30\\%$ vs $\\frac{1}{2}(50\\%) = 25\\%$ (Salah). P3: $2.000$ vs $1.000 + 1.500 = 2.500$ (Benar!). Urutannya langsung **BSB (B)**.',
          distractors:
            '(A) keliru membandingkan tahu 30% dengan tempe 50%; (C) salah membandingkan hari ke-3 dengan hari 1+2.',
          commonMistakes:
            'Mengerjakan P2 dengan membandingkan $30\\%$ langsung ke $50\\%$ (bukan $50\\%$ **dari** tempe, yaitu $25\\%$).',
          narrationText:
            'Pembahasan soal 15. Kunci jawaban adalah B, yaitu Benar, Salah, Benar. Pernyataan 1 benar karena 50 persen dari 1.500 kilogram adalah 750 kilogram. Pernyataan 2 salah karena bahan baku tahu adalah 30 persen yaitu 300 kilogram, lebih besar daripada setengah bahan baku tempe yaitu 250 kilogram. Pernyataan 3 benar karena susu kedelai hari ketiga sebanyak 400 kilogram, kurang dari jumlah hari pertama dan kedua yaitu 200 ditambah 300 sama dengan 500 kilogram.',
        },
      },
      {
        id: 16,
        groupId: 'teks-4',
        type: 'multiple_choice',
        prompt:
          'Jika harga jual tahu Rp 500,00 per potong, penghasilan perajin dari penjualan tahu pada hari ketiga adalah.... juta rupiah',
        options: [
          { key: 'A', label: '7,5' },
          { key: 'B', label: '9' },
          { key: 'C', label: '12' },
          { key: 'D', label: '11,5' },
          { key: 'E', label: '15' },
        ],
        correctAnswer: 'E',
        irt: { a: 0.95, b: -0.35, difficultyLabel: 'Mudah' },
        narrationText:
          'Soal nomor 16. Jika harga jual tahu 500 rupiah per potong, penghasilan perajin dari penjualan tahu pada hari ketiga adalah titik-titik juta rupiah. A: 7,5. B: 9. C: 12. D: 11,5. E: 15.',
        explanation: {
          answerKeyLabel: '(E) 15',
          mainConcept: 'Perkalian berantai dari proporsi bahan baku ke pendapatan total.',
          stimulusInfo: [
            'Total kedelai hari ke-3 $= 2.000\\text{ kg}$.',
            'Proporsi tahu $= 60\\% \\times 50\\% = 30\\%$.',
            '1 kg kedelai $= 50$ potong tahu; harga jual $= \\text{Rp}500$/potong.',
          ],
          steps: [
            {
              title: '1. Hitung massa kedelai untuk tahu pada hari ke-3',
              content: '$30\\% \\times 2.000 = 600\\text{ kg}$.',
            },
            {
              title: '2. Hitung banyak potong tahu',
              content: '$600 \\times 50 = 30.000\\text{ potong}$.',
            },
            {
              title: '3. Hitung penghasilan total',
              content:
                '$30.000 \\times \\text{Rp}500 = \\text{Rp}15.000.000 = \\mathbf{15\\text{ juta rupiah}}$.',
            },
          ],
          quickTrick:
            '1 kg kedelai tahu menghasilkan $50 \\times 500 = \\text{Rp}25.000$. Hari ke-3 ada $600\\text{ kg}$, jadi $600 \\times 25\\text{ rb} = \\mathbf{15\\text{ juta}}$.',
          distractors:
            '(A) 7,5 adalah setengahnya (jika lupa 60% atau keliru mengambil 300 kg).',
          commonMistakes:
            'Menggunakan data hari ke-1 ($1.000\\text{ kg}$) atau salah menghitung $60\\% \\times 50\\%$.',
          narrationText:
            'Pembahasan soal 16. Kunci jawaban adalah E, yaitu 15 juta rupiah. Pada hari ketiga, total kedelai adalah 2.000 kilogram. Bagian untuk tahu adalah 30 persennya yaitu 600 kilogram. Karena 1 kilogram menghasilkan 50 potong tahu, diperoleh 30 ribu potong tahu. Dikali 500 rupiah per potong, total penghasilannya adalah 15 juta rupiah.',
        },
      },
    ],
  },

  /* ========================================================================
   * TEKS 5 — SOAL 17 s.d. 20 (Dua Tumpahan Minyak di Laut)
   * ======================================================================== */
  {
    id: 'teks-5',
    label: 'TEKS 5',
    title: 'Dua Tumpahan Minyak di Laut',
    questionRangeLabel: 'Soal 17–20',
    stimulusBlocks: [
      {
        kind: 'paragraph',
        text: 'Pada permukaan laut, dua tumpahan minyak, yakni A dan B, masing masing berbentuk lingkaran dengan ketebalan tertentu. Jarak antar pusat lingkaran A dan B adalah 320 m. Semula, tumpahan A mempunyai tebal 0,5 m dan radius 4 m, sedangkan tumpahan B mempunyai tebal 0,5 m dan radius 1 m. Radius tumpahan A menjadi 2 kali lipat dalam 2 jam dan radius tumpahan B menjadi 4 kali lipat dalam 2 jam. Volume tiap tumpahan tetap setiap waktunya.',
      },
    ],
    narrationText:
      'Teks 5. Pada permukaan laut, dua tumpahan minyak, yakni A dan B, masing-masing berbentuk lingkaran dengan ketebalan tertentu. Jarak antar pusat lingkaran A dan B adalah 320 meter. Semula, tumpahan A mempunyai tebal 0,5 meter dan radius 4 meter, sedangkan tumpahan B mempunyai tebal 0,5 meter dan radius 1 meter. Radius tumpahan A menjadi 2 kali lipat dalam 2 jam, dan radius tumpahan B menjadi 4 kali lipat dalam 2 jam. Volume tiap tumpahan tetap setiap waktunya.',
    questions: [
      {
        id: 17,
        groupId: 'teks-5',
        type: 'multiple_choice',
        prompt: 'Radius kedua tumpahan akan sama setelah ......jam',
        options: [
          { key: 'A', label: '½' },
          { key: 'B', label: '1' },
          { key: 'C', label: '2' },
          { key: 'D', label: '4' },
          { key: 'E', label: '6' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.2, b: 0.45, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 17. Radius kedua tumpahan akan sama setelah titik-titik jam. A: setengah jam. B: 1 jam. C: 2 jam. D: 4 jam. E: 6 jam.',
        explanation: {
          answerKeyLabel: '(D) 4',
          mainConcept: 'Persamaan eksponensial untuk pertumbuhan radius.',
          stimulusInfo: [
            'Awal ($t = 0$): $r_A(0) = 4\\text{ m}$, $r_B(0) = 1\\text{ m}$.',
            'Pertumbuhan tiap 2 jam: $r_A$ dikali $2$, $r_B$ dikali $4$.',
          ],
          steps: [
            {
              title: '1. Tuliskan fungsi radius terhadap waktu $t$ (jam)',
              content:
                '$$r_A(t) = 4 \\cdot 2^{t/2} = 2^{2 + t/2}$$\n$$r_B(t) = 1 \\cdot 4^{t/2} = 2^{t}$$',
            },
            {
              title: '2. Samakan $r_A(t) = r_B(t)$',
              content:
                '$$2^{2 + t/2} = 2^t \\implies 2 + \\frac{t}{2} = t \\implies \\frac{t}{2} = 2 \\implies t = \\mathbf{4\\text{ jam}}$$',
            },
          ],
          quickTrick:
            'Cukup tabel tiap 2 jam!\n- $t = 0$: $A = 4,\\ B = 1$\n- $t = 2$: $A = 8,\\ B = 4$\n- $t = 4$: $A = 16,\\ B = 16$ (**sama!**)',
          distractors:
            '(C) 2 jam masih menghasilkan $r_A = 8\\text{ m}$ dan $r_B = 4\\text{ m}$ (belum sama).',
          commonMistakes:
            'Mengira periode penggandaan adalah 1 jam (bukan 2 jam), sehingga menjawab 2 jam (opsi C).',
          narrationText:
            'Pembahasan soal 17. Kunci jawaban adalah D, yaitu 4 jam. Kita bisa mendata tiap 2 jam. Pada t sama dengan 0, radius A adalah 4 meter dan B adalah 1 meter. Pada t sama dengan 2 jam, radius A menjadi 8 meter dan B menjadi 4 meter. Pada t sama dengan 4 jam, radius A menjadi 16 meter dan B menjadi 16 meter. Jadi kedua radius sama setelah 4 jam.',
        },
      },
      {
        id: 18,
        groupId: 'teks-5',
        type: 'multiple_choice',
        prompt:
          'Misalkan $h_A(t)$ dan $h_B(t)$ adalah tebal tumpahan minyak A dan tumpahan minyak B tepat setelah $t$ jam. Jika pada saat $h_A = 3h_B$, maka tepat satu jam kemudian $\\frac{h_A}{h_B} = ...$',
        options: [
          { key: 'A', label: '1,5' },
          { key: 'B', label: '3' },
          { key: 'C', label: '4,5' },
          { key: 'D', label: '6' },
          { key: 'E', label: '9' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.4, b: 1.05, difficultyLabel: 'Sulit' },
        narrationText:
          'Soal nomor 18. Misalkan h A t dan h B t adalah tebal tumpahan minyak A dan tumpahan minyak B tepat setelah t jam. Jika pada saat h A sama dengan 3 h B, maka tepat satu jam kemudian perbandingan h A per h B sama dengan titik-titik. A: 1,5. B: 3. C: 4,5. D: 6. E: 9.',
        explanation: {
          answerKeyLabel: '(D) 6',
          mainConcept: 'Kekekalan volume tabung ($V = \\pi r^2 h = \\text{konstan}$) dan fungsi eksponen.',
          stimulusInfo: [
            '$r_A(t) = 4 \\cdot 2^{t/2}$, sehingga $r_A(t)^2 \\propto 2^t$.',
            '$r_B(t) = 2^t$, sehingga $r_B(t)^2 \\propto 4^t = 2^{2t}$.',
            'Karena $V$ tetap, $h \\propto \\frac{1}{r^2}$.',
          ],
          steps: [
            {
              title: '1. Bentuk rumus ketebalan $h_A(t)$ dan $h_B(t)$',
              content:
                '$$h_A(t) = \\frac{0{,}5}{2^t} = 0{,}5 \\cdot 2^{-t}$$\n$$h_B(t) = \\frac{0{,}5}{2^{2t}} = 0{,}5 \\cdot 2^{-2t}$$',
            },
            {
              title: '2. Cari rasio $\\frac{h_A(t)}{h_B(t)}$',
              content:
                '$$\\frac{h_A(t)}{h_B(t)} = \\frac{0{,}5 \\cdot 2^{-t}}{0{,}5 \\cdot 2^{-2t}} = 2^t$$',
            },
            {
              title: '3. Hitung rasio 1 jam kemudian ($t + 1$)',
              content:
                'Diketahui $2^t = 3$, maka:\n$$\\frac{h_A(t+1)}{h_B(t+1)} = 2^{t+1} = 2 \\cdot 2^t = 2 \\times 3 = \\mathbf{6}$$',
            },
          ],
          quickTrick:
            'Karena $r_B$ tumbuh **2 kali lebih cepat** dalam basis eksponen per 2 jam ($4 = 2^2$), kuadratnya membuat rasio $h_A/h_B$ menjadi $2^t$. Setiap $+1$ jam, rasionya selalu **dikali 2**: $3 \\times 2 = \\mathbf{6}$!',
          distractors:
            '(A) 1,5 membagi dua; (E) 9 mengira rasio dikali 3 (atau mengira perubahan dalam 1 jam adalah $2^2$?).',
          commonMistakes:
            'Lupa menguadratkan radius ($r^2$) saat menghitung ketebalan dari volume tabung $V = \\pi r^2 h$.',
          narrationText:
            'Pembahasan soal 18. Kunci jawaban adalah D, yaitu 6. Karena volume tetap, ketebalan berbanding terbalik dengan kuadrat radius. Dalam 1 jam, radius A dikali akar 2 sehingga kuadratnya dikali 2, maka tebal A menjadi setengah kali semula. Sementara itu radius B dikali 2 sehingga kuadratnya dikali 4, maka tebal B menjadi seperempat kali semula. Jadi perbandingan h A per h B satu jam kemudian adalah 3 dikali setengah dibagi seperempat, sama dengan 3 dikali 2, yaitu 6.',
        },
      },
      {
        id: 19,
        groupId: 'teks-5',
        type: 'multiple_choice',
        prompt: 'Tebal tumpahan minyak A berkurang menjadi 1/4 tebal sebelumnya dalam......jam',
        options: [
          { key: 'A', label: '4' },
          { key: 'B', label: '2' },
          { key: 'C', label: '1' },
          { key: 'D', label: '½' },
          { key: 'E', label: '¼' },
        ],
        correctAnswer: 'B',
        irt: { a: 1.1, b: 0.2, difficultyLabel: 'Sedang' },
        narrationText:
          'Soal nomor 19. Tebal tumpahan minyak A berkurang menjadi seperempat tebal sebelumnya dalam titik-titik jam. A: 4 jam. B: 2 jam. C: 1 jam. D: setengah jam. E: seperempat jam.',
        explanation: {
          answerKeyLabel: '(B) 2',
          mainConcept: 'Hubungan kuadratik antara jari-jari dan ketebalan pada volume tetap.',
          stimulusInfo: [
            'Radius A menjadi $2$ kali lipat dalam $2$ jam.',
            'Volume $V = \\pi r^2 h$ selalu tetap.',
          ],
          steps: [
            {
              title: '1. Gunakan kekekalan volume',
              content:
                '$$\\pi r_1^2 h_1 = \\pi r_2^2 h_2$$\nJika $h_2 = \\frac{1}{4} h_1$, maka $r_2^2 = 4 r_1^2 \\implies r_2 = 2 r_1$.',
            },
            {
              title: '2. Cari waktu agar radius menjadi $2$ kali lipat',
              content:
                'Sesuai informasi teks, radius tumpahan A menjadi $2$ kali lipat tepat dalam **2 jam**.',
            },
          ],
          quickTrick:
            '$h$ jadi $\\frac{1}{4}$ $\\iff$ $r$ jadi $\\sqrt{4} = 2$ kali lipat. Dari soal, $r_A$ jadi $2$ kali lipat dalam **2 jam (B)**!',
          distractors:
            '(A) 4 jam akan membuat $r_A$ menjadi $4$ kali lipat sehingga tebal menjadi $\\frac{1}{16}$ tebal sebelumnya.',
          commonMistakes:
            'Mengira $h$ berbanding terbalik linear dengan $r$ (bukan $r^2$), sehingga salah memilih 4 jam.',
          narrationText:
            'Pembahasan soal 19. Kunci jawaban adalah B, yaitu 2 jam. Karena volume tumpahan tetap, ketika tebal menjadi seperempat semula, kuadrat radiusnya harus menjadi 4 kali lipat, yang berarti radiusnya menjadi 2 kali lipat. Pada teks disebutkan bahwa radius tumpahan A menjadi 2 kali lipat dalam waktu 2 jam.',
        },
      },
      {
        id: 20,
        groupId: 'teks-5',
        type: 'short_answer',
        prompt:
          'Kedua tumpahan akan bersinggungan setelah ....jam (tulislah jawaban anda dalam bilangan cacah)',
        correctAnswer: '8',
        shortAnswerUnit: 'jam',
        shortAnswerHint: 'Masukkan bilangan cacah saja, contoh: 8',
        irt: { a: 1.45, b: 1.15, difficultyLabel: 'Sulit' },
        narrationText:
          'Soal nomor 20, isian singkat. Kedua tumpahan akan bersinggungan setelah titik-titik jam. Tulislah jawaban anda dalam bilangan cacah.',
        explanation: {
          answerKeyLabel: '8 (jam)',
          mainConcept: 'Syarat dua lingkaran bersinggungan luar ($r_A + r_B = d$) dan persamaan kuadrat dalam bentuk eksponen.',
          stimulusInfo: [
            'Jarak antar pusat kedua lingkaran $d = 320\\text{ m}$.',
            '$r_A(t) = 4 \\cdot 2^{t/2}$ dan $r_B(t) = 2^t$.',
          ],
          steps: [
            {
              title: '1. Bentuk persamaan bersinggungan luar',
              content:
                '$$r_A(t) + r_B(t) = 320$$\n$$4 \\cdot 2^{t/2} + 2^t = 320$$',
            },
            {
              title: '2. Gunakan permisalan $u = 2^{t/2} > 0$',
              content:
                'Karena $2^t = (2^{t/2})^2 = u^2$:\n$$u^2 + 4u - 320 = 0$$\n$$(u + 20)(u - 16) = 0$$',
            },
            {
              title: '3. Ambil akar positif dan cari $t$',
              content:
                'Karena $u > 0$, maka $u = 16$.\n$$2^{t/2} = 16 = 2^4 \\implies \\frac{t}{2} = 4 \\implies t = \\mathbf{8\\text{ jam}}$$',
            },
            {
              title: '4. Uji kebenaran',
              content:
                '$r_A(8) = 4 \\cdot 2^4 = 64\\text{ m}$ dan $r_B(8) = 1 \\cdot 4^4 = 256\\text{ m}$.\n$64 + 256 = \\mathbf{320\\text{ m}}$ (tepat bersinggungan luar!).',
            },
          ],
          quickTrick:
            'Uji kelipatan 2 jam!\n- $t = 6$: $r_A = 32,\\ r_B = 64 \\rightarrow$ jumlah $96$ (kurang jauh)\n- $t = 8$: $r_A = 64,\\ r_B = 256 \\rightarrow$ jumlah $\\mathbf{320}$ (pas!)',
          commonMistakes:
            'Menganggap bersinggungan saat $r_A = r_B = 320$ atau lupa menjumlahkan kedua jari-jari, serta salah menyelesaikan $2^{t/2} = 16$ sebagai $t = 4$.',
          narrationText:
            'Pembahasan soal 20. Kunci jawaban adalah 8 jam. Dua lingkaran bersinggungan luar saat jumlah radius A dan radius B sama dengan jarak antar pusat yaitu 320 meter. Kita bisa menguji kelipatan 2 jam. Pada t sama dengan 6 jam, radius A adalah 32 dan B adalah 64, jumlahnya baru 96 meter. Pada t sama dengan 8 jam, radius A adalah 64 meter dan radius B adalah 256 meter. Jumlahnya 64 ditambah 256 tepat sama dengan 320 meter. Jadi kedua tumpahan bersinggungan setelah 8 jam.',
        },
      },
    ],
  },
];

export const ALL_QUESTIONS: Question[] = QUESTION_GROUPS.flatMap((g) => g.questions);

export const GROUP_LABEL_MAP: Record<string, string> = Object.fromEntries(
  QUESTION_GROUPS.map((g) => [g.id, g.label])
);

export function getSlideIndexForQuestionId(questionId: number): number {
  return QUESTION_GROUPS.findIndex((g) => g.questions.some((q) => q.id === questionId));
}
