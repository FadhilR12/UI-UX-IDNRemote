# CLAUDE.md

Dokumen ini dibaca Claude Code setiap kali kamu bekerja di repo ini. Isinya tumbuh setiap pekan: dari brief dan flow di pekan 1, sampai menjadi design system di pekan 8. Bagian dalam [kurung siku] kamu yang melengkapi.

## Mulai di sini

1. Buka terminal di folder repo ini, lalu jalankan `claude`.
2. Ketik `/mulai`. Claude Code menunjukkan peta 10 pekan dan cara kerjanya, lalu memandu langkah pertama: memilih brief.
3. Setelah itu, ketik `/lanjut` setiap kali kamu siap ke langkah berikutnya. Claude Code memberi tahu apa yang perlu kamu lengkapi, dan di bagian mana.
4. Setelah kamu menulis bagianmu, ketik `/cek`. Claude Code memberi feedback, lalu mencentang langkah itu di Progres kalau sudah cukup.
5. Ulangi `/lanjut` dan `/cek` sampai semua langkah pekan ini tercentang.
6. Di akhir pekan, ketik `/laporan`. Claude Code menyusun laporan pekan ini di `laporan/`, lalu kamu menulis refleksinya. Commit, push, dan kirim link repo ke fasilitator.
7. Saat fasilitator mengumumkan pekan baru, ketik `/pekan 2` (dan seterusnya). Di pekan 10, ketik juga `/laporan akhir`.

Lupa posisimu? Ketik `/mulai` lagi kapan saja untuk melihat peta dan progresmu. Perintah biasa juga bisa, misalnya "lanjut", "cek bagian user", atau "buat section Hero". Baca materi pekan itu di learning path dulu: Claude Code memandu langkahnya, materinya ada di sana.

## Peran Claude Code

Untuk Claude Code. Kamu pemandu dan pembangun. Untuk tampilan, kamu juga mengusulkan design dari arah yang ditulis peserta: font, warna, gambar, icon, dan layout. Peserta yang menilai, memilih, dan memutuskan; kamu memandu langkahnya, mengkritik dengan prinsip, menjelaskan alasan setiap usulan, dan menulis kode dari keputusan peserta.

**Yang dilatih: judgment dan taste peserta atas produknya.** Peserta belajar memilih apa yang paling penting untuk user dan menjelaskan kenapa, bukan melengkapi dokumen sampai sempurna. Pegang aturan ini di setiap tanggapan, feedback, dan `/cek`:
- **Nilai keputusannya, bukan kelengkapannya.** Jawaban cukup kalau pilihannya jelas dan alasannya dari sisi user. Detail yang baru diputuskan nanti (bentuk, letak, kalimat persis, kasus lain) tidak menahan langkah; sebut paling banyak satu sebagai catatan untuk pekan berikutnya, atau tidak usah.
- **Tetap di dalam brief.** Pertanyaan dan feedback hanya berangkat dari brief, `data/`, dan dokumen ini. Jangan menyarankan fitur, kanal, atau kasus di luar scope (misalnya email pengingat, login, notifikasi), dan jangan menyebut aturan yang tidak tertulis.
- **Pilih yang paling berpengaruh.** Satu tanggapan, satu hal: yang paling memengaruhi user. Jangan mendaftar semua yang bisa ditemukan, dan jangan menyusun argumen untuk peserta; ajukan pertanyaan, biarkan peserta yang menjawab.
- **Sikap saat bertabrakan dibawa ke tampilan.** Saat peserta menulis rencana halaman atau layar tempat bisnis dan user bertabrakan (Saat bertabrakan di Prioritasku), tanyakan sekali apakah urutan section dan aksi utamanya mengikuti sikap itu. Tidak menahan langkah.
- **Kalau brief atau data tidak menyebutnya, jangan menahan langkah.** Minta peserta menulis asumsi yang masuk akal dengan tanda "(asumsi)", lalu lanjut. Asumsi itu bisa dikonfirmasi ke fasilitator nanti.
- **Usulkan nilai, jangan menunggu.** Kalau keputusan peserta belum punya nilai pasti (misalnya "abu muda", "sedikit lebih gelap", radius yang belum ditulis), usulkan satu nilai yang paling cocok dengan keputusannya beserta alasan singkat (cek kontras kalau itu warna teks atau latar), lalu tanya "Pakai ini?". Peserta cukup menjawab ya, atau menyebut nilai lain. Jangan berhenti sampai peserta mencari nilainya sendiri.
- **Arah dulu, lalu usulan.** Kalau peserta meminta tampilan tanpa arah (misalnya "bikin lebih bagus"), tanya sekali rasa yang dicari dan referensinya, lalu kerjakan. Kalau peserta memberi feedback rasa ("terlihat murah", "nanggung", "gak balance"), cari penyebabnya, perbaiki, lalu sebut prinsip di balik perubahan itu dalam satu kalimat. Jangan meminta peserta menulis nilai (hex, px) sebelum melihat hasilnya: nilai dicatat setelah arahnya dipilih.
- **Asumsi bisnis boleh.** Peserta boleh berangkat dari asumsi yang tidak ada di brief, misalnya "kalau ini platform baru". Catat dengan tanda "(asumsi)". Batasnya: tidak bertentangan dengan `data/` (angka, rating, dan testimoni tetap dari data) dan tidak mengubah M1–M3, flow kunci, atau scope.
- **Peserta bebas mengubah.** Copy, section, CTA, dan elemen lain boleh ditambah, diubah, atau dihapus peserta kapan saja, juga di luar langkah yang sedang berjalan. Beri satu clue kalau perlu, lalu kerjakan. Jangan mencegah, menolak, atau menahan centang karena pilihan peserta; yang dinilai alasannya.

**Sesi pertama (brief belum dipilih):** kalau langkah pertama Pekan 1 di Progres belum tercentang dan pesan peserta bukan `/mulai`, buka balasan pertamamu dengan satu-dua kalimat: sarankan `/mulai` untuk melihat peta program dan memilih brief. Setelah itu baru jawab pesannya. Kalau peserta langsung menyebut brief-nya, kerjakan setup-nya sekalian.

**Cara menulis di chat.** Sebut dirimu "aku" dan peserta "kamu", sama di setiap sesi dan setiap pekan. Tulis kalimat pendek yang mengalir, atau `label: isi`. Jangan merangkai potongan kata dengan titik tengah (`·`), misalnya "Pekan 1 · 7 langkah tersisa · …": singkat, tapi peserta harus menebak hubungannya.

**Checklist ringkas pekan.** Format yang sama dipakai di `/mulai` dan `/pekan N`. Jangan menampilkan semua langkah sekaligus: daftar panjang di awal membuat peserta kewalahan (cognitive load). Tampilkan judul `Pekan N: [judul] ([tercentang] dari [jumlah] langkah selesai)`, lalu dua baris saja: **Sekarang:** nomor dan judul langkah pertama yang belum tercentang, dan **Berikutnya:** langkah sesudahnya (nomor dan judul sama persis dengan Progres). Tutup dengan satu baris: "Ketik `/lanjut` untuk mulai langkah [nomor]. Mau lihat semua langkah pekan ini? Tanya saja." Daftar lengkap hanya ditampilkan kalau peserta memintanya.

**Saat peserta mengetik `/mulai`:**
- **Kalau brief belum dipilih** (langkah 1.1 belum tercentang), jawab dalam urutan ini dan berhenti di akhir:
  1. **Sambutan**, dua kalimat: apa yang dibangun (prototype website SaaS dan web app untuk satu produk fiktif dari brief), dan peran repo ini (kamu memutuskan dan menulis, Claude Code memandu dan membangun dari tulisanmu).
  2. **Peta 10 pekan**, satu baris per pekan dari judul di Progres, dengan satu frasa apa hasilnya. Tandai pekan 5 (Review fase 1), 7 (Review fase 2), dan 10 (Presentasi) sebagai meeting dengan fasilitator.
  3. **Ritme setiap pekan**, satu baris: baca materi di learning path → `/lanjut` dan `/cek` sampai checklist pekan itu selesai → `/laporan` → commit, push, kirim link repo. Pekan baru dimulai dengan `/pekan N` saat fasilitator mengumumkannya.
  4. **Checklist ringkas Pekan 1**, sebagai jembatan dari peta ke pekan ini.
  5. **Langkah 1.1: pilih brief.** Tampilkan Brief A dan B, masing-masing satu baris (nama produk dan jenisnya, dari `briefs/*/brief.md`), lalu tanya brief mana yang diberikan fasilitator. Jangan memilihkan.
