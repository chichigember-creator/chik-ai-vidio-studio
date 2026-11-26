# Chik AI Video Studio — Prototype

## Isi
- `index.html`: prototipe antarmuka lokal untuk membuat brief proyek dan rencana adegan.

## Cara mencoba
1. Ekstrak ZIP.
2. Buka `index.html` dengan browser.
3. Ubah judul, durasi, format, karakter, dan naskah.
4. Klik **Susun rencana produksi** atau **Salin brief untuk ChatGPT**.

## Arsitektur target (belum diimplementasikan)
- Frontend: halaman proyek, editor naskah, storyboard, status render, unduhan.
- Backend milik Chik: autentikasi, penyimpanan proyek, antrean pekerjaan, callback status.
- Orkestrator: menerima instruksi dari ChatGPT melalui integrasi resmi yang diotorisasi; memecah naskah menjadi scene dan mengelola job.
- Video provider adapter: mengirim prompt ke penyedia generasi video yang dipilih, menyimpan hasil klip.
- Audio/subtitle: TTS Bahasa Indonesia dan pembuatan subtitle.
- Renderer: menggabungkan klip, audio, subtitle, lalu menghasilkan MP4.

## Keamanan dan biaya
- API key hanya disimpan di backend sebagai environment secret, jangan pernah ditaruh di HTML/browser.
- ChatGPT tidak otomatis dapat mengoperasikan website ini hanya karena website dibuat. Diperlukan integrasi resmi/connector atau endpoint backend yang diotorisasi.
- Pembuatan video biasanya memakai kredit/biaya provider. Mulai dari mode prototipe dan uji satu klip pendek sebelum produksi penuh.
- `index.html` saat ini hanya prototipe UI lokal; tombol tidak memanggil model video dan tidak menghasilkan MP4.
