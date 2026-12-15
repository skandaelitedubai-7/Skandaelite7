# Skanda Premium & Skanda Elite – Project Inquiry Website

This package contains the complete landing-page source and Google Apps Script backend.

## Project files

- `index.html` – complete landing page, styles, layout, responsive navigation, FAQ interactions, and inquiry form.
- `Code.gs` – Google Apps Script web-app backend that validates and stores inquiries in Google Sheets.
- `SETUP_GUIDE.docx` – step-by-step installation and deployment guide.
- `SETUP_GUIDE.md` – the same guide in Markdown format.

## Important configuration

The HTML is configured to submit to the Apps Script URL supplied for this project:

`https://script.google.com/macros/s/AKfycbwrSQ09cZh6veaYFa3Mvljm0SIQj4_AGClxqFw3q0ejrjSDb7Mr6EQ_FDrvKCtLloLc/exec`

If you create a new Apps Script deployment, replace `SCRIPT_URL` near the bottom of `index.html` with the new `/exec` URL.

## Google Sheet setup

1. Create/open the Google Sheet that should store inquiries.
2. In that sheet, choose **Extensions → Apps Script**.
3. Replace the editor contents in `Code.gs` with the included `Code.gs` file.
4. Save the project.
5. Choose **Deploy → New deployment → Web app** (or edit the existing deployment and select **New version**).
6. Set **Execute as: Me** and **Who has access: Anyone**.
7. Deploy and authorize the requested permissions.
8. Copy the deployed `/exec` URL into `SCRIPT_URL` in `index.html` if it differs from the configured URL.

The script creates a tab named `Project Inquiries` and writes these columns: Timestamp, Full Name, Company Name, Phone Number, Email Address, Service Required, Project Location, Estimated Workforce Required, Project Details.

## Publish the website

Publish `index.html` using your existing hosting provider. The HTML uses external CDN/font/image resources, so the hosting environment needs internet access. The visual layout and styling from the supplied project were retained; parent-company text was corrected from “Skanda Prime” to “Skanda Premium”.

## Test checklist

1. Open the deployed Apps Script `/exec` URL in a browser. A live endpoint should return JSON with `success: true`.
2. Submit a test inquiry through the website using valid values for all required fields.
3. Open the `Project Inquiries` tab in the Google Sheet and confirm that a new row was added.
4. If no row appears, check **Apps Script → Executions** for the error and verify that the script is bound to the intended Google Sheet.

## Important note about browser confirmation

The website uses a cross-origin `no-cors` POST because Apps Script web-app redirects can prevent ordinary browser JavaScript from reading the response. In this mode the browser cannot inspect the backend JSON result. The page can report that the request was dispatched, but this is not proof that Google Sheets saved it. Always confirm the test row in the sheet. For strict, user-visible success/failure confirmation, use a server-side proxy or a separately configured CORS-capable endpoint.

## Optional email notifications

In `Code.gs`, set `SEND_NOTIFICATION_EMAIL` to `true` to enable email notifications. Confirm `NOTIFY_EMAIL` is correct and authorize MailApp when prompted. Notifications are disabled by default.