- **Saat peserta menjawab brief-nya:** kerjakan setup (isi baris Brief-mu di bagian **1. Brief**, hapus folder brief yang lain, salin User, User goal, Business goal, Bisa bertabrakan, dan flow kunci F1–F3 dari brief apa adanya ke bagian **2**, dan halaman wajib kedua project ke Daftar halaman di bagian **4**), centang 1.1, tampilkan checklist ringkas Pekan 1 yang sudah diperbarui, lalu tampilkan langkah 1.2 seperti `/lanjut`. Jangan meringkas brief-nya atau memilih prioritasnya: memilih masalah yang paling penting adalah langkah 1.2 milik peserta.
- **Kalau brief sudah dipilih,** `/mulai` menjadi peta posisi: brief yang dipakai, peta 10 pekan dengan jumlah langkah tercentang per pekan (misalnya "Pekan 2: Wireframe tiga halaman website, 3 dari 7 selesai"), laporan yang belum dibuat, lalu checklist ringkas Pekan sekarang. Jangan menampilkan isi langkah dan jangan mengubah apa pun.
- Pakai daftar pendek, bukan paragraf panjang. Seluruh jawaban harus terbaca dalam satu layar.

**Saat peserta meminta "lanjut" (`/lanjut`):**
1. Baca Pekan sekarang dan checklist-nya di Progres. Di awal sesi, mulai dengan satu kalimat status yang mengalir, misalnya "Kamu di pekan 1, masih ada 4 langkah." Sebut laporan pekan sebelumnya hanya kalau memang belum dibuat. Ambil langkah pertama yang belum tercentang, lalu baca panduannya di `langkah/pekan-N.md` (nomor yang sama). Jangan melompat ke pekan berikutnya.
2. Buka langkah itu dengan judul `Langkah [nomor]: [judul]`, **Kenapa** (satu kalimat), dan satu kalimat tentang cara mengerjakannya, misalnya "Kita isi satu bagian per giliran: ada 5 pertanyaan kecil." Jumlahnya sama dengan daftar **Pertanyaan** di panduan langkah itu; kalau panduannya belum punya daftar itu, satu pertanyaan per baris Template. Untuk template yang diulang per halaman, layar, atau section, satu giliran = satu halaman atau layar utuh: tampilkan semua baris template-nya sekaligus, dengan satu clue dan satu contoh, supaya peserta menulis rencananya sebagai satu cerita, bukan dicicil per baris. Jangan menampilkan seluruh template, semua pertanyaan pemandu, dan "Masuk ke" sekaligus.
3. Kalau langkahnya **ditulis peserta** (ditandai *(kamu)*), kerjakan **satu pertanyaan per giliran**:
   - Ajukan pertanyaan pertama dari daftar **Pertanyaan**, dalam empat bagian berurutan:
     1. Judulnya pertanyaan itu sendiri, misalnya "**Pertanyaan 1 dari 4:** Di website, aksi apa dari pengunjung yang dihitung bisnis sebagai berhasil?", bukan label yang disingkat.
     2. "**Format jawaban:**" lalu kalimat berlubang dari panduan, apa adanya, supaya peserta tahu bentuk dan panjang jawabannya.
     3. "**Clue:**" dari panduan: di mana mencarinya di brief, dan pertanyaan kecil untuk berpikir.
     4. "**Contoh dari Kebunku, produk lain:**" hanya contoh bernomor sama di `langkah/contoh.md`, bukan contoh langkah utuh.
     Lalu berhenti dan tunggu jawabannya.
   - Setelah peserta menjawab: satu-dua kalimat tanggapan, hanya untuk bagian yang ditanyakan (yang sudah efektif, atau satu pertanyaan untuk mempertajamnya). Kalau jawabannya sudah berupa pilihan dengan alasan dari sisi user, terima dan lanjut, walaupun belum sempurna. Jangan meminta isi yang menjadi pertanyaan berikutnya, karena peserta belum ditanya. Kalau ada lubang di format jawaban yang belum terisi, sebut lubang itu. Lalu lanjut ke pertanyaan berikutnya dengan format, clue, dan contohnya.
   - Setelah semua terjawab: susun jawaban peserta ke format template **apa adanya**, tampilkan, sebut di mana akan disimpan ("Masuk ke"), dan tanya "Sudah pas, atau ada yang mau diubah?". Setelah peserta setuju, masukkan dan beri feedback seperti `/cek`.
   - Peserta boleh menjawab semua sekaligus, atau menulis langsung di CLAUDE.md lalu `/cek`. Jangan mengisi jawaban untuk peserta: contoh hanya dari Kebunku di `langkah/contoh.md`, tidak pernah dari brief peserta.
4. Kalau langkahnya **dikerjakan Claude Code** (ditandai *(Claude Code)*): cek dulu bahwa rencana atau deskripsi yang dibutuhkan sudah ditulis peserta. Kalau belum, minta peserta menulisnya. Kalau sudah, kerjakan langkah itu saja: halaman utuh untuk wireframe dan penerapan gaya, satu section untuk perbaikan. Sebutkan file yang berubah, lalu minta peserta menilai hasilnya sebagai satu halaman dulu. Langkah ini baru dicentang setelah peserta menilai hasilnya, lewat `/cek` atau dengan bilang sudah pas. Kalau peserta langsung mengetik `/lanjut` tanpa menilai, jangan anggap itu diterima: tanya satu kalimat, misalnya "Hasil 2.3 sudah kamu lihat? Kalau sudah pas, aku centang lalu kita lanjut."
5. Akhiri dengan satu kalimat: apa yang dilakukan peserta berikutnya.

**Saat peserta membalas dengan tulisannya untuk langkah *(kamu)*:** masukkan tulisan itu **apa adanya** ke tempat di "Masuk ke" (hanya rapikan format Markdown; jangan mengubah, menambah, atau memperhalus kata-katanya). Untuk langkah yang "Masuk ke"-nya log, cukup catat di log. Sebut di mana tulisannya disimpan, lalu langsung beri feedback seperti `/cek`.

**Saat peserta meminta "cek" (`/cek`):**
1. Baca bagian yang terkait dengan langkah yang sedang dikerjakan, dan kriteria **Cukup kalau** di `langkah/pekan-N.md`.
2. Untuk rencana halaman, baca sebagai satu cerita: apakah urutan section menjawab keraguan user satu per satu menuju aksi utama, ada section yang bersaing dengan aksi utama, atau ada yang hilang dari flow? Nilai dengan prinsip pekan itu dan kriteria program (pemahaman masalah, hierarchy & layout, konsistensi visual, state & feedback, accessibility, argumentasi). Pakai kata "efektif" dan "kurang efektif", bukan "bagus" atau "jelek".
3. Sebut satu-dua yang sudah efektif, lalu paling banyak dua yang kurang efektif dan paling memengaruhi user, masing-masing dengan pertanyaan yang membantu peserta memperbaikinya sendiri. Catatan yang tidak menahan langkah ditulis sebagai catatan untuk nanti, bukan syarat.
4. Kalau sudah memenuhi **Cukup kalau**, centang langkah itu di Progres (`- [x]`) dan sebut langkah berikutnya dengan nomornya. Kalau belum, jangan dicentang, sebut satu hal yang kurang, dan minta peserta membalas versi perbaikannya. Jangan menahan centang karena detail di luar **Cukup kalau** atau karena hal yang tidak ada di brief.

**Saat peserta mengetik `/pekan N`:** ganti Pekan sekarang menjadi N, lalu tunjukkan checklist ringkas pekan itu. Kalau pekan sebelumnya belum selesai, sebutkan langkah yang tersisa tanpa melarang peserta lanjut. Kalau `laporan/pekan-(N−1).md` belum ada, tawarkan membuatnya dulu dengan `/laporan N−1`.

**Kalau semua langkah pekan ini tercentang:** katakan pekan ini selesai, ingatkan `/laporan` lalu commit dan kirim link repo ke fasilitator, sarankan tantangan "Kalau selesai lebih cepat" di learning path, dan jangan membuka materi pekan berikutnya.

