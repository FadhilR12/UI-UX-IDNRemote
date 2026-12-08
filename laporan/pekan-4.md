# Laporan pekan 4 · Spacing dan design token

**Brief:** B (Mentorku), platform mentoring soft skills 1-on-1 untuk developer.

## Progres

- [x] 4.1 Tulis spacing scale, ukuran icon, dan aturan Button dan Input
- [x] 4.2 Pindahkan nilai yang berulang ke `tokens.css`
- [x] 4.3 Buat Button dan Input dari token, pakai di semua halaman website
- [x] 4.4 Putuskan nasib setiap nilai lepas di luar token
- [x] 4.5 Laporan pekan ini

Hasil: `tokens.css` di root repo berisi semua token (warna, font dan type scale, spacing, icon, Button dan Input, garis dan radius, ukuran elemen, layout, bayangan), dipakai `website/style.css` lewat `var(--…)`. `website/style.css` tidak lagi memuat hex; px yang tersisa hanya detail teknis yang dicatat di bagian 6. Component Input baru dipakai di kolom pencarian Beranda dan Daftar mentor.

## Keputusan design

Dikutip dari `CLAUDE.md` bagian 6.

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64; 4–12 untuk jarak dalam satu info, 16 untuk jarak antar bagian dalam satu kelompok dan antar kartu sejenis, 24 sebelum tombol, 32 dari kepala section ke isinya, 64 untuk jarak antar section (48 di HP).
- **Icon:** 14 di samping teks kecil (bintang rating, slot jam), 16 di kartu kecil yang melayang di Hero, 18 di tombol mock video call, 20 sebagai ukuran default (list ✓ ✕, FAQ, tombol), 24 untuk tombol buka dan tutup menu di HP; jarak ke teks 8 (12 di list ✓ ✕); icon tanpa teks (buka dan tutup menu) punya label "Buka menu" atau "Tutup menu" dan target sentuh minimal 44px.
- **Button:** varian primary (hijau), sekunder (bergaris hitam), dan kecil (hitam, di header); tinggi 52px, yang kecil 44px; hover primary naik dengan bayangan hitam, sekunder jadi hitam, kecil jadi hijau tua; fokus garis hitam 3px berjarak 3px (hijau di section hitam); disabled latar abu #E2E1DD dengan teks #595958, tanpa hover, cursor not-allowed; target sentuh minimal 44px.
- **Input:** label di atas input; hint lewat placeholder, tanpa teks hint terpisah, karena terlalu banyak yang dilihat membuat user frustasi; error warna #C0392B, muncul di bawah label, garis kolom ikut merah dan ditebalkan 2px; fokus seperti sekarang, garis hitam dengan cincin hijau 3px; disabled berlatar abu #E2E1DD sama seperti disabled Button.
- **Nilai lepas** (langkah 4.4, usulan Claude Code yang disetujui; "harusnya ini masih digunakan untuk semua layout dan tidak dipakai hanya sekali"):
  - Nilai lepas: posisi 8, 12, 16, 20px di `website/style.css` → `--space-*`, 20 jadi 16, karena foto mentor di HP harus sejajar dengan padding kartu 16
  - Nilai lepas: ukuran avatar, tombol bulat, dan titik 6–72px di `website/style.css` → `--size-8` sampai `--size-72` (36 jadi 40, 6 jadi 8), karena ukuran yang beda tipis terbaca tidak sengaja
  - Nilai lepas: lebar 1200px dan 760px di `website/style.css` → `--container` dan `--measure`, karena dipakai lagi di web app
  - Nilai lepas: bayangan dan latar gelap rgb(17 17 16 / .35, .4, .5) di `website/style.css` → `--shadow-float`, `--shadow-card`, `--overlay`, karena warna hanya dari token
  - Nilai lepas: garis 2, 3, 4, 8px dan radius 8px di `website/style.css` → `--border-strong`, `--border-thick`, `--border-accent`, `--border-frame`, `--r-small`, karena semua ketebalan garis di satu skala
  - Nilai lepas: ukuran layout (kolom foto mentor 176px, gambar Bidang 200px, mock 240px, panel menu 320px, dan lainnya) dan 2px penyejajar icon di `website/style.css` → token di bagian Layout `tokens.css` dan `--optical-offset`, karena dipakai untuk semua layout, bukan sekali
  - Dicatat tanpa ditanya (detail teknis): titik ganti `@media` 719 dan 1023px, letter-spacing dalam em, lebar baris 34em dan 13em, 1px di teks khusus screen reader, dan geser kecil animasi (translateY 1–14px)

## Cara mengarahkan Claude Code

Permintaan kunci, dikutip dari log:

- "bukannya aku sudah pernah memberikan spacing nya ya?" (spacing scale ternyata sudah diarahkan di pekan 2, lalu dipakai sebagai titik berangkat 4.1)
- "tambahkan saja 12, gunakan scale yang sekarang" dan "gunakan saja yang sekarang, aku merasa sudah cocok" (spacing dan icon diambil dari nilai yang sudah terpakai)
- "tolong samakan saja sama yang sudah disepakati" (nilai spacing di luar skala dibulatkan ke skala)
- "tebelin juga coba" (garis error Input)
- "mauskan saja usulannya deh harusnya ini masih digunakan untuk semua layout dan tidak dipakai hanya sekali"

Iterasi:

- 4.1: lima giliran tanya jawab; nilai disabled Button dan hint Input diusulkan Claude Code, peserta memilih hint lewat placeholder setelah membandingkan dua pilihan.
- 4.2: dua iterasi. Iterasi pertama memindahkan nilai tanpa mengubah tampilan; peserta lalu meminta nilai di luar skala disamakan dengan keputusan.
- 4.3: satu iterasi, ditambah satu perbaikan (garis error ditebalkan) setelah `/cek`.
- 4.4: satu iterasi. Peserta menyetujui usulan kelompok A–E dan mengubah satu bagian: ukuran layout yang diusulkan dibiarkan ikut dijadikan token.

Peserta tidak menulis ulang aturan di bagian 6 sebelum meminta perubahan; arahan diberikan langsung lewat permintaan, dan keputusan baru (garis error 2px, nilai lepas) dicatat ke bagian 6 setelah dikerjakan.

## Feedback dan tindak lanjut

- **4.1:** efektif: jarak dalam grup lebih kecil dari antar grup, setiap ukuran icon punya peran, error di bawah label dengan alasan dari sisi user. Catatan: karena placeholder hilang saat mengetik, pesan error perlu membawa sendiri petunjuk formatnya (untuk pekan 6). Belum ditindaklanjuti.
- **4.2:** nilai di `tokens.css` sama dengan bagian 5 dan 6. Tindak lanjut: peserta meminta spacing di luar skala ikut disamakan.
- **4.3:** semua elemen yang bisa diklik minimal 44px di desktop dan HP, fokus terlihat. Catatan: garis error 1px terlalu tipis untuk user yang sulit membedakan merah. Tindak lanjut: peserta meminta garis ditebalkan, sekarang 2px.
- **4.4:** tidak ada nilai lepas tanpa alasan. Catatan untuk pekan 8: token umum (spacing, warna) dan token khusus satu component (misalnya `--mentor-photo-w`, `--tile-img-h`) belum dipisah. Belum ditindaklanjuti.

## Refleksi

_Ditulis peserta._

- **Keputusan tersulit pekan ini dan kenapa:** keputusantersulit adalah menjaga keselarasan untuk dijadikan token, memberikan pertimbangan yang lumayan berat.
- **Satu hal yang akan dilakukan berbeda:** mungkin mencari jarak yang lebih pas sih dan tidak terpaku terhadap design utama
