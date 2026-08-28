'use strict';
const WD = new Date('2012-08-30T00:00:00');
const CODE = '30-08-2012';
const IMGS = [
  {src:'images/six.jpeg',  alt:'Mama and Atha at the beach'},
  {src:'images/two.jpeg',  alt:'Mama and Atha — a travel memory'},
  {src:'images/one.jpeg',  alt:'The family — early days'},
  {src:'images/seven.jpeg',alt:'The family — rooftop'},
  {src:'images/three.jpeg',alt:'The family — festive night'},
  {src:'images/four.jpeg', alt:'The family — night together'},
  {src:'images/five.jpeg', alt:'The whole family at a temple'},
  {src:'images/eight.jpeg',alt:'Mama and Atha — city adventure'},
];

/* ── CURSOR ── */
const CUR = document.getElementById('CUR');
const CRG = document.getElementById('CRG');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  CUR.style.left = mx + 'px'; CUR.style.top = my + 'px';
}, {passive: true});
(function loop() {
  rx += (mx - rx) * .1; ry += (my - ry) * .1;
  CRG.style.left = rx + 'px'; CRG.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('button,input,a,.gI,.lbX,.lbNV,.RBT,.EBT').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
});

/* ── PROGRESS ── */
window.addEventListener('scroll', () => {
  const p = (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100;
  document.getElementById('PRG').style.width = p + '%';
}, {passive: true});

/* ── STARS / DUST CANVAS ── */
(function() {
  const cv = document.getElementById('SC'), ctx = cv.getContext('2d');
  let W, H, aId;
  const rsz = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  addEventListener('resize', rsz); rsz();
  const stars = Array.from({length: 220}, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.6 + .3, a: Math.random(),
    ph: Math.random() * Math.PI * 2, sp: Math.random() * .0006 + .0002
  }));
  const dust = Array.from({length: 50}, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 2.4 + .8, a: Math.random() * .11 + .04,
    vy: Math.random() * .0004 + .0001, vx: (Math.random() - .5) * .00015
  }));
  let t = 0;
  (function draw() {
    ctx.clearRect(0, 0, W, H); t += .016;
    stars.forEach(s => {
      const al = s.a * (.5 + .5 * Math.sin(t * 80 * s.sp + s.ph));
      ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245,240,228,' + al.toFixed(3) + ')'; ctx.fill();
    });
    dust.forEach(d => {
      d.y -= d.vy; d.x += d.vx;
      if (d.y < -.01) { d.y = 1; d.x = Math.random(); }
      const al = d.a * (.5 + .5 * Math.sin(t * .4 + d.x * 12));
      ctx.beginPath(); ctx.arc(d.x * W, d.y * H, d.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(201,168,76,' + al.toFixed(3) + ')'; ctx.fill();
    });
    aId = requestAnimationFrame(draw);
  })();
  window._stopStars = () => cancelAnimationFrame(aId);
})();

/* ── DATE INPUT ── */
const DI = document.getElementById('DI');
const LE = document.getElementById('LE');
const LOCK = document.getElementById('LOCK');
let unlocked = false;

DI.addEventListener('input', e => {
  let v = e.target.value.replace(/[^0-9]/g, '');
  if (v.length > 2) v = v.slice(0, 2) + '-' + v.slice(2);
  if (v.length > 5) v = v.slice(0, 5) + '-' + v.slice(5);
  if (v.length > 10) v = v.slice(0, 10);
  e.target.value = v;
  LE.textContent = ''; DI.classList.remove('bad');
  if (v.length === 10) checkCode(v);
});

function checkCode(v) {
  if (unlocked) return;
  if (v === CODE) {
    unlocked = true; DI.classList.add('ok');
    const shk = document.getElementById('SHK');
    shk.style.transform = 'translateY(-18px)'; shk.style.opacity = '0';
    burstLock();
    setTimeout(() => { LOCK.classList.add('exit'); showParty(); }, 1700);
  } else {
    DI.classList.add('bad');
    LE.textContent = '\u201cHmm\u2026 that\u2019s not the date that changed everything.\u201d \u{1F49B}';
    setTimeout(() => { DI.classList.remove('bad'); DI.value = ''; }, 2100);
  }
}

function burstLock() {
  const cv = document.getElementById('SC'), ctx = cv.getContext('2d');
  const cx = cv.width / 2, cy = cv.height / 2;
  const ps = Array.from({length: 90}, () => {
    const a = Math.random() * Math.PI * 2, sp = Math.random() * 7 + 2;
    return {x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            r: Math.random() * 3 + 1, life: 1,
            col: Math.random() > .5 ? '201,168,76' : '196,133,122'};
  });
  (function b() {
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .09; p.life -= .017; p.r *= .98;
      if (p.life > 0) {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + p.col + ',' + p.life.toFixed(2) + ')'; ctx.fill();
      }
    });
    if (ps.some(p => p.life > 0)) requestAnimationFrame(b);
  })();
}

