# Connect BMIT enquiries to Google Sheets and email

1. Create a Google Sheet named `BMIT Website Enquiries` using the Google account that should receive the alerts.
2. Copy its ID from the browser URL: `https://docs.google.com/spreadsheets/d/<SHEET-ID>/edit`.
3. Open **Extensions → Apps Script** in that sheet (or open your existing script project).
4. Replace the editor contents with [Code.gs](google-apps-script/Code.gs), replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the copied Sheet ID, then save.
5. Change `ADMIN_EMAIL` in the script if enquiries should go to another address.
6. Choose **Deploy → New deployment → Web app**.
7. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Deploy and approve the requested Sheet and email permissions.
8. Copy the URL ending in `/exec`.
9. Open [form-config.js](form-config.js) and paste the URL:

   ```js
   window.BMIT_ENQUIRY_ENDPOINT = 'https://script.google.com/macros/s/your-deployment-id/exec';
   ```

10. Refresh the website and send a test enquiry. It should create an `Enquiries` tab in the Google Sheet and email the admin address.

The spreadsheet is the admin record: use the `Status` column to track New, Contacted, Quoted, Won or Lost enquiries.

Keep the web-app URL public but do not expose edit access to the Google Sheet. Google Apps Script web apps use `doPost(e)` to receive submissions and can be deployed from the Deploy menu. See [Google's web-app guide](https://developers.google.com/apps-script/guides/web) and [MailApp documentation](https://developers.google.com/apps-script/reference/mail/mail-app).
