// Detail sesi. Dua susunan untuk dibandingkan peserta: ?susunan=1 (satu kolom) atau ?susunan=2 (dua kolom).
(function () {
  const { session, mentor, icon, esc, rating, longDate, timeRange, rescheduleUntil, photo, data } = window.MK;
  const q = new URLSearchParams(location.search);
  const s = session(q.get('id') || 's3') || session('s3');
  const layout = q.get('susunan') === '2' ? 2 : 1;
  document.body.classList.add(`layout-${layout}`);
  const m = mentor(s.mentorId);
  const upcoming = s.status === 'upcoming';
  const perSesi = data.plans.find((p) => p.id === 'per-sesi');
  document.title = `${s.topic} | Mentorku`;

  const firstName = m.name.split(' ')[0];
  // Jadwal disorot seperti blok tanggal di tiket Beranda (revisi peserta); sesi selesai memakai abu
  const { day, dayNum, month } = window.MK;
  const when = `
    <div class="when-card${upcoming ? '' : ' is-done'}">
      <div class="when-tile" aria-hidden="true">
        <span class="ticket-day">${day(s.date)}</span>
        <span class="ticket-num">${dayNum(s.date)}</span>
        <span class="ticket-month">${month(s.date)}</span>
      </div>
      <div class="when">
        <span class="when-date">${longDate(s.date)}</span>
        <span class="meta"><span>${icon('i-clock')} ${timeRange(s.date, s.time)} WIB, ${data.sessionMinutes} menit</span><span>${icon('i-video')} Video call 1-on-1</span></span>
      </div>
    </div>`;

  const primary = upcoming
    ? `<a class="btn btn-primary" href="jadwal.html?ulang=${s.id}&mentor=${m.id}">${icon('i-repeat')} Jadwal ulang</a>`
    : `<a class="btn btn-primary" href="jadwal.html?mentor=${m.id}">Pesan lagi dengan ${esc(firstName)}</a>`;
  const secondary = upcoming
    ? `<a class="btn btn-secondary" href="${esc(s.callUrl)}">${icon('i-video')} Masuk video call</a>`
    : '';
  const rescheduleHint = upcoming
    ? `<p class="hint-line">Jadwal ulang bisa sampai ${rescheduleUntil(s.date, s.time)} WIB.</p>`
    : '';

  const sMentor = `
    <section class="sesi-section" aria-labelledby="h-mentor">
      <h2 id="h-mentor" class="sr-only">Mentor</h2>
      <div class="mentor-block">
        <img src="${photo(m.id)}" alt="">
        <div>
          <div class="who-name">${esc(m.name)}</div>
          <div class="who-title">${esc(m.title)}</div>
          <span class="stat-row"><span>${icon('i-star')} <b>${rating(m.rating)}</b></span><span><b>${m.sessions}</b> sesi</span><span><b>${m.years}</b> tahun pengalaman</span></span>
        </div>
      </div>
    </section>`;

  const sIsi = `
    <section class="sesi-section" aria-labelledby="h-isi">
      <h2 id="h-isi">Isi sesi ini</h2>
      <p>${esc(m.summary)}</p>
      <ul class="check-list plain-list">
        ${m.topics.map((t) => `<li>${icon('i-check')}<span>${esc(t)}</span></li>`).join('')}
      </ul>
      <p class="hint-line">Setelah sesi, ${esc(firstName)} menulis catatan buatmu di halaman ini.</p>
    </section>`;

  const sJadwal = `
    <section class="sesi-section sesi-jadwal" id="jadwal" aria-labelledby="h-jadwal">
      <h2 id="h-jadwal">${upcoming ? 'Jadwal' : 'Jadwal sesi'}</h2>
      ${when}
      ${rescheduleHint}
      <div class="actions sesi-actions">${primary}${secondary}</div>
    </section>`;

  const sCatatan = `
    <section class="sesi-section" aria-labelledby="h-catatan">
      <h2 id="h-catatan">Catatan dari ${esc(firstName)}</h2>
      <p class="note">${esc(s.notes)}</p>
    </section>`;

  const sIsiJadwal = `
    <section class="sesi-section" id="jadwal" aria-labelledby="h-isi">
      <h2 id="h-isi">Isi sesi dan jadwal</h2>
      <p>${esc(m.summary)}</p>
      <div class="sesi-when">${when}</div>
      <div class="actions sesi-actions">${primary}</div>
    </section>`;

  const head = `
    <div class="sesi-head">
      <h1>${esc(s.topic)}</h1>
      <span class="status-pill${upcoming ? '' : ' is-done'}">${upcoming ? `${icon('i-calendar')} Akan datang` : `${icon('i-check')} Sudah selesai`}</span>
    </div>`;

  // Urutan section mengikuti rencana di CLAUDE.md bagian 4
  document.getElementById('sesi-body').innerHTML = head + (upcoming
    ? sMentor + sIsi + sJadwal
    : sMentor + sCatatan + sIsiJadwal);

  // Susunan 2: ringkasan jadwal dan aksi utama di kolom kanan (di HP jadi bar bawah)
  document.getElementById('sesi-aside').innerHTML = `
    <div class="panel aside-summary">
      <div class="panel-head">${icon('i-calendar')} ${upcoming ? 'Sesi berikutnya' : 'Sesi selesai'}</div>
      ${when}
      ${rescheduleHint}
    </div>
    ${primary}
    ${secondary ? `<div class="aside-secondary">${secondary}</div>` : ''}
    ${upcoming ? '' : `<p class="hint-line">${esc(perSesi.name)}: Rp${perSesi.price.toLocaleString('id-ID')}</p>`}`;
})();
