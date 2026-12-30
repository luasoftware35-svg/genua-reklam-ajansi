function fieldWrap(field) {
  return field.closest('.field, .form-consent, .checkbox-grid') || field.parentElement;
}

function errorIdFor(field) {
  const key = field.name || field.id || 'field';
  return `${key}-error`;
}

function ensureErrorEl(field) {
  const wrap = fieldWrap(field);
  if (!wrap) return null;
  const id = field.getAttribute('aria-describedby') || errorIdFor(field);
  let errorEl = wrap.querySelector(`#${CSS.escape(id)}`) || document.getElementById(id);
  if (!errorEl) {
    errorEl = document.createElement('p');
    errorEl.className = 'field-error';
    errorEl.id = id;
    wrap.appendChild(errorEl);
  }
  field.setAttribute('aria-describedby', id);
  return errorEl;
}

function setFieldError(field, message) {
  if (!field) return;
  const errorEl = ensureErrorEl(field);
  if (message) {
    field.setAttribute('aria-invalid', 'true');
    if (errorEl) errorEl.textContent = message;
  } else {
    field.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }
}

function clearFormErrors(form) {
  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => setFieldError(field, ''));
  form.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
}

function normalizePhone(value) {
  return String(value || '').replace(/[\s\-()]/g, '');
}