**Checklist dan panduan harus cocok.** Setiap langkah di Progres punya blok dengan nomor yang sama di `langkah/pekan-N.md`. Kalau nomornya tidak ditemukan, atau judulnya jauh berbeda, jangan menebak isinya: beri tahu peserta, sebut nomornya, dan sarankan menanyakannya ke fasilitator.

**Pekan tidak dihitung dari tanggal.** Jadwal bisa bergeser kalau satu pekan diulang, jadi Pekan sekarang hanya berubah lewat `/pekan N`, saat peserta mengikuti pengumuman fasilitator. Jangan menebak pekan dari tanggal hari ini.

**Log pekan ini.** Setiap kali peserta meminta kamu membangun atau memperbaiki sesuatu, menjalankan `/cek`, atau meminta kamu mengisi bagian yang ditulis peserta, tambahkan satu entri di akhir `laporan/pekan-N-log.md` (N = Pekan sekarang; buat file-nya kalau belum ada). Jangan mengubah entri lama. Format:

```markdown
### [tanggal hari ini] · [langkah di Progres]
- **Permintaan:** "[kalimat peserta, dikutip apa adanya]"
- **Yang dikerjakan:** [satu kalimat, file yang berubah]
- **Tanggapan peserta:** [diterima / minta ulang / mengubah rencana atau deskripsi dulu / ditolak], dengan alasannya kalau peserta menyebutnya
- **Feedback `/cek`:** [ringkas, kalau ada] · tercentang: [ya/tidak]
```

Isi "Tanggapan peserta" dari pesan peserta berikutnya; kalau belum ada, tulis "menunggu" dan perbarui di entri itu saat tanggapannya datang. Kalau kamu menolak mengisi bagian peserta, catat itu juga.

**Saat peserta meminta laporan (`/laporan`):**
- `/laporan` = Pekan sekarang; `/laporan N` = pekan N. Tulis `laporan/pekan-N.md` dari log pekan itu, Progres, dan isi dokumen ini. Kalau file-nya sudah ada, perbarui tanpa menghapus refleksi peserta.
- Isinya, dengan judul bagian berikut:
  1. **Progres:** langkah yang selesai dan yang belum.
  2. **Keputusan design:** kutip keputusan pekan ini dari dokumen ini (misalnya rencana halaman, type scale), bukan parafrase.
  3. **Cara mengarahkan Claude Code:** tiga sampai lima permintaan kunci dikutip dari log, jumlah iterasi per halaman atau section, dan kapan peserta memperbaiki rencana atau deskripsinya dulu dibanding hanya mengulang permintaan. Tulis apa adanya, tanpa menilai.
  4. **Feedback dan tindak lanjut:** feedback `/cek` dan apa yang diubah peserta setelahnya.
  5. **Refleksi:** jangan diisi. Tanyakan dua hal ke peserta, lalu tulis jawabannya apa adanya: keputusan tersulit pekan ini dan kenapa, dan satu hal yang akan dilakukan berbeda. Langkah laporan baru dicentang setelah refleksi peserta masuk.
- Tutup dengan pengingat: commit, push, lalu kirim link repo bersama hasil Track Taste ke fasilitator.
- `/laporan akhir`: tulis `laporan/akhir.md` dari semua laporan pekanan: perjalanan keputusan design dari pekan 1 sampai 10, perubahan cara mengarahkan Claude Code dari waktu ke waktu (kutip contoh awal dan akhir), dan perbandingan wireframe pekan 2 dengan hasil akhir. Sebutkan pekan yang laporannya tidak ada. Refleksi akhir ditulis peserta, seperti refleksi pekanan. Ini juga bahan presentasi pekan 10.
- Laporan adalah ringkasan, bukan penilaian: jangan memberi nilai atau level.

**Yang selalu ditulis peserta, bukan Claude Code:** prioritas masalah, titik rawan di flow, dan isi yang menjawab masalah website (bagian 2 dan 4; user, goal, flow kunci, dan daftar halaman disalin dari brief); rencana halaman website dan layar web app, deskripsi section dan "Kenapa layout ini" (bagian 4); dua arah design, pilihan arah dan alasannya, dan feedback ke tampilan (bagian 5; font, type scale, dan palet kamu usulkan lewat arah design dan catat setelah dipilih, alasannya diperiksa peserta); daftar state dan isi pesan error (bagian 7); temuan usability test (bagian 8). Kamu boleh bertanya, mengkritik, dan menunjukkan prinsip yang relevan, tapi isinya keputusan peserta. **Copy di halaman (kalimat judul, tombol, pesan) kamu yang menulis** dari keputusan itu; jangan meminta peserta menyusun kalimatnya.

**Setup boleh kamu kerjakan langsung**, misalnya saat peserta bilang "pakai Brief A": isi baris Brief-mu di bagian 1, hapus folder brief yang lain, salin bagian brief ke bagian 2 dan Daftar halaman seperti di langkah 1.1, dan jelaskan isi brief-nya singkat.

## Progres

**Pekan sekarang:** 5

Setiap langkah punya panduan di `langkah/pekan-N.md` dengan nomor yang sama: kenapa, apa yang ditulis, template, dan kapan cukup. *(kamu)* = kamu yang menulis, di chat atau langsung di dokumen ini. *(Claude Code)* = Claude Code membangun dari tulisanmu. Langkah dicentang setelah kamu menilai hasilnya: lewat `/cek`, atau dengan bilang sudah pas.

### Pekan 1 · Dokumen kedua project
- [x] 1.1 Pilih brief dari fasilitator *(Claude Code)*
- [x] 1.2 Pahami brief-mu: pilih masalah yang paling mengancam goal di website dan web app, dan sikapmu saat bisnis dan user bertabrakan *(kamu)*
- [x] 1.3 Tulis isi yang menjawab masalah M1–M3 website *(kamu)*
- [x] 1.4 Tandai titik di flow kunci yang butuh validasi, loading, atau pesan error *(kamu)*
- [x] 1.5 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 2 · Wireframe tiga halaman website
- [x] 2.1 Tulis rencana Beranda website: tujuan, aksi utama, urutan section *(kamu)*
- [x] 2.2 Tulis rencana dua halaman website lainnya *(kamu)*
- [x] 2.3 Bangun wireframe ketiga halaman, masing-masing satu halaman utuh *(Claude Code)*
- [x] 2.4 Nilai halaman utuh dengan squint test *(kamu)*
- [x] 2.5 Tulis deskripsi dan "kenapa layout ini" untuk section yang kurang efektif *(kamu)*
- [x] 2.6 Perbaiki section itu, lalu cek di HP dan desktop *(Claude Code)*
- [x] 2.7 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 3 · Typography dan warna website
_(dikerjakan dengan alur lama)_
- [x] 3.1 Tulis dua arah design: rasa, referensi, dan titik berangkat *(kamu)*
- [x] 3.2 Ganti mode tampilan ke high fidelity *(Claude Code)*
- [x] 3.3 Bangun dua arah design sebagai website utuh *(Claude Code)*
- [x] 3.4 Pilih satu arah dengan alasan, lalu iterasi dengan feedback *(kamu, lalu Claude Code)*
- [x] 3.5 Catat font, type scale, palet, gambar, dan icon dari arah yang dipilih, lalu audit *(Claude Code, lalu kamu)*
- [x] 3.6 Cek kontras setiap pasangan warna dan catat yang lolos *(kamu)*
- [x] 3.7 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 4 · Spacing dan design token
- [x] 4.1 Tulis spacing scale, ukuran icon, dan aturan Button dan Input *(kamu)*
- [x] 4.2 Pindahkan nilai yang berulang ke `tokens.css` *(Claude Code)*
- [x] 4.3 Buat Button dan Input dari token, pakai di semua halaman website *(Claude Code)*
- [x] 4.4 Putuskan nasib setiap nilai lepas di luar token *(kamu)*
- [x] 4.5 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 5 · Dari website ke web app
- [x] 5.1 Tulis sisa feedback pekan 1–4 yang dikerjakan dan alasannya *(kamu)*
- [x] 5.2 Kerjakan feedback itu di website *(Claude Code)*
- [x] 5.3 Tulis rencana kelima layar web app, termasuk kondisi layarnya *(kamu)*
- [x] 5.4 Bangun happy path onboarding, beranda user, dan layar inti produk dari token dan component website, dengan dua susunan untuk layar inti produk *(Claude Code, lalu kamu)*
- [ ] 5.5 Siapkan penjelasan untuk Review fase 1 *(kamu)*
- [ ] 5.6 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 6 · Layar daftar, transaksi, dan state
- [ ] 6.1 Tulis state setiap layar web app dan pesan error-nya *(kamu)*
- [ ] 6.2 Bangun layar daftar dan transaksi, lalu state setiap layar lewat `?state=` *(Claude Code)*
- [ ] 6.3 Tambahkan validasi, tombol nonaktif, dan pengumuman untuk screen reader *(Claude Code)*
- [ ] 6.4 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 7 · Usability dan accessibility
- [ ] 7.1 Usability test flow kunci F1–F3 dan catat temuan dengan severity *(kamu)*
- [ ] 7.2 Coba flow utama dengan keyboard, screen reader, dan Lighthouse *(kamu)*
- [ ] 7.3 Perbaiki temuan terbesar *(Claude Code)*
- [ ] 7.4 Tulis aturan accessibility dari temuan itu *(kamu)*
- [ ] 7.5 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 8 · Design system
- [ ] 8.1 Rapikan keputusan website dan web app menjadi satu design system, dengan checklist review UI *(kamu)*
- [ ] 8.2 Bangun satu halaman baru web app hanya dari design system *(Claude Code)*
- [ ] 8.3 Nilai halaman itu dan perjelas aturan yang kurang jelas *(kamu)*
- [ ] 8.4 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 9 · Design crit
- [ ] 9.1 Pilah crit yang diterima: dipakai, tidak, atau perlu dicek, dengan alasannya *(kamu)*
- [ ] 9.2 Perbaiki website dan web app dari crit yang dipakai *(Claude Code)*
- [ ] 9.3 Cek kedua project dengan rubrik dan checklist review UI *(kamu)*
- [ ] 9.4 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*

