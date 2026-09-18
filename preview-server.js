const http = require('http');
const fs = require('fs');
const path = require('path');
const https = require('https');
let nodemailer;
try {
  nodemailer = require('nodemailer');
} catch (e) {
  nodemailer = null;
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const CSV_FILE = path.join(__dirname, 'inquiries.csv');
const JSON_FILE = path.join(__dirname, 'inquiries.json');

// Initialize CSV with headers if it doesn't exist
if (!fs.existsSync(CSV_FILE)) {
  const csvHeaders = 'Timestamp,Date,Time,Name,Company,Phone,Email,City,Product,Quantity_Tenure,GSTIN,Details\n';
  fs.writeFileSync(CSV_FILE, csvHeaders, 'utf8');
}

// Function: Send Automated WhatsApp alert to Biren via CallMeBot API
function sendAutomatedWhatsAppToBiren(data, phone, apiKey) {
  if (!apiKey || !phone) return;
  const messageText = 
    `🚨 *NEW BMIT QUOTE INQUIRY*\n` +
    `👤 *Client:* ${data.name || 'N/A'}\n` +
    `🏢 *Company:* ${data.company || 'N/A'}\n` +
    `📞 *Phone:* ${data.phone || 'N/A'}\n` +
    `✉️ *Email:* ${data.email || 'N/A'}\n` +
    `📍 *City:* ${data.city || 'N/A'}\n` +
    `💻 *Hardware:* ${data.product || 'N/A'}\n` +
    `📦 *Qty & Tenure:* ${data.qty_tenure || data.tenure_qty || 'N/A'}\n` +
    `📝 *Notes:* ${data.message || 'None'}`;

  const encodedMsg = encodeURIComponent(messageText);
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodedMsg}&apikey=${apiKey}`;

  https.get(url, (res) => {
    console.log(`[AUTOMATED WHATSAPP DISPATCHED] Status: ${res.statusCode} to Biren (${phone})`);
  }).on('error', (err) => {
    console.warn('[WHATSAPP API ERROR]', err.message);
  });
}

// Helper: Format HTML Email Template with Action Buttons
function generateHtmlEmail(data, dateStr, timeStr) {
  const cleanPhone = (data.phone || '').replace(/[^0-9]/g, '').slice(-10);
  return `
    <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 20px;">
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">BMIT InfoTech & Telecom</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #94a3b8;">New Corporate Hardware Rental Inquiry</p>
      </div>
      
      <div style="padding: 24px; background: #ffffff;">
        <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; margin-bottom: 20px; border-radius: 4px;">
          <strong style="color: #1e40af; font-size: 14px;">Received on ${dateStr} at ${timeStr}</strong>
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
}

http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.writeHead(204).end();
  }

  // API Endpoint: /api/inquire (Receives Quote Inquiries)
  if (req.url === '/api/inquire' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

        // Escape CSV field
        const escapeCsv = (str) => `"${(str || 'N/A').toString().replace(/"/g, '""')}"`;

        const csvRow = [
          escapeCsv(now.toISOString()),
          escapeCsv(dateStr),
          escapeCsv(timeStr),
          escapeCsv(data.name || ''),
          escapeCsv(data.company || ''),
          escapeCsv(data.phone || ''),
          escapeCsv(data.email || ''),
          escapeCsv(data.city || ''),
          escapeCsv(data.product || ''),
          escapeCsv(data.qty_tenure || data.tenure_qty || ''),
          escapeCsv(data.gstin || ''),
          escapeCsv(data.message || '')
        ].join(',') + '\n';

        // 1. Append to inquiries.csv
        fs.appendFileSync(CSV_FILE, csvRow, 'utf8');

        // 2. Append to inquiries.json
        let jsonEntries = [];
        if (fs.existsSync(JSON_FILE)) {
          try {
            jsonEntries = JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'));
          } catch (e) {
            jsonEntries = [];
          }
        }
        jsonEntries.unshift({
          timestamp: now.toISOString(),
          date: dateStr,
          time: timeStr,
          ...data
        });
        fs.writeFileSync(JSON_FILE, JSON.stringify(jsonEntries, null, 2), 'utf8');

        console.log(`[LEAD RECEIVED & SAVED] ${dateStr} ${timeStr} | ${data.name} (${data.company}) | Phone: ${data.phone} | City: ${data.city} | ${data.product}`);

        // 3. Send Automated WhatsApp to Biren if CallMeBot API is configured
        if (data.callmebot_api_key && data.admin_phone) {
          sendAutomatedWhatsAppToBiren(data, data.admin_phone, data.callmebot_api_key);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ 
          success: true, 
          message: 'Inquiry saved successfully to local database & sheet',
          lead: {
            date: dateStr,
            time: timeStr,
            name: data.name,
            company: data.company,
            phone: data.phone,
            city: data.city,
            product: data.product
          }
        }));
      } catch (err) {
        console.error('Error saving inquiry:', err);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // Static File Serving
  const requested = req.url === '/' ? '/index.html' : decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(__dirname, requested);
  if (!file.startsWith(__dirname)) return res.writeHead(403).end();

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404 Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' }).end(data);
    }
  });
}).listen(4173, '0.0.0.0', () => {
  console.log('BMIT Server Online: http://localhost:4173');
  console.log('LAN Access (Phone/Tablet): http://10.7.18.143:4173');
});
