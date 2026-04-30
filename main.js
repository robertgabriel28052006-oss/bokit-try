// ── UTILS ──────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── PRELOADER ──────────────────────────────────────────────────
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Add a slight delay for smooth transition and ensure all assets are loaded
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      setTimeout(() => preloader.style.display = 'none', 600);
    }, 150);
  }
});

// ── NAV ────────────────────────────────────────────────────────
const menuBtn   = document.querySelector('.menu-btn');
const navLinks  = $$('.nav-links a');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
}

// Inchide nav la click pe link sau in afara
navLinks.forEach(a => a.addEventListener('click', () => {
  document.body.classList.remove('nav-open');
  if(menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('click', e => {
  if (document.body.classList.contains('nav-open') &&
      !e.target.closest('.nav-links') &&
      !e.target.closest('.menu-btn')) {
    document.body.classList.remove('nav-open');
    if(menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// ── NAV ACTIVE LINK ───────────────────────────────────────
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navById = new Map(Array.from(navLinks).map(link => [link.getAttribute('href')?.slice(1), link]));

function setActiveNav(id) {
  navLinks.forEach(link => link.classList.toggle('is-active', link === navById.get(id)));
}

if ('IntersectionObserver' in window && sections.length) {
  const activeSections = new Map();
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => activeSections.set(entry.target.id, entry.intersectionRatio));
    const current = [...activeSections.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (current) setActiveNav(current);
  }, {
    threshold: [0.2, 0.45, 0.7],
    rootMargin: '-18% 0px -58% 0px'
  });
  sections.forEach(section => navObserver.observe(section));
} else {
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    if (current) setActiveNav(current);
  }, { passive: true });
}

// ── TABLETA ────────────────────────────────────────────────────
const tabletWrap   = $('tablet-wrap');
const tabletIdle   = $('tablet-idle');
const tabletApp    = $('tablet-app');
const tabletOpenBtn = $('tablet-open-btn');
let tabletOpened = false;

function openTablet() {
  if (tabletOpened) return;
  tabletOpened = true;
  if (tabletIdle) tabletIdle.classList.add('is-loading');

  setTimeout(() => {
    if (tabletIdle) tabletIdle.classList.add('hidden');
    if (tabletApp) tabletApp.classList.add('visible');

    setTimeout(() => {
      $$('.tapp-row').forEach(r => r.classList.add('in'));
      if (tabletIdle) tabletIdle.classList.remove('is-loading');
    }, 180);
  }, reduceMotion ? 0 : 260);
}

// Reveal tableta la scroll
if(tabletWrap) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          tabletWrap.classList.add('is-revealed');
        }
      });
    }, { threshold: 0.25 }).observe(tabletWrap);
}

if(tabletOpenBtn) tabletOpenBtn.addEventListener('click', openTablet);

const sectionCeEste = document.getElementById('ce-este');
if(sectionCeEste) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) openTablet();
      });
    }, { threshold: 0.1 }).observe(sectionCeEste);
}

// ── STORY PROGRESS LINE ──────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const storyScroll = document.getElementById('story-scroll');
  const storyProgress = document.getElementById('story-progress');
  if (storyScroll && storyProgress && window.innerWidth > 680) {
    const rect  = storyScroll.getBoundingClientRect();
    const mid   = window.innerHeight * 0.52;
    const total = Math.max(rect.height - window.innerHeight * 0.22, 1);
    const curr  = Math.min(Math.max(mid - rect.top, 0), total);
    storyProgress.style.height = (curr / total * 100) + '%';
  }
});

// ── TYPEWRITER (proof stats) ────────────────────────────────────
let twDone = false;
const proofStep = document.querySelector('.story-proof-step');

function typewriterRun(el) {
  const target = el.dataset.twTarget;
  const delay  = parseInt(el.dataset.twDelay) || 0;
  const cursor = el.querySelector('.tw-cursor');
  if (!cursor) return;
  let i = 0;
  setTimeout(() => {
    const iv = setInterval(() => {
      cursor.insertAdjacentText('beforebegin', target[i++]);
      if (i >= target.length) {
        clearInterval(iv);
        setTimeout(() => cursor.remove(), 900);
      }
    }, 68);
  }, delay);
}

if (proofStep) {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !twDone) {
        twDone = true;
        $$('.proof-stat-number[data-tw-target]').forEach(typewriterRun);
      }
    });
  }, { threshold: 0.5 }).observe(proofStep);
}

// ── FALLBACK ANIMATIONS ────────────────────────────────────────
function initFallbackAnimations() {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -80px 0px' });

  $$('.reveal').forEach(el => revealObserver.observe(el));

  const storyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.5 });

  $$('.story-step').forEach(step => storyObserver.observe(step));
}