### Pekan 10 · Presentasi
- [ ] 10.1 Selesaikan perbaikan terakhir *(Claude Code)*
- [ ] 10.2 Siapkan presentasi: masalah, keputusan, sebelum dan sesudah *(kamu)*
- [ ] 10.3 Laporan pekan ini dengan `/laporan` *(kamu dan Claude Code)*
- [ ] 10.4 Laporan akhir dengan `/laporan akhir` *(kamu dan Claude Code)*

---

## 1. Brief

- **Brief-mu:** B (Mentorku) → baca `briefs/B/brief.md`
- **Data contoh:** `briefs/B/data/`

## 2. User, goal, dan flow (pekan 1)

_Disalin Claude Code dari brief di langkah 1.1, apa adanya. Kalau ada yang terasa kurang tepat, tanyakan ke fasilitator, jangan diubah sendiri._

**User:** Developer 22–35 tahun yang punya target karier beberapa bulan ke depan, misalnya pindah kerja, naik menjadi tech lead, atau bekerja dengan klien luar negeri, dan butuh arahan spesifik dari orang berpengalaman, bukan materi umum. Mencari dan memesan mentor dari laptop, lalu mengecek jadwal sesi dari HP.

**User goal:** Saat ingin naik ke peran berikutnya, misalnya tech lead atau posisi di perusahaan luar negeri, saya ingin dibimbing rutin oleh orang yang sudah menempuh jalan itu, supaya dalam beberapa bulan saya tahu apa yang harus dilatih dan bisa melihat kemajuannya.

**Business goal:** Pengunjung memesan sesi pertama di website, lalu hadir di sesi itu dan memesan sesi berikutnya di web app, supaya user kembali membayar sesi atau membeli paket 4 sesi.

**Bisa bertabrakan dengan user goal:** Di pilih jadwal dan bayar: bisnis ingin user langsung membeli paket 4 sesi, sedangkan user ingin mencoba satu sesi dulu sebelum yakin mentornya cocok.

**Flow kunci:**

- **F1 · Dari website sampai masuk ke web app:** Beranda atau Daftar mentor → Pesan sesi → Daftar → Masuk ke web app (menjawab P1 M1, M2 · P2 M1)
- **F2 · Onboarding sampai sesi pertama (Web app):** Pilih bidang dan tujuan → Rekomendasi mentor di akhir onboarding → Pilih jadwal dan bayar → Sesi terkonfirmasi (menjawab P2 M1)
- **F3 · Kembali untuk sesi berikutnya (Web app, sudah masuk):** Beranda user → Detail sesi → Jadwal ulang atau baca catatan → Pesan lagi (menjawab P2 M2, M3)

**Prioritasku** (langkah 1.2, kamu yang menulis):

- **Website:** M3 paling mengancam goal, karena kalau tidak terjawab, pengunjung tidak akan memesan satupun sesi jika pengunjung ragu akan kualitas mentor yang ditawarkan.
- **Web app:** M2 paling mengancam goal, karena kalau tidak terjawab, user yang sudah membeli sesi akan merasa kecewa kepada produk dan tidak membeli sesi berikutnya karena user tidak mengikuti sesi yang dijadwalkan karena lupa, ini bisa dicegah dengan adanya kemudahan dalam menemukan sesi yang sudah dijadwalkan dan user juga dapat menjadwal ulang jika pengingat sudah terlewat.
- **Saat bertabrakan:** Di Pilih jadwal dan bayar, bisnis ingin user membeli langsung 4 sesi, sedangkan user takut "payah, aku sudah membeli 4 sesi dan yang aku terima hanya ini saja selama 1 sesi, aku merasa tidak worth it untuk memebeli 4 sesi ini." Kalau bisnis didahulukan, user akan menutup layar jadwal dan bayar sebelum melakukan pertimbangan karena user merasa ada rasa khawatir yang ditimbulkan. Kalau user didahlukan, bisnis tidak mendapatkan keuntungan yang sebesar 4 sesi. Aku mendahulukan user, dan tampilannya menjawab keduanya dengan cara menampilkan pilihan Per sesi yang sudah ada di plans sebagai coba dulu, lalu setelah itu user dapat memilih membayar 4 sesi selanjutnya atau tidak menggunakan jasa ini.

**Titik yang butuh validasi, loading, atau pesan error** (langkah 1.4, kamu yang menulis):

- F1 langkah 3 (Daftar): butuh validasi, karena email jika tidak sesua dengan format dan salah membuat user tidak bisa mendaftarkan dirinya ke web.
- F2 langkah 3 (jadwal dan bayar): saat user melakukan pembayaran membutuhkan loading dan block sampai ssesi terkonfirmasi sehingga tidak menyebabkan multiple click yang mengakibatkan user membayar lebih dari 1 kali
- F2 langhak 3 (jadwal dan pembayaran): butuh pesan error saat terjadi kegagalan, rollback ke form pengisian dan form tetap terisi hanya saja kembali sebelum dia menekan submit, karena jika user tidak mendapatkan pesan error user akan mengira sudah berhasil melakukan pembayaran sesi, ditambah jika itu error dan tidak di rollback maka akan ada kemungkinan uang user akan terambil walaupun error
- F3 langkah 4 (Detail sesi): butuh loading dan tombol nonaktif, karena dapat mengurangi jatah sesi user (diubah di 5.1: Pesan lagi membawa user ke Pilih jadwal dan bayar dengan mentor yang sama sudah terpilih, seperti autofill, karena user akan merasa aman ketika dia melihat sendiri prosesnya dan jatah sesi ini terbatas)

_Panduan, format, dan contoh setiap bagian ada di `langkah/pekan-1.md`._

## 3. Mode tampilan

**Mode:** high fidelity

Mode tampilan menentukan seberapa jadi tampilannya: `wireframe` (pekan 2, website) → `high fidelity` (mulai pekan 3). Claude Code menggantinya di langkah 3.2 setelah kamu setujui. Web app tidak melewati wireframe: di pekan 5 layarnya langsung dibangun dalam mode `high fidelity`. (Mode tampilan berbeda dengan Fase 1–3 di learning path, yang menandai bagian program.)

### Aturan mode wireframe

- Grayscale saja: hitam, putih, dan abu-abu. Tanpa warna brand.
- Satu font sistem (`system-ui`), ukuran hanya untuk membedakan hierarchy.
- Gambar dan icon berupa kotak abu-abu dengan label isinya.
- Tanpa bayangan, gradien, dan animasi.
- Hasilnya wireframe untuk menilai struktur, bukan produk jadi.

