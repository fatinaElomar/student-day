/**
 * FEKRA – Learning & Technology Academy
 * Interactive UI, Staggered Word Reveals, Parallax, Program Explorer, Carousel, Form & Newsletter
 */
(function () {
  'use strict';

  const CONFIG = window.FEKRA_CONFIG || {};
  const TRANSLATIONS = CONFIG.translations || {};
  const STORAGE_LANG_KEY = 'fekra_lang_pref';
  const STORAGE_REG_KEY = 'fekra_registrations_v1';
  const STORAGE_NEWSLETTER_KEY = 'fekra_newsletter_v1';
  const IS_LOCAL_DEV = typeof window !== 'undefined' && (
    window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  );
  const API_BASE = IS_LOCAL_DEV ? 'http://localhost:3000/api' : 'https://student-day.onrender.com/api';

  let currentLang = 'en';
  let activeTechId = 'coding';

  const els = {
    siteHeader: document.getElementById('site-header'),
    scrollProgress: document.getElementById('scroll-progress'),
    heroParallaxBg: document.getElementById('hero-parallax-bg'),
    heroHeadline: document.getElementById('hero-headline'),
    langToggleBtn: document.getElementById('lang-toggle-btn'),
    programsDropdown: document.getElementById('nav-programs-dropdown'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    programsGrid: document.getElementById('programs-grid'),
    academicPrimary: document.getElementById('academic-grid-primary'),
    academicSecondary: document.getElementById('academic-grid-secondary'),
    techTabs: document.getElementById('tech-tabs'),
    techSpotlight: document.getElementById('tech-spotlight'),
    techGrid: document.getElementById('tech-grid'),
    creativeList: document.getElementById('creative-list'),
    winterPoints: document.getElementById('winter-points'),
    summerPoints: document.getElementById('summer-points'),
    whyGrid: document.getElementById('why-grid'),
    galleryGrid: document.getElementById('gallery-grid'),
    testimonialsTrack: document.getElementById('testimonials-track'),
    testimonialsDots: document.getElementById('testimonials-dots'),
    testimonialPrev: document.getElementById('testimonial-prev'),
    testimonialNext: document.getElementById('testimonial-next'),
    regNoteList: document.getElementById('reg-note-list'),
    regDirectWhatsapp: document.getElementById('reg-direct-whatsapp'),
    regForm: document.getElementById('fekra-registration-form'),
    regConfirmation: document.getElementById('reg-confirmation'),
    regSummaryBox: document.getElementById('reg-summary-box'),
    regResetBtn: document.getElementById('reg-reset-btn'),
    regWhatsappLink: document.getElementById('reg-whatsapp-link'),
    regAge: document.getElementById('reg-age'),
    regEdu: document.getElementById('reg-education-level'),
    regProgram: document.getElementById('reg-program'),
    regParentContact: document.getElementById('reg-parent-contact'),
    contactPhoneVal: document.getElementById('contact-phone-val'),
    contactEmailVal: document.getElementById('contact-email-val'),
    contactAddressVal: document.getElementById('contact-address-val'),
    contactHoursVal: document.getElementById('contact-hours-val'),
    contactWhatsappBtn: document.getElementById('contact-whatsapp-btn'),
    mapPanel: document.getElementById('map-panel'),
    footerPhoneVal: document.getElementById('footer-phone-val'),
    footerEmailVal: document.getElementById('footer-email-val'),
    footerAddressVal: document.getElementById('footer-address-val'),
    footerHoursVal: document.getElementById('footer-hours-val'),
    footerYear: document.getElementById('footer-year'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterFeedback: document.getElementById('newsletter-feedback'),
    programModal: document.getElementById('program-modal'),
    pmClose: document.getElementById('pm-close'),
    pmImage: document.getElementById('pm-image'),
    pmBadge: document.getElementById('pm-badge'),
    pmTitle: document.getElementById('pm-title'),
    pmOverview: document.getElementById('pm-overview'),
    pmTopics: document.getElementById('pm-topics'),
    pmRegisterBtn: document.getElementById('pm-register-btn')
  };

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPack() {
    return TRANSLATIONS[currentLang] || TRANSLATIONS.en || {};
  }

  function buildWhatsAppUrl(message) {
    const cleanNum = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
    if (!cleanNum || /^0+$/.test(cleanNum)) return '#contact';
    const text = encodeURIComponent(message || '');
    return `https://wa.me/${cleanNum}${text ? `?text=${text}` : ''}`;
  }

  function animateHeroHeadline() {
    if (!els.heroHeadline) return;
    const text = els.heroHeadline.textContent.trim();
    const words = text.split(/\s+/);
    els.heroHeadline.innerHTML = words
      .map((word, idx) => `<span class="hero-word" style="animation-delay:${idx * 0.11}s">${escapeHtml(word)}</span>`)
      .join(' ');
  }

  function renderTechModule(techItems) {
    if (!Array.isArray(techItems) || techItems.length === 0) return;
    const activeItem = techItems.find(item => item.id === activeTechId) || techItems[0];
    activeTechId = activeItem.id;

    if (els.techTabs) {
      els.techTabs.innerHTML = techItems.map(item => `
        <button type="button" class="tech-tab ${item.id === activeTechId ? 'active' : ''}" data-tech-id="${escapeHtml(item.id)}" role="tab" aria-selected="${item.id === activeTechId}">
          ${escapeHtml(item.title)}
        </button>
      `).join('');
    }

    if (els.techSpotlight) {
      els.techSpotlight.innerHTML = `
        <span class="tech-tag">${escapeHtml(activeItem.tag)}</span>
        <h3>${escapeHtml(activeItem.title)}</h3>
        <p>${escapeHtml(activeItem.desc)}</p>
      `;
    }

    if (els.techGrid) {
      els.techGrid.innerHTML = techItems.map(item => `
        <article class="tech-card ${item.id === activeTechId ? 'active' : ''}" data-tech-id="${escapeHtml(item.id)}">
          <span class="tech-tag">${escapeHtml(item.tag)}</span>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `).join('');
    }
  }

  function renderDynamicSections() {
    const t = getPack();

    // 04. Programs (4 distinct personality cards)
    if (els.programsGrid && Array.isArray(t.programs)) {
      els.programsGrid.innerHTML = t.programs.map(p => `
        <article class="program-card variant-${escapeHtml(p.variant)} reveal">
          <div class="program-media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" loading="lazy">
          </div>
          <div class="program-body">
            <span class="program-badge">${escapeHtml(p.badge)}</span>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="program-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="program-actions">
              <button type="button" class="btn ${p.variant === 'digital' || p.variant === 'professional' ? 'btn-gold' : 'btn-outline'} btn-sm explore-program-btn" data-program-id="${escapeHtml(p.id)}">
                ${escapeHtml(t.programExploreBtn || 'Explore Program')}
              </button>
            </div>
          </div>
        </article>
      `).join('');
    }

    // 05. Academic Support (alternating 4 + 4)
    if (Array.isArray(t.academicItems)) {
      const renderAcademicCard = item => `
        <article class="academic-card">
          <span class="academic-num">${escapeHtml(item.num)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `;
      if (els.academicPrimary) els.academicPrimary.innerHTML = t.academicItems.slice(0, 4).map(renderAcademicCard).join('');
      if (els.academicSecondary) els.academicSecondary.innerHTML = t.academicItems.slice(4).map(renderAcademicCard).join('');
    }

    // 06. Technology & Innovation
    renderTechModule(t.techItems);

    // 07. Graphic Design & Creative Learning
    if (els.creativeList && Array.isArray(t.creativeItems)) {
      els.creativeList.innerHTML = t.creativeItems.map(item => `
        <article class="creative-row">
          <span class="creative-num">${escapeHtml(item.num)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </article>
      `).join('');
    }

    // 08. Seasonal Academy lists
    if (els.winterPoints && Array.isArray(t.winterPoints)) {
      els.winterPoints.innerHTML = t.winterPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }
    if (els.summerPoints && Array.isArray(t.summerPoints)) {
      els.summerPoints.innerHTML = t.summerPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }

    // 09. Why FEKRA
    if (els.whyGrid && Array.isArray(t.whyItems)) {
      els.whyGrid.innerHTML = t.whyItems.map(item => `
        <article class="why-card reveal">
          <span class="why-num">${escapeHtml(item.num)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          ${item.linkHref ? `<a href="${escapeHtml(item.linkHref)}" class="why-link">${escapeHtml(item.linkText)}</a>` : ''}
        </article>
      `).join('');
    }

    // 10. Student Projects & Activities Gallery
    if (els.galleryGrid && Array.isArray(t.galleryItems)) {
      els.galleryGrid.innerHTML = t.galleryItems.map(item => `
        <figure class="gallery-tile ${escapeHtml(item.span)} reveal">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">
          <figcaption class="gallery-overlay">
            <span class="gallery-cat">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.caption)}</p>
          </figcaption>
        </figure>
      `).join('');
    }

    // 11. Testimonials Carousel
    if (els.testimonialsTrack && Array.isArray(t.testimonials)) {
      els.testimonialsTrack.innerHTML = t.testimonials.map(item => `
        <article class="testimonial-card">
          <p class="testimonial-quote">${escapeHtml(item.quote)}</p>
          <div class="testimonial-author">
            <strong>${escapeHtml(item.author)}</strong>
            <span>${escapeHtml(item.role)}</span>
          </div>
        </article>
      `).join('');

      if (els.testimonialsDots) {
        els.testimonialsDots.innerHTML = t.testimonials
          .map((_, idx) => `<button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`)
          .join('');
      }
    }

    // 12. Registration notes
    if (els.regNoteList && Array.isArray(t.regNoteItems)) {
      els.regNoteList.innerHTML = t.regNoteItems.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }

    // 13 & 14. Contact & Footer placeholders
    const contact = CONFIG.contact || {};
    const addressText = currentLang === 'ar' ? contact.addressAr : contact.addressEn;
    const hoursText = currentLang === 'ar' ? contact.hoursAr : contact.hoursEn;

    const emailDisplay = contact.emailDisplay || '';
    const emailHtml = emailDisplay.includes('@')
      ? `<a href="mailto:${escapeHtml(emailDisplay)}">${escapeHtml(emailDisplay)}</a>`
      : escapeHtml(emailDisplay);

    if (els.contactPhoneVal) els.contactPhoneVal.textContent = contact.phoneDisplay || '';
    if (els.contactEmailVal) els.contactEmailVal.innerHTML = emailHtml;
    if (els.contactAddressVal) els.contactAddressVal.textContent = addressText || '';
    if (els.contactHoursVal) els.contactHoursVal.textContent = hoursText || '';

    if (els.footerPhoneVal) els.footerPhoneVal.textContent = contact.phoneDisplay || '';
    if (els.footerEmailVal) els.footerEmailVal.innerHTML = emailHtml;
    if (els.footerAddressVal) els.footerAddressVal.textContent = addressText || '';
    if (els.footerHoursVal) els.footerHoursVal.textContent = hoursText || '';

    const waIntro = currentLang === 'ar'
      ? 'مرحباً أكاديمية فِكر، أود الاستفسار عن البرامج والتسجيل.'
      : 'Hello FIKER Academy, I would like to inquire about programs and registration.';
    const waUrl = buildWhatsAppUrl(waIntro);

    [els.contactWhatsappBtn, els.regDirectWhatsapp].forEach(btn => {
      if (!btn) return;
      btn.href = waUrl;
      if (waUrl === '#contact') btn.removeAttribute('target');
      else btn.setAttribute('target', '_blank');
    });

    const social = contact.social || {};
    ['instagram', 'facebook', 'linkedin', 'youtube'].forEach(key => {
      const node = document.getElementById(`social-${key}`);
      if (node && social[key]) node.href = social[key];
      const footerNode = document.querySelector(`.footer-social-btn[data-social="${key}"]`);
      if (footerNode && social[key]) footerNode.href = social[key];
    });

    if (els.mapPanel && contact.mapEmbedUrl && contact.mapEmbedUrl.trim()) {
      els.mapPanel.innerHTML = `<iframe src="${escapeHtml(contact.mapEmbedUrl.trim())}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="FIKER Academy Map"></iframe>`;
    }
  }

  function setupScrollEffects() {
    const heroOverlap = document.querySelector('.hero-overlap-photo');
    const heroFloatCard = document.querySelector('.hero-floating-card');
    const navAnchors = Array.from(document.querySelectorAll('.primary-nav a.nav-link[href^="#"]'));
    const sectionTargets = navAnchors
      .map(link => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter(item => item.el);

    let ticking = false;
    const updateScrollUI = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (els.siteHeader) {
        els.siteHeader.classList.toggle('is-scrolled', y > 36);
      }
      if (els.scrollProgress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        els.scrollProgress.style.width = `${pct}%`;
      }
      if (y < 960) {
        if (els.heroParallaxBg) {
          els.heroParallaxBg.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0)`;
        }
        if (heroOverlap) {
          heroOverlap.style.transform = `translate3d(0, ${Math.round(y * -0.045)}px, 0)`;
        }
        if (heroFloatCard) {
          heroFloatCard.style.transform = `translate3d(0, ${Math.round(y * -0.065)}px, 0)`;
        }
      }

      const scrollLine = y + 140;
      let activeHref = '#home';
      sectionTargets.forEach(({ el, link }) => {
        if (el.offsetTop <= scrollLine) {
          activeHref = link.getAttribute('href');
        }
      });
      navAnchors.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollUI();
  }

  let revealObserver = null;
  function observeReveals() {
    const staggerGroups = [
      '.statement-card',
      '.pillar-item',
      '.program-card',
      '.academic-card',
      '.tech-card',
      '.creative-row',
      '.why-card',
      '.gallery-tile',
      '.testimonial-card',
      '.contact-item'
    ];
    staggerGroups.forEach(selector => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', `${(idx % 6) * 70}ms`);
      });
    });

    const nodes = document.querySelectorAll('.reveal, .mask-reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('in-view'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    }
    nodes.forEach(n => {
      if (!n.classList.contains('in-view')) {
        revealObserver.observe(n);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    try { localStorage.setItem(STORAGE_LANG_KEY, currentLang); } catch (_) {}

    if (els.langToggleBtn) {
      const targetLang = currentLang === 'ar' ? 'en' : 'ar';
      const label = targetLang === 'ar' ? 'التبديل إلى العربية' : 'Switch to English';
      els.langToggleBtn.setAttribute('aria-label', label);
      els.langToggleBtn.setAttribute('title', targetLang === 'ar' ? 'العربية' : 'English');
      els.langToggleBtn.querySelectorAll('.lang-flag-svg').forEach(svg => {
        svg.hidden = svg.getAttribute('data-flag') !== targetLang;
      });
    }

    const t = getPack();
    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.getAttribute('data-t');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-t-placeholder]').forEach(el => {
      const key = el.getAttribute('data-t-placeholder');
      if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
    });

    animateHeroHeadline();
    renderDynamicSections();
    observeReveals();
  }

  function openProgramModal(programId) {
    const t = getPack();
    const prog = Array.isArray(t.programs) ? t.programs.find(p => p.id === programId) : null;
    if (!prog || !els.programModal) return;

    els.pmImage.src = prog.image;
    els.pmImage.alt = prog.imageAlt || prog.title;
    els.pmBadge.textContent = prog.badge;
    els.pmTitle.textContent = prog.title;
    els.pmOverview.textContent = prog.overview || prog.shortDesc;
    els.pmTopics.innerHTML = (prog.topics || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
    els.pmRegisterBtn.setAttribute('data-program', prog.title);
    els.programModal.hidden = false;
  }

  function closeProgramModal() {
    if (els.programModal) els.programModal.hidden = true;
  }

  function scrollToProgramRegistration(programName) {
    if (els.regProgram && programName) els.regProgram.value = programName;
    if (els.regConfirmation && !els.regConfirmation.hidden && els.regForm) {
      els.regConfirmation.hidden = true;
      els.regForm.hidden = false;
    }
    const regSection = document.getElementById('registration');
    if (regSection) regSection.scrollIntoView({ behavior: 'smooth' });
  }

  function isMinorLearner() {
    const ageVal = Number(els.regAge ? els.regAge.value : 0);
    const eduVal = els.regEdu ? els.regEdu.value : '';
    if (ageVal > 0 && ageVal < 18) return true;
    return eduVal === 'Elementary' || eduVal === 'Middle' || eduVal === 'High';
  }

  function setFieldError(fieldName, message) {
    const errEl = document.getElementById(`err-${fieldName}`);
    if (!errEl) return;
    errEl.textContent = message || '';
    const fieldWrap = errEl.closest('.form-field');
    if (fieldWrap) fieldWrap.classList.toggle('has-error', Boolean(message));
  }

  function validateRegistrationForm() {
    const isAr = currentLang === 'ar';
    let valid = true;

    const studentName = (document.getElementById('reg-student-name').value || '').trim();
    const ageNum = Number(els.regAge.value);
    const educationLevel = els.regEdu.value;
    const program = els.regProgram.value;
    const parentContact = (els.regParentContact.value || '').trim();
    const preferredSchedule = document.getElementById('reg-schedule').value;

    ['studentName', 'age', 'educationLevel', 'program', 'parentContact', 'preferredSchedule'].forEach(f => setFieldError(f, ''));

    if (studentName.length < 2) {
      setFieldError('studentName', isAr ? 'يرجى إدخال اسم الطالب الكامل.' : 'Please enter the student’s full name.');
      valid = false;
    }
    if (!els.regAge.value || isNaN(ageNum) || ageNum < 4 || ageNum > 99) {
      setFieldError('age', isAr ? 'يرجى إدخال عمر صحيح (4 - 99).' : 'Please enter a valid age (4 - 99).');
      valid = false;
    }
    if (!educationLevel) {
      setFieldError('educationLevel', isAr ? 'يرجى اختيار المرحلة التعليمية.' : 'Please select an education level.');
      valid = false;
    }
    if (!program) {
      setFieldError('program', isAr ? 'يرجى اختيار البرنامج.' : 'Please choose a program.');
      valid = false;
    }
    if (isMinorLearner() && parentContact.length < 5) {
      setFieldError('parentContact', isAr ? 'بيانات ولي الأمر مطلوبة للمتعلمين دون 18 عاماً.' : 'Parent/guardian contact is required for learners under 18.');
      valid = false;
    }
    if (!preferredSchedule) {
      setFieldError('preferredSchedule', isAr ? 'يرجى اختيار الجدول المفضل.' : 'Please choose a preferred schedule.');
      valid = false;
    }
    return valid;
  }

  async function handleRegistrationSubmit(e) {
    e.preventDefault();
    if (!validateRegistrationForm()) return;

    const payload = {
      studentName: document.getElementById('reg-student-name').value.trim(),
      age: Number(els.regAge.value),
      educationLevel: els.regEdu.value,
      program: els.regProgram.value,
      parentContact: els.regParentContact.value.trim(),
      preferredSchedule: document.getElementById('reg-schedule').value,
      notes: (document.getElementById('reg-notes').value || '').trim(),
      lang: currentLang,
      submittedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_REG_KEY) || '[]');
      if (Array.isArray(existing)) {
        existing.push(payload);
        localStorage.setItem(STORAGE_REG_KEY, JSON.stringify(existing));
      }
    } catch (_) {}

    try {
      await fetch(`${API_BASE}/registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {}

    const isAr = currentLang === 'ar';
    if (els.regSummaryBox) {
      els.regSummaryBox.innerHTML = `
        <div><strong>${isAr ? 'الطالب:' : 'Student:'}</strong> ${escapeHtml(payload.studentName)} (${payload.age})</div>
        <div><strong>${isAr ? 'المرحلة:' : 'Level:'}</strong> ${escapeHtml(payload.educationLevel)}</div>
        <div><strong>${isAr ? 'البرنامج:' : 'Program:'}</strong> ${escapeHtml(payload.program)}</div>
        <div><strong>${isAr ? 'الجدول:' : 'Schedule:'}</strong> ${escapeHtml(payload.preferredSchedule)}</div>
        ${payload.parentContact ? `<div><strong>${isAr ? 'التواصل:' : 'Contact:'}</strong> ${escapeHtml(payload.parentContact)}</div>` : ''}
      `;
    }

    if (els.regWhatsappLink) {
      const summaryMsg = isAr
        ? `طلب تسجيل جديد في أكاديمية فِكر:\nالاسم: ${payload.studentName}\nالعمر: ${payload.age}\nالمرحلة: ${payload.educationLevel}\nالبرنامج: ${payload.program}\nالجدول: ${payload.preferredSchedule}`
        : `New FIKER Academy Registration:\nStudent: ${payload.studentName}\nAge: ${payload.age}\nLevel: ${payload.educationLevel}\nProgram: ${payload.program}\nSchedule: ${payload.preferredSchedule}`;
      const waHref = buildWhatsAppUrl(summaryMsg);
      els.regWhatsappLink.href = waHref;
      els.regWhatsappLink.style.display = waHref === '#contact' ? 'none' : 'inline-flex';
    }

    els.regForm.hidden = true;
    els.regConfirmation.hidden = false;
  }

  async function handleNewsletterSubmit(e) {
    e.preventDefault();
    const t = getPack();
    const email = (els.newsletterEmail ? els.newsletterEmail.value : '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (els.newsletterFeedback) els.newsletterFeedback.textContent = t.newsletterError;
      return;
    }

    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_NEWSLETTER_KEY) || '[]');
      if (Array.isArray(list) && !list.includes(email)) {
        list.push(email);
        localStorage.setItem(STORAGE_NEWSLETTER_KEY, JSON.stringify(list));
      }
    } catch (_) {}

    try {
      await fetch(`${API_BASE}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang: currentLang })
      });
    } catch (_) {}

    if (els.newsletterFeedback) els.newsletterFeedback.textContent = t.newsletterSuccess;
    if (els.newsletterForm) els.newsletterForm.reset();
  }

  function updateCarouselDots() {
    if (!els.testimonialsTrack || !els.testimonialsDots) return;
    const cards = els.testimonialsTrack.querySelectorAll('.testimonial-card');
    if (cards.length === 0) return;
    const trackRect = els.testimonialsTrack.getBoundingClientRect();
    let activeIdx = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - trackRect.left);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = idx;
      }
    });
    els.testimonialsDots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  function bindEvents() {
    if (els.langToggleBtn) {
      els.langToggleBtn.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'ar' : 'en'));
    }

    if (els.mobileMenuBtn && els.mobileDrawer) {
      els.mobileMenuBtn.addEventListener('click', () => {
        const isOpen = !els.mobileDrawer.hidden;
        els.mobileDrawer.hidden = isOpen;
        els.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      els.mobileDrawer.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          els.mobileDrawer.hidden = true;
          els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    document.addEventListener('click', (e) => {
      const techTrigger = e.target.closest('[data-tech-id]');
      if (techTrigger) {
        activeTechId = techTrigger.getAttribute('data-tech-id');
        renderTechModule(getPack().techItems);
        return;
      }

      const exploreBtn = e.target.closest('.explore-program-btn');
      if (exploreBtn) {
        openProgramModal(exploreBtn.getAttribute('data-program-id'));
        return;
      }

      const selectProgBtn = e.target.closest('.select-program-btn');
      if (selectProgBtn) {
        scrollToProgramRegistration(selectProgBtn.getAttribute('data-program'));
      }
    });

    if (els.pmClose) els.pmClose.addEventListener('click', closeProgramModal);
    if (els.programModal) {
      els.programModal.addEventListener('click', (e) => {
        if (e.target === els.programModal) closeProgramModal();
      });
    }
    if (els.pmRegisterBtn) {
      els.pmRegisterBtn.addEventListener('click', () => {
        const prog = els.pmRegisterBtn.getAttribute('data-program');
        closeProgramModal();
        scrollToProgramRegistration(prog);
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.programModal && !els.programModal.hidden) {
        closeProgramModal();
      }
      if (e.key === 'Escape' && els.programsDropdown) {
        els.programsDropdown.classList.remove('is-open');
      }
    });

    if (els.programsDropdown) {
      const trigger = els.programsDropdown.querySelector('.nav-dropdown-trigger');
      els.programsDropdown.querySelectorAll('.nav-dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
          els.programsDropdown.classList.remove('is-open');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('click', (e) => {
        if (!els.programsDropdown.contains(e.target)) {
          els.programsDropdown.classList.remove('is-open');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Testimonial carousel arrows & dots
    const scrollCarousel = (dir) => {
      if (!els.testimonialsTrack) return;
      const card = els.testimonialsTrack.querySelector('.testimonial-card');
      const step = card ? card.offsetWidth + 20 : 320;
      const multiplier = currentLang === 'ar' ? -dir : dir;
      els.testimonialsTrack.scrollBy({ left: multiplier * step, behavior: 'smooth' });
    };
    if (els.testimonialPrev) els.testimonialPrev.addEventListener('click', () => scrollCarousel(-1));
    if (els.testimonialNext) els.testimonialNext.addEventListener('click', () => scrollCarousel(1));
    if (els.testimonialsTrack) els.testimonialsTrack.addEventListener('scroll', updateCarouselDots, { passive: true });
    if (els.testimonialsDots) {
      els.testimonialsDots.addEventListener('click', (e) => {
        const dot = e.target.closest('.carousel-dot');
        if (!dot || !els.testimonialsTrack) return;
        const idx = Number(dot.getAttribute('data-slide'));
        const card = els.testimonialsTrack.querySelectorAll('.testimonial-card')[idx];
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      });
    }

    if (els.regForm) els.regForm.addEventListener('submit', handleRegistrationSubmit);
    if (els.regResetBtn && els.regForm && els.regConfirmation) {
      els.regResetBtn.addEventListener('click', () => {
        els.regForm.reset();
        els.regConfirmation.hidden = true;
        els.regForm.hidden = false;
      });
    }
    if (els.newsletterForm) els.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }

  function init() {
    if (els.footerYear) els.footerYear.textContent = String(new Date().getFullYear());
    let savedLang = 'en';
    try { savedLang = localStorage.getItem(STORAGE_LANG_KEY) || 'en'; } catch (_) {}
    applyLanguage(savedLang);
    bindEvents();
    setupScrollEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
