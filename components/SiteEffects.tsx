// @ts-nocheck
'use client';

// DOM interactions ported from the original script.js.
import { useEffect } from 'react';

export default function SiteEffects() {
  useEffect(() => {
    /* =========================================================
       Hassif Abdulgafar (Abdul) — Portfolio interactions
       ========================================================= */
    (() => {
      'use strict';

      const doc = document.documentElement;
      const body = document.body;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      /* ---------- Year ---------- */
      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());

      /* ---------- Header state + scroll progress ---------- */
      const header = document.querySelector('.site-header');
      const progress = document.querySelector('.scroll-progress');
      let scrollTicking = false;

      const updateScrollUI = () => {
        const y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle('scrolled', y > 24);
        if (progress) {
          const max = doc.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
          progress.style.transform = `scaleX(${ratio})`;
        }
        scrollTicking = false;
      };

      window.addEventListener('scroll', () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(updateScrollUI);
        }
      }, { passive: true });
      updateScrollUI();

      /* ---------- Mobile navigation ---------- */
      const navToggle = document.querySelector('.nav-toggle');
      const navPanel = document.getElementById('nav-menu');

      const closeMenu = () => {
        body.classList.remove('nav-open');
        if (navToggle) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open menu');
        }
      };

      if (navToggle && navPanel) {
        navToggle.addEventListener('click', () => {
          const isOpen = body.classList.toggle('nav-open');
          navToggle.setAttribute('aria-expanded', String(isOpen));
          navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        });

        navPanel.querySelectorAll('a').forEach((link) => {
          link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', (event) => {
          if (body.classList.contains('nav-open') && !event.target.closest('.site-header')) {
            closeMenu();
          }
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && body.classList.contains('nav-open')) {
            closeMenu();
            navToggle.focus();
          }
        });

        window.addEventListener('resize', () => {
          if (window.innerWidth > 900) closeMenu();
        });
      }

      /* ---------- Scroll reveals ---------- */
      const revealEls = Array.from(document.querySelectorAll('.reveal'));

      if ('IntersectionObserver' in window && !prefersReduced) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add('in'));
      }

      /* ---------- Animated stats ---------- */
      const statNums = Array.from(document.querySelectorAll('.stat-num'));

      const runCounter = (el) => {
        const target = Number(el.dataset.count || 0);
        const duration = 1300;
        const start = performance.now();

        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      if (statNums.length && 'IntersectionObserver' in window && !prefersReduced) {
        statNums.forEach((el) => { el.textContent = '0'; });
        const statObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.6 });
        statNums.forEach((el) => statObserver.observe(el));
      }

      /* ---------- Active nav link ---------- */
      const navLinks = Array.from(document.querySelectorAll('.nav-link'));
      const spyTargets = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

      if (spyTargets.length && 'IntersectionObserver' in window) {
        const setActive = (id) => {
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === id;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        };

        const spyObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(`#${entry.target.id}`);
          });
        }, { rootMargin: '-40% 0px -54% 0px', threshold: 0 });

        spyTargets.forEach((section) => spyObserver.observe(section));
      }

      /* ---------- Work filters ---------- */
      const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
      const projectCards = Array.from(document.querySelectorAll('.project-card'));
      const workStatus = document.getElementById('work-status');
      const filterLabels = { ecommerce: 'E-commerce', business: 'Business', lifestyle: 'Lifestyle' };

      filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const filter = button.dataset.filter || 'all';
          filterButtons.forEach((btn) => {
            const active = btn === button;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
          });

          let shown = 0;
          projectCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.hidden = !match;
            if (match) {
              shown += 1;
              card.classList.add('in');
              card.classList.remove('card-pop');
              void card.offsetWidth;
              card.classList.add('card-pop');
            }
          });

          if (workStatus) {
            workStatus.textContent = filter === 'all'
              ? `Showing all ${shown} projects`
              : `Showing ${shown} ${filterLabels[filter] || filter} projects`;
          }
        });
      });

      /* ---------- Hero pointer glow ---------- */
      const hero = document.querySelector('.hero');
      if (hero && finePointer && !prefersReduced) {
        let heroRaf = 0;
        hero.addEventListener('pointermove', (event) => {
          cancelAnimationFrame(heroRaf);
          heroRaf = requestAnimationFrame(() => {
            const rect = hero.getBoundingClientRect();
            hero.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width) * 100}%`);
            hero.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height) * 100}%`);
          });
        });
      }

      /* ---------- Magnetic buttons ---------- */
      const magneticEls = Array.from(document.querySelectorAll('.magnetic'));
      if (finePointer && !prefersReduced) {
        magneticEls.forEach((el) => {
          el.addEventListener('pointermove', (event) => {
            const rect = el.getBoundingClientRect();
            const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
            const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
            el.style.setProperty('--mx', `${(x * 12).toFixed(2)}px`);
            el.style.setProperty('--my', `${(y * 8).toFixed(2)}px`);
          });
          el.addEventListener('pointerleave', () => {
            el.style.removeProperty('--mx');
            el.style.removeProperty('--my');
          });
        });
      }

      /* ---------- Project card tilt + spotlight ---------- */
      if (finePointer && !prefersReduced) {
        projectCards.forEach((card) => {
          const preview = card.querySelector('.project-preview');
          if (!preview) return;

          card.addEventListener('pointermove', (event) => {
            const rect = preview.getBoundingClientRect();
            const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
            const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
            preview.style.setProperty('--rx', `${((0.5 - py) * 4.5).toFixed(2)}deg`);
            preview.style.setProperty('--ry', `${((px - 0.5) * 6).toFixed(2)}deg`);
            preview.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
            preview.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          });

          const resetTilt = () => {
            ['--rx', '--ry', '--mx', '--my'].forEach((prop) => preview.style.removeProperty(prop));
          };
          card.addEventListener('pointerleave', resetTilt);
          card.addEventListener('pointercancel', resetTilt);
        });
      }

      /* ---------- FAQ accordion ---------- */
      const faqItems = Array.from(document.querySelectorAll('.faq-item'));
      faqItems.forEach((item) => {
        item.addEventListener('toggle', () => {
          if (item.open) {
            faqItems.forEach((other) => {
              if (other !== item && other.open) other.open = false;
            });
          }
        });
      });

      /* ---------- Project dialog ---------- */
      const projects = {
        noir: {
          category: 'E-commerce · Fashion',
          title: 'Noir Atelier',
          tagline: 'Luxury that doesn’t shout. A store that sells.',
          summary: 'A dark, editorial storefront for a slow-fashion label. The kind of site that makes a new brand feel ten years old — in the best way. Editorial pacing, quick-add products and a drop calendar turn browsers into buyers.',
          points: ['Editorial lookbook with quick-add product cards', 'Stripe and Paystack checkout, tested end to end', 'Drop waitlist and email capture built in'],
          stack: ['Shopify', 'Liquid', 'Stripe', 'Klaviyo']
        },
        ember: {
          category: 'E-commerce · Restaurant',
          title: 'Ember & Oak',
          tagline: 'Sells the atmosphere before the food arrives.',
          summary: 'A fire-led restaurant site that makes people hungry before they finish scrolling. Reservations and online ordering sit one tap from every craving, with local SEO built in so nearby diners can find the place.',
          points: ['Reservations and online ordering above the fold', 'Appetite-first menu with full-bleed food photography', 'Local SEO setup for “restaurants near me”'],
          stack: ['Next.js', 'Sanity', 'Stripe', 'Resy']
        },
        lumiere: {
          category: 'E-commerce · Beauty',
          title: 'Lumière Skin',
          tagline: 'Makes skincare browsing feel like self-care.',
          summary: 'A skincare store with clear routines, honest product pages and a checkout that removes every excuse to wait. Built for repeat buyers, not one-off orders.',
          points: ['Ingredient-led product pages that answer real questions', 'Routine bundle builder to raise order value', 'Reviews, samples and subscription repeat orders'],
          stack: ['Shopify', 'Recharge', 'Stripe', 'Klaviyo']
        },
        crust: {
          category: 'E-commerce · Bakery',
          title: 'Golden Crust',
          tagline: 'Neighbourhood bakery warmth with big-brand polish.',
          summary: 'Warm storytelling, easy pickup slots and a menu that makes people hungry before 9am. The owner can update daily specials in minutes, without touching code.',
          points: ['Same-day pickup and local delivery slots', 'Daily specials the owner updates herself', 'Google Maps and local search setup'],
          stack: ['WooCommerce', 'WordPress', 'Paystack', 'Stripe']
        },
        vitalis: {
          category: 'Lifestyle · Health',
          title: 'Vitalis',
          tagline: 'Calm, credible care — from first click to booked visit.',
          summary: 'A health platform that turns anxious researchers into booked consultations. Soft visuals, plain language and trust cues on every screen make the next step feel safe and simple.',
          points: ['Service finder with instant online booking', 'Doctor profiles with clear credentials', 'Accessible, mobile-first patient forms'],
          stack: ['Next.js', 'Supabase', 'Stripe', 'Calendly']
        },
        northline: {
          category: 'Business · Consulting',
          title: 'Northline',
          tagline: 'Big-firm polish without the big-firm blandness.',
          summary: 'A sharp consulting brand for firms that are tired of looking like everyone else. Big thinking, clear offers and proof that closes deals before the first call.',
          points: ['Positioning-led homepage and service pages', 'Case study templates the team can update', 'Lead capture with CRM hand-off'],
          stack: ['Next.js', 'Tailwind CSS', 'Sanity', 'HubSpot']
        },
        haven: {
          category: 'Lifestyle · Real Estate',
          title: 'Haven Estates',
          tagline: 'Makes every listing feel like a lifestyle.',
          summary: 'Editorial property listings with big photography, smart filters and enquiry forms that reach the right agent. It turns “someday” browsers into serious viewings.',
          points: ['IDX-style search with map and filters', 'Agent pages with instant enquiry routing', 'Virtual tour embeds and saved searches'],
          stack: ['Next.js', 'PostgreSQL', 'Mapbox', 'Resend']
        },
        forge: {
          category: 'Lifestyle · Fitness',
          title: 'Forge Fitness',
          tagline: 'Sells memberships before the first visit.',
          summary: 'A gym site with the energy of a Saturday morning class. Bold type, simple plans and a free-pass form that fills the front desk without extra admin.',
          points: ['Class timetable and trainer profiles', 'Membership plans with online sign-up', 'Free trial pass lead capture'],
          stack: ['React', 'Node.js', 'Stripe', 'Supabase']
        },
        wander: {
          category: 'Lifestyle · Travel',
          title: 'Wander',
          tagline: 'Turns “someday” into a booked deposit.',
          summary: 'A travel booking experience for people who hate planning. Big scenery, smart search and clear itineraries make the next trip feel one click away.',
          points: ['Destination search with flexible dates', 'Itinerary cards with clear, honest pricing', 'Deposit checkout and insurance add-ons'],
          stack: ['Next.js', 'MongoDB', 'Stripe', 'Contentful']
        },
        sterling: {
          category: 'Business · Law',
          title: 'Sterling & Co.',
          tagline: 'Leads with confidence, not jargon.',
          summary: 'A quietly premium law firm brand with clear practice areas and a consultation form that feels easy to fill in. Trust is the first thing a client feels.',
          points: ['Practice-area pages written for clients, not lawyers', 'Attorney profiles that build confidence', 'Confidential consultation booking'],
          stack: ['WordPress', 'ACF', 'Stripe', 'Google Analytics']
        },
        nova: {
          category: 'Business · SaaS',
          title: 'Nova Flow',
          tagline: 'Explains the product in ten seconds. Sells the trial in twenty.',
          summary: 'A crisp SaaS landing page with real proof and one clear action. Animated product previews show the value before the visitor has to read a single feature list.',
          points: ['Product story with animated UI previews', 'Trial sign-up and onboarding flow', 'Pricing table with monthly and annual toggle'],
          stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Stripe']
        },
        noor: {
          category: 'Business · Interiors',
          title: 'Atelier Noor',
          tagline: 'Gallery-grade calm for an interior studio.',
          summary: 'A warm, unhurried portfolio that is ruthless about showing the work at its best. Project stories do the selling, so enquiries arrive with the right scope and budget.',
          points: ['Project stories with before-and-after sliders', 'Press page and awards archive', 'Enquiry form that captures scope and budget'],
          stack: ['Next.js', 'Sanity', 'Vercel', 'Cloudinary']
        }
      };

      const dialog = document.getElementById('project-dialog');
      const dialogSlot = document.getElementById('dialog-visual-slot');
      const dialogCategory = document.getElementById('dialog-category');
      const dialogTitle = document.getElementById('dialog-title');
      const dialogTagline = document.getElementById('dialog-tagline');
      const dialogSummary = document.getElementById('dialog-summary');
      const dialogPoints = document.getElementById('dialog-points');
      const dialogStack = document.getElementById('dialog-stack');

      const openProject = (card) => {
        if (!dialog) return;
        const key = card.dataset.project;
        const data = projects[key];
        if (!data) return;

        const preview = card.querySelector('.project-preview');
        if (preview && dialogSlot) {
          dialogSlot.replaceChildren(preview.cloneNode(true));
        }

        if (dialogCategory) dialogCategory.textContent = data.category;
        if (dialogTitle) dialogTitle.textContent = data.title;
        if (dialogTagline) dialogTagline.textContent = data.tagline;
        if (dialogSummary) dialogSummary.textContent = data.summary;

        if (dialogPoints) {
          const items = data.points.map((text) => {
            const li = document.createElement('li');
            li.textContent = text;
            return li;
          });
          dialogPoints.replaceChildren(...items);
        }

        if (dialogStack) {
          const chips = data.stack.map((text) => {
            const span = document.createElement('span');
            span.textContent = text;
            return span;
          });
          dialogStack.replaceChildren(...chips);
        }

        if (typeof dialog.showModal === 'function') {
          if (dialog.open) dialog.close();
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
        doc.classList.add('modal-open');
      };

      projectCards.forEach((card) => {
        card.addEventListener('click', () => openProject(card));
        card.addEventListener('keydown', (event) => {
          if (event.target !== card) return;
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openProject(card);
          }
        });
      });

      if (dialog) {
        dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
          btn.addEventListener('click', () => dialog.close());
        });

        dialog.addEventListener('click', (event) => {
          if (event.target === dialog) dialog.close();
        });

        dialog.addEventListener('close', () => {
          doc.classList.remove('modal-open');
        });
      }
    })();

    /* =========================================================
       Light / dark theme toggle
       ========================================================= */
    (() => {
      'use strict';

      const doc = document.documentElement;
      const button = document.getElementById('theme-toggle');
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      const DARK_COLOR = '#0A0A0F';
      const LIGHT_COLOR = '#F6F2EA';

      const applyTheme = (theme) => {
        const isLight = theme === 'light';
        if (isLight) {
          doc.setAttribute('data-theme', 'light');
        } else {
          doc.removeAttribute('data-theme');
        }
        if (metaTheme) metaTheme.setAttribute('content', isLight ? LIGHT_COLOR : DARK_COLOR);
        if (button) {
          const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
          button.setAttribute('aria-label', label);
          button.setAttribute('title', label);
          button.setAttribute('aria-pressed', String(isLight));
        }
      };

      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch (e) {}
      applyTheme(saved === 'light' ? 'light' : 'dark');

      if (button) {
        button.addEventListener('click', () => {
          const next = doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
          applyTheme(next);
          try { localStorage.setItem('theme', next); } catch (e) {}
        });
      }
    })();
  }, []);

  return null;
}