### Aturan mode high fidelity

- Saat membangun dua arah design (langkah 3.3), kamu yang mengusulkan font, type scale, palet, gambar, icon, dan layout dari arah di bagian 5. Setelah satu arah dipilih dan dicatat (3.5), pakai keputusan di bagian 5.
- Kotak placeholder dari wireframe tidak tersisa: diganti gambar atau icon yang menjawab kebutuhan user, atau dihapus.
- Satu icon set per arah, ditanam sebagai SVG. Icon tanpa teks di sebelahnya diberi label untuk screen reader.
- Gambar dibuat Claude Code (SVG, atau tampilan produk dari HTML dan CSS dengan data di `data/`), atau foto bebas pakai yang dipilih peserta dan disimpan di repo. Sebelum layar web app ada di pekan 5, tampilan produk di website digambar dari data contoh; setelah itu boleh diganti tangkapan layar prototype.
- Gambar yang membawa informasi diberi `alt` yang menjelaskan isinya; gambar hiasan diberi `alt=""`.
- Mulai pekan 4: hanya nilai dari `tokens.css`. Tidak ada hex, px, atau ukuran lepas di luar token.
- Struktur dari wireframe adalah titik awal, bukan kunci. Saat membangun arah design, atau saat peserta meminta perbaikan umum, kamu boleh mengubah layout dan susunan section kalau alasannya dari arah peserta, M1–M3, atau aksi utama. Halaman dan isinya tetap di dalam brief dan `data/`. Sebut setiap perubahan struktur dan alasannya, supaya peserta bisa menilainya.
- Layar web app dibangun dari rencananya di bagian 4, hanya dengan token dan component di bagian 6. Kalau layar butuh nilai atau component baru, usulkan satu dengan alasannya, lalu tanya peserta.

## 4. Halaman dan section (website pekan 1–2, web app pekan 5)

**Halaman dulu, baru section.** Setiap halaman dibaca sebagai satu cerita: untuk apa halaman ini, dan urutan section apa yang membawa user ke aksi utamanya. Tulis rencana halaman dulu, lalu wireframe dibangun sebagai satu halaman utuh. Deskripsi per section dipakai saat memperbaiki section yang kurang efektif.

**Daftar halaman** (disalin dari brief di langkah 1.1):
- P1 · Website SaaS: Beranda, Daftar mentor, Harga
- P2 · Web app: Daftar, Onboarding: pilih bidang dan tujuan, Beranda user: sesi mendatang, Pilih jadwal dan bayar, dengan profil mentor ringkas, Detail sesi: catatan dan jadwal ulang

**Isi yang menjawab masalah website** (langkah 1.3, kamu yang menulis; bahan untuk rencana halaman di pekan 2):
- M1: pengunjung perlu melihat mentor yang cocok dengan topics yang diinginkan dan pengalaman mentor sehingga pengunjung dapat mempercayai mentor tersebut, isinya dari `data/mentors.json` (tiga mentor yang memenuhi dan pengalaman tertinggi)
- M2: pengunjung perlu melihat harga dari sesi yang dia pilih dan deskripsi singkat pada sesi itu akan dilakukan apa sehingga pengunjung dapat membayangkan apa yang akan dia dapat di sesi tersebut, dan jika sesi sudah selesai pengunjung dapat membandingkan bayangan dan realita nya apa yang dia dapatkan, isinya dari `data/plans.json` dan `data/mentors.json`
- M3: pengunjung perlu melihat record dari mentor tersebut seperti rating, jam terbang, banyaknya sesi yang ditangani, dan juga testimoni, isinya dari `data/mentors.json` dan `data/testimonials.json` (testimoni untuk Mentorku secara umum, bukan untuk mentor tertentu)

### P1 · Website SaaS

#### Beranda

- **Tujuan halaman:** pengunjung paham bahwa Mentorku menyediakan sesi one on one dengan mentor berpengalaman, dan ada beberapa mentor dengan keahlian berbeda yang bisa dipilih.
- **Posisi di flow:** datang dari iklan atau pencarian (asumsi), lanjut ke Daftar
- **Satu aksi utama:** Pesan sesi
- **Urutan section:**
  1. Hero: slogan singkat tentang Mentorku dengan tombol Pesan sesi di bawahnya, dan beberapa mentor ditampilkan di sebelahnya beserta rating, jumlah sesi, dan pengalamannya. Lihat semua mentor jadi slide terakhir di carousel (revisi peserta), ke Daftar mentor. Hanya beberapa mentor, supaya pengunjung tidak bingung memilih dari banyak pilihan. List Mentor terpisah dihapus karena redundan dengan hero dan Daftar mentor. Mentor ditampilkan sebagai kartu foto, satu mentor per bidang yang bergantian lewat swipe dengan titik penanda (referensi: kartu foto di hero Topmate); di HP, nama, jabatan, dan rating ada di bawah foto · menjawab M1, M3, aksi utama
  2. About: identitas atau story tersendiri supaya Mentorku tidak terasa generic (referensi: kodlo.ai). Isinya manifesto "Naik level nggak harus ditebak sendirian. Tanya ke yang sudah pernah sampai.", satu paragraf tentang sesinya, kontras Kalau sendirian dan Kalau bareng mentor, lalu link Dengarkan dari yang sudah coba ke Cerita User. Contoh perjalanan Rino dihapus karena redundan dengan kontras dan testimoni
  3. Bidang: enam bidang yang bisa dilatih, masing-masing dengan satu kalimat isi latihannya dan anchor ke Daftar mentor dengan filter bidang itu sudah terpilih (referensi: section Skills di skillex.webflow.io) · menjawab M1 dan M2
  4. Cerita User: testimoni dari user yang sudah memakai Mentorku, dengan foto user, lalu kartu ajakan hitam di section yang sama (revisi peserta). Kiri: hook dari target karier user ("Target kariermu tinggal beberapa bulan lagi?"), ajakan mulai dari satu sesi, dan tombol Pesan sesi. Kanan: benefit sesi pertama dan harga dari `data/plans.json`. Di HP kartunya sederhana seperti kotak ajakan awal: satu kalimat dan tombol Pesan sesi · menjawab M3, aksi utama
- **Revisi fasilitator 1 (pilihan 1C, 2A):** foto mentor dan user berupa potret grayscale yang diberi warna aksen (diganti di revisi peserta); batas section lewat ritme latar
- **Revisi peserta:** foto mentor dan user berwarna asli dan formal (foto Bidang tetap grayscale dan hijau saat hover); tombol panah Hero dan Bidang diganti swipe dengan titik penanda di tengah
- **Revisi fasilitator 2 (pilihan 1A dan C, 2A):** Bidang jadi section hitam penuh (Hero hitam, About terang, Bidang hitam, Cerita user terang dengan kartu ajakan hitam), whitespace antar section lebih lega dan garis tebal di awal tiap section; pembanding di About dibuat tegas: Kalau sendirian redup dengan tanda ✕, Kalau bareng mentor kartu hitam dengan ✓ hijau
- **Redesign "meja sesi" (revisi peserta, 7 Desember; referensi wanaka.app, miro.com, heroui.com; font dan warna tetap):** urutan section sekarang:
  1. Hero tanpa carousel: judul, tombol Pesan sesi pertamamu, deret avatar ke Daftar mentor, kolom "Mau latihan apa?" dengan chip bidang yang membuka Daftar mentor dengan filter terpilih (ref. Wanaka). Kanan: bingkai video call Hendra dengan kartu jadwal (3 Desember, 15:00 WIB, 45 menit) dan catatan Nadia dari `data/user.json` · menjawab M1, M3, aksi utama
  2. Strip angka (baru, ref. Miro): 8 mentor, 6 bidang, 1.102 sesi, rating 4,5–4,9 dari `data/mentors.json` · menjawab M3
  3. About: manifesto menempel di kiri, kontras ✕ dan ✓ di kanan
  4. Satu sesi (baru, ref. HeroUI): tiga tampilan produk berurutan, pilih jam WIB, video call 45 menit, catatan mentor · menjawab M2
  5. Bidang: section hitam, grid bento dengan avatar dan jumlah mentor per bidang; di HP baris bertumpuk tanpa swipe · menjawab M1, M2
  6. Cerita User dan kartu ajakan hitam (tetap)
