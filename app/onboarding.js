// Onboarding: satu langkah per layar (bidang → tujuan → rekomendasi mentor).
(function () {
  const { data, icon, esc, rating, photo } = window.MK;
  const track = document.getElementById('onb-track');
  const steps = [...track.querySelectorAll('.onb-step')];
  const bar = document.getElementById('onb-bar');
  const count = document.getElementById('onb-count');
  const bidang = document.getElementById('bidang');
  const tujuan = document.getElementById('tujuan');
  let current = 0;

  // Chip bidang dari mentors.json (component chip website)
  data.fields.forEach((f) => {
    bidang.insertAdjacentHTML('beforeend',
      `<label class="chip"><input type="radio" name="bidang" value="${esc(f)}"><span>${esc(f)}</span></label>`);
  });

  // Datang dari website dengan bidang terpilih
  const pre = new URLSearchParams(location.search).get('bidang');
  if (pre) {
    const r = bidang.querySelector(`input[value="${CSS.escape(pre)}"]`);
    if (r) r.checked = true;
  }

  function show(i, focus = true) {
    current = i;
    track.style.transform = `translateX(${-100 * i}%)`;
    bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
    count.textContent = `Langkah ${i + 1} dari ${steps.length}`;
    steps.forEach((s, n) => s.setAttribute('aria-hidden', String(n !== i)));
    steps.forEach((s, n) => s.toggleAttribute('inert', n !== i));
    if (focus) steps[i].querySelector('h1').focus({ preventScroll: true });
  }

  function setError(id, on) {
    document.getElementById(id).hidden = !on;
  }

  function renderRecs() {
    const field = bidang.querySelector('input:checked').value;
    document.getElementById('goal-recap').textContent = `Buat target: ${tujuan.value.trim()}`;
    const list = data.mentors.filter((m) => m.field === field).sort((a, b) => b.rating - a.rating);
    document.getElementById('rec-list').innerHTML = list.map((m, i) => `
      <li class="rec${i === 0 ? ' rec-top' : ''}">
        <img src="${photo(m.id)}" alt="">
        <div class="rec-body">
          <span class="who-name">${esc(m.name)}</span>
          <span class="who-title">${esc(m.title)}</span>
          <span class="stat-row"><span>${icon('i-star')} <b>${rating(m.rating)}</b></span><span><b>${m.sessions}</b> sesi</span><span><b>${m.years}</b> tahun pengalaman</span></span>
          <span class="rec-summary">${esc(m.summary)}</span>
        </div>
        <a class="btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}" href="jadwal.html?mentor=${m.id}" aria-label="Pilih ${esc(m.name)}">Pilih</a>
      </li>`).join('');
  }

  track.addEventListener('click', (e) => {
    const next = e.target.closest('[data-next]');
    const prev = e.target.closest('[data-prev]');
    if (prev) return show(current - 1);
    if (!next) return;

    if (current === 0) {
      const ok = !!bidang.querySelector('input:checked');
      setError('bidang-error', !ok);
      if (!ok) return;
    }
    if (current === 1) {
      const ok = tujuan.value.trim().length > 0;
      setError('tujuan-error', !ok);
      tujuan.setAttribute('aria-invalid', String(!ok));
      if (!ok) return tujuan.focus();
      renderRecs();
    }
    // Tombol nonaktif sampai pindah langkah
    next.disabled = true;
    show(current + 1);
    setTimeout(() => { next.disabled = false; }, 450);
  });

  bidang.addEventListener('change', () => setError('bidang-error', false));
  tujuan.addEventListener('input', () => { setError('tujuan-error', false); tujuan.removeAttribute('aria-invalid'); });
  tujuan.setAttribute('aria-describedby', 'tujuan-error');

  show(0, false);
})();