// ── MARKETPLACE FORM ───────────────────────────────────────────
const mpForm   = $('mp-form');
const mpThanks = $('mp-thanks');
if (mpForm) {
  mpForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = mpForm.querySelector('input[type="email"]')?.value || '';
    try {
      localStorage.setItem('bokit_marketplace_email_demo', email);
    } catch (_) {}
    mpForm.style.display = 'none';
    mpThanks.style.display = 'block';
  });
}

// ── EARLY ACCESS FORM (demo only) ───────────────────────────────
const earlyForm = $('early-form');
const earlyThanks = $('early-thanks');

if (earlyForm) {
  earlyForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = $('early-email')?.value || '';
    try {
      localStorage.setItem('bokit_early_access_email_demo', email);
    } catch (_) {}
    if (earlyThanks) earlyThanks.hidden = false;
    earlyForm.reset();
  });
}

// ── CANVAS (hero background) ────────────────────────────────────
const canvas = $('hero-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, dpr, particles = [], tick = 0;
  let mouseX = 0.5, mouseY = 0.5;
  let rafId = null;
  let heroVisible = true;

  new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting;
    if (heroVisible && !reduceMotion && !rafId) {
      rafId = requestAnimationFrame(loop);
    }
  }, { threshold: 0 }).observe(canvas);

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width  = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: W < 700 ? 30 : 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: .9 + Math.random() * 1.4,
      vx: (Math.random() - .5) * .14,
      vy: (Math.random() - .5) * .11,
      a: .12 + Math.random() * .32
    }));
  }

  function loop() {
    rafId = null;
    if (!heroVisible) return;
    ctx.clearRect(0, 0, W, H);
    const ox = (mouseX - .5) * 18;
    const oy = (mouseY - .5) * 12;

    ctx.strokeStyle = 'rgba(234,243,255,.055)';
    ctx.lineWidth = 1;
    for (let x = -80; x < W + 80; x += 72) {
      ctx.beginPath(); ctx.moveTo(x + ox, 0); ctx.lineTo(x + ox, H); ctx.stroke();
    }
    for (let y = -80; y < H + 80; y += 72) {
      ctx.beginPath(); ctx.moveTo(0, y + oy); ctx.lineTo(W, y + oy); ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const px = p.x + ox * .2, py = p.y + oy * .2;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(234,243,255,${p.a})`;
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(q.x + ox*.2, q.y + oy*.2);
          ctx.strokeStyle = `rgba(74,144,226,${.09*(1-d/110)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;
    }
    tick++;
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); }, { passive: true });
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX / Math.max(innerWidth, 1);
    mouseY = e.clientY / Math.max(innerHeight, 1);
  }, { passive: true });

  resize();
  if (!reduceMotion) rafId = requestAnimationFrame(loop);
}

// ── GSAP ANIMATIONS ────────────────────────────────────────────
window.addEventListener('load', () => {
  if (!reduceMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl.fromTo('.eyebrow', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
          .fromTo('.hero-main-title', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
          .fromTo('.hero-copy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
          .fromTo('.hero-actions-auth .btn', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, '-=0.35')
          .fromTo('.hero-meta .metric', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.4');

    // Section reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => {
      gsap.fromTo(el, 
        { y: 30, opacity: 0 }, 
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Staggered product cards
    gsap.fromTo('.product-card', 
      { y: 40, opacity: 0 },
      {
        y: 0, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.products-grid',
          start: 'top 85%'
        }
      }
    );
    
    // Story GSAP animations
    document.querySelectorAll('.story-step').forEach(step => {
      gsap.fromTo(step, 
        { opacity: 0.2, y: 30 },
        {
          opacity: 1, 
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
            onEnter: () => step.classList.add('is-visible'),
            onEnterBack: () => step.classList.add('is-visible'),
            onLeaveBack: () => step.classList.remove('is-visible')
          }
        }
      );
    });
  } else {
    initFallbackAnimations();
  }
});

// ── SMOOTH AUTH PAGE TRANSITION ───────────────────────────────
const authTransition = document.getElementById('page-transition');
const authLinks = document.querySelectorAll('a[href="app/"], .auth-transition-link');

authLinks.forEach(link => {
  link.addEventListener('click', event => {
    const openInNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank';
    if (openInNewTab || !authTransition) return;

    event.preventDefault();
    const href = link.getAttribute('href') || 'app/';
    sessionStorage.setItem('bokit-auth-transition', '1');
    document.body.classList.add('is-transitioning');
    authTransition.classList.add('is-active');

    window.setTimeout(() => {
      window.location.href = href;
    }, reduceMotion ? 80 : 720);
  });
});
