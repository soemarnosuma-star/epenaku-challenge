# ePenaku Challenge Engine V1.0

Aplikasi kuis hospitality statis untuk ePenaku, tanpa plugin WordPress, backend, database, atau login pembaca.

## Fitur
- 3 pertanyaan per topik: beginner, professional, final challenge
- 4 pilihan per pertanyaan, jawaban terkunci setelah dilanjutkan
- Timer opsional: 30 detik per soal atau tanpa batas waktu
- Skor otomatis: 0, 33, 67, 100
- Penjelasan jawaban, achievement, dan efek confetti untuk skor penuh
- Desain responsif, navigasi keyboard, dukungan reduced motion
- Skor tidak disimpan secara online

## Materi awal
1. [Struktur Organisasi Spa & Rekreasi](https://soemarnosuma-star.github.io/epenaku-challenge/?id=1675)
2. [Okupansi Hotel vs Pasar](https://soemarnosuma-star.github.io/epenaku-challenge/?id=1790)
3. [Keamanan Pangan & Sertifikat Higiene](https://soemarnosuma-star.github.io/epenaku-challenge/?id=1791)

## Aktifkan GitHub Pages
1. Buka **Settings → Pages** pada repository.
2. Pilih **Deploy from a branch**.
3. Tentukan branch **main** dan folder **/(root)**.
4. Klik **Save**. Setelah publikasi berhasil, buka https://soemarnosuma-star.github.io/epenaku-challenge/.

## Integrasi ePenaku WordPress
Tambahkan tautan menuju `https://soemarnosuma-star.github.io/epenaku-challenge/?id=1675` pada postingan dengan ID 1675. Tiap postingan harus memiliki pertanyaan yang sudah disiapkan di objek `bank` pada `index.html`. Jangan pasang tautan challenge sebelum topik tersedia. Kategori Artikel, Cerita, dan Template dikecualikan.

## Privasi dan pengelolaan
Seluruh skor dihitung di browser dan tidak dikirim ke server. Gunakan hanya soal yang sudah diperiksa terhadap artikel, dan jangan taruh kunci API atau data pribadi di repository publik.
