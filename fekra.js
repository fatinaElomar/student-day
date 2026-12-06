/**
 * FEKRA – Learning & Technology Academy
 * Interactive UI, Bilingual EN/AR Switching, Form Validation & WhatsApp Integration
 */
(function () {
  'use strict';

  const CONFIG = window.FEKRA_CONFIG || {};
  const TRANSLATIONS = CONFIG.translations || {};
  const STORAGE_LANG_KEY = 'fekra_lang_pref';
  const STORAGE_REG_KEY = 'fekra_registrations_v1';

  let currentLang = 'en';

  const els = {
    langToggleBtn: document.getElementById('lang-toggle-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    programsGrid: document.getElementById('programs-grid'),
    academicGrid: document.getElementById('academic-grid'),
    techGrid: document.getElementById('tech-grid'),
    creativeList: document.getElementById('creative-list'),
    winterPoints: document.getElementById('winter-points'),
    summerPoints: document.getElementById('summer-points'),
    whyGrid: document.getElementById('why-grid'),
    regNoteList: document.getElementById('reg-note-list'),
    testimonialsGrid: document.getElementById('testimonials-grid'),
    regForm: document.getElementById('fekra-registration-form'),
    regConfirmation: document.getElementById('reg-confirmation'),
    regSummaryBox: document.getElementById('reg-summary-box'),
    regResetBtn: document.getElementById('reg-reset-btn'),
    regWhatsappLink: document.getElementById('reg-whatsapp-link'),
    regAge: document.getElementById('reg-age'),
    regEdu: document.getElementById('reg-education-level'),
    regProgram: document.getElementById('reg-program'),
    regParentContact: document.getElementById('reg-parent-contact'),
    parentContactHint: document.getElementById('parent-contact-hint'),
    contactPhoneVal: document.getElementById('contact-phone-val'),
    contactEmailVal: document.getElementById('contact-email-val'),
    contactAddressVal: document.getElementById('contact-address-val'),
    contactHoursVal: document.getElementById('contact-hours-val'),
    contactWhatsappBtn: document.getElementById('contact-whatsapp-btn'),
    whatsappConfigNote: document.getElementById('whatsapp-config-note'),
    mapPanel: document.getElementById('map-panel'),
    footerPhoneVal: document.getElementById('footer-phone-val'),
    footerEmailVal: document.getElementById('footer-email-val'),
    footerAddressVal: document.getElementById('footer-address-val'),
    footerHoursVal: document.getElementById('footer-hours-val'),
    footerYear: document.getElementById('footer-year')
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
    if (!cleanNum || /^0+$/.test(cleanNum)) {
      return '#contact';
    }
    const text = encodeURIComponent(message || '');
    return `https://wa.me/${cleanNum}${text ? `?text=${text}` : ''}`;
  }

  function renderDynamicSections() {
    const t = getPack();

    if (els.programsGrid && Array.isArray(t.programs)) {
      els.programsGrid.innerHTML = t.programs.map(p => `
        <article class="program-card">
          <div>
            <span class="program-badge">${escapeHtml(p.badge)}</span>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="program-subtitle">${escapeHtml(p.subtitle)}</p>
            <p class="program-desc">${escapeHtml(p.description)}</p>
            <ul class="program-topics">
              ${(p.topics || []).map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
          <button type="button" class="btn btn-outline btn-sm select-program-btn" data-program="${escapeHtml(p.title)}">
            ${escapeHtml(t.programEnrollBtn || 'Select Program')}
          </button>
        </article>
      `).join('');
    }

    if (els.academicGrid && Array.isArray(t.academicItems)) {
      els.academicGrid.innerHTML = t.academicItems.map(item => `
        <article class="academic-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `).join('');
    }

    if (els.techGrid && Array.isArray(t.techItems)) {
      els.techGrid.innerHTML = t.techItems.map(item => `
        <article class="tech-card">
          <span class="tech-tag">${escapeHtml(item.tag)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `).join('');
    }

    if (els.creativeList && Array.isArray(t.creativeItems)) {
      els.creativeList.innerHTML = t.creativeItems.map((item, idx) => `
        <article class="creative-row">
          <span class="creative-num">0${idx + 1}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </article>
      `).join('');
    }

    if (els.winterPoints && Array.isArray(t.winterPoints)) {
      els.winterPoints.innerHTML = t.winterPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }
    if (els.summerPoints && Array.isArray(t.summerPoints)) {
      els.summerPoints.innerHTML = t.summerPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }

    if (els.whyGrid && Array.isArray(t.whyItems)) {
      els.whyGrid.innerHTML = t.whyItems.map(item => `
        <article class="why-card">
          <span class="why-num">${escapeHtml(item.num)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          ${item.linkHref ? `<a href="${escapeHtml(item.linkHref)}" class="why-link">${escapeHtml(item.linkText)}</a>` : ''}
        </article>
      `).join('');
    }

    if (els.regNoteList && Array.isArray(t.regNoteItems)) {
      els.regNoteList.innerHTML = t.regNoteItems.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    }

    if (els.testimonialsGrid && Array.isArray(t.testimonials)) {
      els.testimonialsGrid.innerHTML = t.testimonials.map(item => `
        <article class="testimonial-card">
          <p class="testimonial-quote">${escapeHtml(item.quote)}</p>
          <div class="testimonial-author">
            <strong>${escapeHtml(item.author)}</strong>
            <span>${escapeHtml(item.role)}</span>
          </div>
        </article>
      `).join('');
    }

    // Contact & Footer editable placeholders
    const contact = CONFIG.contact || {};
    const addressText = currentLang === 'ar' ? contact.addressAr : contact.addressEn;
    const hoursText = currentLang === 'ar' ? contact.hoursAr : contact.hoursEn;

    if (els.contactPhoneVal) els.contactPhoneVal.textContent = contact.phoneDisplay || '';
    if (els.contactEmailVal) els.contactEmailVal.textContent = contact.emailDisplay || '';
    if (els.contactAddressVal) els.contactAddressVal.textContent = addressText || '';
    if (els.contactHoursVal) els.contactHoursVal.textContent = hoursText || '';

    if (els.footerPhoneVal) els.footerPhoneVal.textContent = contact.phoneDisplay || '';
    if (els.footerEmailVal) els.footerEmailVal.textContent = contact.emailDisplay || '';
    if (els.footerAddressVal) els.footerAddressVal.textContent = addressText || '';
    if (els.footerHoursVal) els.footerHoursVal.textContent = hoursText || '';

    // WhatsApp link configuration
    const waIntro = currentLang === 'ar'
      ? 'مرحباً أكاديمية فِكرة، أود الاستفسار عن البرامج والتسجيل.'
      : 'Hello FEKRA Academy, I would like to inquire about programs and registration.';
    const waUrl = buildWhatsAppUrl(waIntro);
    if (els.contactWhatsappBtn) {
      els.contactWhatsappBtn.href = waUrl;
      if (waUrl === '#contact') {
        els.contactWhatsappBtn.removeAttribute('target');
      } else {
        els.contactWhatsappBtn.setAttribute('target', '_blank');
      }
    }
    if (els.whatsappConfigNote) {
      els.whatsappConfigNote.style.display = waUrl === '#contact' ? 'block' : 'none';
    }

    // Social links
    const social = contact.social || {};
    ['instagram', 'facebook', 'linkedin', 'youtube'].forEach(key => {
      const node = document.getElementById(`social-${key}`);
      if (node && social[key]) node.href = social[key];
    });

    // Optional live map embed
    if (els.mapPanel && contact.mapEmbedUrl && contact.mapEmbedUrl.trim()) {
      els.mapPanel.innerHTML = `<iframe src="${escapeHtml(contact.mapEmbedUrl.trim())}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="FEKRA Academy Map"></iframe>`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_) {}

    const t = getPack();
    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.getAttribute('data-t');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-t-placeholder]').forEach(el => {
      const key = el.getAttribute('data-t-placeholder');
      if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
    });

    renderDynamicSections();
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
    if (fieldWrap) {
      fieldWrap.classList.toggle('has-error', Boolean(message));
    }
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
      await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      // Static / offline preview still confirms cleanly from local save
    }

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
        ? `طلب تسجيل جديد في أكاديمية فِكرة:\nالاسم: ${payload.studentName}\nالعمر: ${payload.age}\nالمرحلة: ${payload.educationLevel}\nالبرنامج: ${payload.program}\nالجدول: ${payload.preferredSchedule}`
        : `New FEKRA Academy Registration:\nStudent: ${payload.studentName}\nAge: ${payload.age}\nLevel: ${payload.educationLevel}\nProgram: ${payload.program}\nSchedule: ${payload.preferredSchedule}`;
      const waHref = buildWhatsAppUrl(summaryMsg);
      els.regWhatsappLink.href = waHref;
      els.regWhatsappLink.style.display = waHref === '#contact' ? 'none' : 'inline-flex';
    }

    els.regForm.hidden = true;
    els.regConfirmation.hidden = false;
  }

  function setupScrollReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    nodes.forEach(n => observer.observe(n));
  }

  function bindEvents() {
    if (els.langToggleBtn) {
      els.langToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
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

    // Program cards & seasonal CTAs pre-select the program and scroll to registration
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.select-program-btn');
      if (!btn) return;
      const programVal = btn.getAttribute('data-program');
      if (els.regProgram && programVal) {
        els.regProgram.value = programVal;
      }
      if (els.regConfirmation && !els.regConfirmation.hidden && els.regForm) {
        els.regConfirmation.hidden = true;
        els.regForm.hidden = false;
      }
      const regSection = document.getElementById('registration');
      if (regSection) regSection.scrollIntoView({ behavior: 'smooth' });
    });

    if (els.regForm) {
      els.regForm.addEventListener('submit', handleRegistrationSubmit);
    }

    if (els.regResetBtn && els.regForm && els.regConfirmation) {
      els.regResetBtn.addEventListener('click', () => {
        els.regForm.reset();
        els.regConfirmation.hidden = true;
        els.regForm.hidden = false;
      });
    }
  }

  function init() {
    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }
    let savedLang = 'en';
    try {
      savedLang = localStorage.getItem(STORAGE_LANG_KEY) || 'en';
    } catch (_) {}
    applyLanguage(savedLang);
    bindEvents();
    setupScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
