// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Single-view page switching (shows only the active section)
const pageSections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const validSections = new Set(Array.from(pageSections).map((s) => s.id));

function showSection(sectionId, updateHash = true) {
  const targetId = validSections.has(sectionId) ? sectionId : 'about';

  pageSections.forEach((sec) => {
    sec.classList.toggle('active-page', sec.id === targetId);
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${targetId}`);
  });

  mobileNavLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${targetId}`);
  });

  if (updateHash && window.location.hash !== `#${targetId}`) {
    history.pushState(null, '', `#${targetId}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Intercept all internal section links (#about, #projects, #education, #achievements, #contact)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href').slice(1);
    if (validSections.has(id)) {
      e.preventDefault();
      showSection(id, true);
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
});

window.addEventListener('hashchange', () => {
  const hashId = window.location.hash.slice(1) || 'about';
  showSection(hashId, false);
});

// Initialize on load (default to 'about' home page)
showSection(window.location.hash.slice(1) || 'about', false);

// Lightbox Modal for Projects, Scorecards & Certificates
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');

function openLightbox(src, title) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
  el.addEventListener('click', () => {
    openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle || 'Preview');
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

// Contact form mailto handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:monikagharat2103@gmail.com?subject=${subject}&body=${body}`;

  formStatus.textContent = 'Opening your email app to send the message to monikagharat2103@gmail.com!';
  contactForm.reset();
});

// Subtle glowing starfield particles matching reference aesthetic
const canvas = document.getElementById('bg-particles');
const ctx = canvas.getContext('2d');
const colors = ['#2dd4bf', '#fb7185', '#a78bfa', '#fbbf24', '#34d399'];
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(45, Math.floor((canvas.width * canvas.height) / 32000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.7,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: Math.random() * 0.55 + 0.2,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x = (p.x + p.vx + canvas.width) % canvas.width;
    p.y = (p.y + p.vy + canvas.height) % canvas.height;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener('resize', resizeCanvas);
