/* Noviolan – Landing: alle Skripte.
   Wird im <head> geladen: Teil 1 setzt Version/Intro vor dem ersten Zeichnen,
   Teil 2 startet nach dem Aufbau des DOM. */

/* ---- 1. Version (?v=1|2|3) und Intro vor dem ersten Zeichnen ---- */
  (function () {
    var p = new URLSearchParams(location.search), q = p.get('v');
    var v = /^[123]$/.test(q) ? q : (localStorage.getItem('noviolan-v2') || '1');
    document.documentElement.setAttribute('data-v', v);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && p.get('intro') !== '0') document.documentElement.classList.add('intro-on');
  })();

/* ---- 2. Seite ---- */
document.addEventListener('DOMContentLoaded', function () {
(function () {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Versions-Umschalter (1 = Bryhel-Palette, 2 = Grundfarbe #E7BDB7, 3 = nur #E7BDB7 + #222652) */
  const vBtns = $$('.switch [data-set]');
  function setV(v, push) {
    root.setAttribute('data-v', v); localStorage.setItem('noviolan-v2', v);
    vBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === v));
    if (push) { const u = new URL(location); u.searchParams.set('v', v); history.replaceState(null, '', u); }
  }
  const heroVid = $('.hero-video');
  function heroSrc(v) {
    if (!heroVid) return;
    const base = heroVid.dataset[v === '1' ? 'grey' : 'rose'];
    if (heroVid.dataset.cur === base) return;
    heroVid.dataset.cur = base; heroVid.poster = base + '.jpg';
    heroVid.src = base + '.mp4'; heroVid.playbackRate = 1;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroVid.play().catch(() => {});
  }
  vBtns.forEach(b => b.addEventListener('click', () => { setV(b.dataset.set, true); heroSrc(b.dataset.set); }));
  heroSrc(root.getAttribute('data-v'));
  if (heroVid && matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVid.removeAttribute('autoplay'); heroVid.pause(); }
  $$('.easy-video').forEach(v => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); } });
  const wishVid = $('.wish-video');
  if (wishVid && matchMedia('(prefers-reduced-motion: reduce)').matches) { wishVid.removeAttribute('autoplay'); wishVid.pause(); }

  /* Hero-Video: im Ruhezustand Originaltempo; beim Scrollen (hoch oder runter) beschleunigt es weich mit, bleibt aber an seinem Platz */
  if (heroVid && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const BASE = 1, MAX_ADD = 1.2;
    let vel = 0, lastY = scrollY, rate = BASE, vRun = false, heroOn = true;
    heroVid.playbackRate = BASE;
    heroVid.addEventListener('loadeddata', () => { heroVid.playbackRate = rate; });
    new IntersectionObserver(es => { heroOn = es[0].isIntersecting; }).observe(heroVid);
    function vStep() {
      vel *= .88;
      const target = BASE + Math.min(vel * .018, MAX_ADD);
      rate += (target - rate) * .1;
      if (Math.abs(heroVid.playbackRate - rate) > .015) heroVid.playbackRate = Math.round(rate * 100) / 100;
      if (Math.abs(rate - BASE) > .01 || vel > .5) requestAnimationFrame(vStep);
      else { rate = BASE; heroVid.playbackRate = BASE; vRun = false; }
    }
    addEventListener('scroll', () => {
      const y = scrollY; vel += Math.abs(y - lastY); lastY = y;
      if (heroOn && !vRun) { vRun = true; requestAnimationFrame(vStep); }
    }, { passive: true });
  }
  setV(root.getAttribute('data-v'), false);

  $('.replay').addEventListener('click', () => { const u = new URL(location); u.searchParams.delete('intro'); location.href = u; });

  /* Bestellformular (Prototyp) */
  const toast = $('.toast'); let tt;
  function say(t) { toast.textContent = t; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2800); }
  const orderForm = $('#order-form');
  if (orderForm) orderForm.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const badN = !f.nev.value.trim(), badT = f.tel.value.replace(/\D/g, '').length < 8;
    f.nev.setAttribute('aria-invalid', badN); f.tel.setAttribute('aria-invalid', badT);
    if (badN || badT) { say('Kérjük, adja meg nevét és telefonszámát.'); (f.nev.value.trim() ? f.tel : f.nev).focus(); return; }
    say('Prototípus: a rendelés küldése később kerül bekötésre.');
  });

  /* Headline in Zeichen zerlegen */
  let ci = 0;
  function split(el) {
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          [...tok].forEach(ch => { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; c.style.transitionDelay = (ci++ * 28) + 'ms'; w.appendChild(c); });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) { if (n.tagName === 'MARK') n.style.transitionDelay = (ci * 28) + 'ms'; split(n); }
    });
  }
  $$('.split').forEach(h => { h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim()); split(h); [...h.children].forEach(c => c.setAttribute('aria-hidden', 'true')); });

  /* ---- Stadien: vertikal scrollen → Reihe seitwärts, Ziffer rollt, Ring füllt sich ---- */
  const proc = $('.process'), track = $('.track', proc), stages = $$('.stage', proc);
  const digits = $$('.digits span', proc), prog = $('.counter .prog', proc);
  const C = 2 * Math.PI * 48; prog.style.strokeDasharray = C;
  let pIdx = 0;
  const pPrev = $('.proc-nav .prev', proc), pNext = $('.proc-nav .next', proc);
  function pGo(i) {
    const n = stages.length; pIdx = clamp(i, 0, n - 1);
    track.style.transform = `translateX(${-(stages[pIdx].offsetLeft - stages[0].offsetLeft)}px)`;
    digits.forEach(d => d.style.transform = `translateY(${-pIdx * 100}%)`);
    prog.style.strokeDashoffset = C * (1 - Math.max(.04, pIdx / (n - 1)));
    stages.forEach((s, k) => s.classList.toggle('on', k <= pIdx));
    pPrev.disabled = pIdx === 0; pNext.disabled = pIdx === n - 1;
  }
  pPrev.addEventListener('click', () => pGo(pIdx - 1));
  pNext.addEventListener('click', () => pGo(pIdx + 1));
  let tx0 = null;   /* Wischen auf dem Handy */
  track.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => { if (tx0 === null) return; const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 40) pGo(pIdx + (d < 0 ? 1 : -1)); tx0 = null; });
  function sizeProcess() { pGo(pIdx); }
  function onProcess() {}

  /* ---- Bögen: Endlos-Karussell wie bryhel.com (superCarousel.js, „Our Products“):
     läuft ständig von selbst nach links (autoplay -2 px/Frame ≈ 120 px/s), weich nachgezogen (lerp .1),
     mit Maus/Finger ziehbar (×2.5), horizontales Trackpad-Wischen (×0.9); zusätzlich schiebt das Seiten-Scrollen mit ---- */
  const rows = $$('.arches-row');
  const carousels = rows.map(row => {
    const items = [...row.children];
    const c = { row, items, offsets: [], wrapW: 0, target: 0, x: 0, drag: false, last: 0 };
    c.measure = () => {
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      c.offsets = items.map(el => el.offsetLeft - items[0].offsetLeft);
      const lastEl = items[items.length - 1];
      c.wrapW = c.offsets[items.length - 1] + lastEl.offsetWidth + gap;
    };
    const wrap = (min, max, v) => { const r = max - min; return (r + (v - min) % r) % r + min; };
    c.dispose = () => items.forEach((el, i) => {
      const w = el.offsetWidth, sx = wrap(-w, c.wrapW - w, c.offsets[i] + c.x);
      el.style.transform = `translate3d(${(sx - c.offsets[i]).toFixed(1)}px, 0, 0)`;
    });
    const down = e => { c.drag = true; c.last = e.touches ? e.touches[0].clientX : e.clientX; row.classList.add('is-dragging'); };
    const move = e => { if (!c.drag) return; const x = e.touches ? e.touches[0].clientX : e.clientX; c.target += (x - c.last) * 2.5; c.last = x; };
    const up = () => { c.drag = false; row.classList.remove('is-dragging'); };
    row.addEventListener('mousedown', down); row.addEventListener('touchstart', down, { passive: true });
    addEventListener('mousemove', move, { passive: true }); row.addEventListener('touchmove', move, { passive: true });
    addEventListener('mouseup', up); row.addEventListener('touchend', up, { passive: true });
    row.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) c.target -= e.deltaX * .9; }, { passive: true });
    row.addEventListener('dragstart', e => e.preventDefault());
    c.measure();
    return c;
  });
  const aReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let aLastY = scrollY, aLastT = 0, aVis = rows.map(() => false);
  rows.forEach((row, i) => new IntersectionObserver(es => { aVis[i] = es[0].isIntersecting; }, { rootMargin: '200px 0px' }).observe(row.parentElement));
  function aRender(t) {
    const dt = aLastT ? Math.min(t - aLastT, 50) : 16.7; aLastT = t;
    const dy = scrollY - aLastY; aLastY = scrollY;
    carousels.forEach((c, i) => {
      if (!aVis[i]) return;
      if (!aReduce && !c.drag) c.target -= 2 * dt / 16.7;
      c.target -= dy * .6;
      c.x += (c.target - c.x) * (1 - Math.pow(.9, dt / 16.7));
      c.dispose();
    });
    requestAnimationFrame(aRender);
  }
  requestAnimationFrame(aRender);
  function onArches() { carousels.forEach(c => c.measure()); }

  /* ---- TZ 10: Karussell wie bryhel.com: Bild translate(o*90%) rotate(o*15°), Text translate(o*100%), 1.2s expo-out, Autoplay ---- */
  const rImgs = $$('.r-img'), lblA = $$('.lbl-a .lbl'), lblB = $$('.lbl-b .lbl'), rl = $('.r-lbls'), rStage = $('.range-stage');
  const rN = rImgs.length; let rIdx = 0; const rPrev = new Array(rN).fill(null);
  function rGo(i) {
    rIdx = (i + rN) % rN;
    for (let k = 0; k < rN; k++) {
      let o = k - rIdx; if (o > rN / 2) o -= rN; if (o < -rN / 2) o += rN;
      const jump = rPrev[k] !== null && Math.abs(o - rPrev[k]) > 1;   /* Umlauf hinten herum ohne sichtbares Durchfliegen */
      [rImgs[k], lblA[k], lblB[k]].forEach(el => el.classList.toggle('jump', jump));
      rImgs[k].style.transform = `translateX(${o * 90}%) rotate(${o * 15}deg)`;
      lblA[k].style.transform = lblB[k].style.transform = `translateX(${o * 100}%)`;
      lblA[k].setAttribute('aria-hidden', o !== 0);
      rPrev[k] = o;
    }
    const w = lblA[rIdx].firstElementChild.getBoundingClientRect().width;
    rl.style.setProperty('--pw', (w + parseFloat(getComputedStyle(rl).fontSize) * .5) + 'px');
  }
  let rTimer;
  function rAuto() { clearInterval(rTimer); rTimer = setInterval(() => rGo(rIdx + 1), 2200); }
  $('.range .prev').addEventListener('click', () => { rGo(rIdx - 1); rAuto(); });
  $('.range .next').addEventListener('click', () => { rGo(rIdx + 1); rAuto(); });
  rStage.addEventListener('mouseenter', () => clearInterval(rTimer));
  rStage.addEventListener('mouseleave', rAuto);
  addEventListener('resize', () => rGo(rIdx));
  rGo(0); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) rAuto();
  document.fonts && document.fonts.ready.then(() => rGo(rIdx));
  // Bestell-Hintergrund: Produkt (Mitte im Foto bei 825/570, Breite ~850 px) auf die mittlere Spalte legen
  const buyBox = $('.buy'), buySlot = $('.buy-prod'), bb = $('.bb');
  function placeBuyBg() {
    if (!buyBox || !buySlot || !bb) return;
    const b = buyBox.getBoundingClientRect(), r = buySlot.getBoundingClientRect();
    const sc = Math.min(r.width * 1.12, innerWidth * .9) / 850;
    const cx = r.left - b.left + r.width / 2, cy = r.top - b.top + r.height * .55;
    bb.style.transform = `translate(${(cx - (1700 + 825) * sc).toFixed(1)}px, ${(cy - (1400 + 570) * sc).toFixed(1)}px) scale(${sc.toFixed(4)})`;
  }
  placeBuyBg(); addEventListener('resize', placeBuyBg); addEventListener('load', placeBuyBg);
  // 3D-Wirkung: jedes Objekt dreht sich langsam hin und her und schwebt; die Maus kippt alle leicht mit
  const ing3d = $$('.ing3d');
  if (ing3d.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let px = 0, py = 0, tx = 0, ty = 0, iVis = false;
    rStage.addEventListener('pointermove', e => { const r = rStage.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; });
    rStage.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    new IntersectionObserver(es => { iVis = es[0].isIntersecting; }).observe(rStage);
    (function iLoop(t) {
      requestAnimationFrame(iLoop);
      if (!iVis) return;
      const s = t / 1000; px += (tx - px) * .06; py += (ty - py) * .06;
      ing3d.forEach((el, k) => {
        const ry = Math.sin(s * .55 + k * 1.3) * 16 + px * 18, rx = Math.cos(s * .45 + k) * 5 - py * 12, fy = Math.sin(s * .9 + k * .8) * 9;
        el.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        el.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        el.style.setProperty('--fy', fy.toFixed(1) + 'px');
        el.style.setProperty('--lx', (50 - ry * 2.6).toFixed(1) + '%');
      });
    })(0);
  }

  /* ---- TZ 13: Bewertungen ---- */
  /* Wie bryhel.com/services (sliderServices.js): Dauer 1.6s expo.inOut, Autoplay 4s,
     Linie füllt sich während des Autoplays; beim Wechsel läuft sie voll (expo.in) und zieht sich nach rechts zurück (expo.out) */
  const revBox = $('.rev-photo'), revSl = $$('.rev-photo .ri'), revTxt = $$('.rev-texts blockquote'), revBar = $('.rev-line span');
  const RD = 1600, RAUTO = 4000, EIO = 'cubic-bezier(.87,0,.13,1)', EIN = 'cubic-bezier(.7,0,.84,0)', EOUT = 'cubic-bezier(.16,1,.3,1)';
  const rReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vIdx = 0, vBusy = false, vProg = 0, vLast = 0, vVisible = false, vHold = false;
  revSl[0].classList.add('on'); revTxt[0].classList.add('on');
  // Textbereich so hoch wie das aktive Zitat (sonst bleibt unter kurzen Zitaten die Höhe des längsten frei)
  const revBox2 = $('.rev-texts');
  function fitRevTxt() { const a = revTxt.find(t => t.classList.contains('on')); if (a && revBox2) revBox2.style.height = a.offsetHeight + 'px'; }
  fitRevTxt(); addEventListener('resize', fitRevTxt); document.fonts && document.fonts.ready.then(fitRevTxt);
  function vGo(dir, to) {
    const n = revSl.length, next = to != null ? to : (vIdx + dir + n) % n;
    if (vBusy || next === vIdx) return;
    vBusy = true; vHold = true;
    const prev = vIdx, sp = revSl[prev], sn = revSl[next], par = innerWidth < 768 ? 25 : 50;
    revTxt.forEach((t, k) => t.classList.toggle('on', k === next));
    fitRevTxt();
    if (!rReduce) {
      sn.classList.add('on');
      const o = { duration: RD, easing: EIO, fill: 'both' };
      sn.animate([{ transform: `translateX(${100 * dir}%)` }, { transform: 'none' }], o);
      sn.firstElementChild.animate([{ transform: `translateX(${-par * dir}%) scale(1.2)` }, { transform: 'none' }], o);
      sp.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-100 * dir}%)`, opacity: .4 }], o);
      sp.firstElementChild.animate([{ transform: 'none' }, { transform: `translateX(${par * dir}%)` }], o);
      // Linie: voll laufen lassen, dann nach rechts zurückziehen
      const from = getComputedStyle(revBar).transform;
      revBar.style.transformOrigin = '0% 50%';
      revBar.animate([{ transform: from === 'none' ? 'scaleX(0)' : from }, { transform: 'scaleX(1)' }], { duration: RD / 2, easing: EIN, fill: 'forwards' })
        .finished.then(() => { revBar.style.transformOrigin = '100% 50%'; return revBar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: RD / 2, easing: EOUT, fill: 'forwards' }).finished; })
        .then(a => { revBar.getAnimations().forEach(x => x.cancel()); revBar.style.transformOrigin = '0% 50%'; revBar.style.transform = 'scaleX(0)'; });
    }
    setTimeout(() => {
      sp.classList.remove('on'); sp.getAnimations().concat(sp.firstElementChild.getAnimations()).forEach(a => a.cancel());
      sn.classList.add('on'); sn.getAnimations().concat(sn.firstElementChild.getAnimations()).forEach(a => a.cancel());
      vIdx = next; vBusy = false; vHold = false; vProg = 0; vLast = 0;
    }, rReduce ? 0 : RD);
  }
  // Autoplay nur, wenn der Abschnitt sichtbar ist
  function vTick(t) {
    if (vVisible && !vHold && !rReduce) {
      if (vLast) vProg += (t - vLast) / RAUTO;
      vLast = t;
      revBar.style.transform = `scaleX(${Math.min(vProg, 1)})`;
      if (vProg >= 1) vGo(1);
    } else vLast = 0;
    requestAnimationFrame(vTick);
  }
  new IntersectionObserver(es => { vVisible = es[0].isIntersecting; }, { threshold: .35 }).observe(revBox);
  requestAnimationFrame(vTick);
  $('.reviews .prev').addEventListener('click', () => vGo(-1));
  $('.reviews .next').addEventListener('click', () => vGo(1));
  // Wischen auf Touch-Geräten
  let vx = null;
  revBox.addEventListener('touchstart', e => { vx = e.touches[0].clientX; }, { passive: true });
  revBox.addEventListener('touchend', e => { if (vx == null) return; const dx = e.changedTouches[0].clientX - vx; if (Math.abs(dx) > 40) vGo(dx < 0 ? 1 : -1); vx = null; }, { passive: true });

  /* Titel-Zeichen klappen auf, sobald der Titel ins Bild kommt (wie bryhel.com initTitles) */
  $$('.flip').forEach(h => {
    $$('.c', h).forEach((c, k) => c.style.transitionDelay = (k * 30) + 'ms');
    const fo = new IntersectionObserver(es => { if (es[0].isIntersecting) { h.classList.add('in'); fo.disconnect(); } }, { rootMargin: '0px 0px 10% 0px' });
    fo.observe(h);
  });

  /* ---- TZ 11 Parallax-Spalten + TZ 12 wachsendes Video ---- */
  const cols = $$('.who-col'), who = $('.who'), wish = $('.wish'), wishMedia = $('.wish-media');
  function onExtra() {
    if (innerWidth > 860) {
      const r = who.getBoundingClientRect();
      cols.forEach(c => c.style.transform = `translateY(${(r.top - innerHeight / 2) * parseFloat(c.dataset.speed) * -1}px)`);
    }
    const w = wish.getBoundingClientRect();
    const p = clamp(-w.top / (wish.offsetHeight - innerHeight), 0, 1);
    wishMedia.style.transform = `scale(${1 + p * (innerWidth > 860 ? .7 : .25)})`;
  }


  /* ---- Nav-Links in Buchstaben zerlegen (Hover-Rolle wie bryhel.com) ---- */
  $$('.bar nav a:not(.pill)').forEach(a => {
    const t = a.textContent; a.setAttribute('aria-label', t); a.textContent = '';
    [...t].forEach((ch, i) => { const c = document.createElement('span'); c.className = 'ch'; c.textContent = ch; c.style.transitionDelay = (i * 22) + 'ms'; c.setAttribute('aria-hidden', 'true'); a.appendChild(c); });
  });

  /* ---- Mobil-Menü (Burger) – Bewegungen 1:1 nach bryhel.com app.min.js ---- */
  const burger = $('.burger'), mBar = $('.bar'), mItems = $$('.bar nav a');
  const XIO = 'cubic-bezier(.87,0,.13,1)', XO = 'cubic-bezier(.16,1,.3,1)';
  let mOpen = false;
  function setMenu(open) {
    if (!burger || open === mOpen || getComputedStyle(burger).display === 'none') return;
    mOpen = open; burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Menü bezárása' : 'Menü megnyitása');
    const [a, b, c] = burger.children, half = burger.offsetHeight / 2 - 1, f = { fill: 'forwards' };
    const nav = $('.bar nav'), closedH = 58, openH = Math.min(innerHeight - 20, nav.offsetTop + nav.offsetHeight + 34);
    const curH = mBar.getBoundingClientRect().height;
    mBar.getAnimations().forEach(x => x.cancel());
    if (open) {
      mBar.classList.add('open'); mBar.classList.remove('closing');
      a.animate([{ transform: getComputedStyle(a).transform }, { transform: `translateY(${half}px) rotate(45deg)` }], { duration: 800, delay: 100, easing: XIO, ...f });
      b.animate([{ transform: 'scaleX(1)', opacity: 1 }, { transform: 'scaleX(0)', opacity: .0001 }], { duration: 800, easing: XIO, ...f });
      c.animate([{ transform: getComputedStyle(c).transform }, { transform: `translateY(${-half}px) rotate(-45deg)` }], { duration: 800, delay: 100, easing: XIO, ...f });
      mBar.animate([{ height: curH + 'px' }, { height: openH + 'px' }], { duration: 1200, easing: XIO, ...f });
      mItems.forEach((it, k) => { it.getAnimations().forEach(x => x.cancel()); it.animate([{ transform: 'translateY(-100%)', opacity: .0001 }, { transform: 'none', opacity: it.classList.contains('on') ? .4 : 1 }], { duration: 1200, delay: 400 + k * 50, easing: XO, ...f }); });
    } else {
      mBar.classList.add('closing'); mBar.classList.remove('open');
      [a, c].forEach(x => x.animate([{ transform: getComputedStyle(x).transform }, { transform: 'none' }], { duration: 800, easing: XIO, ...f }));
      b.animate([{ transform: getComputedStyle(b).transform, opacity: getComputedStyle(b).opacity }, { transform: 'scaleX(1)', opacity: 1 }], { duration: 800, easing: XIO, ...f });
      const h = mBar.animate([{ height: curH + 'px' }, { height: closedH + 'px' }], { duration: 800, easing: XO, ...f });
      mItems.forEach((it, k) => { const o = getComputedStyle(it).opacity; it.getAnimations().forEach(x => x.cancel()); it.animate([{ transform: 'none', opacity: o }, { transform: 'translateY(-100%)', opacity: .0001 }], { duration: 800, delay: k * 50, easing: XO, ...f }); });
      h.finished.then(() => { if (!mOpen) { mBar.classList.remove('closing'); mBar.getAnimations().forEach(x => x.cancel()); mItems.forEach(it => it.getAnimations().forEach(x => x.cancel())); } }).catch(() => {});
    }
  }
  if (burger) {
    burger.addEventListener('click', () => setMenu(!mOpen));
    mItems.forEach(it => it.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    addEventListener('resize', () => { if (getComputedStyle(burger).display === 'none' && mOpen) { mOpen = false; mBar.classList.remove('open', 'closing'); [mBar, ...mItems, ...burger.children].forEach(el => el.getAnimations().forEach(x => x.cancel())); burger.setAttribute('aria-expanded', false); } });
  }

  /* ---- Anker-Übergang: Karte hoch → springen → Karte zur Kopfleiste ---- */
  const pt = $('.pt'), barEl = $('.bar');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let busy = false;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const target = id === 'top' ? document.body : document.getElementById(id);
    e.preventDefault(); if (!target || busy) return;
    const yOf = () => id === 'top' ? 0 : target.getBoundingClientRect().top + scrollY;
    if (reduceMotion) { scrollTo(0, yOf()); return; }
    busy = true;
    pt.style.setProperty('--to-bar', (pt.offsetHeight - Math.min(barEl.offsetHeight, 58)) + 'px');
    pt.className = 'pt up';
    setTimeout(() => {
      scrollTo({ top: yOf(), behavior: 'instant' }); scrollTo({ top: yOf(), behavior: 'instant' });  /* 2× – lazy Bilder können beim ersten Sprung das Layout verschieben */
      const sec = id === 'top' ? $('.hero') : target;
      const items = $$('.rv', sec); items.forEach(el => el.classList.toggle('in', false));
      $$('.bar nav a').forEach(l => l.classList.toggle('on', l === a && !l.classList.contains('pill')));
      setTimeout(() => {
        pt.className = 'pt away';
        setTimeout(() => items.forEach(el => el.classList.toggle('in', true)), 250);
        setTimeout(() => { pt.className = 'pt'; busy = false; }, 820);
      }, 120);
    }, 720);
  });

  let ticking = false;
  function onScroll() { if (ticking) return; ticking = true; requestAnimationFrame(() => { onProcess(); onExtra(); ticking = false; }); }
  function onResize() { sizeProcess(); onArches(); onExtra(); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  document.fonts && document.fonts.ready.then(onResize);
  onResize();

  /* ---- Cursor-Punkt ---- */
  const cur = $('.cursor');
  if (matchMedia('(hover: hover)').matches) {
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; cur.classList.add('show'); });
    document.addEventListener('mouseleave', () => cur.classList.remove('show'));
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
  }

  /* ---- Einblenden ---- */
  function startReveal() {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el, i) => { if (!el.style.transitionDelay) el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  }

  /* ---- Intro ---- */
  const intro = $('.intro');
  if (!root.classList.contains('intro-on')) { startReveal(); return; }
  const panel = $('.intro-panel'), bar = $('.bar');
  function toBar() { panel.style.setProperty('--to-bar', (panel.offsetHeight - bar.offsetHeight) + 'px'); }
  toBar(); addEventListener('resize', toBar);
  const timers = [[150, 's1'], [750, 's2'], [1450, 's3'], [2550, 's4'], [3300, 's5']].map(([t, c]) => setTimeout(() => intro.classList.add(c), t));
  let done = false;
  function finish() {
    if (done) return; done = true; timers.forEach(clearTimeout);
    $$('.hero .rv').forEach((el, i) => el.style.transitionDelay = (900 + i * 140) + 'ms');
    intro.classList.add('live'); root.classList.remove('intro-on'); startReveal(); onResize();
    intro.style.transition = 'opacity .35s ease'; intro.style.opacity = '0';
    setTimeout(() => intro.remove(), 400);
  }
  setTimeout(finish, 3700);
  intro.addEventListener('click', finish);
  addEventListener('keydown', e => { if (e.key === 'Escape') finish(); });
})();
});
