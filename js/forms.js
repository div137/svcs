/**
 * SWAMI VIVEKANAND CONVENT SCHOOL
 * forms.js — Enquiry Form Validation + WhatsApp/Email submission
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ═══════════════════════════════════════════════
     HELPER: validate a single field
  ═══════════════════════════════════════════════ */
  function validate(input, rules) {
    const val = input.value.trim();
    const errEl = input.closest('.form-group')?.querySelector('.form-error-msg');
    let msg = '';

    if (rules.required && !val) {
      msg = rules.requiredMsg || 'This field is required.';
    } else if (val && rules.minLen && val.length < rules.minLen) {
      msg = `Minimum ${rules.minLen} characters required.`;
    } else if (val && rules.pattern && !rules.pattern.test(val)) {
      msg = rules.patternMsg || 'Invalid format.';
    }

    input.classList.toggle('error', !!msg);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.toggle('show', !!msg);
    }
    return !msg;
  }

  /* ═══════════════════════════════════════════════
     ENQUIRY FORM (admission.html / contact.html)
  ═══════════════════════════════════════════════ */
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {

    const fields = {
      parentName  : { required: true, minLen: 2 },
      studentName : { required: true, minLen: 2 },
      classSelect : { required: true },
      mobile      : {
        required   : true,
        pattern    : /^[6-9]\d{9}$/,
        patternMsg : 'Enter a valid 10-digit Indian mobile number.'
      },
      email : {
        required   : false,
        pattern    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMsg : 'Enter a valid email address.'
      },
      message : { required: false },
    };

    // Inline validation on blur
    Object.entries(fields).forEach(([id, rules]) => {
      const el = enquiryForm.querySelector(`[name="${id}"]`);
      if (el) el.addEventListener('blur', () => validate(el, rules));
    });

    enquiryForm.addEventListener('submit', e => {
      e.preventDefault();
      let isValid = true;
      Object.entries(fields).forEach(([id, rules]) => {
        const el = enquiryForm.querySelector(`[name="${id}"]`);
        if (el && !validate(el, rules)) isValid = false;
      });
      if (!isValid) {
        window.showToast?.('Please fix the errors above.', 'error');
        return;
      }

      const parentName  = enquiryForm.querySelector('[name="parentName"]')?.value.trim();
      const studentName = enquiryForm.querySelector('[name="studentName"]')?.value.trim();
      const classVal    = enquiryForm.querySelector('[name="classSelect"]')?.value.trim();
      const mobile      = enquiryForm.querySelector('[name="mobile"]')?.value.trim();
      const email       = enquiryForm.querySelector('[name="email"]')?.value.trim();
      const message     = enquiryForm.querySelector('[name="message"]')?.value.trim();

      /* ── WhatsApp message ── */
      const cfg = window.SVS_CONFIG || {};
      const waNum = cfg.developer?.whatsapp || '916307345294';
      const waText = encodeURIComponent(
        `*Admission Enquiry – Swami Vivekanand Convent School*\n\n` +
        `Parent Name: ${parentName}\n` +
        `Student Name: ${studentName}\n` +
        `Class Interested: ${classVal}\n` +
        `Mobile: ${mobile}\n` +
        (email   ? `Email: ${email}\n`   : '') +
        (message ? `Message: ${message}` : '')
      );
      const waLink    = `https://wa.me/${waNum}?text=${waText}`;

      /* ── Email (mailto) ── */
      const schoolEmail = cfg.school?.email || 'kesharwaniajay697@gmail.com';
      const mailSubject = encodeURIComponent(`Admission Enquiry – ${studentName}`);
      const mailBody    = encodeURIComponent(
        `Parent Name: ${parentName}\nStudent Name: ${studentName}\nClass: ${classVal}\n` +
        `Mobile: ${mobile}\nEmail: ${email || 'N/A'}\n\nMessage: ${message || 'N/A'}`
      );
      const mailLink = `mailto:${schoolEmail}?subject=${mailSubject}&body=${mailBody}`;

      // Show action modal
      showEnquiryModal(waLink, mailLink);
    });
  }

  /* ═══════════════════════════════════════════════
     ENQUIRY ACTION MODAL
  ═══════════════════════════════════════════════ */
  function showEnquiryModal(waLink, mailLink) {
    const existing = document.getElementById('enquiryModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'enquiryModal';
    modal.innerHTML = `
      <div class="eq-modal-backdrop"></div>
      <div class="eq-modal-box" role="dialog" aria-modal="true" aria-label="Send Enquiry">
        <div class="eq-modal-icon">
          <i class="fas fa-paper-plane"></i>
        </div>
        <h3>Send Your Enquiry</h3>
        <p>Your form is ready. Choose how you'd like to send your enquiry to the school.</p>
        <p class="eq-note"><i class="fas fa-info-circle"></i> This will open WhatsApp or your Email app with a pre-filled message.</p>
        <div class="eq-modal-btns">
          <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-sm eq-btn-wa">
            <i class="fab fa-whatsapp"></i> Send via WhatsApp
          </a>
          <a href="${mailLink}" class="btn btn-sm btn-navy">
            <i class="fas fa-envelope"></i> Send via Email
          </a>
          <button class="btn btn-sm btn-outline-navy eq-cancel">Cancel</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Inject modal styles once
    if (!document.getElementById('eqModalStyle')) {
      const s = document.createElement('style');
      s.id = 'eqModalStyle';
      s.textContent = `
        #enquiryModal{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:1rem}
        .eq-modal-backdrop{position:absolute;inset:0;background:rgba(16,42,86,.65);backdrop-filter:blur(4px)}
        .eq-modal-box{position:relative;background:#fff;border-radius:20px;padding:2.5rem 2rem;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 60px rgba(16,42,86,.25);animation:scaleIn .3s ease both}
        .eq-modal-icon{width:60px;height:60px;border-radius:50%;background:rgba(36,87,167,.1);display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#2457A7;margin:0 auto 1rem}
        .eq-modal-box h3{font-family:'Poppins',sans-serif;font-size:1.3rem;color:#102A56;margin-bottom:.5rem}
        .eq-modal-box p{color:#5A6B7E;font-size:.9rem;margin-bottom:.75rem}
        .eq-note{background:rgba(245,158,11,.08);border-left:3px solid #F59E0B;padding:.5rem .75rem;border-radius:4px;font-size:.78rem!important;text-align:left}
        .eq-note i{color:#F59E0B;margin-right:4px}
        .eq-modal-btns{display:flex;flex-direction:column;gap:.75rem;margin-top:1.5rem}
        .eq-btn-wa{background:#25D366;color:#fff;box-shadow:0 4px 14px rgba(37,211,102,.35)}
        .eq-btn-wa:hover{background:#1fa855}
      `;
      document.head.appendChild(s);
    }

    // Close handlers
    modal.querySelector('.eq-modal-backdrop').addEventListener('click', () => modal.remove());
    modal.querySelector('.eq-cancel').addEventListener('click',          () => modal.remove());
    document.addEventListener('keydown', function handler(e) {
      if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', handler); }
    });
  }

  /* ═══════════════════════════════════════════════
     CONTACT FORM (contact.html simple version)
  ═══════════════════════════════════════════════ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = contactForm.querySelector('[name="contactName"]')?.value.trim();
      const mobile  = contactForm.querySelector('[name="contactMobile"]')?.value.trim();
      const message = contactForm.querySelector('[name="contactMessage"]')?.value.trim();

      if (!name || !mobile || !message) {
        window.showToast?.('Please fill all required fields.', 'error');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        window.showToast?.('Enter a valid 10-digit mobile number.', 'error');
        return;
      }
      const cfg    = window.SVS_CONFIG || {};
      const waNum  = '919794503121';  // Ajay Sir – Manager
      const waText = encodeURIComponent(`*Contact Message – SVS Convent School*\n\nName: ${name}\nMobile: ${mobile}\nMessage: ${message}`);
      window.open(`https://wa.me/${waNum}?text=${waText}`, '_blank');
      window.showToast?.('Opening WhatsApp...', 'success');
      contactForm.reset();
    });
  }

});
