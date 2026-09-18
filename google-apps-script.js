/**
 * =========================================================================
 * BMIT INFOTECH & TELECOM - GOOGLE SHEETS & DUAL EMAIL AUTOMATION
 * =========================================================================
 * 
 * Automatically:
 * 1. Logs every lead day-wise into Google Sheets.
 * 2. Sends an instant Admin Email Alert to biren@bmit.co.in with Call/Reply/WhatsApp buttons.
 * 3. Sends an instant Confirmation Email to the Client acknowledging receipt.
 * =========================================================================
 */

const ADMIN_NOTIFICATION_EMAIL = "biren@bmit.co.in"; // Where BMIT receives new lead alerts

function doPost(e) {
  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Auto-create header row if sheet is brand new
    if (sheet.getLastRow() === 0) {
      const headers = [
        "Timestamp",
        "Date (IST)",
        "Time (IST)",
        "Customer Name",
        "Company Name",
        "Phone / Mobile",
        "Email Address",
        "Delivery City",
        "Required Hardware",
        "Quantity & Tenure",
        "GSTIN",
        "Requirement Details / Message",
        "Lead Status"
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#0F172A").setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }

    // Parse incoming data
    let data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter || {};
    }

    const now = new Date();
    const dateFormatted = Utilities.formatDate(now, "Asia/Kolkata", "dd-MMM-yyyy");
    const timeFormatted = Utilities.formatDate(now, "Asia/Kolkata", "hh:mm:ss a");

    const rowData = [
      now.toISOString(),
      dateFormatted,
      timeFormatted,
      data.name || data.fullName || "N/A",
      data.company || "N/A",
      data.phone || "N/A",
      data.email || "N/A",
      data.city || "N/A",
      data.product || data.hardware || "N/A",
      data.qty_tenure || data.tenure_qty || "N/A",
      data.gstin || "N/A",
      data.message || data.details || "N/A",
      "New Lead (Pending Review)"
    ];

    // 1. Append to Google Sheet
    sheet.appendRow(rowData);
    lock.releaseLock();

    // 2. Send Admin Notification Email (to BMIT Team)
    sendAdminNotification(data, dateFormatted, timeFormatted);

    // 3. Send Client Confirmation Email (to the Customer)
    if (data.email && data.email.includes("@")) {
      sendClientConfirmation(data);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Lead logged and dual notifications dispatched successfully."
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("BMIT Google Sheets Webhook is active and listening for POST requests.");
}

// Admin Alert Email
function sendAdminNotification(data, dateFormatted, timeFormatted) {
  const subject = `🚨 NEW QUOTE INQUIRY: ${data.name || 'Client'} (${data.company || 'Corporate Lead'}) - ${data.city || 'Pan-India'}`;
  
  const cleanPhone = (data.phone || '').replace(/[^0-9]/g, '').slice(-10);

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 20px;">
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">BMIT InfoTech & Telecom</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #94a3b8;">Incoming Corporate Hardware Rental Inquiry</p>
      </div>
      
      <div style="padding: 24px; background: #ffffff;">
        <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; margin-bottom: 20px; border-radius: 4px;">
          <strong style="color: #1e40af; font-size: 14px;">Received on ${dateFormatted} at ${timeFormatted}</strong>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; width: 35%; color: #64748b;">Customer Name:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #0f172a;">${data.name || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Company Name:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${data.company || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Mobile Number:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #2563eb; font-weight: bold;">
              <a href="tel:${data.phone || ''}" style="color: #2563eb; text-decoration: none;">📞 ${data.phone || 'N/A'}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Email Address:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">
              <a href="mailto:${data.email || ''}" style="color: #2563eb; text-decoration: none;">✉️ ${data.email || 'N/A'}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Delivery City:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: bold;">📍 ${data.city || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Hardware Required:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: bold;">💻 ${data.product || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">Quantity & Tenure:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${data.qty_tenure || data.tenure_qty || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; color: #64748b;">GSTIN:</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a;">${data.gstin || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #64748b; vertical-align: top;">Requirement Notes:</td>
            <td style="padding: 8px 0; color: #334155; line-height: 1.5;">${data.message || data.details || 'None provided'}</td>
          </tr>
        </table>

        <div style="margin-top: 24px; text-align: center;">
          <a href="tel:${data.phone || ''}" style="display: inline-block; background: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: bold; margin-right: 8px;">📞 Call Client</a>
          <a href="mailto:${data.email || ''}?subject=Re: BMIT Hardware Rental Quote" style="display: inline-block; background: #0f172a; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: bold; margin-right: 8px;">✉️ Reply Email</a>
          <a href="https://wa.me/91${cleanPhone}" style="display: inline-block; background: #25d366; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: bold;">💬 WhatsApp</a>
        </div>
      </div>
    </div>
  `;

  try {
    MailApp.sendEmail({
      to: ADMIN_NOTIFICATION_EMAIL,
      subject: subject,
      htmlBody: htmlBody
    });
  } catch (err) {
    console.error("Admin Email send failed:", err);
  }
}

// Client Confirmation Email
function sendClientConfirmation(data) {
  const subject = `Quote Request Received — BMIT InfoTech & Telecom`;
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 20px;">
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">BMIT InfoTech & Telecom</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #94a3b8;">Pan-India Enterprise IT Hardware Rentals</p>
      </div>
      
      <div style="padding: 24px; background: #ffffff;">
        <h3 style="color: #0f172a; margin-top: 0;">Dear ${data.name || 'Valued Client'},</h3>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">
          Thank you for reaching out to BMIT InfoTech & Telecom. We have successfully received your quotation request for <strong>${data.product || 'IT Hardware'}</strong> in <strong>${data.city || 'India'}</strong>.
        </p>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">
          Our senior infrastructure engineering team is currently reviewing your technical specifications and will contact you directly within <strong>2 hours</strong> with an itemized commercial proposal.
        </p>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px; border-radius: 6px; margin: 20px 0; font-size: 13px;">
          <strong>Direct Escalation Contact:</strong><br>
          📞 Phone Desk: <a href="tel:+919899215091" style="color: #2563eb;">+91 9899 215 091</a><br>
          ✉️ Email: <a href="mailto:biren@bmit.co.in" style="color: #2563eb;">biren@bmit.co.in</a><br>
          🌐 Operations: New Delhi, Gurugram, Mumbai, Bengaluru, Hyderabad, Pune, Chennai & Kolkata.
        </div>

        <p style="font-size: 13px; color: #64748b; margin-bottom: 0;">
          Best Regards,<br>
          <strong>Enterprise Solutions Desk</strong><br>
          BMIT InfoTech & Telecom
        </p>
      </div>
    </div>
  `;

  try {
    MailApp.sendEmail({
      to: data.email,
      subject: subject,
      htmlBody: htmlBody
    });
  } catch (err) {
    console.error("Client confirmation email failed:", err);
  }
}
