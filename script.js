/**
 * Europe Unmasked: The Great Mystery Quest
 * Vanilla ES6+ JavaScript for accessible navigation, interactive dossier cards,
 * the progressive clue demonstration, and dynamic teacher contact banner.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNavigation();
  initMysteryWorldCards();
  initMysteryChallengeDemo();
  initTeacherContactBanner();
});

/**
 * Adds a subtle scrolled state to the fixed header when scrolling down.
 */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}

/**
 * Handles the responsive mobile hamburger menu and closes it when a link is clicked.
 */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open', !isExpanded);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/**
 * Makes the four Mystery Worlds dossier cards interactive via click and keyboard.
 */
function initMysteryWorldCards() {
  const cards = document.querySelectorAll('.world-card');

  const toggleCard = (card) => {
    const isFlipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-expanded', String(isFlipped));
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => toggleCard(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard(card);
      }
    });
  });
}

/**
 * Powers the interactive progressive clue reveal and solution toggle
 * in the Mystery Challenge demonstration section.
 */
function initMysteryChallengeDemo() {
  const clueButtons = document.querySelectorAll('.clue-btn');
  const cluePanels = document.querySelectorAll('.clue-panel');
  const solutionBtn = document.getElementById('reveal-solution-btn');
  const solutionBox = document.getElementById('solution-box');
  const resetBtn = document.getElementById('reset-clues-btn');

  clueButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('aria-controls');
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  if (solutionBtn && solutionBox) {
    solutionBtn.addEventListener('click', () => {
      const isExpanded = solutionBtn.getAttribute('aria-expanded') === 'true';
      solutionBtn.setAttribute('aria-expanded', String(!isExpanded));
      solutionBox.hidden = isExpanded;
      solutionBtn.textContent = isExpanded
        ? 'Reveal Fictional Solution'
        : 'Hide Fictional Solution';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clueButtons.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
      cluePanels.forEach((panel) => {
        panel.hidden = true;
      });
      if (solutionBtn && solutionBox) {
        solutionBtn.setAttribute('aria-expanded', 'false');
        solutionBtn.textContent = 'Reveal Fictional Solution';
        solutionBox.hidden = true;
      }
    });
  }
}

/**
 * Loads the teacher contact banner settings from config.js (including localStorage overrides).
 */
function initTeacherContactBanner() {
  if (typeof getTeacherContactConfig !== 'function') return;

  const config = getTeacherContactConfig();
  const titleEl = document.getElementById('teacher-contact-title');
  const descEl = document.getElementById('teacher-contact-desc');
  const emailBtn = document.getElementById('teacher-contact-email-btn');
  const linkBtn = document.getElementById('teacher-contact-link-btn');

  if (titleEl && config.title) titleEl.textContent = config.title;
  if (descEl && config.description) descEl.textContent = config.description;

  if (emailBtn) {
    if (config.email) {
      emailBtn.href = `mailto:${config.email}`;
      emailBtn.textContent = config.buttonText || 'Contact Coordinator';
      emailBtn.style.display = 'inline-flex';
    } else {
      emailBtn.style.display = 'none';
    }
  }

  if (linkBtn) {
    if (config.etwinningLink) {
      linkBtn.href = config.etwinningLink;
      linkBtn.textContent = config.etwinningLabel || 'Visit eTwinning Project Page';
      linkBtn.style.display = 'inline-flex';
    } else {
      linkBtn.style.display = 'none';
    }
  }
}