// BMIT InfoTech & Telecom - Enterprise B2B Functional Script & Lead Automation
document.addEventListener('DOMContentLoaded', () => {
  
  const config = window.BMIT_CONFIG || {
    NOTIFICATION_EMAIL: 'biren@bmit.co.in',
    ADMIN_PHONE: '919899215091',
    CALLMEBOT_API_KEY: '',
    GOOGLE_SHEET_WEBHOOK_URL: '',
    WHATSAPP_NUMBER: '919899215091',
    PHONE_NUMBER: '+91 9899 215 091'
  };

  const LOCAL_API_URL = '/api/inquire';

  // 1. Top Reading Scroll Progress Bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  }, { passive: true });

  // 2. Mobile Navigation Drawer
  const menuButtons = document.querySelectorAll('.mobile-menu-btn');
  const navDrawer = document.querySelector('.mobile-nav-drawer');
  const drawerOverlay = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('.drawer-close');

  function openMenu() {
    if (navDrawer && drawerOverlay) {
      navDrawer.classList.add('is-open');
      drawerOverlay.classList.add('is-visible');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMenu() {
    if (navDrawer && drawerOverlay) {
      navDrawer.classList.remove('is-open');
      drawerOverlay.classList.remove('is-visible');
      document.body.style.overflow = '';
    }
  }

  menuButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMenu();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // 3. Highlight Active Navigation
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .drawer-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 4. Interactive Category Filter Bar (Solutions & Fleet Page)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const fleetCards = document.querySelectorAll('.fleet-grid .fleet-card');

  if (filterButtons.length && fleetCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        fleetCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 5. Auto-populate product select dropdown from URL query parameter
  const urlParams = new URLSearchParams(window.location.search);
  const selectedProduct = urlParams.get('product');
  const productSelect = document.getElementById('product-select');
  if (selectedProduct && productSelect) {
    for (let i = 0; i < productSelect.options.length; i++) {
      if (productSelect.options[i].value === selectedProduct) {
        productSelect.selectedIndex = i;
        break;
      }
    }
  }

  // 6. Modal Popup Creator for Instant Confirmation & WhatsApp Trigger
  function showSuccessModal(dataObj, waUrl) {
    let modalOverlay = document.querySelector('.modal-backdrop-custom');
    if (!modalOverlay) {
      modalOverlay = document.createElement('div');
      modalOverlay.className = 'modal-backdrop-custom';
      document.body.appendChild(modalOverlay);
    }

    modalOverlay.innerHTML = `
      <div class="lead-success-box">
        <div class="success-icon-wrap">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        </div>
        <h3>Quote Request Received &amp; Logged!</h3>
        <p class="modal-sub">Thank you, <strong>${escapeHtml(dataObj.name || 'Client')}</strong>! An automated alert has been dispatched to BMIT leadership, and our team will contact you within 2 hours.</p>

        <div class="lead-summary-card">
          <div><span>Client Name:</span><strong>${escapeHtml(dataObj.name || 'Client')}</strong></div>
          <div><span>Company:</span><strong>${escapeHtml(dataObj.company || 'N/A')}</strong></div>
          <div><span>Phone:</span><strong>${escapeHtml(dataObj.phone || 'N/A')}</strong></div>
          <div><span>Delivery City:</span><strong>${escapeHtml(dataObj.city || 'Pan-India')}</strong></div>
          <div><span>Hardware:</span><strong>${escapeHtml(dataObj.product || 'Enterprise Hardware')}</strong></div>
          <div><span>Quantity &amp; Tenure:</span><strong>${escapeHtml(dataObj.qty_tenure || dataObj.tenure_qty || 'N/A')}</strong></div>
        </div>

        <div class="modal-action-buttons">
          <a href="${waUrl}" target="_blank" class="btn-whatsapp-modal">
            <svg viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.07c-.24.68-1.41 1.28-1.95 1.34-.52.06-1.18.09-3.41-.83-2.69-1.11-4.42-3.84-4.55-4.02-.13-.18-1.08-1.44-1.08-2.75 0-1.31.69-1.96.93-2.22.25-.26.54-.33.72-.33.18 0 .36 0 .52.01.17.01.4.06.61.57.24.57.81 1.98.88 2.13.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.31.4-.44.54-.15.15-.31.31-.13.62.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.1.1.84 4.09 2.15 4.3.31.21.52.31.6.45.08.13.08.77-.16 1.45z"/></svg>
            <span>Send Direct WhatsApp Message</span>
          </a>
          <a href="tel:+919899215091" class="btn btn-secondary" style="font-size: 13.5px;">📞 Call Direct Desk: +91 9899 215 091</a>
          <button type="button" class="btn-close-modal" id="close-success-modal">Close Window ✕</button>
        </div>
      </div>
    `;

    modalOverlay.classList.add('is-active');

    const closeBtn = document.getElementById('close-success-modal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('is-active');
      });
    }

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('is-active');
      }
    });
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // 7. Lead Automation: Form Submission Handler (Both WhatsApp & Email)
  async function submitLeadData(formDataObj, submitBtn, form) {
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending &amp; Logging Lead...';
    submitBtn.disabled = true;

    const cleanPhone = (formDataObj.phone || '').replace(/[^0-9]/g, '').slice(-10);
    const clientName = formDataObj.name || 'Client';
    const companyName = formDataObj.company || 'Corporate Lead';
    const cityName = formDataObj.city || 'Pan-India';
    const hardwareName = formDataObj.product || 'Enterprise IT Fleet';

    // Enrich payload with admin info
    const payload = {
      ...formDataObj,
      admin_phone: config.ADMIN_PHONE,
      callmebot_api_key: config.CALLMEBOT_API_KEY
    };

    // A. INSTANT EMAIL NOTIFICATION DISPATCH (via FormSubmit AJAX API to Biren's email)
    const emailPayload = {
      _subject: `🚨 NEW QUOTE INQUIRY: ${clientName} (${companyName}) - ${cityName}`,
      _template: "table",
      _replyto: formDataObj.email || config.NOTIFICATION_EMAIL,
      _autoresponse: `Dear ${clientName},\n\nThank you for reaching out to BMIT InfoTech & Telecom.\n\nWe have received your quotation request for "${hardwareName}" in ${cityName}.\nOur senior infrastructure engineering team is reviewing your hardware requirements and will contact you directly within 2 hours with an official proposal.\n\nFor urgent requirements, you can call us directly at +91 9899 215 091.\n\nBest Regards,\nBMIT InfoTech & Telecom\nPan-India Enterprise IT Rentals`,
      "Customer Name": clientName,
      "Company Name": companyName,
      "Mobile Number": formDataObj.phone || 'N/A',
      "Email Address": formDataObj.email || 'N/A',
      "Delivery City": cityName,
      "Hardware Category": hardwareName,
      "Quantity & Tenure": formDataObj.qty_tenure || formDataObj.tenure_qty || 'N/A',
      "GSTIN": formDataObj.gstin || 'N/A',
      "Requirement Details": formDataObj.message || 'None provided',
      "Action 1 (Call)": `tel:${cleanPhone}`,
      "Action 2 (Reply)": `mailto:${formDataObj.email || ''}`,
      "Action 3 (WhatsApp)": `https://wa.me/91${cleanPhone}`
    };

    try {
      fetch(`https://formsubmit.co/ajax/${encodeURIComponent(config.NOTIFICATION_EMAIL)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(emailPayload)
      }).catch(e => console.warn('Email API dispatch notice:', e));
    } catch (e) {
      console.warn('Email dispatch warning:', e);
    }

    // B. Send to Local Backend (/api/inquire) to log day-wise in inquiries.csv & inquiries.json & send automated WhatsApp
    try {
      await fetch(LOCAL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn('Local API log notice:', e);
    }

    // C. Send to Google Apps Script Webhook (for Google Sheets sync & dual email)
    if (config.GOOGLE_SHEET_WEBHOOK_URL && config.GOOGLE_SHEET_WEBHOOK_URL.startsWith('http')) {
      try {
        await fetch(config.GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (e) {
        console.warn('Google Sheet Webhook notice:', e);
      }
    }

    // D. Pre-format WhatsApp lead text & trigger confirmation modal
    const waText = encodeURIComponent(
      `*🚨 New Quote Inquiry - BMIT InfoTech*\n\n` +
      `*Customer Name:* ${clientName}\n` +
      `*Company:* ${companyName}\n` +
      `*Mobile Number:* ${formDataObj.phone || 'N/A'}\n` +
      `*Email:* ${formDataObj.email || 'N/A'}\n` +
      `*Delivery City:* ${cityName}\n` +
      `*Hardware Required:* ${hardwareName}\n` +
      `*Quantity & Tenure:* ${formDataObj.qty_tenure || formDataObj.tenure_qty || 'N/A'}\n` +
      `*Requirement Notes:* ${formDataObj.message || 'None'}`
    );

    const waUrl = `https://wa.me/${config.WHATSAPP_NUMBER || config.ADMIN_PHONE}?text=${waText}`;

    submitBtn.innerHTML = 'Quote Requested ✓';
    submitBtn.style.background = '#059669';

    // Show Confirmation Modal on screen with WhatsApp link
    showSuccessModal(formDataObj, waUrl);

    form.reset();
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
      submitBtn.disabled = false;
    }, 1500);
  }

  // Quick Quote Form (Home Page)
  const quickForm = document.getElementById('quick-quote-form');
  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(quickForm);
      const dataObj = Object.fromEntries(formData.entries());
      const submitBtn = quickForm.querySelector('button[type="submit"]');
      submitLeadData(dataObj, submitBtn, quickForm);
    });
  }

  // Full RFP Form (Contact Page)
  const fullForm = document.getElementById('quote-form');
  if (fullForm) {
    fullForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(fullForm);
      const dataObj = Object.fromEntries(formData.entries());
      const submitBtn = fullForm.querySelector('button[type="submit"]');
      submitLeadData(dataObj, submitBtn, fullForm);
    });
  }

  // 8. Floating Quick-Contact / Direct Phone FAB
  const fab = document.createElement('a');
  fab.href = `tel:+919899215091`;
  fab.className = 'floating-call-fab';
  fab.setAttribute('aria-label', 'Call BMIT Pan-India Support');
  fab.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
  `;
  document.body.appendChild(fab);
});