/* ── PARTY SCREEN ── */
let confId;
function showParty() {
  const PTY = document.getElementById('PTY');
  PTY.removeAttribute('aria-hidden'); PTY.classList.add('on');
  startConfetti();
  setTimeout(() => document.getElementById('PW').classList.add('s'), 200);
  setTimeout(() => document.getElementById('PM').classList.add('s'), 800);
  setTimeout(() => document.getElementById('PS').classList.add('s'), 1500);
  setTimeout(() => document.getElementById('EB').classList.add('s'), 2100);
}

document.getElementById('EB').addEventListener('click', () => {
  const PTY = document.getElementById('PTY');
  PTY.classList.add('off'); cancelAnimationFrame(confId);
  setTimeout(() => {
    PTY.style.display = 'none'; LOCK.style.display = 'none';
    if (window._stopStars) window._stopStars();
    const STR = document.getElementById('STR');
    STR.classList.add('on'); window.scrollTo(0, 0);
    initMain();
  }, 900);
});

function startConfetti() {
  const cv = document.getElementById('CC'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const C = ['#c9a84c','#e8d08a','#c4857a','#e8b4ad','#f5f0e8','#6b2d3e','#ffd700'];
  const E = ['\u{1F389}','\u2728','\u{1F48D}','\u{1F973}','\u{1F38A}','\u2764\uFE0F'];
  const ps = Array.from({length: 90}, () => {
    const fl = Math.random() > .5;
    return {
      x: fl ? -15 : cv.width + 15, y: Math.random() * cv.height * .45,
      w: Math.random() * 11 + 4, h: Math.random() * 6 + 2,
      col: C[Math.floor(Math.random() * C.length)],
      rot: Math.random() * Math.PI * 2, rs: (Math.random() - .5) * .15,
      vx: fl ? Math.random() * 6 + 3 : -(Math.random() * 6 + 3),
      vy: Math.random() * 2 - .3, g: .1,
      isE: Math.random() < .06, em: E[Math.floor(Math.random() * E.length)], life: 1
    };
  });
  (function d() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    let alive = false;
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .995; p.rot += p.rs;
      if (p.y > cv.height + 50) p.life = 0;
      if (p.life <= 0) return; alive = true;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, p.life);
      if (p.isE) { ctx.font = '18px serif'; ctx.fillText(p.em, -9, 7); }
      else { ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      ctx.restore();
    });
    if (alive) confId = requestAnimationFrame(d);
  })();
}

/* ── MAIN INIT ── */
function initMain() {
  initReveal(); startCounter(); initPhrases(); initClimax(); initFuture(); initFilmDrag();
}

/* ── REVEAL SYSTEM ── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); }
    });
  }, {threshold: .1});
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));
  const hp = document.getElementById('HPIC');
  if (hp) {
    const o2 = new IntersectionObserver(([e]) => { if (e.isIntersecting) hp.classList.add('z'); }, {threshold: .25});
    o2.observe(hp);
  }
}

/* ── LIVE COUNTER ── */
function startCounter() {
  function tick() {
    const now = new Date(), diff = now - WD;
    const tS = Math.floor(diff / 1000), tM = Math.floor(tS / 60),
          tH = Math.floor(tM / 60), tD = Math.floor(tH / 24);
    let y = now.getFullYear() - WD.getFullYear(), mo = now.getMonth() - WD.getMonth();
    if (now.getDate() < WD.getDate()) mo--;
    if (mo < 0) { mo += 12; y--; }
    set('CM', y * 12 + mo); set('CD', tD); set('CH', tH); set('CMN', tM); set('CS', tS);
  }
  function set(id, val) {
    const el = document.getElementById(id); if (el) el.textContent = val.toLocaleString();
  }
  tick(); setInterval(tick, 1000);
}

/* ── PHRASE REVEALS ── */
function initPhrases() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('a'); });
  }, {threshold: .35});
  document.querySelectorAll('[data-ph]').forEach(el => obs.observe(el));
}

/* ── CLIMAX ── */
function initClimax() {
  const sec = document.getElementById('CLX'), bg = document.getElementById('CXBG');
  const steps = [
    {id:'CL1',d:0},{id:'CL2',d:420},{id:'CL3',d:840},{id:'CLB',d:1700},{id:'CLE',d:2700}
  ];
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    bg.classList.add('on');
    steps.forEach(({id, d}) => setTimeout(() => {
      const el = document.getElementById(id); if (el) el.classList.add('on');
    }, d));
    startCxParticles(); obs.unobserve(sec);
  }, {threshold: .25});
  obs.observe(sec);
}
function startCxParticles() {
  const cv = document.getElementById('CXPC'); if (!cv) return;
  cv.width = cv.offsetWidth || innerWidth; cv.height = cv.offsetHeight || innerHeight;
  const ctx = cv.getContext('2d');
  const ps = Array.from({length: 72}, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    r: Math.random() * 2.3 + .5, a: Math.random() * .36 + .1,
    vy: Math.random() * .42 + .12, vx: (Math.random() - .5) * .26
  }));
  (function d() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => {
      p.y -= p.vy; p.x += p.vx;
      if (p.y < -5) { p.y = cv.height; p.x = Math.random() * cv.width; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(201,168,76,' + p.a + ')'; ctx.fill();
    });
    requestAnimationFrame(d);
  })();
}