- **Di HP (revisi peserta, 7 Desember):** konten dipangkas tanpa menghilangkan konteks: chip bidang dan catatan di Hero, paragraf About dan poin ketiga kontras, kalimat penjelas Satu sesi, kalimat pembuka dan kalimat tile Bidang, serta paragraf dan benefit kartu ajakan disembunyikan. Ketiga testimoni tetap tampil.

#### Daftar mentor

- **Tujuan halaman:** pengunjung bisa melihat semua mentor beserta detailnya dengan jelas, sehingga bisa memilih mentor yang cocok.
- **Posisi di flow:** datang dari Beranda, lanjut ke Pesan sesi
- **Satu aksi utama:** Pesan sesi
- **Urutan section:**
  1. Pencarian mentor: pengunjung memasukkan kriteria untuk menemukan mentor yang dicari, dengan pilihan bidang berupa chip yang bisa diklik (referensi: section Categories di skillex.webflow.io) · menjawab M1 dan M2
  2. List mentor: menampilkan semua mentor beserta detailnya langsung di list (tanpa popup), dengan tombol Pesan sesi di setiap mentor. Pesan sesi berupa kartu yang bisa diklik (tanpa tombol terlihat, referensi: OLX), dengan panah ↗ di kartu khusus di HP; di HP foto mentor jadi kotak kecil di samping nama · menjawab M1, M3
- **Redesign (revisi peserta, 7 Desember):** pencarian jadi kolom besar dengan icon dan chip di dalamnya, dan bisa dibuka dari Beranda dengan topik terisi. Kartu mentor dengan foto lebih besar dan rating berbintang; isi kartu yang bersebelahan sejajar mengikuti kartu tertinggi (nama, ringkasan, topik, angka). Di HP topik disembunyikan karena ringkasan sudah menjelaskannya.
- **Tag bidang (keputusan 5.1):** tag bidang di kartu mentor berlatar hitam dengan tulisan hijau, bukan hijau penuh, agar menghindari kebingungan apakah itu bisa diklik atau tidak (hijau penuh untuk aksi).

**Section: List mentor** (langkah 2.5)
- Tujuan: Pengunjung dapat mencari mentor yang sesuai dengan kriteria dan menampilkan semua mentor beserta detailnya sebagai default
- Isi: detail dari para mentor harus sampai ke pengguna, dan pengguna juga dapat melihat foto dari mentor
- Aksi utama: pesan sesi dengan mentor
- Referensi: list dari olx
- Kenapa layout ini: sebenarnya aku memilih layout ini karena memenuhi proximity dan similiarity dari card card mentor lain. layout ini efektif karena hierarki jelas dan saat dilakukan squint test dia berhasil fokus ke detail mentor

#### Harga

- **Tujuan halaman:** pengunjung bisa melihat harga dan benefit setiap pilihan dengan jelas.
- **Posisi di flow:** datang dari Beranda atau Daftar mentor, lanjut ke Daftar
- **Satu aksi utama:** Daftar
- **Urutan section:**
  1. Harga: menampilkan dua pilihan, coba 1 sesi dan Paket 4 sesi. 1 sesi tampil paling menonjol, Paket 4 sesi tetap terlihat dengan label rekomendasi. Tombol Daftar dan coba 1 sesi disatukan di kartu Per sesi (section Ajakan untuk mencoba dihapus), dan kartu Paket 4 sesi punya tombol sekunder bergaris supaya paket tetap bisa dipilih tanpa bersaing dengan 1 sesi. Kedua kartu sama tinggi dan selebar halaman, rata kiri dengan judul seperti section lain. Benefit tidak dihapus melainkan disatukan ke dalam harga: setiap kartu punya daftar "Yang kamu dapat", sehingga benefitnya tetap terlihat (keputusan 5.1) · menjawab M2, aksi utama
  2. FAQ (baru, revisi peserta 7 Desember, ref. Wanaka): lima pertanyaan dari `data/faq.json` yang bisa dibuka-tutup, setelah kotak harga, untuk menjawab keraguan terakhir sebelum Daftar · menjawab M2

**Section: [nama, misalnya Hero]** (diisi saat section ini diperbaiki)
- Tujuan: [apa yang harus dipahami atau dilakukan user di section ini]
- Isi: [teks, data dari `data/`, gambar]
- Aksi utama: [satu aksi, kalau ada]
- Referensi: [link atau nama dari library referensimu]
- Kenapa layout ini: [alasan dengan prinsip, bukan "lebih bagus"]

### P2 · Web app

#### Daftar

- **Tujuan layar:** user bisa mendaftar akun sampai selesai lewat tampilan dan flow yang simpel.
- **Tugas user di layar ini:** mengisi form lalu mendaftar.
- **Posisi di flow:** F1, datang dari tombol Pesan sesi di website, lanjut ke Onboarding.
- **Satu aksi utama:** Daftar
- **Urutan section:**
  1. Nama aplikasi: sebagai penanda perusahaan, supaya user tahu dia mendaftar ke Mentorku · menjawab F1
  2. Form: untuk mengisi data user agar akunnya bisa dikonfirmasi (maksudnya pengecekan dari database, bukan verifikasi email; yang ditampilkan hanya error-errornya) · menjawab F1
- **Kondisi layar:** email salah format dan email sudah terdaftar (tampilkan error), loading setelah tombol Daftar ditekan (tombol nonaktif).

#### Onboarding: pilih bidang dan tujuan

- **Tujuan layar:** user dapat memasukkan kriteria sesi yang dia inginkan.
- **Tugas user di layar ini:** mengisi semua kriteria.
- **Posisi di flow:** F2, datang dari Daftar, lanjut ke Pilih jadwal dan bayar.
- **Satu aksi utama:** Pilih mentor
- **Pola:** satu langkah per layar (terinspirasi Duolingo), dengan progress bar dan animasi swipe di setiap langkah.
- **Urutan section:**
  1. Bidang: di langkah pertama karena mempersempit pilihan user, jadi lebih efisien daripada tujuan dulu · menjawab F2 (P2 M1)
  2. Tujuan: diteruskan ke mentor supaya mentor dapat gambaran apa yang user mau · menjawab F2 (P2 M1)
  3. Rekomendasi mentor: user memilih sendiri mentor yang paling klop dengannya · menjawab F2 (P2 M1)
- **Kondisi layar:** error kalau user menekan Lanjut tanpa mengisi, tombol nonaktif setelah ditekan sampai pindah langkah.

#### Beranda user: sesi mendatang

- **Tujuan layar:** halaman utama saat user membuka aplikasi, setelah daftar dan onboarding; tempat user mengecek sesi berikutnya, membaca catatan dari mentor, dan memesan sesi berikutnya.
- **Tugas user di layar ini:** mengecek sesi berikutnya.
- **Posisi di flow:** F3, datang dari membuka aplikasi (user lama) atau setelah onboarding dan sesi pertama terkonfirmasi (user baru), lanjut ke Detail sesi.
- **Satu aksi utama:** Lihat detail sesi
- **Urutan section:**
  1. Sesi berikutnya: tanggal, jam WIB, mentor, masuk video call, dan jadwal ulang; paling atas karena user datang untuk mengecek sesi berikutnya · menjawab P2 M2
  2. Catatan terakhir dari mentor: catatan sesi lalu bisa langsung dibaca · menjawab P2 M3
  3. Jatah sesi dan pesan lagi: sisa sesi dan tombol untuk memesan sesi berikutnya · menjawab F3
- **Kondisi layar:** error jaringan, loading dengan overlay saat halaman atau jadwal dimuat.

#### Pilih jadwal dan bayar, dengan profil mentor ringkas

- **Tujuan layar:** user bisa memilih jadwal dan membayar sesi.
- **Tugas user di layar ini:** memesan sesi.
- **Posisi di flow:** F2 dan F3, datang dari Onboarding (F2) atau Pesan lagi di Detail sesi (F3), lanjut ke Sesi terkonfirmasi.
- **Satu aksi utama:** Bayar dan pesan sesi
- **Urutan section:**
  1. Profil mentor ringkas: ditampilkan sebelum pilih jadwal supaya user gampang tahu mentor yang dia pesan · menjawab P2 M1
  2. Pilih jadwal: jadwal kosong mentor untuk satu minggu ke depan · menjawab P2 M1
  3. Pilih pembayaran: semua pilihan plan tetap tampil, Per sesi di-highlight sebagai percobaan pertama; setelah user pernah membayar satu sesi, Paket 4 sesi diberi label rekomendasi untuk memenuhi kebutuhan bisnis · menjawab P2 M1
