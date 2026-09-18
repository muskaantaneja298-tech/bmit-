/**
 * BMIT enquiry receiver.
 * Create this script from Extensions > Apps Script inside your Google Sheet.
 * Update ADMIN_EMAIL before deploying it as a web app.
 */
const ADMIN_EMAIL = 'biren@bmit.co.in';
const SHEET_NAME = 'Enquiries';
// Copy this from your Google Sheet URL: https://docs.google.com/spreadsheets/d/THIS_PART/edit
const SPREADSHEET_ID = '1QbIoZ_vZWnS-JqusDBvMozFBeNCH3du4jAYboZjHW30';

function doPost(e) {
  const data = e && e.parameter ? e.parameter : {};
  const values = {
    name: clean_(data.name), email: clean_(data.email), phone: clean_(data.phone),
    city: clean_(data.city), product: clean_(data.product), message: clean_(data.message)
  };

  if (!values.name || !values.email || !values.phone || !values.city) {
    return response_({ ok: false, message: 'Required details are missing.' });
  }

  const sheet = getSheet_();
  sheet.appendRow([new Date(), values.name, values.email, values.phone, values.city, values.product, values.message, 'New']);

  const subject = 'New BMIT enquiry — ' + values.name + ' (' + values.city + ')';
  const body = [
    'A new enquiry has been submitted on the BMIT website.', '',
    'Name: ' + values.name, 'Email: ' + values.email, 'Mobile: ' + values.phone,
    'Delivery city / location: ' + values.city, 'Product / solution: ' + values.product,
    'Requirement details:', values.message || 'Not provided', '',
    'This enquiry has also been saved in the Enquiries tab of your Google Sheet.'
  ].join('\n');

  MailApp.sendEmail({ to: ADMIN_EMAIL, subject: subject, body: body, replyTo: values.email, name: 'BMIT Website Enquiries' });
  return response_({ ok: true });
}

function doGet() { return response_({ ok: true, service: 'BMIT enquiry receiver is online.' }); }

function getSheet_() {
  if (SPREADSHEET_ID === 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE') {
    throw new Error('Set SPREADSHEET_ID before receiving enquiries.');
  }
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(['Received at', 'Name', 'Email', 'Mobile', 'City / Location', 'Product / Solution', 'Requirement details', 'Status']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean_(value) { return String(value || '').trim().slice(0, 5000); }
function response_(payload) { return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON); }
