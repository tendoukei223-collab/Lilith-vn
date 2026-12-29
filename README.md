# Lilith Visual Novel — Paket PWA v3.0.0 (Siap GitHub Pages)

Paket ini menggabungkan semua chapter yang sudah dibuat menjadi satu aplikasi **Progressive Web App (PWA)** lengkap agar mudah **diinstall di HP** dan **diupdate dengan Chapter 4, 5, dst.**

## Isi Paket
- `index.html` — Menu Hub utama bergaya Liquid Glass (tempat memilih chapter + tombol Install App)
- `data/chapters.json` — Daftar chapter & nomor versi (mudah diedit tanpa ubah kode utama)
- `sw.js` — Service Worker untuk mode offline & auto-update di HP
- `manifest.json` — Konfigurasi ikon & nama aplikasi PWA
- `assets/` — Ikon aplikasi (`icon-192.png`, `icon-512.png`) & gambar latar Hub
- `chapters/`
  - `ch1_sekolah.html` — Chapter 1: Sehari Bersama Lilith (07:10 – 17:30)
  - `ch2_kamakura.html` — Chapter 2: Kamakura Study Trip (32 suara Jepang + deep talk)
  - `ch3_beach.html` — Chapter 3: Free Time at Kamakura Beach
  - `minigame_cafe.html` — Bonus Mini-Game: Kafe Sore Lilith

## Cara Upload ke GitHub Pages (Bisa dari HP!)
1. Buat repository baru di GitHub (misal: `lilith-vn`, set ke **Public**).
2. Ekstrak file ZIP ini, lalu upload seluruh isinya ke repository tersebut.
3. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.
4. Tunggu ±1 menit, lalu buka link `https://<username>.github.io/lilith-vn/` di Chrome HP.
5. Tekan tombol **Install App** (atau menu browser → **Tambahkan ke Layar Utama**).

## Cara Update & Menambah Chapter 4
1. Simpan file HTML chapter baru di folder `chapters/` (misalnya `chapters/ch4_festival.html`).
2. Edit `data/chapters.json`: ubah entry `ch4` menjadi `"status": "ready"`, `"file": "./chapters/ch4_festival.html"`, dan naikkan `"version"` ke `"3.1.0"`.
3. Edit `sw.js`:
   - Naikkan `CACHE_NAME` menjadi `'lilith-vn-v3.1.0'`.
   - Tambahkan `'./chapters/ch4_festival.html'` ke dalam `CORE_FILES`.
4. Upload perubahan ke GitHub — saat dibuka di HP, game akan otomatis mengunduh update versi terbaru!