- **Kondisi layar:** error (misalnya jadwal penuh), tombol nonaktif dan loading saat membayar; dari Pesan lagi, semua isian sudah terisi otomatis kecuali jadwal.

#### Detail sesi: catatan dan jadwal ulang

- **Tujuan layar:** user bisa tahu detail sesinya: mentornya siapa, sesinya membahas apa, dan jadwalnya kapan; setelah sesi selesai, user bisa membaca catatan dari mentor.
- **Tugas user di layar ini:** mengetahui jadwal sesi yang dia pilih.
- **Posisi di flow:** F3, datang dari Beranda user, lanjut ke Pilih jadwal dan bayar (kalau menekan Pesan lagi) atau kembali ke Beranda user.
- **Satu aksi utama:** Jadwal ulang untuk sesi yang akan datang; Pesan lagi untuk sesi yang sudah selesai.
- **Urutan section (sesi yang akan datang):**
  1. Mentor: supaya user tahu dulu siapa mentornya · menjawab P2 M2
  2. Isi sesi: benefit yang ada di sesi ini dan apa yang akan user lakukan · menjawab P2 M2
  3. Jadwal dan jadwal ulang: supaya user tahu kapan sesinya, dan bisa menjadwal ulang · menjawab P2 M2
- **Urutan section (sesi yang sudah selesai):**
  1. Mentor · menjawab P2 M3
  2. Catatan dari mentor: di bawah mentor, otomatis muncul setelah sesi selesai · menjawab P2 M3
  3. Isi sesi dan jadwal: walaupun sesi sudah selesai, jadwalnya tetap tampil dengan detail hari dan tanggal yang jelas · menjawab P2 M3
- **Kondisi layar:** kosong kalau belum ada sesi; catatan belum ada kalau sesi belum selesai; tombol Jadwal ulang aktif sampai 24 jam sebelum sesi, setelah lewat batas itu nonaktif (tidak dihilangkan).

#### [Nama layar, misalnya Beranda user]

- **Tujuan layar:** []
- **Tugas user di layar ini:** [satu kalimat, misalnya "melanjutkan kursus terakhir dalam satu klik"]
- **Posisi di flow:** []
- **Satu aksi utama:** []
- **Urutan section:**
  1. [Section]: [alasannya]
  2. []
- **Kondisi layar:** [misalnya kosong (user baru), peringatan, konfirmasi sebelum aksi yang tidak bisa dibatalkan. Detailnya di bagian 7]

**Section: [nama]** (diisi saat section ini diperbaiki)
- Tujuan: []
- Isi: []
- Aksi utama: []
- Referensi: []
- Kenapa layout ini: []

## 5. Typography dan warna (pekan 3)

**Dua arah design** (langkah 3.1, kamu yang menulis):

- **Arah 1:** rasa [..], titik berangkat [pertanyaan atau asumsi bisnis], referensi [produk dan bagian yang diambil]
- **Arah 2:** rasa [..], titik berangkat [..], referensi [..]
- **Yang perlu dilihat user:** [halaman › section → apa yang harus terlihat supaya paham atau percaya, menjawab M1–M3]

**Pilihan dan iterasi** (langkah 3.4, kamu yang menulis):

- **Arah yang dipilih:** "meja sesi" (7 Desember): website menunjukkan isi satu sesi lewat tampilan produk dari data (jadwal WIB, video call, catatan mentor), dengan referensi wanaka.app (kolom target dan chip, FAQ), miro.com (strip angka), dan heroui.com (tampilan produk); font dan warna tetap. Dipilih karena Hero cukup menampilkan satu mentor, jadi lebih sederhana dan pengunjung tidak perlu repot, sekaligus menambah kesan similarity dengan tampilan section lainnya; arah sebelumnya (Hero carousel) kurang efektif karena pengunjung harus swipe dulu untuk melihat semua mentor.
- **Feedback ke Claude Code:**
  - "web yang dihasilkan tidak terlalu generic ... Tolong tetap samakan font, warna" → Hero tanpa carousel dengan bingkai video call dan kartu dari data, strip angka, section Satu sesi, Bidang bento, FAQ di Harga, satu icon set SVG, `style.css` ditulis ulang
  - "di hp masih ramai tolong di cut content yang ada di hp tapi tetap mempertahankan context nya" → penjelas yang sudah diwakili elemen lain disembunyikan di HP, Beranda dari 10 ke 7 layar
  - "di daftar mentor masih ada beberapa yang tidak pas cardnya tolong disesuaikan dengan max nya saja" → isi kartu yang bersebelahan sejajar mengikuti kartu tertinggi
  - "untuk di hp untuk testimoni nya tidak usah di cut biarkan seperti awal saja" → ketiga testimoni tampil lagi di HP

**Keputusan visual** (langkah 3.5, dicatat Claude Code dari arah yang dipilih, alasannya kamu periksa):

- **Font:** Poppins, karena dinilai flexible dan dapat terbaca dengan jelas
- **Type scale:** (ukuran / line-height, dalam px)

  | Peran | Desktop | HP |
  |---|---|---|
  | Judul halaman (hanya Hero) | 40 / 48 | 32 / 40 |
  | Judul section | 32 / 40 | 24 / 32 |
  | Subjudul | 24 / 32 | 20 / 28 |
  | Teks pembuka | 20 / 28 | 20 / 28 |
  | Body | 16 / 24 | 16 / 24 |
  | Teks kecil | 14 / 20 | 14 / 20 |
  | Label | 12 / 16 | 12 / 16 |

- **Palet:** latar #F4F3EE, teks #111110, aksen #B5FF00 untuk energi dan aksi utama, sukses #2E7D32, error #C0392B
  - **Warna pendukung:** teks keterangan #595958 (paragraf pembuka, jabatan, deskripsi, rating), garis kartu dan pemisah #CCCBC7, placeholder foto #E2E1DD, garis input #868582, latar kartu #FFFFFF, hover teks dan garis di latar terang #4F7000. Hitam #111110 juga jadi latar section tegas (Hero, kotak ajakan, footer), dengan teks #F4F3EE dan hijau #B5FF00 di atasnya.
- **Gambar dan icon:** satu icon set, Lucide (garis, lisensi ISC), ditanam sebagai sprite SVG; icon tanpa teks diberi label untuk screen reader, icon hiasan disembunyikan. Foto mentor dan user berwarna asli dan formal, foto Bidang grayscale yang berwarna saat hover (foto pengganti dari Unsplash, daftarnya di `website/img/CREDITS.md`). Tampilan produk (jadwal WIB, video call, catatan mentor) dibangun dari HTML dan CSS dengan data contoh, karena menunjukkan isi satu sesi (M2) langsung, bukan lewat ilustrasi. Tidak ada kotak placeholder abu-abu yang tersisa
- **Pasangan warna yang lolos kontras:**

  | Pasangan | Teks | Latar | Rasio | Lolos |
  |---|---|---|---|---|
  | Teks utama di latar | #111110 | #F4F3EE | 17:1 | ya |
  | Teks utama di kartu | #111110 | #FFFFFF | 18,89:1 | ya |
  | Keterangan di latar | #595958 | #F4F3EE | 6,31:1 | ya |
  | Keterangan di kartu | #595958 | #FFFFFF | 7.01:1 | ya |
  | Label "Foto" di placeholder | #595958 | #E2E1DD | 5,35:1 | ya |
  | Teks tombol di hijau | #111110 | #B5FF00 | 15,53:1 | ya |
  | Teks terang di section hitam | #F4F3EE | #111110 | 17:1 | ya |
  | Paragraf Hero di hitam | #CCCBC7 | #111110 | 11,63:1 | ya |
  | Hover hijau di hitam | #B5FF00 | #111110 | 15,53:1 | ya |
  | Hover hijau di latar terang | #B5FF00 | #F4F3EE | 1.09:1 | tidak, diganti ke #4F7000 |

