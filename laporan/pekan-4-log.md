# Log pekan 4

### 2026-12-08 · 4.1 Tulis spacing scale, ukuran icon, dan aturan Button dan Input
- **Permintaan:** "mari kita lanjutkan", lalu jawaban per pertanyaan: "tambahkan saja 12, gunakan scale yang sekarang"; icon "gunakan saja yang sekarang, aku merasa sudah cocok"; "disabled nya jadi warna abu dengan cursor nya disabled"; "label berada di atas form inputnya, error menggunakan warna yang sudah ada dan jika muncul dia muncul di bawah label, fokus gunakan seperti sekarang border hijau, disabled berlatar abu abu sama seperti disabled button"; hint "1 aja twin terlalu membuat user frustasi jika terlalu banyak yang dilihat"
- **Yang dikerjakan:** spacing scale disusun dari skala pekan 2 ditambah 12; ukuran icon, Button, dan Input dirumuskan dari nilai yang ada di `website/style.css`; nilai disabled (#E2E1DD dan #595958) diusulkan Claude Code dan dipakai peserta; hint lewat placeholder dipilih peserta setelah diberi clue bahwa placeholder hilang saat mengetik. Dimasukkan ke CLAUDE.md bagian 6.
- **Tanggapan peserta:** diterima
- **Feedback `/cek`:** efektif: jarak dalam grup (4–16) lebih kecil dari antar grup (24–64), setiap ukuran icon punya peran, fokus dan target sentuh tertulis, error di bawah label dengan alasan dari sisi user. Kurang efektif: karena placeholder hilang saat mengetik, pesan error perlu membawa sendiri petunjuk formatnya (catatan untuk pekan 6) · tercentang: ya

### 2026-12-08 · 4.2 Pindahkan nilai yang berulang ke `tokens.css`
- **Permintaan:** "/lanjut"
- **Yang dikerjakan:** `:root` dipindah dari `website/style.css` ke `tokens.css`, ditambah token type scale (font dan line-height), spacing scale 4–64, ukuran icon 14–24, tinggi tombol, target sentuh, fokus, disabled, garis, dan radius; sekitar 270 nilai di `website/style.css` diganti `var(--…)`. Tampilan dicek dengan screenshot sebelum dan sesudah di 1440px dan 390px: sama. 167 nilai di luar skala (misalnya 6, 10, 14, 20, 28, 40, 56, 72px) belum disentuh, untuk langkah 4.4. File: `tokens.css`, `website/style.css`.
- **Tanggapan peserta:** mengubah: minta nilai di luar skala disamakan dengan yang disepakati (entri berikut)

### 2026-12-08 · 4.2 Pindahkan nilai yang berulang ke `tokens.css`
- **Permintaan:** "tolong samakan saja sama yang sudah disepakati"
- **Yang dikerjakan:** semua padding, margin, dan gap di luar skala dibulatkan ke nilai skala terdekat (yang tepat di tengah ke nilai lebih kecil, di atas 64 jadi 64): 6→4, 10→8, 14→12, 20→16, 28→24, 40→32, 56→48, 72/96/128→64; jarak antar section HP 80→48 dan jarak kepala section ke isi 56→32 sesuai keputusan di bagian 6. Dikecualikan: 2px untuk menyejajarkan icon dengan baris teks, dan 88px untuk indent foto mentor di HP. File: `website/style.css`.
- **Tanggapan peserta:** diterima ("udah pas twin, lanjut ke 4.3")
- **Feedback `/cek`:** nilai di `tokens.css` sama dengan bagian 5 dan 6 · tercentang: ya

### 2026-12-08 · 4.3 Buat Button dan Input dari token, pakai di semua halaman website
- **Permintaan:** "udah pas twin, lanjut ke 4.3"
- **Yang dikerjakan:** Button (primary, sekunder, kecil) ditambah state disabled dari token (`--disabled-bg`, `--disabled-text`, cursor not-allowed, tanpa hover); component Input baru (`.field`, `.field-label`, `.field-error` di bawah label, `.input` dengan fokus garis hitam dan cincin hijau `--focus-width`, error garis merah, disabled abu) menggantikan `.target-row` dan `.target-label` di kolom pencarian Beranda dan Daftar mentor; chip bidang dinaikkan dari 40px ke `--touch-min` 44px; tombol menu HP memakai `--touch-min`. File: `website/style.css`, `website/index.html`, `website/mentor.html`.
- **Tanggapan peserta:** diterima, lewat `/cek`
- **Feedback `/cek`:** semua elemen yang bisa diklik di ketiga halaman diukur di 1440px dan 390px: tidak ada yang di bawah 44px (link kartu mentor memakai seluruh kartu sebagai area ketuk); fokus terlihat di tombol, chip, dan kolom pencarian. Catatan untuk pekan 6: garis error 1px merah cukup tipis, pesan di bawah label yang membawa informasinya · tercentang: ya

### 2026-12-08 · setelah 4.3 (garis error Input)
- **Permintaan:** "tebelin juga coba"
- **Yang dikerjakan:** garis kolom error jadi 2px merah (lewat bayangan dalam, ukuran kolom tidak bergeser), tetap merah saat fokus dengan cincin hijau; aturan Input di CLAUDE.md bagian 6 ditambah "garis kolom ikut merah dan ditebalkan 2px". File: `website/style.css`, `CLAUDE.md`.
- **Tanggapan peserta:** diterima (lanjut ke 4.4)

### 2026-12-08 · 4.4 Putuskan nasib setiap nilai lepas di luar token
- **Permintaan:** "/lanjut", lalu "mauskan saja usulannya deh harusnya ini masih digunakan untuk semua layout dan tidak dipakai hanya sekali"
- **Yang dikerjakan:** semua usulan A–E dipakai, dan ukuran layout yang sebelumnya diusulkan dibiarkan ikut dijadikan token sesuai keputusan peserta: token baru ukuran elemen (`--size-8` sampai `--size-72`, `--header-height`, `--optical-offset`), layout (`--container`, `--measure`, `--mentor-photo-w`, `--tile-img-h`, dan lainnya), bayangan (`--shadow-press`, `--shadow-float`, `--shadow-card`, `--overlay`), garis (`--border-thick`, `--border-accent`, `--border-frame`); 36→40, 6→8, 20→16, geser kartu catatan -40→-32; foto mentor di HP sejajar dengan padding kartu 16. Sisa px di `style.css` hanya detail teknis (@media, letter-spacing, 1px sr-only, geser animasi). Keputusan dicatat di CLAUDE.md bagian 6. File: `tokens.css`, `website/style.css`, `CLAUDE.md`.
- **Tanggapan peserta:** diterima, lewat `/cek`
- **Feedback `/cek`:** tidak ada nilai lepas tanpa alasan; warna, font, spacing, radius, dan ukuran icon semuanya dari token · tercentang: ya

### 2026-12-08 · 4.5 Laporan pekan ini dengan `/laporan`
- **Permintaan:** "/laporan"
- **Yang dikerjakan:** `laporan/pekan-4.md` disusun dari log, Progres, dan bagian 6; refleksi peserta dimasukkan apa adanya. File: `laporan/pekan-4.md`, `CLAUDE.md`.
- **Tanggapan peserta:** diterima, refleksi ditulis
- **Feedback `/cek`:** - · tercentang: ya
