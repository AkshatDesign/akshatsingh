/* ==========================================================================
   VICE CITY DISTRICTS — UNIFIED SUBPAGE RUNTIME + DELIGHT ENGINE (v6)
   Powers across all 5 distinct case study subpages:
     1. Unified 3-Zone Vice City Fixed Navbar (mainpage logo, no "Vice City" text)
     2. ViceFX Delight Engine: Neon Spark Bursts, Web Audio Tactile Micro-SFX,
        Scroll-Choreographed Reveals, Animated Number Count-Ups, 3D Spotlight Tilt
     3. Fullscreen Lightbox for [data-zoom] media frames
     4. Chibi 32-Bit Pixel Tommy Vercetti Website Guide (.vcg)
     5. 5-District Fast-Travel Footer Bar synced with Resident Pass stamps
     6. Exact Main-Page Car Radio (.rad) with 5 Web Audio Synth Stations
   ========================================================================== */
(function () {
  const DISTRICTS = [
    {
      key: 'fix-my-itch',
      stamp: 'fix-my-itch',
      num: '01',
      city: 'Ocean Beach',
      project: 'FixMyItch',
      stat: '10,000+ founder problems · 3m 07s avg. session',
      img: '/assets/images/mockup-fix-my-itch.webp',
      color: '#FF2E88',
      url: '/fix-my-itch/',
      liveUrl: 'https://razorpay.com/m/fix-my-itch/',
      liveLabel: 'Live Site ↗',
      nav: [
        { id: 'overview', label: 'Itch Wall' },
        { id: 'craft', label: 'Blueprint' },
        { id: 'gallery', label: 'Filmstrip' },
        { id: 'results', label: 'Awards' }
      ]
    },
    {
      key: 'magic-checkout',
      stamp: 'magic-checkout',
      num: '02',
      city: 'Starfish Island',
      project: 'Magic Checkout',
      stat: '5× faster checkout · −36.4% RTO · 12 islands',
      img: '/assets/images/mockup-magic-checkout-v3.webp',
      color: '#21E6D1',
      url: '/magic-checkout/',
      liveUrl: 'https://razorpay.com/magic-checkout/',
      liveLabel: 'Live Site ↗',
      nav: [
        { id: 'overview', label: 'ROI Lab' },
        { id: 'islands', label: '12 Islands' },
        { id: 'craft', label: 'RTO Radar' },
        { id: 'sky-section', label: 'Results' },
        { id: 'reflection', label: 'Voices' }
      ]
    },
    {
      key: 'agentic-payments',
      stamp: 'razorpay-agentic-payments',
      num: '03',
      city: 'Downtown Vice',
      project: 'Agentic Payments',
      stat: '5 breakpoints · 13+ launch partners · 0 bugs',
      img: '/assets/images/mockup-agentic-payments.webp',
      color: '#FF8A2A',
      url: '/razorpay-agentic-payments/',
      liveUrl: 'https://razorpay.com/agentic-payments/',
      liveLabel: 'Live Site ↗',
      nav: [
        { id: 'overview', label: 'System' },
        { id: 'suite', label: '3 Surfaces' },
        { id: 'build', label: 'Pipeline' },
        { id: 'responsive', label: 'Devices' },
        { id: 'results', label: 'Press' }
      ]
    },
    {
      key: 'ai-launches',
      stamp: 'razorpay-ai-launches',
      num: '04',
      city: 'Vice Point',
      project: 'India AI Impact',
      stat: '4 live AI launches · 14-day summit sprint',
      img: '/assets/images/mockup-ai-launches.webp',
      color: '#21E6D1',
      url: '/razorpay-ai-launches/',
      liveUrl: 'https://razorpay.com/m/india-ai-impact-summit-2026-razorpay-launches/',
      liveLabel: 'Live Site ↗',
      nav: [
        { id: 'overview', label: 'Showcase' },
        { id: 'launches', label: '4 Unveils' },
        { id: 'process', label: '14-Day Sprint' },
        { id: 'results', label: 'Scorecard' }
      ]
    },
    {
      key: 'journey',
      stamp: 'journey',
      num: '05',
      city: 'Little Havana',
      project: 'Journey',
      stat: '3 connected legs · live conflict resolution',
      img: '/assets/images/journey-cover-v2.jpg',
      color: '#FFD36B',
      url: '/journey/',
      liveUrl: 'https://www.figma.com/design/xsINV0vO8eoy53lH5GeV0V/Journey-App---Multi-Travel-UI-Design---AKSHAT-SINGH?node-id=0-1&t=bRnfDkt2r72Zo9ve-1',
      liveLabel: 'Figma File ↗',
      nav: [
        { id: 'problem', label: 'Chaos vs Calm' },
        { id: 'principles', label: 'Conflict Lab' },
        { id: 'decisions', label: 'Decisions' },
        { id: 'flow', label: 'Flow' },
        { id: 'screens', label: 'Prototype' }
      ]
    },
    {
      key: 'razorsense',
      stamp: 'razorsense',
      num: '06',
      city: 'Washington Beach',
      project: 'RazorSense',
      stat: '4 emotional states · 8 living Blade primitives',
      img: '/assets/images/mockup-razorsense-v2.webp',
      color: '#4F8BFF',
      url: '/razorsense/',
      liveUrl: 'https://razorpay.com/razorsense/',
      liveLabel: 'Live Site ↗',
      nav: [
        { id: 'philosophy', label: 'Philosophy' },
        { id: 'glyph', label: 'The Glyph' },
        { id: 'flutes', label: 'The Flutes' },
        { id: 'components', label: '8 Primitives' },
        { id: 'build', label: 'Framer Build' }
      ]
    }
  ];

  const ARCHIVE_PAGE = {
    key: 'archive',
    isArchive: true,
    city: 'Portfolio Vault',
    project: 'Portfolio Archives',
    color: '#FF2E88',
    url: '/archive/',
    liveUrl: '/',
    liveLabel: '← Portfolio Home',
    liveInternal: true,
    nav: [
      { id: 'ed-2026', label: "'26 Current" },
      { id: 'ed-2024', label: "'24–25" },
      { id: 'ed-2023', label: "'23" },
      { id: 'ed-2022', label: "'22" },
      { id: 'manifesto', label: 'Connect' }
    ]
  };

  const key = document.body && document.body.getAttribute('data-project');
  const active = key === 'archive' ? ARCHIVE_PAGE : DISTRICTS.find(d => d.key === key);
  if (!active) return;

  // Record Resident Pass stamp (only for the 5 case study districts)
  let visited = new Set();
  try {
    visited = new Set(JSON.parse(localStorage.getItem('vc_stamps') || '[]'));
    if (!active.isArchive && active.stamp) {
      visited.add(active.stamp);
      localStorage.setItem('vc_stamps', JSON.stringify([...visited]));
    }
  } catch (_) {}

  /* ========================================================================
     0. VICEFX DELIGHT ENGINE (Sparks · Micro-SFX · Reveals · Counters · Tilt)
     ======================================================================== */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sparkCanvas = document.createElement('canvas');
  sparkCanvas.id = 'vcSparkCanvas';
  sparkCanvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sparkCanvas);
  const sCtx = sparkCanvas.getContext('2d');
  let particles = [];
  let sparkRaf = 0;

  function resizeSpark() {
    sparkCanvas.width = innerWidth * Math.min(2, devicePixelRatio || 1);
    sparkCanvas.height = innerHeight * Math.min(2, devicePixelRatio || 1);
    sCtx.setTransform(Math.min(2, devicePixelRatio || 1), 0, 0, Math.min(2, devicePixelRatio || 1), 0, 0);
  }
  resizeSpark();
  addEventListener('resize', resizeSpark, { passive: true });

  function runSparks() {
    sCtx.clearRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.rot += p.vr;
      p.life -= 0.022;
      sCtx.save();
      sCtx.globalAlpha = Math.max(0, p.life);
      sCtx.translate(p.x, p.y);
      sCtx.rotate(p.rot);
      sCtx.fillStyle = p.c;
      if (p.shape === 'rect') {
        sCtx.fillRect(-p.s * 0.6, -p.s * 0.35, p.s * 1.2, p.s * 0.7);
      } else {
        sCtx.beginPath();
        sCtx.arc(0, 0, p.s * 0.48, 0, Math.PI * 2);
        sCtx.fill();
      }
      sCtx.restore();
    }
    if (particles.length) sparkRaf = requestAnimationFrame(runSparks);
    else { sparkRaf = 0; sCtx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  function burst(x, y, colors) {
    if (RM) return;
    const palette = colors || ['#FF2E88', '#21E6D1', '#FFD36B', '#FF8A2A', '#FFF5EE'];
    const cx = typeof x === 'number' ? x : innerWidth * 0.5;
    const cy = typeof y === 'number' ? y : innerHeight * 0.45;
    for (let i = 0; i < 34; i++) {
      const ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.35;
      const spd = 2.6 + Math.random() * 6.8;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.6,
        s: 4 + Math.random() * 5,
        c: palette[i % palette.length],
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.25,
        shape: i % 2 === 0 ? 'rect' : 'dot',
        life: 0.9 + Math.random() * 0.45
      });
    }
    if (!sparkRaf) sparkRaf = requestAnimationFrame(runSparks);
  }

  let fxAc = null;
  function beep(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!fxAc) fxAc = new AC();
      if (fxAc.state === 'suspended') fxAc.resume();
      const t = fxAc.currentTime;
      const playNote = (freq, dur, delay, vol, type) => {
        const o = fxAc.createOscillator(), g = fxAc.createGain();
        o.type = type || 'triangle';
        o.frequency.setValueAtTime(freq, t + delay);
        g.gain.setValueAtTime(0.0001, t + delay);
        g.gain.linearRampToValueAtTime(vol, t + delay + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
        o.connect(g); g.connect(fxAc.destination);
        o.start(t + delay); o.stop(t + delay + dur + 0.02);
      };
      if (kind === 'success') {
        playNote(523.25, 0.14, 0, 0.06, 'triangle');
        playNote(659.25, 0.16, 0.07, 0.06, 'triangle');
        playNote(783.99, 0.24, 0.14, 0.07, 'sine');
      } else if (kind === 'stamp') {
        playNote(170, 0.11, 0, 0.09, 'sine');
        playNote(340, 0.09, 0.03, 0.05, 'triangle');
      } else if (kind === 'warn') {
        playNote(310, 0.12, 0, 0.055, 'sawtooth');
        playNote(240, 0.14, 0.08, 0.05, 'sawtooth');
      } else {
        playNote(680, 0.055, 0, 0.035, 'triangle');
      }
    } catch (_) {}
  }

  // Scroll reveals
  function initReveals() {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;
    if (RM || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (!ent.isIntersecting) return;
        const d = Number(ent.target.getAttribute('data-delay') || 0);
        setTimeout(() => ent.target.classList.add('is-in'), d);
        io.unobserve(ent.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => io.observe(el));
  }

  // Animated tabular number count-ups
  function initCounters() {
    const els = Array.from(document.querySelectorAll('[data-count]'));
    if (!els.length) return;
    const run = el => {
      const target = parseFloat(el.getAttribute('data-count'));
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = (el.getAttribute('data-count') || '').includes('.') ? 2 : 0;
      if (RM || isNaN(target)) { el.textContent = prefix + el.getAttribute('data-count') + suffix; return; }
      const dur = 950;
      const t0 = performance.now();
      (function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = prefix + (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (!ent.isIntersecting) return;
        run(ent.target);
        io.unobserve(ent.target);
      });
    }, { threshold: 0.35 });
    els.forEach(el => io.observe(el));
  }

  // 3D pointer tilt & neon spotlight
  function initTilt() {
    if (RM || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach(card => {
      const max = parseFloat(card.getAttribute('data-tilt')) || 6;
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        const rx = (0.5 - py) * max * 2;
        const ry = (px - 0.5) * max * 2;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  window.ViceFX = { burst, beep, initReveals, initCounters, initTilt };
  initReveals();
  initCounters();
  initTilt();

  /* ========================================================================
     1. UNIFIED 3-ZONE VICE CITY NAVBAR + MOBILE DRAWER + SCROLL PROGRESS
     ======================================================================== */
  const header = document.createElement('header');
  header.className = 'vc-nav';
  header.setAttribute('role', 'banner');
  header.innerHTML =
    `<div class="vc-nav-in">` +
      `<a class="vc-brand" href="/#projects" aria-label="Akshat Singh — Back to portfolio"><img class="vc-logo-img" src="/assets/images/home-1.webp" alt="Akshat Singh" width="147" height="40"></a>` +
      `<nav class="vc-links" aria-label="Case study sections">` +
        active.nav.map(item => `<a href="#${item.id}" data-sec="${item.id}">${item.label}</a>`).join('') +
      `</nav>` +
      `<div class="vc-actions">` +
        `<button class="vo-nav-play" type="button" data-open-game title="Play Vice City Ocean Drive (Shift+G)"><svg viewBox="0 0 12 12" aria-hidden="true"><polygon points="2,1 11,6 2,11"/></svg><span>Play Game</span></button>` +
        `<a class="vc-cta" href="${active.liveUrl}"${active.liveInternal ? '' : ' target="_blank" rel="noopener"'}>${active.liveLabel}</a>` +
        `<button class="vc-burger" type="button" aria-label="Toggle section menu" aria-expanded="false"><span><b></b><b></b><b></b></span></button>` +
      `</div>` +
    `</div>` +
    `<div class="vc-prog" id="vcProg" aria-hidden="true"></div>`;

  const drawer = document.createElement('div');
  drawer.className = 'vc-drawer';
  drawer.setAttribute('aria-label', 'Mobile section navigation');
  drawer.innerHTML =
    active.nav.map(item => `<a href="#${item.id}" data-sec="${item.id}"><span>${item.label}</span><span>→</span></a>`).join('') +
    (active.isArchive ? '' : `<a href="/archive/"><span>Archive</span><span>→</span></a>`) +
    `<a href="#" data-open-game><span>Play Game</span><span>▶</span></a>` +
    `<a href="/#projects"><span>All Projects</span><span>←</span></a>`;

  document.body.insertBefore(drawer, document.body.firstChild);
  document.body.insertBefore(header, document.body.firstChild);

  const burger = header.querySelector('.vc-burger');
  const progEl = header.querySelector('#vcProg');
  const navLinks = Array.from(document.querySelectorAll('.vc-links a, .vc-drawer a[data-sec]'));

  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });

  const targets = active.nav.map(item => ({ id: item.id, el: document.getElementById(item.id) })).filter(item => item.el);
  function updateScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (progEl) progEl.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    let currentId = '';
    const probe = scrollY + 170;
    for (let i = 0; i < targets.length; i++) {
      const top = targets[i].el.getBoundingClientRect().top + scrollY;
      if (probe >= top) currentId = targets[i].id;
    }
    navLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === currentId));
  }
  addEventListener('scroll', updateScroll, { passive: true });
  addEventListener('resize', updateScroll, { passive: true });
  updateScroll();

  /* ========================================================================
     1B. FULLSCREEN MEDIA LIGHTBOX FOR [data-zoom] FRAMES
     ======================================================================== */
  (function initLightbox() {
    const lb = document.createElement('div');
    lb.className = 'cs-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Enlarged media viewer');
    lb.innerHTML =
      `<button class="cs-lb-close" type="button" aria-label="Close image">✕</button>` +
      `<img class="cs-lb-img" alt="">` +
      `<div class="cs-lb-cap"></div>`;
    document.body.appendChild(lb);

    const imgEl = lb.querySelector('.cs-lb-img');
    const capEl = lb.querySelector('.cs-lb-cap');
    const closeBtn = lb.querySelector('.cs-lb-close');

    function syncTall() {
      const isTall = imgEl.naturalWidth > 0 && imgEl.naturalHeight > imgEl.naturalWidth * 1.65;
      lb.classList.toggle('tall-doc', isTall);
    }
    imgEl.addEventListener('load', syncTall);

    function openLb(src, alt, cap) {
      lb.classList.remove('tall-doc');
      imgEl.src = src; imgEl.alt = alt || ''; capEl.textContent = cap || alt || '';
      lb.classList.add('open');
      lb.scrollTop = 0;
      if (imgEl.complete) syncTall();
      closeBtn.focus();
    }
    function closeLb() { lb.classList.remove('open'); lb.classList.remove('tall-doc'); }

    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-zoom-src]');
      if (btn) {
        const src = btn.getAttribute('data-zoom-src');
        if (src) openLb(src, btn.getAttribute('data-zoom-cap') || '', btn.getAttribute('data-zoom-cap') || '');
        return;
      }
      const frame = e.target.closest('[data-zoom]');
      if (!frame) return;
      const img = frame.tagName === 'IMG' ? frame : frame.querySelector('img');
      if (!img || !img.src) return;
      openLb(img.src, img.alt, frame.getAttribute('data-zoom-cap') || img.alt || '');
    });
    closeBtn.addEventListener('click', closeLb);
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
  })();

  /* ========================================================================
     2. 5-DISTRICT FAST-TRAVEL FOOTER BAR (.vc-travel)
     ======================================================================== */
  const activeIdx = DISTRICTS.findIndex(d => d.key === active.key);
  const nextDistrict = activeIdx >= 0 ? DISTRICTS[(activeIdx + 1) % DISTRICTS.length] : null;
  const nextBannerHtml = nextDistrict
    ? `<a class="vc-next" href="${nextDistrict.url}" style="--nc:${nextDistrict.color}">` +
        `<div class="vc-next-thumb"><img src="${nextDistrict.img}" alt="${nextDistrict.project} preview" loading="lazy" referrerpolicy="no-referrer"></div>` +
        `<div class="vc-next-body">` +
          `<div class="vc-next-kicker">Up Next · District ${nextDistrict.num} · ${nextDistrict.city}</div>` +
          `<div class="vc-next-title">${nextDistrict.project}</div>` +
          `<div class="vc-next-stat">${nextDistrict.stat}</div>` +
        `</div>` +
        `<div class="vc-next-go">Next Case Study →</div>` +
      `</a>`
    : '';

  const travel = document.createElement('section');
  travel.className = 'vc-travel';
  travel.setAttribute('aria-label', 'Vice City District Fast Travel');
  travel.innerHTML =
    `<div class="vc-travel-in">` +
      nextBannerHtml +
      `<div class="vc-travel-top">` +
        `<div>` +
          `<div class="vc-travel-eyebrow">Vice City Districts · ${visited.size} / ${DISTRICTS.length} Explored</div>` +
          `<h2 class="vc-travel-h">Explore Another District</h2>` +
        `</div>` +
        `<div class="vc-travel-acts">` +
          `<button class="vc-travel-home" type="button" data-open-game>Play Vice Drive</button>` +
          (active.isArchive ? '' : `<a class="vc-travel-home" href="/archive/">Archive</a>`) +
          `<a class="vc-travel-home" href="/#projects">← Back to Portfolio</a>` +
        `</div>` +
      `</div>` +
      `<div class="vc-districts">` +
        DISTRICTS.map(d => {
          const isCur = d.key === active.key;
          const isDone = visited.has(d.stamp);
          const flag = isCur ? 'Here' : (isDone ? 'Cleared ✓' : 'Enter →');
          return (
            `<a class="vc-dcard${isCur ? ' current' : ''}" href="${d.url}" style="--dc:${d.color}"${isCur ? ' aria-current="page"' : ''}>` +
              `<div class="vc-dcard-meta"><span>District ${d.num}</span><span class="vc-dcard-flag">${flag}</span></div>` +
              `<div class="vc-dcard-city">${d.city}</div>` +
              `<div class="vc-dcard-proj">${d.project}</div>` +
            `</a>`
          );
        }).join('') +
      `</div>` +
    `</div>`;
  document.body.appendChild(travel);

  /* ========================================================================
     4. EXACT MAIN PAGE CAR RADIO (.rad) — 5 WEB AUDIO SYNTH STATIONS
     ======================================================================== */
  (function initRadio() {
    if (document.getElementById('rad')) return;
    const box = document.createElement('div');
    box.className = 'rad hint';
    box.id = 'rad';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Car radio');
    box.innerHTML =
      `<div class="rad-in">` +
        `<div class="rad-top">` +
          `<div class="rad-k"><div class="knob" id="radVol" role="slider" tabindex="0" aria-label="Power and volume" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60"></div><small>Pwr · Vol</small></div>` +
          `<div class="rad-lcd" aria-live="polite">` +
            `<div class="lcd-r"><span class="lcd-st">ST</span><span class="lcd-f" id="radF">--.-</span><span class="lcd-u">FM</span><span class="rad-eq" id="radEq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>` +
            `<div class="lcd-n" id="radN">Tap to tune in</div>` +
            `<div class="lcd-s" aria-hidden="true"><i class="nd" id="radNd"></i></div>` +
          `</div>` +
          `<div class="rad-k"><div class="knob" id="radTune" role="button" tabindex="0" aria-label="Tune: next station"></div><small>Tune</small></div>` +
        `</div>` +
        `<div class="rad-bot">` +
          `<div class="rad-pre" role="group" aria-label="Station presets">` +
            `<button class="rad-p" type="button" aria-pressed="false" aria-label="Wave 103">1</button>` +
            `<button class="rad-p" type="button" aria-pressed="false" aria-label="Emotion 98.3">2</button>` +
            `<button class="rad-p" type="button" aria-pressed="false" aria-label="Fever 105">3</button>` +
            `<button class="rad-p" type="button" aria-pressed="false" aria-label="Flash FM">4</button>` +
            `<button class="rad-p" type="button" aria-pressed="false" aria-label="V-Rock">5</button>` +
          `</div>` +
          `<div class="rad-tape" aria-hidden="true"><i class="reel"></i><i class="reel"></i></div>` +
        `</div>` +
      `</div>`;
    document.body.appendChild(box);

    const lcd = box.querySelector('.rad-lcd');
    lcd.addEventListener('click', () => { box.classList.toggle('open'); });
    const kV = box.querySelector('#radVol'), kT = box.querySelector('#radTune');
    const fEl = box.querySelector('#radF'), nEl = box.querySelector('#radN'), nd = box.querySelector('#radNd');
    const bars = Array.from(box.querySelectorAll('#radEq i'));
    const pres = Array.from(box.querySelectorAll('.rad-p'));

    const D = { kick: [0, 4, 8, 12], snare: [4, 12], hat: 1, bs: [0, 2, 4, 6, 8, 10, 12, 14], bw: 'sawtooth', bc: 420, pad: 1, arp: .05, lead: 'sawtooth', cut: 2300 };
    const ST = [
      { n: 'Wave 103', f: '103.0', bpm: 96, root: [45, 41, 48, 43], ch: [[57, 60, 64], [57, 60, 65], [60, 64, 67], [59, 62, 67]], pat: [0, 1, 2, 1, 0, 2, 1, 2] },
      { n: 'Emotion 98.3', f: '98.3', bpm: 72, root: [41, 48, 43, 45], ch: [[53, 57, 60], [55, 60, 64], [55, 59, 62], [57, 60, 64]], pat: [0, 1, 2, 1, 2, 1, 0, 1], lead: 'triangle', cut: 3200, pad: 1.4, kick: [0, 10], snare: [8], hat: 0, bs: [0, 6, 8, 14], arp: .1 },
      { n: 'Fever 105', f: '105.0', bpm: 112, root: [38, 43, 45, 41], ch: [[50, 53, 57], [55, 59, 62], [57, 60, 64], [53, 57, 60]], pat: [0, 2, 1, 2, 0, 2, 1, 2], lead: 'square', cut: 1800, pad: .6, bs: [0, 3, 6, 8, 11, 14], bw: 'square', bc: 600, arp: .06 },
      { n: 'Flash FM', f: '90.3', bpm: 124, root: [40, 45, 43, 38], ch: [[52, 55, 59], [57, 60, 64], [55, 59, 62], [50, 54, 57]], pat: [0, 1, 2, 1, 2, 1, 2, 0], cut: 3200, pad: .8, arp: .07 },
      { n: 'V-Rock', f: '94.8', bpm: 138, root: [40, 40, 43, 38], ch: [[52, 59, 64], [52, 59, 64], [55, 62, 67], [50, 57, 62]], pat: [0, 1, 2, 1, 0, 1, 2, 1], lead: 'square', cut: 1500, pad: 0, kick: [0, 3, 8, 10], bw: 'square', bc: 700, arp: .07 }
    ].map(s => Object.assign({}, D, s));

    let savedIdx = 0, savedVol = 60;
    try {
      const si = parseInt(localStorage.getItem('vc_radio_idx') || '0', 10);
      const sv = parseInt(localStorage.getItem('vc_radio_vol') || '60', 10);
      if (!isNaN(si) && si >= 0 && si < ST.length) savedIdx = si;
      if (!isNaN(sv) && sv >= 0 && sv <= 100) savedVol = sv;
    } catch (_) {}

    let ac, master, an, delay, nb;
    let playing = false, timer = 0, nextT = 0, step = 0, idx = savedIdx, tr = savedIdx * 72, vol = savedVol;
    let spb = 60 / ST[idx].bpm / 4;
    const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

    function init() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ac = new AC(); master = ac.createGain(); master.gain.value = 0;
      const comp = ac.createDynamicsCompressor(); an = ac.createAnalyser(); an.fftSize = 64;
      master.connect(comp); comp.connect(an); an.connect(ac.destination);
      delay = ac.createDelay(1); delay.delayTime.value = spb * 3;
      const fb = ac.createGain(); fb.gain.value = .38;
      const dm = ac.createGain(); dm.gain.value = .35;
      delay.connect(fb); fb.connect(delay); delay.connect(dm); dm.connect(master);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return true;
    }
    function tone(type, freq, t, dur, peak, cut, send) {
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = cut;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(master);
      if (send) { const s = ac.createGain(); s.gain.value = send; g.connect(s); s.connect(delay); }
      o.start(t); o.stop(t + dur + .05);
    }
    function kick(t) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .14);
      g.gain.setValueAtTime(.7, t); g.gain.exponentialRampToValueAtTime(.001, t + .28);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + .3);
    }
    function hit(t, dur, peak, hp) {
      const s = ac.createBufferSource(); s.buffer = nb;
      const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
      const g = ac.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .02);
    }
    function pad(t, ch, amt) {
      ch.forEach(n => {
        [-7, 7].forEach(det => {
          const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
          o.type = 'sawtooth'; o.frequency.value = mtof(n - 12); o.detune.value = det;
          f.type = 'lowpass'; f.frequency.value = 850;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.04 * amt, t + .5);
          g.gain.linearRampToValueAtTime(.028 * amt, t + spb * 14); g.gain.linearRampToValueAtTime(0, t + spb * 16 + .3);
          o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + spb * 16 + .4);
        });
      });
    }
    function stat() {
      const t = ac.currentTime, s = ac.createBufferSource(); s.buffer = nb; s.loop = true;
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8;
      f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(5000, t + .3);
      const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .04);
      g.gain.linearRampToValueAtTime(.12, t + .18); g.gain.exponentialRampToValueAtTime(.001, t + .32);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + .34);
    }
    function sched(s, t) {
      const S = ST[idx], bar = Math.floor(s / 16) % 4, st = s % 16;
      if (S.pad && st === 0) pad(t, S.ch[bar], S.pad);
      if (S.kick.includes(st)) kick(t);
      if (S.snare.includes(st)) hit(t, .18, .32, 1500);
      if (S.hat && st % 4 === 2) hit(t, .05, .11, 7500);
      if (S.bs.includes(st)) tone(S.bw, mtof(S.root[bar] + (st % 8 === 6 ? 12 : 0)), t, spb * 1.8, .2, S.bc, 0);
      tone(S.lead, mtof(S.ch[bar][S.pat[st % 8]] + 12), t, spb * 1.5, S.arp, S.cut, .5);
    }
    function tick() { while (nextT < ac.currentTime + .18) { sched(step, nextT); nextT += spb; step++; } }
    function ui() {
      const S = ST[idx];
      box.classList.toggle('on', playing); box.classList.remove('hint');
      fEl.textContent = S.f; nEl.textContent = playing ? S.n : S.n + ' · paused';
      nd.style.setProperty('--np', ((+S.f - 87.5) / (108 - 87.5) * 100).toFixed(1) + '%');
      pres.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
      kT.style.setProperty('--r', tr + 'deg'); kV.style.setProperty('--r', (vol * 2.7 - 135) + 'deg');
      kV.setAttribute('aria-valuenow', vol);
    }
    function setVol(v) {
      vol = Math.max(0, Math.min(100, Math.round(v)));
      try { localStorage.setItem('vc_radio_vol', String(vol)); } catch (_) {}
      if (playing && master) master.gain.setTargetAtTime(vol / 100 * .9, ac.currentTime, .05);
      ui();
    }
    async function play() {
      if (!ac && !init()) { nEl.textContent = 'Audio not supported'; return; }
      try { await ac.resume(); } catch (_) {}
      playing = true; step = 0; nextT = ac.currentTime + .08;
      clearInterval(timer); timer = setInterval(tick, 30);
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(vol / 100 * .9, ac.currentTime, .35);
      ui();
    }
    function pause() {
      if (!ac) return;
      playing = false; master.gain.setTargetAtTime(0, ac.currentTime, .1);
      setTimeout(() => { if (!playing) { clearInterval(timer); ac.suspend(); } }, 450);
      ui();
    }
    const power = () => { if (playing) pause(); else play(); };
    function tune(i) {
      const n = (i + ST.length) % ST.length; tr += (n - idx) * 72; idx = n; spb = 60 / ST[idx].bpm / 4;
      try { localStorage.setItem('vc_radio_idx', String(idx)); } catch (_) {}
      if (ac) delay.delayTime.setTargetAtTime(spb * 3, ac.currentTime, .05);
      if (playing) { stat(); step = 0; nextT = ac.currentTime + .32; } else play();
      ui();
    }

    pres.forEach((b, i) => b.addEventListener('click', () => tune(i)));
    kT.addEventListener('click', () => tune(idx + 1));
    let wt = 0;
    kT.addEventListener('wheel', e => { e.preventDefault(); const now = performance.now(); if (now - wt < 260) return; wt = now; tune(idx + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
    kT.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tune(idx + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); tune(idx - 1); }
    });
    let drag = false, moved = 0, ly = 0;
    kV.addEventListener('pointerdown', e => { drag = true; moved = 0; ly = e.clientY; kV.setPointerCapture(e.pointerId); kV.classList.add('drag'); });
    kV.addEventListener('pointermove', e => { if (!drag) return; const dy = ly - e.clientY; ly = e.clientY; moved += Math.abs(dy); if (moved > 3) setVol(vol + dy * 1.2); });
    const end = () => { if (!drag) return; drag = false; kV.classList.remove('drag'); if (moved < 4) power(); };
    kV.addEventListener('pointerup', end); kV.addEventListener('pointercancel', () => { drag = false; kV.classList.remove('drag'); });
    kV.addEventListener('wheel', e => { e.preventDefault(); setVol(vol + (e.deltaY < 0 ? 5 : -5)); }, { passive: false });
    kV.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); power(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); setVol(vol + 5); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); setVol(vol - 5); }
    });
    document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden && playing) ac.suspend(); else if (!document.hidden && playing) ac.resume(); });
    const arr = new Uint8Array(32);
    (function loop() {
      if (an && playing) { an.getByteFrequencyData(arr); bars.forEach((b, i) => { b.style.height = (12 + arr[i * 2 + 1] / 255 * 88) + '%'; }); }
      else bars.forEach(b => { b.style.height = '14%'; });
      requestAnimationFrame(loop);
    })();
    kV.style.setProperty('--r', (vol * 2.7 - 135) + 'deg'); kT.style.setProperty('--r', tr + 'deg');
    fEl.textContent = ST[idx].f; nd.style.setProperty('--np', ((+ST[idx].f - 87.5) / (108 - 87.5) * 100).toFixed(1) + '%');
    pres.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
    window.__vcRadio = { tune, power, stations: ST, isPlaying: () => playing, current: () => ST[idx] };
  })();

  /* ========================================================================
     5. CLEAN SUBPAGE INTERACTIONS (Subtle Magnetic CTA Pull Only)
     ======================================================================== */
  if (!RM && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.cs-btn-primary, .cs-btn-ghost').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 4;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ========================================================================
     7. CHIBI 32-BIT PIXEL TOMMY VERCETTI — SUBPAGE WEBSITE GUIDE (.vcg)
     ======================================================================== */
  (function initChibiTommyGuide() {
    if (document.getElementById('vcGuide')) return;

    const shortLabel = {
      'fix-my-itch': 'FixMyItch',
      'magic-checkout': 'Magic Checkout',
      'agentic-payments': 'Agentic Pay',
      'ai-launches': 'AI Launches',
      'journey': 'Journey App',
      'razorsense': 'RazorSense'
    };

    const pageSections = (active.nav || [])
      .filter(item => item && item.id && document.getElementById(item.id))
      .slice(0, 5);

    const sectionsHtml = [
      `<button class="vcg-nav cur" type="button" data-vcg-top="1"><b>00</b>Top</button>`,
      ...pageSections.map((s, idx) =>
        `<button class="vcg-nav" type="button" data-vcg-sec="${s.id}"><b>0${idx + 1}</b>${s.label}</button>`
      )
    ].join('');

    const caseStudiesHtml = DISTRICTS.map(d =>
      `<a href="${d.url}"${d.key === active.key ? ' class="cur" aria-current="page"' : ''}>${shortLabel[d.key] || d.project}</a>`
    ).join('');

    const primaryCtaHtml = nextDistrict
      ? `<a class="vcg-cta hot" href="${nextDistrict.url}">Next: ${shortLabel[nextDistrict.key] || nextDistrict.project} →</a>`
      : `<a class="vcg-cta hot" href="/razorsense/">Explore RazorSense →</a>`;

    const secondaryCtaHtml = (active.liveUrl && !active.liveInternal)
      ? `<a class="vcg-cta" href="${active.liveUrl}" target="_blank" rel="noopener">${active.liveLabel || 'Live Site ↗'}</a>`
      : `<a class="vcg-cta" href="/">Portfolio Home →</a>`;

    const welcomeLine = active.isArchive
      ? "Welcome to Akshat's Portfolio Vault! Jump to any era from '22 to '26 or head straight into a flagship case study."
      : `You're viewing ${active.project} (${active.stat}). Jump to any section below or fast-travel to the next case study.`;

    const bubbleIntro = active.isArchive
      ? "Exploring the Vault? Click me anytime to jump eras or open any case study!"
      : `Checking out ${active.project}? Click me to jump sections or hop to the next case study!`;

    const guideEl = document.createElement('aside');
    guideEl.className = 'vcg';
    guideEl.id = 'vcGuide';
    guideEl.setAttribute('aria-label', 'Tommy Vercetti website guide');
    guideEl.innerHTML =
      `<div class="vcg-panel" id="vcGuidePanel" role="dialog" aria-label="Tommy Vercetti Navigation Guide" hidden>` +
        `<div class="vcg-hd">` +
          `<div class="vcg-hd-l">` +
            `<strong>Tommy Vercetti · Guide</strong>` +
            `<small id="vcgZone">${active.project}</small>` +
          `</div>` +
          `<button class="vcg-close" id="vcgClose" type="button" aria-label="Close guide">×</button>` +
        `</div>` +
        `<div class="vcg-body">` +
          `<div class="vcg-say" id="vcgSay">${welcomeLine}</div>` +
          `<div class="vcg-tour-row">${primaryCtaHtml}${secondaryCtaHtml}</div>` +
          `<div>` +
            `<p class="vcg-lbl">On This Page</p>` +
            `<div class="vcg-sec-grid">${sectionsHtml}</div>` +
          `</div>` +
          `<div>` +
            `<p class="vcg-lbl">Case Studies</p>` +
            `<div class="vcg-cs">${caseStudiesHtml}</div>` +
          `</div>` +
          `<div class="vcg-acts">` +
            `<a class="vcg-act" href="/">← Portfolio Home</a>` +
            `<a class="vcg-act" href="/#contact">Hire / Contact</a>` +
            `<button class="vcg-act" type="button" data-vcg-action="game">Play 3D Game</button>` +
            (active.isArchive
              ? `<a class="vcg-act" href="/#projects">All Projects</a>`
              : `<a class="vcg-act" href="/archive/">Archive ↗</a>`) +
          `</div>` +
        `</div>` +
      `</div>` +
      `<div class="vcg-bub" id="vcgBub" role="status" aria-live="polite">` +
        `<button class="vcg-bub-x" id="vcgBubX" type="button" aria-label="Dismiss tip">×</button>` +
        `<b>Tommy Vercetti</b>` +
        `<span id="vcgBubTxt">${bubbleIntro}</span>` +
      `</div>` +
      `<button class="vcg-btn" id="vcgBtn" type="button" aria-expanded="false" aria-controls="vcGuidePanel" aria-label="Open Tommy Vercetti navigation guide">` +
        `<span class="vcg-pad"><canvas id="vcTommyCv" width="32" height="40" aria-hidden="true"></canvas></span>` +
        `<span class="vcg-tag">Tommy · Guide</span>` +
      `</button>`;
    document.body.appendChild(guideEl);

    const cv = document.getElementById('vcTommyCv');
    const btn = document.getElementById('vcgBtn');
    const panel = document.getElementById('vcGuidePanel');
    const closeBtn = document.getElementById('vcgClose');
    const bub = document.getElementById('vcgBub');
    const bubTxt = document.getElementById('vcgBubTxt');
    const bubX = document.getElementById('vcgBubX');
    const sayEl = document.getElementById('vcgSay');
    const ctx = cv && cv.getContext('2d');
    if (!ctx || !btn || !panel) return;

    const PAL = {
      '.': null, 'K': '#12051F', 'h': '#1C101E', 'H': '#341E2C', 'R': '#5E3A4C', 'r': '#88586C',
      'S': '#F4B488', 'L': '#FFD6B4', 'D': '#D0885E', 'B': '#B27456', 'P': '#F28C94',
      'G': '#181426', 'g': '#2C2A44', 'C': '#40E6E0', 'W': '#FFFAF6', 'T': '#14B4CA',
      'A': '#4EE8F4', 'U': '#0A728A', 'F': '#D2FCFF', 'Y': '#FFD36B', 'O': '#D08818',
      'J': '#2E5EA2', 'E': '#5488D0', 'N': '#1A3666', 'V': '#B6B0CC', 'X': '#FF2E88', 'm': '#782A3A'
    };

    const IDLE = [
      '..........KKKKKKKKKKK...........',
      '........KKhhHHRRHHHHHKK.........',
      '......KKhHHRrrRRHHHHHHhKK.......',
      '.....KhHHRRRHHHHHHHHHHHHhK......',
      '....KhHHHHHHHhhhHHHHHHHHHhK.....',
      '....KhHHHhhKKhHhhKKhhHHHHhK.....',
      '....KhHhhKKLLSSSSSKKhhHHHhK.....',
      '....KhHKKLLLSSSSSSSSKKhhHhK.....',
      '....KhKLLLSSSSSSSSSSSDKHHhK.....',
      '....KKKLLSSSSSSSSSSSSSDDKKK.....',
      '...KSDKKKKKKKKYYKKKKKKKKDSK.....',
      '...KSDKCWGGGKKSKKCWGGGGKDSK.....',
      '...KSDKGggGGKKYKKGggGGGKDSK.....',
      '...KSDKGGGGGKSSSKGGGGGGKDSK.....',
      '....KKKKSKKKSSSSSKKKKSKKKK......',
      '....KSLPPSSSSSSSSSSSSPPDDK......',
      '....KSLSSSSSSSSSSSSSSSSDDK......',
      '.....KBBSSSKWWWWKSSSSDBBK.......',
      '......KBBBBSSKKSSSSDBBBK........',
      '.......KKBBBBBBBBBBBBKK.........',
      '.........KKKKKKKKKKKK...........',
      '......KKAAATTKSSKTTUUUKK........',
      '.....KAFAAATTKYYKTTFUUTTK.......',
      '....KAAATTTTTKOYKTTTTUUTTK......',
      '...KAAATTFFTTATTTATFFTTUUTK.....',
      '...KAAATTATTTAFFTATTTATUUTK.....',
      '...KSSKTTATTTTATTTTATTKUSSK.....',
      '...KSSKTFTTAAATTTAAATFTKSSK.....',
      '...KYYKTTTTTTTTTTTTTTTTKSSK.....',
      '....KKKUUUUTTTTTTTTTUUUUKK......',
      '......KKKKKKKKYYKKKKKKKK........',
      '......KJJEEJJJJJJJJNNJJK........',
      '......KJJEEJJJKKJJJNNJJK........',
      '......KJJEEJJK..KJJNNJJK........',
      '......KJJJJJJK..KJJNNJJK........',
      '......KNNNNJJK..KJJNNNJK........',
      '......KKKKKKKK..KKKKKKKK........',
      '.....KWWWWWWWK..KWWWWWWWK.......',
      '.....KVVXXVVVK..KVVXXVVVK.......',
      '......KKKKKKK....KKKKKKK........'
    ];

    const WAVE = IDLE.slice();
    WAVE[17] = '.....KBBSSSKWmmWKSSSSDBBK.......';
    WAVE[18] = '......KBBBBSSmmKSSSDBBBK........';
    WAVE[20] = '.........KKKKKKKKKKKK....KKK....';
    WAVE[21] = '......KKAAATTKSSKTTUUUKKKSSK....';
    WAVE[22] = '.....KAFAAATTKYYKTTFUUTTKSSK....';
    WAVE[23] = '....KAAATTTTTKOYKTTTTUUTKSSK....';
    WAVE[24] = '...KAAATTFFTTATTTATFFTTUUKK.....';
    WAVE[25] = '...KAAATTATTTAFFTATTTATUUUK.....';
    WAVE[26] = '...KSSKTTATTTTATTTTATTKUK.......';
    WAVE[27] = '...KSSKTFTTAAATTTAAATFTK........';
    WAVE[28] = '...KYYKTTTTTTTTTTTTTTTTK........';
    WAVE[29] = '....KKKUUUUTTTTTTTTTUUK.........';

    const POINT = IDLE.slice();
    POINT[17] = '.....KBBSSSKWWWWKSSSSDBBK.......';
    POINT[23] = 'KKKKAAATTTTTTKOYKTTTTUUTTK......';
    POINT[24] = 'KSSYAAATTFFTTATTTATFFTTUUTK.....';
    POINT[25] = 'KKKKAAATTATTTAFFTATTTATUUTK.....';
    POINT[26] = '......KTTATTTTATTTTATTKUSSK.....';
    POINT[27] = '......KTFTTAAATTTAAATFTKSSK.....';
    POINT[28] = '......KTTTTTTTTTTTTTTTTKSSK.....';
    POINT[29] = '......KUUUUTTTTTTTTTUUUUKK......';

    let pose = 'idle', poseUntil = 0, tick = 0, dismissed = false, bubTimer = 0, open = false;

    function drawSprite() {
      ctx.clearRect(0, 0, 32, 40);
      const now = performance.now();
      if (pose !== 'idle' && now > poseUntil) pose = 'idle';
      const anim = !RM;
      let frame = IDLE, dy = 0;
      if (pose === 'wave') { frame = (anim && ((tick >> 1) % 2 === 0)) ? WAVE : IDLE; dy = (anim && ((tick >> 1) % 2 === 0)) ? -1 : 0; }
      else if (pose === 'point') { frame = POINT; dy = 0; }
      else { dy = (anim && (tick % 6 === 0)) ? 1 : 0; }

      for (let y = 0; y < 40; y++) {
        const row = frame[y];
        const py = y + dy;
        if (py < 0 || py >= 40) continue;
        for (let x = 0; x < 32; x++) {
          const c = PAL[row[x]];
          if (!c) continue;
          ctx.fillStyle = c;
          ctx.fillRect(x, py, 1, 1);
        }
      }
      if (anim && (tick % 18 >= 0 && tick % 18 <= 3)) {
        const gx = tick % 18;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(8 + gx, 11 + Math.min(2, gx), 1, 1);
        ctx.fillRect(19 + gx, 11 + Math.min(2, gx), 1, 1);
      }
    }

    drawSprite();
    setInterval(() => { tick++; if (!document.hidden) drawSprite(); }, 240);

    function setPose(p, ms) { pose = p; poseUntil = performance.now() + (ms || 1800); drawSprite(); }
    function showBubble(msg, ms) {
      if (open || dismissed) return;
      if (bubTxt) bubTxt.textContent = msg;
      bub.classList.add('show');
      clearTimeout(bubTimer);
      if (ms) bubTimer = setTimeout(() => bub.classList.remove('show'), ms);
    }
    function setOpen(next) {
      open = !!next;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) { bub.classList.remove('show'); setPose('wave', 1600); }
      else { setPose('idle', 0); }
    }

    function setActiveNav(id) {
      panel.querySelectorAll('.vcg-nav').forEach(b => {
        const isMatch = id ? b.getAttribute('data-vcg-sec') === id : b.hasAttribute('data-vcg-top');
        b.classList.toggle('cur', isMatch);
      });
    }

    btn.addEventListener('click', () => setOpen(!open));
    btn.addEventListener('pointerenter', () => { if (!open) setPose('wave', 1200); });
    closeBtn.addEventListener('click', () => setOpen(false));
    bubX.addEventListener('click', e => { e.stopPropagation(); dismissed = true; bub.classList.remove('show'); });
    bub.addEventListener('click', () => setOpen(true));

    const topBtn = panel.querySelector('[data-vcg-top]');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
        setActiveNav(null);
        if (sayEl) sayEl.textContent = welcomeLine;
        setPose('point', 1800);
        if (innerWidth <= 768) setOpen(false);
      });
    }

    panel.querySelectorAll('[data-vcg-sec]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-vcg-sec');
        const target = id && document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
        setActiveNav(id);
        const found = pageSections.find(s => s.id === id);
        if (sayEl && found) sayEl.textContent = `Jumping to ${found.label} in ${active.project}.`;
        setPose('point', 1800);
        if (innerWidth <= 768) setOpen(false);
      });
    });

    const gameBtn = panel.querySelector('[data-vcg-action="game"]');
    if (gameBtn) {
      gameBtn.addEventListener('click', () => {
        setOpen(false);
        setPose('wave', 1600);
        const opener = document.querySelector('[data-open-game]');
        if (opener) opener.click();
      });
    }

    if (pageSections.length) {
      const secEls = pageSections.map(s => ({ id: s.id, el: document.getElementById(s.id) })).filter(x => x.el);
      let scrollTick = false;
      const syncNav = () => {
        scrollTick = false;
        if (scrollY < 160) { setActiveNav(null); return; }
        const mid = innerHeight * 0.42;
        let hit = null;
        secEls.forEach(s => {
          const r = s.el.getBoundingClientRect();
          if (r.top <= mid && r.bottom > 80) hit = s.id;
        });
        if (hit) setActiveNav(hit);
      };
      addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(syncNav); } }, { passive: true });
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) setOpen(false); });
    document.addEventListener('pointerdown', e => { if (open && !guideEl.contains(e.target)) setOpen(false); });

    setTimeout(() => {
      if (!open && !dismissed) {
        setPose('wave', 2000);
        showBubble(bubbleIntro, 6800);
      }
    }, 1800);
  })();
})();
