/* =====================================================
   Lord of the Mysteries — CV Saad Tmimi
   main.js : particles, scroll reveal, active nav
   ===================================================== */

// ── Ambient particle system (floating embers / dust motes)
(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = [
    'rgba(201,168,76,',   // gold
    'rgba(139,26,26,',    // crimson
    'rgba(232,220,200,',  // parchment
  ];

  function Particle() {
    this.reset = function () {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H + H;
      this.r    = Math.random() * 1.4 + 0.3;
      this.vx   = (Math.random() - 0.5) * 0.3;
      this.vy   = -(Math.random() * 0.4 + 0.15);
      this.alpha= Math.random() * 0.6 + 0.1;
      this.fade = Math.random() * 0.003 + 0.001;
      this.color= COLORS[Math.floor(Math.random() * COLORS.length)];
    };
    this.reset();
    this.y = Math.random() * H; // scatter initial positions
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.fade;

      if (p.y < -10 || p.alpha <= 0) p.reset();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── Scroll reveal
(function () {
  const sections = document.querySelectorAll('.section.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach(s => observer.observe(s));
})();

// ── Navbar scroll shadow + active link
(function () {
  const navbar  = document.getElementById('navbar');
  const navLinks= document.querySelectorAll('.nav-links a');
  const sectionEls = document.querySelectorAll('section[id], header[id]');

  function onScroll() {
    // shadow
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // active link
    let current = '';
    sectionEls.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── Language bar animation on scroll into view
(function () {
  const fills = document.querySelectorAll('.lang-fill');
  const widths = Array.from(fills).map(f => f.style.width);
  fills.forEach(f => { f.style.width = '0'; });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = Array.from(fills).indexOf(entry.target);
          setTimeout(() => {
            entry.target.style.width = widths[idx];
          }, 200);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  fills.forEach(f => observer.observe(f));
})();
