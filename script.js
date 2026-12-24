// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// Real Cases Before & After Gallery + Filter + Lightbox
const casesGrid = document.getElementById('cases-grid');
const caseFilterBtns = document.querySelectorAll('.case-filter-btn');
const caseCards = Array.from(document.querySelectorAll('.case-card'));
const btnMoreCases = document.getElementById('btn-more-cases');

if (casesGrid && caseCards.length > 0) {
  let showingAll = false;

  caseFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.caseFilter;
      caseFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      if (cat === 'all') {
        casesGrid.classList.toggle('show-all', showingAll);
        caseCards.forEach((card) => card.classList.remove('is-hidden'));
        if (btnMoreCases) btnMoreCases.hidden = showingAll;
      } else {
        casesGrid.classList.add('show-all');
        caseCards.forEach((card) => {
          card.classList.toggle('is-hidden', card.dataset.caseCat !== cat);
        });
        if (btnMoreCases) btnMoreCases.hidden = true;
      }
    });
  });

  if (btnMoreCases) {
    btnMoreCases.addEventListener('click', () => {
      showingAll = true;
      casesGrid.classList.add('show-all');
      btnMoreCases.hidden = true;
    });
  }

  // Lightbox Modal
  const lightbox = document.getElementById('case-lightbox');
  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbImg = document.getElementById('lightbox-img');
  const lbTag = document.getElementById('lightbox-tag');
  const lbTitle = document.getElementById('lightbox-title');
  const lbWa = document.getElementById('lightbox-wa');

  let visibleList = [];
  let currentIdx = 0;

  function renderLightbox(idx) {
    if (!visibleList.length) return;
    currentIdx = (idx + visibleList.length) % visibleList.length;
    const card = visibleList[currentIdx];
    const title = card.dataset.title || 'Caso Smile Studio';
    const tag = card.dataset.tag || 'Smile Studio';
    lbImg.src = card.dataset.src;
    lbImg.alt = title;
    lbTag.textContent = tag;
    lbTitle.textContent = title;
    lbWa.href = `https://wa.me/584129765615?text=${encodeURIComponent(
      `Hola Dra. Katiuska 👋✨ Vi el caso "${title}" en la web de Smile Studio y me gustaría agendar una valoración 🦷`
    )}`;
  }

  function openLightbox(card) {
    visibleList = caseCards.filter((c) => getComputedStyle(c).display !== 'none');
    const idx = visibleList.indexOf(card);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  caseCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => renderLightbox(currentIdx - 1));
  lbNext.addEventListener('click', () => renderLightbox(currentIdx + 1));

  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
  });
}

// Specialty category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    serviceCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;
    btn.setAttribute('aria-expanded', String(!isOpen));
    if (answer) answer.hidden = isOpen;
  });
});

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}
