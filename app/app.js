// Mentorku web app: helper bersama untuk semua layar.
// HTML, CSS, dan JS polos. Data dari data.js (salinan briefs/B/data).

(function () {
  const D = window.MK_DATA;

  // Satu icon set: Lucide (ISC), ditanam sebagai sprite SVG, sama dengan website
  const SPRITE = `
<svg class="sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></symbol>
  <symbol id="i-calendar" viewBox="0 0 24 24"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></symbol>
  <symbol id="i-video" viewBox="0 0 24 24"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></symbol>
  <symbol id="i-note" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></symbol>
  <symbol id="i-repeat" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>
  <symbol id="i-logout" viewBox="0 0 24 24"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></symbol>
  <symbol id="i-next" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></symbol>
  <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></symbol>
</svg>`;
  document.body.insertAdjacentHTML('afterbegin', SPRITE);

  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  function parse(date, time = '00:00') {
    const [y, m, d] = date.split('-').map(Number);
    const [h, mi] = time.split(':').map(Number);
    return new Date(y, m - 1, d, h, mi);
  }

  const pad = (n) => String(n).padStart(2, '0');

  window.MK = {
    data: D,
    user: D.user,
    mentor: (id) => D.mentors.find((m) => m.id === id),
    rating: (n) => n.toFixed(1).replace('.', ','),
    photo: (id) => `../website/img/mentor-${id}.jpg`,
    // "Kamis, 3 Desember"
    longDate(date) {
      const d = parse(date);
      return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}`;
    },
    day: (date) => HARI[parse(date).getDay()],
    dayNum: (date) => parse(date).getDate(),
    month: (date) => BULAN[parse(date).getMonth()],
    // "15:00–15:45"
    timeRange(date, time) {
      const s = parse(date, time);
      const e = new Date(s.getTime() + D.sessionMinutes * 60000);
      return `${time}–${pad(e.getHours())}:${pad(e.getMinutes())}`;
    },
    // Batas jadwal ulang: 24 jam sebelum sesi (plans.json)
    rescheduleUntil(date, time) {
      const d = new Date(parse(date, time).getTime() - 24 * 3600000);
      return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    },
    session(id) {
      const u = D.user;
      const up = u.upcoming.find((s) => s.id === id);
      if (up) return { ...up, status: 'upcoming' };
      const past = u.past.find((s) => s.id === id);
      return past ? { ...past, status: 'past' } : null;
    },
    // Ikon dari sprite
    icon: (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`,
    esc: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  };

  // Navbar web app: pengingat dan menu profil (overlay saja, tanpa fungsi sungguhan)
  const slot = document.querySelector('.app-user');
  if (slot) {
    const MK = window.MK;
    const u = D.user;
    const next = u.upcoming[0];
    const nm = next && MK.mentor(next.mentorId);
    const initials = u.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
    slot.outerHTML = `
      <div class="app-actions">
        <div class="menu">
          <button type="button" class="icon-btn" aria-expanded="false" aria-controls="menu-ingat" aria-label="Pengingat, 1 baru">
            ${MK.icon('i-bell')}<span class="dot" aria-hidden="true"></span>
          </button>
          <div class="menu-pop" id="menu-ingat" hidden>
            <p class="menu-title">Pengingat</p>
            ${next ? `<a class="menu-item" href="sesi.html?id=${next.id}">
              ${MK.icon('i-calendar')}
              <span><b>Sesi dengan ${MK.esc(nm.name.split(' ')[0])}</b><br><span class="muted">${MK.longDate(next.date)}, ${next.time} WIB</span></span>
            </a>` : '<p class="muted">Belum ada pengingat.</p>'}
          </div>
        </div>
        <div class="menu">
          <button type="button" class="avatar-btn" aria-expanded="false" aria-controls="menu-profil" aria-label="Menu akun ${MK.esc(u.name)}">
            <span class="initials" aria-hidden="true">${initials}</span>
          </button>
          <div class="menu-pop" id="menu-profil" hidden>
            <p class="menu-title">${MK.esc(u.name)}<br><span class="muted">${MK.esc(u.email)}</span></p>
            <a class="menu-item" href="#" data-dummy>${MK.icon('i-user')} Lihat profil</a>
            <a class="menu-item" href="#" data-dummy>${MK.icon('i-logout')} Keluar</a>
          </div>
        </div>
      </div>`;

    const buttons = [...document.querySelectorAll('.app-actions [aria-controls]')];
    const close = (except) => buttons.forEach((b) => {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = true;
    });
    buttons.forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = document.getElementById(b.getAttribute('aria-controls'));
      const open = pop.hidden;
      close(b);
      pop.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
    }));
    document.addEventListener('click', (e) => { if (!e.target.closest('.menu-pop')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.querySelectorAll('[data-dummy]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
  }
})();
