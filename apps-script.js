/**
 * Anika's Birthday RSVP — Google Apps Script
 *
 * HOW TO SET UP:
 * 1. Open the Google Sheet: https://docs.google.com/spreadsheets/d/1U0QWaeEe24jHr1pOhkrWCi_UM4VT8Iwt1_Vvd-CYqfk
 * 2. Click Extensions → Apps Script
 * 3. Paste this entire file and click Save
 * 4. Click Deploy → New deployment → Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into index.html (APPS_SCRIPT_URL)
 * 6. Set up daily digest trigger:
 *    - In Apps Script editor, click Triggers (clock icon on left)
 *    - Add Trigger → function: sendDailyDigest → Time-driven → Day timer → 9am-10am
 */

const SHEET_ID   = '1U0QWaeEe24jHr1pOhkrWCi_UM4VT8Iwt1_Vvd-CYqfk';
const TAB_NAME   = 'Anika Birthday RSVPs';
const RSVP_EMAIL = 'arkandala07@gmail.com';

// ── Get or create the Anika tab ──
function getAnkaSheet() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(TAB_NAME);
    sheet.appendRow(['Timestamp', 'Name', 'Attending', 'Guests', 'Phone', 'Birthday Wish']);
    sheet.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#C9A6FF').setFontColor('#fff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// ── Handle RSVP form submission ──
function doPost(e) {
  try {
    var data  = JSON.parse(e.postData.contents);
    var sheet = getAnkaSheet();

    sheet.appendRow([
      data.timestamp,
      data.name,
      data.attending,
      data.guests,
      data.phone   || '—',
      data.message || '—'
    ]);

    // Instant email notification
    MailApp.sendEmail({
      to:       RSVP_EMAIL,
      subject:  '🦄 New RSVP — Anika\'s Birthday!',
      htmlBody: `
        <div style="font-family:Arial,sans-serif;max-width:520px;color:#5B3A6B;">
          <h2 style="color:#9B59B6;">🦄 New RSVP Received!</h2>
          <table cellpadding="8" style="border-collapse:collapse;width:100%;">
            <tr><td style="font-weight:bold;width:130px;">Name</td>      <td>${data.name}</td></tr>
            <tr><td style="font-weight:bold;">Attending</td>  <td>${data.attending}</td></tr>
            <tr><td style="font-weight:bold;">Guests</td>     <td>${data.guests}</td></tr>
            <tr><td style="font-weight:bold;">Phone</td>      <td>${data.phone || '—'}</td></tr>
            <tr><td style="font-weight:bold;">Wish</td>       <td>${data.message || '—'}</td></tr>
            <tr><td style="font-weight:bold;">Submitted</td>  <td>${data.timestamp}</td></tr>
          </table>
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

// ── Daily digest — runs every morning at 9 AM ──
// Set this up via Triggers in the Apps Script editor
function sendDailyDigest() {
  var sheet = getAnkaSheet();
  var data  = sheet.getDataRange().getValues();

  if (data.length <= 1) return; // no RSVPs yet

  var attending    = 0;
  var notAttending = 0;
  var totalGuests  = 0;
  var rows         = '';

  for (var i = 1; i < data.length; i++) {
    var row       = data[i];
    var isYes     = String(row[2]).toLowerCase().includes('yes');
    var guests    = parseInt(row[3]) || 0;

    if (isYes) {
      attending++;
      totalGuests += guests;
    } else {
      notAttending++;
    }

    rows += `
      <tr style="background:${i % 2 === 0 ? '#f9f0ff' : '#fff'}">
        <td style="padding:6px 10px;">${row[0]}</td>
        <td style="padding:6px 10px;">${row[1]}</td>
        <td style="padding:6px 10px;">${row[2]}</td>
        <td style="padding:6px 10px;text-align:center;">${row[3]}</td>
        <td style="padding:6px 10px;">${row[4]}</td>
      </tr>`;
  }

  MailApp.sendEmail({
    to:       RSVP_EMAIL,
    subject:  '🎂 Daily RSVP Summary — Anika\'s Birthday (' + new Date().toLocaleDateString() + ')',
    htmlBody: `
      <div style="font-family:Arial,sans-serif;max-width:700px;color:#5B3A6B;">
        <h2 style="color:#9B59B6;">🦄 Anika's Birthday — RSVP Summary</h2>
        <div style="display:flex;gap:20px;margin-bottom:20px;flex-wrap:wrap;">
          <div style="background:#EFE5FF;border-radius:12px;padding:16px 24px;text-align:center;">
            <div style="font-size:2rem;font-weight:bold;color:#7B4FA6;">${attending}</div>
            <div style="font-size:0.85rem;">Attending</div>
          </div>
          <div style="background:#FFE5F5;border-radius:12px;padding:16px 24px;text-align:center;">
            <div style="font-size:2rem;font-weight:bold;color:#C4567A;">${notAttending}</div>
            <div style="font-size:0.85rem;">Not Attending</div>
          </div>
          <div style="background:#E5F5FF;border-radius:12px;padding:16px 24px;text-align:center;">
            <div style="font-size:2rem;font-weight:bold;color:#3B82F6;">${totalGuests}</div>
            <div style="font-size:0.85rem;">Total Guests</div>
          </div>
        </div>
        <table style="border-collapse:collapse;width:100%;font-size:0.9rem;">
          <thead>
            <tr style="background:#C9A6FF;color:#fff;">
              <th style="padding:8px 10px;text-align:left;">Timestamp</th>
              <th style="padding:8px 10px;text-align:left;">Name</th>
              <th style="padding:8px 10px;text-align:left;">Attending</th>
              <th style="padding:8px 10px;text-align:center;">Guests</th>
              <th style="padding:8px 10px;text-align:left;">Phone</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <p style="color:#B08CC0;font-size:0.8rem;margin-top:16px;">
          View full sheet → <a href="https://docs.google.com/spreadsheets/d/${SHEET_ID}">Open Google Sheet</a>
        </p>
      </div>
    `
  });
}