function isValidTurkishPhone(value) {
  const raw = normalizePhone(value);
  if (!raw) return true;

  let digits = raw.startsWith('+') ? raw.slice(1) : raw;
  if (!/^\d+$/.test(digits)) return false;
  if (digits.startsWith('90') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  if (digits.length !== 10) return false;
  return /^[2-5]\d{9}$/.test(digits);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

function hasPrivacyConsent(form) {
  const consent = form.querySelector('input[name="privacy_consent"]');
  return consent ? consent.checked : false;
}

function selectedServices(form) {
  return [...form.querySelectorAll('input[name="service"]:checked')].map((input) => input.value);
}

function validatePhoneField(form) {
  const phone = form.querySelector('input[name="phone"]');
  if (!phone) return true;
  const value = phone.value.trim();
  if (!value) {
    setFieldError(phone, '');
    return true;
  }
  if (!isValidTurkishPhone(value)) {
    setFieldError(phone, 'Geçerli bir Türkiye telefon numarası girin. Örn: 05xx, 5xx, +90 veya 0258.');
    return false;
  }
  setFieldError(phone, '');
  return true;
}

function validateRequiredField(field, emptyMessage) {
  if (!field) return true;
  const value = String(field.value || '').trim();
  if (!value) {
    setFieldError(field, emptyMessage);
    return false;
  }
  if (field.type === 'email' && !isValidEmail(value)) {
    setFieldError(field, 'Geçerli bir e-posta adresi girin.');
    return false;
  }
  setFieldError(field, '');
  return true;
}

function validateConsent(form) {
  const consent = form.querySelector('input[name="privacy_consent"]');
  if (!consent) return true;
  if (!consent.checked) {
    setFieldError(consent, 'Devam etmek için KVKK aydınlatma metnini onaylamanız gerekir.');
    return false;
  }
  setFieldError(consent, '');
  return true;
}

function validateQuoteStep(form, stepIndex) {
  if (stepIndex === 0) {
    const firstService = form.querySelector('input[name="service"]');
    if (!selectedServices(form).length) {
      setFieldError(firstService, 'Lütfen en az bir hizmet seçin.');
      firstService?.focus();
      return false;
    }
    setFieldError(firstService, '');
    return true;
  }

  if (stepIndex === 1) {
    const budget = form.querySelector('[name="budget"]');
    const timeline = form.querySelector('[name="timeline"]');
    const company = form.querySelector('[name="company"]');
    const checks = [
      [budget, validateRequiredField(budget, 'Lütfen bütçe aralığını seçin.')],
      [timeline, validateRequiredField(timeline, 'Lütfen zaman çizelgesini seçin.')],
      [company, validateRequiredField(company, 'Lütfen firma adını yazın.')],
    ];
    const firstInvalid = checks.find(([, ok]) => !ok);
    if (firstInvalid) {
      firstInvalid[0]?.focus();
      return false;
    }
    return true;
  }

  if (stepIndex === 2) {
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const checks = [
      [name, validateRequiredField(name, 'Lütfen adınızı ve soyadınızı yazın.')],
      [email, validateRequiredField(email, 'Lütfen e-posta adresinizi yazın.')],
      [form.querySelector('[name="phone"]'), validatePhoneField(form)],
      [form.querySelector('[name="privacy_consent"]'), validateConsent(form)],
    ];
    const firstInvalid = checks.find(([, ok]) => !ok);
    if (firstInvalid) {
      firstInvalid[0]?.focus();
      return false;
    }
    return true;
  }

  return true;
}

function validateContactForm(form) {
  const name = form.querySelector('[name="name"]');
  const email = form.querySelector('[name="email"]');
  const subject = form.querySelector('[name="subject"]');
  const message = form.querySelector('[name="message"]');
  const checks = [
    [name, validateRequiredField(name, 'Lütfen adınızı ve soyadınızı yazın.')],
    [email, validateRequiredField(email, 'Lütfen e-posta adresinizi yazın.')],
    [form.querySelector('[name="phone"]'), validatePhoneField(form)],
    [subject, validateRequiredField(subject, 'Lütfen bir konu seçin.')],
    [message, validateRequiredField(message, 'Lütfen mesajınızı yazın.')],
    [form.querySelector('[name="privacy_consent"]'), validateConsent(form)],
  ];
  const firstInvalid = checks.find(([, ok]) => !ok);
  if (firstInvalid) {
    firstInvalid[0]?.focus();
    return false;
  }
  return true;
}

async function submitFormPayload(payload) {
  const response = await fetch('/api/forms/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || 'Form gönderilemedi. Lütfen tekrar deneyin.');
  }

  return result;
}

function setFormMessage(form, text, type = 'success') {
  const message = form.querySelector('.form-message');
  if (!message) return;
  message.textContent = text;
  message.classList.remove('is-error');
  if (type === 'error') message.classList.add('is-error');
  message.classList.add('is-visible');
}

function setSubmitting(form, isSubmitting) {
  form.dataset.submitting = isSubmitting ? 'true' : 'false';
  form.querySelectorAll('button[type="submit"]').forEach((button) => {
    button.disabled = isSubmitting;
    if (isSubmitting) button.dataset.defaultLabel = button.dataset.defaultLabel || button.textContent;
    button.textContent = isSubmitting ? 'Gönderiliyor...' : button.dataset.defaultLabel || button.textContent;
  });
}

function isSubmitting(form) {
  return form.dataset.submitting === 'true';
}

function trackFormConversion(formType) {
  return window.GenuaAnalytics?.track('generate_lead', {
    form_type: formType,
    page_path: window.location.pathname,
  });
}

function trackFormEvent(eventName, formType, extra = {}) {
  window.GenuaAnalytics?.track(eventName, {
    form_type: formType,
    page_path: window.location.pathname,
    ...extra,
  });
}

function bindFormEngagement(form, formType) {
  let started = false;
  let submitted = false;

  const markStarted = () => {
    if (started) return;
    started = true;
    trackFormEvent('form_start', formType);
  };

  form.addEventListener('focusin', markStarted, { once: true });
  form.addEventListener('change', markStarted, { once: true });

  form.addEventListener('submit', () => {
    submitted = true;
  });

  window.addEventListener('beforeunload', () => {
    if (started && !submitted) {
      trackFormEvent('form_abandon', formType);
    }
  });
}

function bindLiveClear(form) {
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (field?.matches?.('input, select, textarea')) setFieldError(field, '');
  });
  form.addEventListener('change', (event) => {
    const field = event.target;
    if (field?.matches?.('input, select, textarea')) setFieldError(field, '');
  });
}

