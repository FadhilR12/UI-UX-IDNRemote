# Pekan 3 · Typography dan warna website

Struktur website sudah ada dari wireframe. Pekan ini tampilannya dibuat: kamu menentukan arahnya, Claude Code membangun dua arah design sebagai website utuh, lalu kamu memilih, memberi feedback, dan memutuskan. Font, warna, gambar, dan icon dicatat setelah kamu melihat dan memilih hasilnya, bukan sebelumnya.

Yang dilatih pekan ini adalah judgment-mu: arah yang kamu tulis, alasanmu memilih, dan cara kamu memberi feedback ke Claude Code. Semua tercatat di laporan.

## 3.1 · Dua arah design *(kamu)*

- **Kenapa:** design yang efektif berangkat dari user dan situasi bisnisnya, bukan dari selera. Dua arah yang berbeda memaksa kamu membandingkan, dan membandingkan adalah cara tercepat melatih taste.
- **Yang kamu lakukan:** tulis dua arah. Setiap arah punya rasa yang dicari, titik berangkat, dan referensi dari library Track Taste-mu (bedah typography dan warna pekan ini). Lalu tulis apa yang perlu dilihat user di section penting, termasuk kotak gambar dari wireframe.
- **Pertanyaan:**
  1. Arah pertama terasa seperti apa, dan berangkat dari mana?
     - **Format:** Arah 1: rasa [tiga kata], titik berangkat [pertanyaan atau asumsi bisnis], referensi [produk, dan bagian yang diambil]
     - **Clue:** titik berangkat bisa berupa pertanyaan ("apa yang membuat orang mau percaya?") atau asumsi yang tidak ada di brief ("kalau ini platform baru"). Asumsi ditandai "(asumsi)" dan tidak boleh bertentangan dengan `data/`.
  2. Arah kedua berbeda di mana?
     - **Format:** Arah 2: rasa [tiga kata], titik berangkat [..], referensi [..]
     - **Clue:** buat benar-benar berbeda, bukan arah pertama dengan warna lain. Titik berangkat yang berbeda biasanya mengubah apa yang naik ke paling atas halaman.
  3. Apa yang harus dilihat user di setiap section penting?
     - **Format:** [halaman › section] → [yang harus terlihat supaya user paham atau percaya], menjawab [M1/M2/M3]
     - **Clue:** mulai dari kotak gambar di wireframe. Kalau kotak itu tidak menjawab apa pun, tulis "dihapus".
- **Masuk ke:** `CLAUDE.md` › bagian **5. Typography dan warna** › Dua arah design.
- **Cukup kalau:** kedua arah berbeda nyata dan setiap arah punya alasan dari user atau bisnis, bukan hanya "biar bagus".

## 3.2 · Ganti mode tampilan ke high fidelity *(Claude Code)*

- **Yang kamu lakukan:** setujui pergantian mode. Claude Code mengganti bagian **3. Mode tampilan** menjadi `high fidelity`.
- **Cukup kalau:** mode sudah berganti.

## 3.3 · Bangun dua arah design *(Claude Code)*

- **Yang kamu lakukan:** ketik `/lanjut`. Claude Code membangun ketiga halaman website dua kali, di `website/arah-1/` dan `website/arah-2/`: font, warna, gambar, icon, dan layout dipilih Claude Code dari arahmu. Susunan section boleh berubah kalau alasannya dari arahmu atau M1–M3. Setiap arah disertai catatan singkat: keputusan utamanya, alasannya, dan perubahan struktur dari wireframe.
- **Cukup kalau:** kedua arah bisa dibuka berdampingan di HP dan desktop, dan kamu sudah melihat keduanya.

## 3.4 · Pilih, lalu iterasi *(kamu, lalu Claude Code)*

- **Kenapa:** memilih dengan alasan, lalu memberi feedback yang tepat, adalah inti taste. Feedback yang efektif menyebut apa yang terlihat salah dan rasa yang diinginkan, lalu membiarkan Claude Code mencari solusinya.
- **Yang kamu lakukan:** bandingkan kedua arah per halaman. Pilih satu (boleh mengambil satu bagian dari arah lain), lalu tulis alasannya dengan prinsip dari materi. Setelah itu beri feedback sampai halamannya terasa pas. Arah yang dipilih dipindah ke `website/`; arah lain tetap disimpan untuk laporan dan review.
- **Template:**
  ```
  Pilihan: arah [1/2], karena [prinsip]; arah lain kurang efektif karena [..]
  Feedback: [yang terlihat salah, misalnya "mentornya terlihat murah", "hero nanggung, gak balance"] → [apa yang berubah]
  ```
- **Pertanyaan pemandu:** di arah mana user paling cepat menemukan aksi utama? Mana yang lebih cocok dengan user di brief, bukan dengan seleramu? Saat sesuatu terasa salah, bisakah kamu menyebut rasanya, atau bertanya "kenapa bagian ini begini?"
- **Masuk ke:** `CLAUDE.md` › bagian **5. Typography dan warna** › Pilihan dan iterasi. Setiap feedback juga tercatat di log.
- **Cukup kalau:** pilihan dijelaskan dengan prinsip (bukan hanya "lebih bagus"), dan setiap feedback menyebut masalah atau rasa yang diinginkan, bukan hanya "ulangi".

## 3.5 · Catat keputusan dan audit *(Claude Code, lalu kamu)*

- **Kenapa:** keputusan yang tertulis bisa dipakai lagi di web app dan dijadikan token di pekan 4. Audit memastikan tampilan benar-benar memakai keputusan itu.
- **Yang kamu lakukan:** Claude Code mencatat font, type scale, palet, gambar, dan icon dari arah yang dipilih, dengan alasan singkat, lalu menghitung berapa ukuran font, warna, dan icon set yang benar-benar terpakai. Periksa alasannya: ganti dengan kata-katamu kalau kurang tepat. Nilai yang tidak punya peran dikembalikan ke scale atau palet.
- **Template:**
  ```
  Audit: [n] ukuran font, [n] warna; di luar scale: [daftar]; icon di luar set: [daftar atau tidak ada]
  ```
- **Masuk ke:** `CLAUDE.md` › bagian **5. Typography dan warna** › Keputusan visual.
- **Cukup kalau:** setiap ukuran dan warna punya peran, hanya ada satu icon set, dan tidak ada kotak placeholder yang tersisa.

## 3.6 · Cek kontras *(kamu)*

- **Kenapa:** teks yang tidak kontras tidak terbaca oleh sebagian user.
- **Yang kamu lakukan:** cek setiap pasangan teks dan latar dengan WebAIM Contrast Checker, perbaiki yang belum lolos. Cek juga teks di atas gambar, dan icon terhadap latarnya (minimal 3:1).
- **Template:**
  ```
  | Teks | Latar | Rasio | Lolos |
  | [hex] | [hex] | [x:1] | ya / tidak, diganti ke [hex] |
  ```
- **Masuk ke:** `CLAUDE.md` › bagian **5. Typography dan warna** › Pasangan warna yang lolos kontras.
- **Cukup kalau:** semua pasangan teks minimal 4.5:1.

## 3.7 · Laporan pekan ini *(kamu dan Claude Code)*

- **Yang kamu lakukan:** `/laporan`, refleksi, commit, push, kirim.
