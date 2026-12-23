(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = on => { burger.setAttribute('aria-expanded', on); nav.classList.toggle('open', on); };
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // filtri
  const chips = $('.chips');
  chips?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const f = b.dataset.f, cards = $$('.cards .card', chips.parentElement); let n = 0;
    $$('button', chips).forEach(x => x.setAttribute('aria-pressed', x === b));
    const run = () => { n = 0; cards.forEach(c => { c.hidden = f !== 'all' && !c.dataset.tags.split(' ').includes(f); n += !c.hidden; }); $('.cards').classList.toggle('some', f !== 'all'); };
    if (document.startViewTransition && !still) document.startViewTransition(run); else run();
    n = cards.filter(c => f === 'all' || c.dataset.tags.split(' ').includes(f)).length;
    const s = $('[role=status]', chips); s.textContent = `${n} ${n === 1 ? s.dataset.one : s.dataset.many}`;
  });

  // mappa: le etichette restano della stessa misura a ogni zoom
  const fit = (svg, b) => { const k = Math.max(1, Math.min(1.45, 560 / Math.max(svg.clientWidth, 1))), s = b[2] * k; return [b[0] - (s - b[2]) / 2, b[1] - (s - b[2]) / 2, s, s]; };
  const boxOf = svg => $('.route.on', svg).dataset.box.split(',').map(Number);
  const vb = (svg, b) => { svg.setAttribute('viewBox', b.join(' ')); svg.style.setProperty('--u', b[2] / Math.max(svg.clientWidth, 1)); };
  $$('.map').forEach(svg => { const ro = new ResizeObserver(() => vb(svg, fit(svg, boxOf(svg)))); ro.observe(svg); });
  const picks = $('.picks'); let raf;
  picks?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const svg = $('.map'), id = b.dataset.id, g = $(`.route[data-id=${id}]`, svg), to = fit(svg, g.dataset.box.split(',').map(Number)), from = svg.getAttribute('viewBox').split(' ').map(Number);
    $$('button', picks).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.route', svg).forEach(x => x.classList.toggle('on', x === g));
    $('.maplink').href = $(`.cards .card:nth-child(${$$('button', picks).indexOf(b) + 1}) a`).href;
    cancelAnimationFrame(raf); if (still) return vb(svg, to);
    const t0 = performance.now(), step = t => { const k = Math.min((t - t0) / 900, 1), q = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; vb(svg, from.map((v, i) => v + (to[i] - v) * q)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  });

  // calendario: mese corrente
  const cal = $('.cal'); if (cal) $$(`[data-m="${new Date().getMonth() + 1}"]`, cal).forEach(x => { x.classList.add('now'); if (x.tagName === 'B') x.title = cal.dataset.now; });

  // consenso cookie e tag Google (solo se configurato)
  const ck = $('.cookie'), store = { get: () => { try { return localStorage.getItem('consent'); } catch { return null; } }, set: v => { try { localStorage.setItem('consent', v); } catch {} } };
  const load = () => { if (window.gtag) return; window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ck.dataset.tag); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ck.dataset.tag); document.head.append(s); };
  if (ck) { const c = store.get(); if (c === 'yes') load(); else if (!c) ck.hidden = false;
    document.addEventListener('click', e => { const v = e.target.closest('[data-consent]')?.dataset.consent; if (!v) return; if (v === 'open') { ck.hidden = false; return; } const had = !!window.gtag; store.set(v); ck.hidden = true; if (v === 'yes') load(); else if (had) location.reload(); }); }
  const track = () => { if (!window.gtag) return; gtag('event', 'generate_lead'); if (ck.dataset.conv) gtag('event', 'conversion', { send_to: ck.dataset.conv }); };

  // richiesta
  const form = $('.ask form'); if (!form) return;
  const st = $('.status', form), F = form.elements;
  const label = el => el.closest('label').firstChild.textContent.trim();
  const mark = el => { const bad = !el.checkValidity(); el.toggleAttribute('aria-invalid', bad); if (bad) el.setAttribute('aria-invalid', 'true'); return bad; };
  form.addEventListener('input', e => e.target.hasAttribute('aria-invalid') && mark(e.target));
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (F.website.value) return;
    const bad = $$('[required]', form).filter(mark);
    if (bad.length) { st.className = 'full status err'; st.textContent = st.dataset.invalid; bad[0].focus(); return; }
    const text = ['name', 'email', 'tour', 'month', 'people', 'message'].filter(k => F[k].value.trim()).map(k => `${label(F[k])}: ${F[k].value.trim()}`).join('\n');
    if (form.dataset.endpoint) {
      const btn = $('button[type=submit]', form); btn.disabled = true;
      try { const r = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; form.reset(); st.className = 'full status ok'; st.textContent = st.dataset.sent; track(); }
      catch { st.className = 'full status err'; st.textContent = `${st.dataset.fail} ${form.dataset.email}`; }
      btn.disabled = false; return;
    }
    // senza servizio di invio: prepara l'email
    st.className = 'full status ok'; st.textContent = st.dataset.ready + ' ';
    const a = document.createElement('a'); a.className = 'btn small'; a.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.subject + ': ' + F.tour.value)}&body=${encodeURIComponent(text)}`; a.textContent = st.dataset.open; a.addEventListener('click', track);
    const c = document.createElement('button'); c.type = 'button'; c.className = 'btn small ghost'; c.textContent = st.dataset.copy; c.addEventListener('click', async () => { try { await navigator.clipboard.writeText(`${form.dataset.email}\n\n${text}`); c.textContent = st.dataset.copied; } catch { a.focus(); } });
    st.append(a, c);
  });
})();