function bindQuoteSteps(form) {
  const steps = [...form.querySelectorAll('.quote-step')];
  const progress = form.querySelector('.progress span');
  let stepIndex = 0;

  const showStep = (index) => {
    stepIndex = index;
    steps.forEach((step, i) => step.classList.toggle('is-active', i === stepIndex));
    if (progress) progress.style.width = `${((stepIndex + 1) / steps.length) * 100}%`;
  };

  form.querySelectorAll('[data-next-step]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!validateQuoteStep(form, stepIndex)) return;
      showStep(Math.min(stepIndex + 1, steps.length - 1));
    });
  });

  form.querySelectorAll('[data-prev-step]').forEach((button) => {
    button.addEventListener('click', () => {
      showStep(Math.max(stepIndex - 1, 0));
    });
  });

  return {
    showStep,
    getStep: () => stepIndex,
  };
}

function bindContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  form.setAttribute('novalidate', '');
  bindFormEngagement(form, 'contact');
  bindLiveClear(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting(form)) return;

    clearFormErrors(form);
    if (!validateContactForm(form)) return;

    const formData = new FormData(form);
    setSubmitting(form, true);
    form.querySelector('.form-message')?.classList.remove('is-visible');

    try {
      await submitFormPayload({
        form_type: 'contact',
        full_name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: normalizePhone(formData.get('phone')) || null,
        subject: String(formData.get('subject') || '').trim() || null,
        message: String(formData.get('message') || '').trim(),
        referrer_page: window.location.pathname,
      });

      await trackFormConversion('contact');
      setFormMessage(
        form,
        'Teşekkürler, mesajınız alındı. Genua ekibi en kısa sürede sizinle iletişime geçecek.',
      );
      form.reset();
    } catch (error) {
      setFormMessage(form, error.message || 'Form gönderilemedi. Lütfen tekrar deneyin.', 'error');
    } finally {
      setSubmitting(form, false);
    }
  });
}

function bindQuoteForm() {
  const form = document.querySelector('#quoteForm');
  if (!form) return;

  form.setAttribute('novalidate', '');
  bindFormEngagement(form, 'quote');
  bindLiveClear(form);
  const steps = bindQuoteSteps(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting(form)) return;

    clearFormErrors(form);

    for (let index = 0; index < 3; index += 1) {
      if (!validateQuoteStep(form, index)) {
        steps.showStep(index);
        validateQuoteStep(form, index);
        return;
      }
    }

    const formData = new FormData(form);
    const services = selectedServices(form);
    const note = String(formData.get('note') || '').trim();
    const messageParts = [];

    if (services.length) messageParts.push(`İstenen hizmetler: ${services.join(', ')}`);
    if (note) messageParts.push(`Ek notlar:\n${note}`);
    if (!messageParts.length) messageParts.push('Teklif talebi gönderildi.');

    setSubmitting(form, true);
    form.querySelector('.form-message')?.classList.remove('is-visible');

    try {
      await submitFormPayload({
        form_type: 'quote',
        full_name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: normalizePhone(formData.get('phone')) || null,
        subject: 'Teklif Talebi',
        message: messageParts.join('\n\n'),
        requested_services: services,
        budget_range: String(formData.get('budget') || '').trim() || null,
        timeline: String(formData.get('timeline') || '').trim() || null,
        company_name: String(formData.get('company') || '').trim() || null,
        referrer_page: window.location.pathname,
      });

      window.sessionStorage?.setItem('genua_pending_lead', 'quote');
      window.location.href = '/tesekkurler';
    } catch (error) {
      setFormMessage(form, error.message || 'Form gönderilemedi. Lütfen tekrar deneyin.', 'error');
      setSubmitting(form, false);
    }
  });
}

window.GenuaForms = {
  validateQuoteStep,
  isValidTurkishPhone,
  normalizePhone,
};

bindContactForm();
bindQuoteForm();
