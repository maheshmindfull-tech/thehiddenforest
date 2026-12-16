# The Hidden Forest — Dear Pune

Standalone copy of the `/dear-pune`, `/coming-soon2`, and `/coming-soon4` campaign pages, including their responsive artwork/video, lead forms, thank-you flows, page analytics, and lead integrations.

## Run locally

```sh
npm install
npm run dev
```

Open `/dear-pune`, `/coming-soon2`, or `/coming-soon4`. Registration forms validate name, Indian mobile number, email, and consent before sending a lead. Coming Soon registrations share a confirmation page and return to the page where the form was submitted.

## Google Sheets

The sheet used by the original campaign is:

https://docs.google.com/spreadsheets/d/1V4LHSd48fgO4QiVHux_eBQx2_RwcbeoXUb28vSVmDwM/edit

`google-sheet-script.js` is the Apps Script receiver for this sheet. It creates these columns when the sheet is empty: Timestamp (IST), Name, Mobile, Email, Consent, Campaign / Source, and Page URL.

Deploy that script as a web app with access enabled for the site, copy its web app URL into `.env.local` as `VITE_GOOGLE_SHEET_URL`, then restart Vite. Sheet writes are optional until this URL is configured.

Form submissions also use the existing Swastik Realty email notification and StrategicERP lead endpoint, matching the original page. Deployments should retain the `/api/lead` function and SPA rewrites in `vercel.json`.
