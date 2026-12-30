# Internship referral tracker

## Team workflow

Keep the Google Sheet restricted to admissions staff. Never share the workbook or its Excel export with referrers. Give each partner a permanent unique code, e.g. CAMPUS-01. In Referrers enter the code, name and Active in A:C. Use 3 to 32 uppercase letters, digits or hyphens, starting with a letter or digit. Use a letter prefix to preserve leading zeros. Share only the URL in D when G says Ready. Use Inactive to retire a code and never reassign it. The sheet has formulas through row 1000. Extend D:G and the status validation before adding more partners.

The URL prefills an editable code on /internship. Keep the query string when sharing. The submitted code determines attribution. It records the named partner at submission time, not proof of a click, identity, enrolment or payment. Counts in E:F cover recorded applications and enquiries separately. Multiple independent submissions by the same person can count more than once. Check email and phone before awarding any credit.

Applications tracks receipt, time in UTC, type, referral code, referrer and applicant details. Edit the review status in N. Use File > Download > Microsoft Excel (.xlsx) for a private snapshot. Maintain the live list in Sheets. Changes to a downloaded file do not sync back.

## Connect the private workbook

1. As the owner, open the tracker in Google Sheets. Under Extensions > Apps Script, add the contents of scripts/internship-sheet.gs. Save, select configure and run it once. Authorize the spreadsheet access. In Project Settings > Script properties copy the generated secret directly to Vercel. Do not share it in chat or source control. Only trusted administrators should have script or spreadsheet edit rights.
2. Deploy the script as a web app executing as the owner. It must accept server requests without a Google login (Anyone). Only the POST handler with the matching secret writes data. Keep spreadsheet sharing restricted. If the organisation blocks this setting, leave tracking disabled. Update the web app deployment after script changes.
3. Set INTERNSHIP_SHEET_URL to the deployed https://script.google.com/macros/s/.../exec URL and INTERNSHIP_SHEET_SECRET to the generated secret. Both are server-only. Set VITE_INTERNSHIP_TRACKING=true at build time for the same Vercel environment. Never prefix the secret with VITE_. Rate-limit POST /api/internship on the hosting platform before promoting it publicly.
4. Use a preview with a separate test workbook and synthetic data first. Plain Vite does not serve the Vercel function. Check direct, valid, inactive, unknown and duplicate codes, plus a new-track enquiry. Check matching receipt IDs, code, name, totals and Excel export. Rebuild when switching the flag. A failed save must never show a receipt.
5. When active, all internship submissions use the sheet instead of Google Forms. The same pending request ID prevents duplicate rows when retrying unchanged details in the same form session. A reload generates a fresh ID. Keep personal information out of logs.

## Before activation or after rollback

With the flag unset, Google Forms receives the optional referral code for all 20 domains and all three durations. The linked response workbook records the raw code. Partner attribution requires matching this code against the private Referrers directory.
