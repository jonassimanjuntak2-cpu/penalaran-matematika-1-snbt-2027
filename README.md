# Penalaran Matematika Gacor Mister Jonas 1

Aplikasi web latihan dan try out **SNBT 2027 — Penalaran Matematika** berbasis naskah PDF asli (20 soal dalam 5 kelompok teks stimulus, durasi default sesuai PDF **42,5 menit**).

## Fitur Utama

- **Cover interaktif** dengan input Nama Lengkap, pengatur durasi Try Out (`42,5 menit` default PDF, `30`, `60`, `90 menit`, atau kustom), dan pemulihan progres terpisah antara Mode Latihan dan Mode Try Out.
- **Presisi 100% sesuai PDF**: 20 soal dalam urutan dan pengelompokan asli (`Teks 1` s.d. `Teks 5`), termasuk tabel, potongan gambar kap lampu, diagram limas terpancung, diagram lingkaran, dan diagram alur pengolahan kedelai asli dari PDF.
- **Notasi matematika KaTeX** untuk pecahan, akar, pangkat, dan rumus.
- **Pembahasan lengkap tiap soal**: kunci jawaban, konsep utama, informasi stimulus, langkah formal, cara cepat SNBT, analisis pengecoh, kesalahan umum, dan catatan naskah.
- **Narator suara (Web Speech API)** untuk membacakan stimulus, soal, dan pembahasan dalam bahasa Indonesia dengan kontrol jeda, lanjutkan, berhenti, serta kecepatan baca.
- **Estimasi Skor IRT Latihan (200–800)** berbasis model 2PL IRT (EAP) dengan parameter asumsi awal, dilengkapi jumlah benar/salah/kosong, akurasi, waktu pengerjaan, dan daftar soal yang perlu dipelajari ulang.
- **Penyimpanan lokal (`localStorage`)** otomatis tanpa memerlukan API key maupun database eksternal.

## Menjalankan di Lokal

```bash
npm ci
npm run dev
```

Pengujian logika & build produksi:

```bash
npm test
npm run lint
npm run build
```

## Ekspor ke GitHub

1. Pastikan folder `node_modules/`, `dist/`, dan file `.env` tidak ikut di-commit (sudah diatur di `.gitignore`).
2. Pastikan `package.json`, `package-lock.json`, `vercel.json`, dan seluruh isi `public/assets/stimuli/` ikut masuk ke repositori GitHub.
3. Push ke repositori GitHub Anda:
   ```bash
   git init
   git add .
   git commit -m "Initial release: Penalaran Matematika Gacor Mister Jonas 1"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```

## Deploy ke Vercel

1. Masuk ke [Vercel](https://vercel.com) → **Add New Project** → impor repositori GitHub Anda.
2. Gunakan pengaturan berikut (juga sudah terkonfigurasi otomatis di `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm ci`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Node.js Version**: `20.x` atau `22.x`
3. Tidak perlu menambahkan Environment Variable / API Key apa pun.
4. Klik **Deploy**.
