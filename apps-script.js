/**
 * Anika's Birthday RSVP — Google Apps Script
 *
 * Paste this entire file into the Apps Script editor
 * linked to your Google Sheet. See SETUP.md for steps.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data  = JSON.parse(e.postData.contents);

    // Write column headers on first use
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Attending',
        'Guests',
        'Phone',
        'Birthday Wish'
      ]);
      // Bold the header row
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }

    sheet.appendRow([
      data.timestamp,
      data.name,
      data.attending,
      data.guests,
      data.phone    || '—',
      data.message  || '—'
    ]);

    // ── Email notification ──
    MailApp.sendEmail({
      to:       'sravan50@gmail.com',   // ← change to your brother's email when ready
      subject:  '🦄 New RSVP for Anika\'s Birthday!',
      htmlBody: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; color: #5B3A6B;">
          <h2 style="color: #9B59B6;">🦄 New RSVP Received!</h2>
          <table cellpadding="8" style="border-collapse:collapse; width:100%;">
            <tr><td style="font-weight:bold; width:130px;">Name</td>      <td>${data.name}</td></tr>
            <tr><td style="font-weight:bold;">Attending</td>  <td>${data.attending}</td></tr>
            <tr><td style="font-weight:bold;">Guests</td>     <td>${data.guests}</td></tr>
            <tr><td style="font-weight:bold;">Phone</td>      <td>${data.phone || '—'}</td></tr>
            <tr><td style="font-weight:bold;">Wish</td>       <td>${data.message || '—'}</td></tr>
            <tr><td style="font-weight:bold;">Submitted</td>  <td>${data.timestamp}</td></tr>
          </table>
          <p style="color:#B08CC0; font-size:0.85rem; margin-top:1.5rem;">
            Anika's Birthday RSVP System 🎂
          </p>
        </div>
      `
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
