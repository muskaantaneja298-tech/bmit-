// B M InfoTech & Telecom - Enterprise B2B Functional Script & Lead Automation
document.addEventListener('DOMContentLoaded', () => {
  
  const config = window.BMIT_CONFIG || {
    NOTIFICATION_EMAIL: 'biren@bmit.co.in',
    ADMIN_PHONE: '919899215091',
    GOOGLE_SHEET_WEBHOOK_URL: '',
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

  // 6. Modal Popup Creator for Instant Confirmation (Email & Call)
  const adminEmail = config.NOTIFICATION_EMAIL || 'biren@bmit.co.in';
  const adminPhoneDigits = (config.ADMIN_PHONE || '919899215091').replace(/[^0-9]/g, '');
  const adminPhoneDisplay = config.PHONE_NUMBER || '+91 9899 215 091';
  const adminTelHref = `tel:+${adminPhoneDigits}`;

  const PRODUCT_LABELS = {
    laptops: 'Laptops & Desktop Workstations',
    servers: 'Enterprise Servers & Racks',
    printers: 'Laser Printers & Photocopiers',
    displays: '4K Commercial Displays & Projectors',
    networking: 'Network Switches & Wi-Fi 6 APs',
    all: 'Complete Office / Event IT Package'
  };

  function showSuccessModal(dataObj, emailStatus, mailtoUrl) {
    let modalOverlay = document.querySelector('.modal-backdrop-custom');
    if (!modalOverlay) {
      modalOverlay = document.createElement('div');
      modalOverlay.className = 'modal-backdrop-custom';
      document.body.appendChild(modalOverlay);
    }

    const hardwareLabel = PRODUCT_LABELS[dataObj.product] || dataObj.product || 'Enterprise Hardware';
    const statusMessage = emailStatus && emailStatus.ok
      ? `Thank you, <strong>${escapeHtml(dataObj.name || 'Client')}</strong>! Your quote request has been sent to <strong>${escapeHtml(adminEmail)}</strong>, and our team will contact you within 2 hours.`
      : emailStatus && emailStatus.needsActivation
        ? `Thank you, <strong>${escapeHtml(dataObj.name || 'Client')}</strong>! Your quote has been logged locally. Please ask the site owner to click the one-time FormSubmit activation link sent to <strong>${escapeHtml(adminEmail)}</strong>, or send it directly below via Email.`
        : `Thank you, <strong>${escapeHtml(dataObj.name || 'Client')}</strong>! Your quote has been logged locally. You can also send it directly to <strong>${escapeHtml(adminEmail)}</strong> using the button below.`;

    modalOverlay.innerHTML = `
      <div class="lead-success-box">
        <div class="success-icon-wrap">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        </div>
        <h3>Quote Request Received &amp; Logged!</h3>
        <p class="modal-sub">${statusMessage}</p>

        <div class="lead-summary-card">
          <div><span>Client Name:</span><strong>${escapeHtml(dataObj.name || 'Client')}</strong></div>
          <div><span>Company:</span><strong>${escapeHtml(dataObj.company || 'N/A')}</strong></div>
          <div><span>Phone:</span><strong>${escapeHtml(dataObj.phone || 'N/A')}</strong></div>
          <div><span>Delivery City:</span><strong>${escapeHtml(dataObj.city || 'Pan-India')}</strong></div>
          <div><span>Hardware:</span><strong>${escapeHtml(hardwareLabel)}</strong></div>
          <div><span>Quantity &amp; Tenure:</span><strong>${escapeHtml(dataObj.qty_tenure || dataObj.tenure_qty || 'N/A')}</strong></div>
        </div>

        <div class="modal-action-buttons">
          <a href="${mailtoUrl}" class="btn btn-primary" style="font-size: 13.5px;">✉️ Send via Email App (${escapeHtml(adminEmail)})</a>
          <a href="${adminTelHref}" class="btn btn-secondary" style="font-size: 13.5px;">📞 Call Direct Desk: ${escapeHtml(adminPhoneDisplay)}</a>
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

  // 7. Lead Automation: Form Submission Handler (Email & Call)
  async function submitLeadData(formDataObj, submitBtn, form) {
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending &amp; Logging Lead...';
    submitBtn.disabled = true;

    const cleanPhone = (formDataObj.phone || '').replace(/[^0-9]/g, '').slice(-10);
    const clientName = formDataObj.name || 'Client';
    const companyName = formDataObj.company || 'Corporate Lead';
    const cityName = formDataObj.city || 'Pan-India';
    const hardwareName = PRODUCT_LABELS[formDataObj.product] || formDataObj.product || 'Enterprise IT Fleet';
    const qtyTenure = formDataObj.qty_tenure || formDataObj.tenure_qty || 'N/A';

    // Enrich payload with readable product label and admin info
    const payload = {
      ...formDataObj,
      product: hardwareName,
      admin_phone: config.ADMIN_PHONE
    };

    // A. INSTANT EMAIL NOTIFICATION DISPATCH (via FormSubmit AJAX API to adminEmail)
    const emailPayload = {
      _subject: `NEW QUOTE INQUIRY: ${clientName} (${companyName}) - ${cityName}`,
      _template: "table",
      _captcha: "false",
      "Customer Name": clientName,
      "Company Name": companyName,
      "Mobile Number": formDataObj.phone || 'N/A',
      "Email Address": formDataObj.email || 'N/A',
      "Delivery City": cityName,
      "Hardware Category": hardwareName,
      "Quantity & Tenure": qtyTenure,
      "GSTIN": formDataObj.gstin || 'N/A',
      "Requirement Details": formDataObj.message || 'None provided',
      "Action 1 (Call)": cleanPhone ? `tel:+91${cleanPhone}` : 'N/A',
      "Action 2 (Reply)": formDataObj.email ? `mailto:${formDataObj.email}` : 'N/A'
    };

    if (formDataObj.email) {
      emailPayload._replyto = formDataObj.email;
      emailPayload._autoresponse = `Dear ${clientName},\n\nThank you for reaching out to B M InfoTech & Telecom.\n\nWe have received your quotation request for "${hardwareName}" in ${cityName}.\nOur senior infrastructure engineering team is reviewing your hardware requirements and will contact you directly within 2 hours with an official proposal.\n\nFor urgent requirements, you can call us directly at ${adminPhoneDisplay}.\n\nBest Regards,\nB M InfoTech & Telecom\nPan-India Enterprise IT Rentals`;
    }

    const emailStatus = { ok: false, needsActivation: false };
    try {
      const emailRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(adminEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(emailPayload)
      });
      const emailData = await emailRes.json().catch(() => ({}));
      const isSuccess = emailData.success === true || emailData.success === 'true';
      if (emailRes.ok && isSuccess) {
        emailStatus.ok = true;
      } else if (emailData.message && /activat/i.test(emailData.message)) {
        emailStatus.needsActivation = true;
        console.warn('FormSubmit needs activation:', emailData.message);
      } else {
        console.warn('Email API dispatch response:', emailData);
      }
    } catch (e) {
      console.warn('Email API dispatch notice:', e);
    }

    // B. Send to Local Backend (/api/inquire) to log day-wise in inquiries.csv & inquiries.json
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

    // D. Pre-format Email fallback link & trigger confirmation modal
    const summaryText =
      `New Quote Inquiry - B M InfoTech & Telecom\n\n` +
      `Customer Name: ${clientName}\n` +
      `Company: ${companyName}\n` +
      `Mobile Number: ${formDataObj.phone || 'N/A'}\n` +
      `Email: ${formDataObj.email || 'N/A'}\n` +
      `Delivery City: ${cityName}\n` +
      `Hardware Required: ${hardwareName}\n` +
      `Quantity & Tenure: ${qtyTenure}\n` +
      `GSTIN: ${formDataObj.gstin || 'N/A'}\n` +
      `Requirement Notes: ${formDataObj.message || 'None'}`;

    const mailtoUrl = `mailto:${encodeURIComponent(adminEmail)}?subject=${encodeURIComponent(`Quote Request: ${clientName} (${companyName}) - ${cityName}`)}&body=${encodeURIComponent(summaryText)}`;

    submitBtn.innerHTML = 'Quote Requested ✓';
    submitBtn.style.background = '#059669';

    // Show Confirmation Modal on screen with Email & Call links
    showSuccessModal(formDataObj, emailStatus, mailtoUrl);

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
  fab.href = adminTelHref;
  fab.className = 'floating-call-fab';
  fab.setAttribute('aria-label', 'Call B M InfoTech & Telecom Pan-India Support');
  fab.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
  `;
  document.body.appendChild(fab);
});
