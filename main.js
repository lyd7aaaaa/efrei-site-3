// ===== BURGER MENU =====
function initBurger() {
  const burger = document.querySelector('.burger');
  const navUl = document.querySelector('nav ul');
  if (!burger || !navUl) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navUl.classList.toggle('open');
  });

  // Fermer en cliquant un lien
  navUl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navUl.classList.remove('open');
    });
  });
}

// ===== ACTIVE NAV LINK =====
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===== CAROUSEL =====
function initCarousel() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  let current = 0;
  let autoTimer;

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));

  goTo(0);
  startAuto();
}

// ===== ACCORDION =====
function initAccordion() {
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');

      // Ferme tous
      document.querySelectorAll('.accordion-header').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling.classList.remove('open');
      });

      if (!isOpen) {
        btn.classList.add('open');
        body.classList.add('open');
      }
    });
  });
}

// ===== FORM VALIDATION =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function showError(fieldId, msg) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) field.style.borderColor = '#d32f2f';
    if (error) { error.textContent = msg; error.classList.add('show'); }
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) field.style.borderColor = '';
    if (error) error.classList.remove('show');
  }

  // Validation en temps réel
  ['nom', 'email', 'sujet', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearError(id));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const sujet = document.getElementById('sujet');
    const message = document.getElementById('message');

    if (!nom || nom.value.trim().length < 2) {
      showError('nom', 'Veuillez entrer votre nom complet.');
      valid = false;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError('email', 'Adresse email invalide.');
      valid = false;
    }

    if (!sujet || sujet.value === '') {
      showError('sujet', 'Veuillez choisir un sujet.');
      valid = false;
    }

    if (!message || message.value.trim().length < 10) {
      showError('message', 'Le message doit contenir au moins 10 caractères.');
      valid = false;
    }

    if (valid) {
      form.reset();
      const success = document.getElementById('formSuccess');
      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
      }
    }
  });
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ===== INTERSECTION OBSERVER for counters =====
function initCounters() {
  const statsSection = document.querySelector('.stats-band');
  if (!statsSection) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// ===== AGENDA / FILTER =====
function initAgenda() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const rows = document.querySelectorAll('.agenda-row');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      rows.forEach(row => {
        if (filter === 'all' || row.getAttribute('data-type') === filter) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

// ===== SEARCH FILTER (formations) =====
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    document.querySelectorAll('.card[data-search]').forEach(card => {
      const text = card.getAttribute('data-search').toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

// ===== INIT ALL =====
document.addEventListener('DOMContentLoaded', () => {
  initBurger();
  initActiveNav();
  initCarousel();
  initAccordion();
  initContactForm();
  initCounters();
  initScrollReveal();
  initAgenda();
  initSearch();
});

 // Filter cards by level
 document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
 btn.addEventListener('click', function() {
 const filter = this.getAttribute('data-filter');
 // Only apply to card grid (not agenda)
 if (document.querySelector('.cards-grid')) {
 document.querySelectorAll('.cards-grid .card').forEach(card => {
 if (filter === 'all' || card.getAttribute('data-filter') === filter) {
 card.style.display = '';
 } else {
 card.style.display = 'none';
 }
 });
 }
 });
 });

