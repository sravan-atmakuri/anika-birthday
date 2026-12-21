# RSVP → Google Sheet Setup

## Step 1 — Create a Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank sheet.
2. Name it **Anika Birthday RSVPs**.

## Step 2 — Open Apps Script

1. In your Sheet, click **Extensions → Apps Script**.
2. Delete any existing code in the editor.
3. Paste the entire contents of **apps-script.js** into the editor.
4. Click **Save** (floppy disk icon).

## Step 3 — Deploy as Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description**: Anika Birthday RSVP
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Click **Deploy**.
5. Authorize the app when prompted (allow it to access Sheets and send email).
6. Copy the **Web app URL** shown — it looks like:
   `https://script.google.com/macros/s/XXXX.../exec`

## Step 4 — Paste the URL into index.html

Open `index.html` and find this line near the bottom:

```js
const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';
```

Replace `YOUR_APPS_SCRIPT_URL_HERE` with the URL you copied.

## Step 5 — Change the email (when ready)

In `apps-script.js`, find:

```js
to: 'sravan50@gmail.com',
```

Replace it with your brother's email address, then **re-deploy**:
- Click **Deploy → Manage deployments → Edit (pencil icon)**.
- Change version to **New version** and click **Deploy**.

## Done!

Open `index.html` in a browser — RSVPs will appear in the Sheet and you'll get an email for each one.
