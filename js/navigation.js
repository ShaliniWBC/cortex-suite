/* ==========================================================================
   Cortex Suite — Shared Navigation & UI JavaScript
   Pure vanilla JS — no frameworks, no build tools
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================================================
     1. Mobile Menu Toggle
     ======================================================================== */
  const toggle = document.querySelector('.nav-mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      toggle.classList.toggle('active');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
    });

    // Close menu when a link is clicked (mobile UX)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     2. Smooth Scroll for Anchor Links
     ======================================================================== */
  const NAV_HEIGHT = 64;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ========================================================================
     3. Active Nav Link Highlighting (IntersectionObserver)
     ======================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navItems.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navItems.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: `-${NAV_HEIGHT}px 0px -40% 0px`, threshold: 0 }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }

  /* ========================================================================
     4. Persona Tab Switching
     ======================================================================== */
  const personaTabs = document.querySelectorAll('.persona-tab');
  const personaContents = document.querySelectorAll('.persona-content');

  const showPersona = (index) => {
    personaTabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === index);
      tab.setAttribute('aria-selected', String(i === index));
    });
    personaContents.forEach((content, i) => {
      content.classList.toggle('active', i === index);
    });
  };

  // Expose globally for onclick attributes
  window.showPersona = showPersona;

  personaTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showPersona(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showPersona(i);
      }
    });
  });

  /* ========================================================================
     5. Scroll-triggered Animations (IntersectionObserver)
     ======================================================================== */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length) {
    const animationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            animationObserver.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedElements.forEach(el => animationObserver.observe(el));
  }

  /* ========================================================================
     6. Nav Background on Scroll
     ======================================================================== */
  const nav = document.querySelector('nav');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // set initial state
  }

  /* ========================================================================
     7. Counter Animation for Metrics
     ======================================================================== */
  const animateCounters = () => {
    const counters = document.querySelectorAll('[data-count]');
    const DURATION = 1500; // ms

    counters.forEach(counter => {
      if (counter.dataset.animated) return; // prevent re-animation
      counter.dataset.animated = 'true';

      const target = parseInt(counter.dataset.count, 10);
      const suffix = counter.dataset.suffix || '';
      const prefix = counter.dataset.prefix || '';
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / DURATION, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        counter.textContent = `${prefix}${current.toLocaleString()}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    });
  };

  window.animateCounters = animateCounters;

  // Trigger when metrics section enters viewport
  const metricsSection = document.querySelector('.metrics, .trust-metrics, [data-count]');

  if (metricsSection) {
    const metricsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            metricsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observe the parent section, or fall back to each counter individually
    const metricsContainer =
      metricsSection.closest('section') || metricsSection.parentElement;
    metricsObserver.observe(metricsContainer || metricsSection);
  }

  /* ========================================================================
     8. Success Stories — Show More / Less
     ======================================================================== */
  const VISIBLE_STORIES = 3;
  const storiesContainer = document.querySelector('.stories-grid, .success-stories-grid');
  const storyCards = storiesContainer
    ? storiesContainer.querySelectorAll('.story-card, .success-story-card')
    : [];

  if (storyCards.length > VISIBLE_STORIES) {
    // Hide extra cards
    storyCards.forEach((card, i) => {
      if (i >= VISIBLE_STORIES) card.classList.add('hidden-story');
    });

    // Create toggle button
    const btn = document.createElement('button');
    btn.className = 'stories-toggle-btn';
    btn.textContent = 'Show more stories';
    btn.setAttribute('aria-expanded', 'false');
    storiesContainer.parentElement.appendChild(btn);

    let expanded = false;

    btn.addEventListener('click', () => {
      expanded = !expanded;
      storyCards.forEach((card, i) => {
        if (i >= VISIBLE_STORIES) {
          card.classList.toggle('hidden-story', !expanded);
        }
      });
      btn.textContent = expanded ? 'Show fewer stories' : 'Show more stories';
      btn.setAttribute('aria-expanded', String(expanded));
    });
  }

}); // end DOMContentLoaded