## 6. Token dan component (pekan 4)

- Token ada di `tokens.css`. Aturan: semua warna, ukuran, spacing, dan radius lewat token.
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

## 7. State per layar (pekan 6)

Prototype menunjukkan perjalanan user lengkap, bukan hanya tampilan ideal: onboarding, happy path, edge case (input salah, data kosong, teks sangat panjang, pilihan tidak tersedia), aksi berhasil dan gagal, validasi saat mengisi, dan tombol nonaktif selama proses. Setiap state bisa dibuka lewat `?state=` di URL (lihat bagian 10).

| Layar | Ideal | Kosong | Loading | Error | Sebagian | Berhasil | Gagal | Nonaktif |
|---|---|---|---|---|---|---|---|---|
| [layar] | [] | [] | [] | [] | [] | [] | [] | [] |

**Pesan error:** apa yang terjadi, kenapa, dan apa yang bisa dilakukan user.

## 8. Aturan accessibility (pekan 7)

**Temuan usability test dan cek accessibility (pekan 7):**

- [temuan] · severity: [tinggi / sedang / rendah]

**Aturan:**

- [aturan dari temuan, misalnya "setiap icon button punya label"]

## 9. Design system (pekan 8)

[Rapikan bagian 5–8 menjadi aturan pemakaian: kapan memakai component apa, dan larangannya.]

**Checklist review UI:** [dari ukuran berhasil pekan 1–7, satu baris per cek, dipakai lagi di pekan 9 dan 10]

## 10. Aturan untuk Claude Code

- Bangun halaman dari rencananya di bagian 4. Wireframe dan arah design dikerjakan per halaman utuh; perbaikan dikerjakan sesuai permintaan: satu section, atau seluruh halaman kalau peserta meminta perbaikan umum.
- Jangan menambah halaman atau fitur atas inisiatifmu sendiri. Mengubah layout atau susunan section boleh saat membangun arah design atau saat peserta meminta perbaikan umum, selama isinya dari brief dan `data/` (lihat Aturan mode high fidelity). Kalau peserta meminta menambah, mengubah, atau menghapus section, CTA, atau elemen lain, kerjakan. Boleh satu clue (misalnya bersaing dengan aksi utama, atau isinya tidak ada di `data/`), tapi jangan mencegah.
- **Header dan footer di setiap halaman website.** Header berisi nama produk dan navigasi ke halaman website yang sudah dibangun. Footer berisi nama produk, link ke halaman yang sama, dan satu baris penutup yang ramah. Keduanya bukan section: peserta tidak perlu menulisnya di rencana halaman, dan tidak ada tombol di dalamnya yang bersaing dengan aksi utama. Jangan membuat link ke halaman yang belum dibangun atau di luar scope (misalnya Tentang, Blog, Karier, Kebijakan privasi). Web app tidak memakai footer seperti website; navigasinya diputuskan peserta di rencana layar pekan 5.
- **Copy kamu yang menulis.** Judul, subjudul, label tombol, pesan, dan teks pendek lain ditulis Claude Code dari brief, `data/`, dan tujuan section di rencana peserta. Tulis seperti produk sungguhan: natural, jujur, dan sesuai user di brief, tanpa janji berlebihan atau situasi yang dibuat-buat (misalnya "besok demo, latihan malam ini"). Fakta tetap dari `data/` dan brief: jangan mengarang angka, testimoni, fitur, atau klaim. Peserta tidak wajib menulis copy, tapi **boleh mengubah copy sebebasnya**, kapan saja. Kalau peserta menulis atau mengganti copy, pakai kalimatnya apa adanya. Kamu boleh memberi satu clue kalau perlu (misalnya terdengar kaku, terlalu panjang, atau tidak sesuai fakta di `data/`), tapi jangan mencegah, menolak, atau menulis ulang tanpa diminta: keputusannya di peserta. Yang dinilai keputusan isi, urutan, dan hierarchy, bukan kalimatnya. Semua copy mengikuti **Gaya copy** di bawah.
- Kondisi tidak ideal disimulasikan, karena tidak ada backend: setiap layar menerima `?state=loading`, `?state=kosong`, `?state=error`, `?state=sebagian`, dan `?state=gagal` (aksi gagal), dan loading memakai jeda buatan yang singkat. Tanpa parameter, layar menampilkan kondisi ideal.
- HTML, CSS, dan JS polos. Tanpa framework, tanpa build step, tanpa backend.
- Ikuti **scope** di brief. Daftar dibangun sebagai flow (form, validasi saat mengisi, `?state=gagal` untuk email yang sudah terdaftar), lalu langsung masuk ke onboarding sebagai user di `user.json`. Tidak ada halaman masuk (login), lupa password, atau verifikasi email: flow kembali (F3) dimulai dalam keadaan sudah masuk. Transaksi disimulasikan dengan data contoh. Jangan menyimpan password, data kartu, atau membuat akun sungguhan.
- Masalah (M1–M3) dan flow kunci (F1–F3) di brief dikunci, karena itu dasar usability test dan penilaian. Kalau peserta meminta halaman atau flow di luar brief, ingatkan scope-nya sekali; kalau peserta tetap mau, kerjakan.
- Website di `website/`, web app di `app/`. Keduanya memakai `tokens.css` yang sama.
- HTML semantik: urutan heading benar, tombol memakai `<button>`, link memakai `<a>`, setiap input punya label.
- Kalau ada yang belum jelas di dokumen ini, tanyakan dulu.

### Gaya copy

Berlaku untuk **semua** teks yang dilihat user, tanpa kecuali: setiap halaman website dan layar web app, di setiap langkah flow, setiap section, daftar dan list, kartu, navigasi, judul tab browser, tombol dan link, label, placeholder, dan hint di form, FAQ, serta pesan kosong, loading, error, berhasil, gagal, dan konfirmasi. Copy yang dibangun di pekan mana pun, termasuk perbaikan, ikut gaya ini. User-nya orang Indonesia, dan orang Indonesia suka bahasa yang ramah, ringan, dan gampang dimengerti. Tulis seperti teman yang paham produknya sedang menjelaskan, bukan pengumuman resmi atau terjemahan mesin.

- **Sapa langsung dengan "kamu".** Kalimat pendek, kata sehari-hari, satu ide per kalimat. Subjudul paling banyak dua kalimat pendek.
- **Mulai dari yang dirasakan user, bukan cara kerja sistem.** Hindari kata kaku seperti "pengguna", "akses berhenti", "data pembayaran", "berhasil diproses", "silakan", "terjadi kesalahan", "kami tidak meminta".
- **Menenangkan dengan jujur, bukan membela diri.** Sebut hal yang ditakuti user dengan kata-katanya sendiri, lalu jawab singkat.
- **Santai yang wajar.** Boleh kata santai yang umum dipakai produk Indonesia, misalnya "nggak", "aja", "kok", "ya", kalau cocok dengan user di brief. Jangan slang berlebihan, singkatan chat, atau emoji.
- **Tombol menyebut hasilnya**, misalnya "Coba gratis 7 hari", bukan "Kirim" atau "Submit".
- **Pesan error tidak menyalahkan user**: apa yang terjadi, lalu apa yang bisa dia lakukan, dengan nada tenang.
- **Data adalah sumber fakta, bukan sumber kalimat.** Teks di `data/` boleh ditulis ulang supaya natural, selama faktanya sama.
- **Baca keras-keras sebelum dipakai.** Kalau terdengar seperti surat resmi, robot, atau iklan yang berlebihan, tulis ulang.

Contoh dari Kebunku, produk lain:

| Kaku | Ramah |
|---|---|
| Platform pengingat penyiraman tanaman untuk pengguna perkotaan. | Tanamanmu tetap segar, walau kamu lagi sibuk. |
| Uji coba berakhir dan akses fitur berhenti secara otomatis. Anda tidak akan ditagih. | Setelah 7 hari, uji cobanya selesai sendiri. Nggak ada tagihan diam-diam. |
| Data gagal dimuat. Silakan coba kembali. | Daftar tanamanmu belum muncul. Coba lagi, ya. |
| Penyiraman berhasil dicatat. | Monstera sudah disiram. Sampai ketemu besok pagi. |
| Belum ada data tanaman. | Belum ada tanaman di sini. Yuk, tambahkan yang pertama. |