/* ── FUTURE PARTICLES ── */
function initFuture() {
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; startFutParticles(); obs.unobserve(e.target);
  }, {threshold: .2});
  obs.observe(document.getElementById('FUT'));
}
function startFutParticles() {
  const cv = document.getElementById('FTPC'); if (!cv) return;
  cv.width = cv.offsetWidth || innerWidth; cv.height = cv.offsetHeight || innerHeight;
  const ctx = cv.getContext('2d');
  const CH = ['\u2764', '\u2726', '\u00B7', '\u2727', '\u2661'];
  const ps = Array.from({length: 58}, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    sz: Math.random() * 14 + 7, a: Math.random() * .25 + .06,
    vy: Math.random() * .5 + .12, vx: (Math.random() - .5) * .2,
    ch: CH[Math.floor(Math.random() * CH.length)]
  }));
  (function d() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => {
      p.y -= p.vy; p.x += p.vx;
      if (p.y < -20) { p.y = cv.height + 10; p.x = Math.random() * cv.width; }
      ctx.globalAlpha = p.a; ctx.font = p.sz + 'px serif';
      ctx.fillStyle = '#c4857a'; ctx.fillText(p.ch, p.x, p.y);
    });
    ctx.globalAlpha = 1; requestAnimationFrame(d);
  })();
}

/* ── FILM STRIP DRAG ── */
function initFilmDrag() {
  const fw = document.getElementById('FW'); if (!fw) return;
  let dragging = false, startX = 0, scrollL = 0;
  fw.addEventListener('mousedown', e => { dragging = true; startX = e.pageX - fw.offsetLeft; scrollL = fw.scrollLeft; fw.style.cursor = 'grabbing'; });
  fw.addEventListener('mousemove', e => { if (!dragging) return; fw.scrollLeft = scrollL - (e.pageX - fw.offsetLeft - startX); });
  fw.addEventListener('mouseup', () => { dragging = false; fw.style.cursor = 'grab'; });
  fw.addEventListener('mouseleave', () => { dragging = false; fw.style.cursor = 'grab'; });
}

/* ── PARALLAX ON SCROLL ── */
window.addEventListener('scroll', () => {
  const sy = scrollY;
  const hi = document.querySelector('#HPIC img');
  if (hi) hi.style.transform = 'translateY(' + sy * .04 + 'px) scale(' + (1 + sy * .00003) + ')';
  const cb = document.getElementById('CXBG');
  if (cb) {
    const r = document.getElementById('CLX').getBoundingClientRect();
    cb.style.transform = 'scale(1.12) translateY(' + (-r.top * .04) + 'px)';
  }
}, {passive: true});

/* ── MOUSE PARALLAX ── */
document.addEventListener('mousemove', e => {
  const dx = (e.clientX - innerWidth / 2) / innerWidth;
  const dy = (e.clientY - innerHeight / 2) / innerHeight;
  document.querySelectorAll('.chPW img').forEach(img => {
    const r = img.getBoundingClientRect();
    if (r.top > -300 && r.bottom < innerHeight + 300)
      img.style.transform = 'translate(' + dx * 7 + 'px,' + dy * 4 + 'px)';
  });
}, {passive: true});

/* ── LIGHTBOX ── */
let curImg = 0;
const LB = document.getElementById('LB');
const LBI = document.getElementById('LBI');
LBI.style.transition = 'opacity .25s';

window.openLB = function(i) {
  curImg = i; LBI.src = IMGS[i].src; LBI.alt = IMGS[i].alt;
  LB.classList.add('on'); document.body.style.overflow = 'hidden';
};
function closeLB() { LB.classList.remove('on'); document.body.style.overflow = ''; }
function prevLB() {
  curImg = (curImg - 1 + IMGS.length) % IMGS.length;
  LBI.style.opacity = '0';
  setTimeout(() => { LBI.src = IMGS[curImg].src; LBI.alt = IMGS[curImg].alt; LBI.style.opacity = '1'; }, 230);
}
function nextLB() {
  curImg = (curImg + 1) % IMGS.length;
  LBI.style.opacity = '0';
  setTimeout(() => { LBI.src = IMGS[curImg].src; LBI.alt = IMGS[curImg].alt; LBI.style.opacity = '1'; }, 230);
}
document.getElementById('LBX').addEventListener('click', closeLB);
document.getElementById('LBP').addEventListener('click', prevLB);
document.getElementById('LBN').addEventListener('click', nextLB);
LB.addEventListener('click', e => { if (e.target === LB) closeLB(); });
document.addEventListener('keydown', e => {
  if (!LB.classList.contains('on')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') prevLB();
  if (e.key === 'ArrowRight') nextLB();
});

/* ── REPLAY ── */
document.getElementById('RBT').addEventListener('click', () => location.reload());
