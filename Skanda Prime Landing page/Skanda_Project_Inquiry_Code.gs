/**
 * Skanda Group – Project Inquiry backend
 *
 * IMPORTANT SETUP
 * 1. Open the Google Sheet that should receive inquiries.
 * 2. Choose Extensions > Apps Script (this must be a spreadsheet-bound script).
 * 3. Replace the contents of Code.gs with this file and Save.
 * 4. Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 * 5. Keep Execute as: Me and Who has access: Anyone.
 * 6. Use the deployed /exec URL in the landing page JavaScript.
 */

const SHEET_NAME = "Project Inquiries";
const SEND_NOTIFICATION_EMAIL = false;
const NOTIFY_EMAIL = "skandaelitedubai7@gmail.com";

const HEADERS = [
  "Timestamp",
  "Full Name",
  "Company Name",
  "Phone Number",
  "Email Address",
  "Service Required",
  "Project Location",
  "Estimated Workforce Required",
  "Project Details"
];

const FIELD_KEYS = HEADERS.slice(1);
const REQUIRED_KEYS = [
  "Full Name",
  "Phone Number",
  "Email Address",
  "Service Required",
  "Project Location"
];
const MAX_LENGTH = 1000;

function doGet() {
  return jsonOutput_({
    success: true,
    status: "Project inquiry endpoint is live"
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(30000);

    const data = parseInput_(e);
    const missing = REQUIRED_KEYS.filter(function (key) {
      return !String(data[key] || "").trim();
    });

    if (missing.length) {
      return jsonOutput_({
        success: false,
        error: "Missing required fields: " + missing.join(", ")
      });
    }

    const email = data["Email Address"];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonOutput_({ success: false, error: "Invalid email address." });
    }

    const sheet = getOrCreateSheet_();
    const row = [new Date()].concat(
      FIELD_KEYS.map(function (key) {
        return sanitizeForSheet_(data[key]);
      })
    );

    sheet.appendRow(row);
    const writtenRow = sheet.getLastRow();
    sheet.getRange(writtenRow, 1).setNumberFormat("yyyy-mm-dd hh:mm:ss");

    if (SEND_NOTIFICATION_EMAIL) {
      sendNotification_(data);
    }

    return jsonOutput_({ success: true });
  } catch (err) {
    console.error("Project inquiry error: " + (err && err.stack ? err.stack : err));
    return jsonOutput_({
      success: false,
      error: String((err && err.message) || err)
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

function parseInput_(e) {
  let source = {};

  if (e && e.postData && e.postData.contents) {
    const contentType = String(e.postData.type || "").toLowerCase();

    if (contentType.indexOf("application/json") !== -1) {
      try {
        source = JSON.parse(e.postData.contents) || {};
      } catch (ignored) {
        source = {};
      }
    } else if (e.parameter) {
      source = e.parameter;
    }
  } else if (e && e.parameter) {
    source = e.parameter;
  }

  const result = {};
  FIELD_KEYS.forEach(function (key) {
    const alternateKey = key.replace(/ /g, "_");
    const value = source[key] !== undefined ? source[key] : source[alternateKey];
    result[key] = value == null
      ? ""
      : String(value).trim().slice(0, MAX_LENGTH);
  });

  return result;
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error(
      "No active spreadsheet. Open Apps Script from the destination Google Sheet using Extensions > Apps Script."
    );
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else {
    const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
    const headersMatch = HEADERS.every(function (header, index) {
      return firstRow[index] === header;
    });
    if (!headersMatch) {
      throw new Error(
        'The "' + SHEET_NAME + '" sheet exists but its header row does not match the expected columns. Correct row 1 before submitting.'
      );
    }
  }

  return sheet;
}

function sanitizeForSheet_(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function sendNotification_(data) {
  const lines = FIELD_KEYS.map(function (key) {
    return key + ": " + (data[key] || "-");
  });

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: "New project inquiry from " + data["Full Name"],
    body: "You have received a new project inquiry.\n\n" + lines.join("\n"),
    replyTo: data["Email Address"]
  });
}

function jsonOutput_(object) {
  return ContentService
    .createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}
