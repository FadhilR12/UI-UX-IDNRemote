// Beranda user: sesi berikutnya → catatan terakhir → jatah sesi.
(function () {
  const { user, mentor, icon, esc, longDate, day, dayNum, month, timeRange, photo } = window.MK;

  document.getElementById('greet').textContent = `Halo, ${user.name.split(' ')[0]}`;
  document.getElementById('goal').textContent = `Targetmu: ${user.goal}`;

  // 1. Sesi berikutnya (tiket)
  const s = user.upcoming[0];
  const m = mentor(s.mentorId);
  document.getElementById('next').innerHTML = `
    <div class="ticket">
      <div class="ticket-date" aria-hidden="true">
        <span class="ticket-day">${day(s.date)}</span>
        <span class="ticket-num">${dayNum(s.date)}</span>
        <span class="ticket-month">${month(s.date)}</span>
      </div>
      <div class="ticket-body">
        <span class="status-pill">${icon('i-calendar')} Sesi berikutnya</span>
        <h3>${esc(s.topic)}</h3>
        <div class="who">
          <img src="${photo(m.id)}" alt="">
          <div><div class="who-name">${esc(m.name)}</div><div class="who-title">${esc(m.title)}</div></div>
        </div>
        <p class="meta ticket-meta">
          <span>${icon('i-calendar')} ${longDate(s.date)}</span>
          <span>${icon('i-clock')} ${timeRange(s.date, s.time)} WIB, 45 menit</span>
        </p>
        <div class="actions">
          <a class="btn btn-primary" href="sesi.html?id=${s.id}">Lihat detail sesi</a>
          <a class="btn btn-secondary" href="${esc(s.callUrl)}">${icon('i-video')} Masuk video call</a>
        </div>
      </div>
      <a class="ticket-side" href="jadwal.html?ulang=${s.id}&mentor=${m.id}">
        ${icon('i-repeat')}
        <span>Jadwal ulang</span>
      </a>
    </div>`;

  // 2. Catatan terakhir dari mentor (sesi lalu paling baru)
  // Semua catatan, terbaru dulu, sebagai kartu yang bisa digeser (pilihan peserta)
  const past = [...user.past].sort((a, b) => b.date.localeCompare(a.date));
  const recent = past.slice(0, 3); // slide hanya 3 catatan terbaru (revisi peserta); semuanya ada di overlay
  document.getElementById('last-note').innerHTML = `
    <div class="note-track" id="note-track" tabindex="0" aria-label="Catatan dari mentor, geser untuk catatan sebelumnya">
      ${recent.map((p, i) => {
        const pm = mentor(p.mentorId);
        return `<a class="note-card" href="sesi.html?id=${p.id}" aria-label="Catatan ${i + 1} dari ${recent.length}: ${esc(pm.name)}, ${esc(p.topic)}. Buka detail sesi">
          <span class="who">
            <img src="${photo(pm.id)}" alt="">
            <span><span class="who-name">${esc(pm.name)}</span><br><span class="who-title">${esc(p.topic)}, ${longDate(p.date)}</span></span>
          </span>
          <span class="note">${esc(p.notes)}</span>
        </a>`;
      }).join('')}
    </div>
    <div class="note-foot">
      ${recent.length > 1 ? `<div class="note-dots" aria-hidden="true">
        ${recent.map((_, i) => `<span class="note-dot${i === 0 ? ' is-active' : ''}"></span>`).join('')}
      </div>` : ''}
      <button type="button" class="text-action note-all" id="note-all" aria-haspopup="dialog">${icon('i-note')} Semua catatan</button>
    </div>
    <dialog class="modal" id="note-modal" aria-labelledby="note-modal-title">
      <div class="modal-head">
        <h2 id="note-modal-title">Semua catatan dari mentor</h2>
        <button type="button" class="icon-btn" id="note-close" aria-label="Tutup">${icon('i-x')}</button>
      </div>
      <ul class="modal-list plain-list">
        ${past.map((p) => {
          const pm = mentor(p.mentorId);
          return `<li><a class="note-card" href="sesi.html?id=${p.id}">
            <span class="who">
              <img src="${photo(pm.id)}" alt="">
              <span><span class="who-name">${esc(pm.name)}</span><br><span class="who-title">${esc(p.topic)}, ${longDate(p.date)}</span></span>
            </span>
            <span class="note">${esc(p.notes)}</span>
          </a></li>`;
        }).join('')}
      </ul>
    </dialog>`;

  const track = document.getElementById('note-track');
  // Titik penanda hanya visual seperti Instagram; geser dengan swipe, trackpad, atau panah keyboard
  const dots = [...document.querySelectorAll('.note-dot')];
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
  }, { passive: true });

  // Overlay daftar semua catatan
  const modal = document.getElementById('note-modal');
  // Latar di belakang overlay tidak ikut tergulir (revisi peserta)
  document.getElementById('note-all').addEventListener('click', () => {
    modal.showModal();
    document.body.classList.add('nav-locked');
  });
  modal.addEventListener('close', () => document.body.classList.remove('nav-locked'));
  document.getElementById('note-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  // 3. Jatah sesi dan pesan lagi
  const plan = window.MK.data.plans.find((p) => p.id === user.plan);
  const total = 4; // Paket 4 sesi
  const left = user.sessionsLeft;
  document.getElementById('quota').innerHTML = `
    <div class="lives" role="img" aria-label="${left} dari ${total} sesi tersisa">
      ${Array.from({ length: total }, (_, i) => `<span class="${i < left ? 'is-left' : ''}"></span>`).join('')}
    </div>
    <p class="quota-text"><b>${left} dari ${total} sesi</b> <span class="muted">tersisa di ${esc(plan.name)}-mu</span></p>
    <a class="btn btn-secondary btn-block" href="jadwal.html">Pesan sesi lagi</a>`;
})();
