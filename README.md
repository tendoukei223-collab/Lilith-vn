# lilith-vn (PWA · v1.0.0)

Paket lengkap **Visual Novel & Mini-Game Lilith** siap di-upload ke **GitHub Pages** dan diinstall sebagai aplikasi (PWA) di HP Android, iPhone, maupun PC.

## Isi Paket
- `index.html` — Menu utama **Liquid Glass** (`Chapter 1`, `Chapter 2`, `Chapter 3`, & `Bonus Mini-Game`)
- `ch1.html` — Chapter 1: Sehari di Sekolah
- `ch2.html` — Chapter 2: The Kamakura School Study Trip (**32 suara Jepang + deep talk!**)
- `ch3.html` — Chapter 3: Free Time at Kamakura Beach
- `cafe_game.html` — Bonus Mini-Game: Kafe Sore Lilith
- `manifest.json` & `sw.js` — Konfigurasi PWA & mode offline
- `assets/` — Semua gambar sprite, outfit, latar, ikon aplikasi, dan file audio MP3 suara Jepang

## Cara Upload ke GitHub Pages & Install di HP
1. Ekstrak `lilith-vn.zip`.
2. Buat repository baru di GitHub bernama **`lilith-vn`**.
3. Upload seluruh isi folder `lilith-vn` (pastikan `index.html` ada di root repo).
4. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `root`) → Save**.
5. Buka link `https://<username>.github.io/lilith-vn/` di Chrome / Safari HP.
6. Tekan **Install Aplikasi** / **Tambahkan ke Layar Utama**.

## Cara Update ke Versi Baru
1. Edit file chapter atau tambah aset baru di `assets/`.
2. Naikkan `CACHE_NAME` di `sw.js` (misalnya `'lilith-vn-v1.1.0'`).
3. Push/upload perubahan ke GitHub — aplikasi di HP akan otomatis mengambil versi terbaru saat dibuka kembali.
