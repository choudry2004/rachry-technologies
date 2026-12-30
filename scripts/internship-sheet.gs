// Bind this file to the private tracker. Run configure once as its owner.
function configure() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty('book', SpreadsheetApp.getActiveSpreadsheet().getId());
  if (!props.getProperty('secret')) props.setProperty('secret', Utilities.getUuid() + Utilities.getUuid());
}

function doPost(e) {
  const reply = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.secret || data.secret !== props.getProperty('secret')) return reply({error:'denied'});
    lock.waitLock(8000);
    const book = SpreadsheetApp.openById(props.getProperty('book'));
    const result = recordApplication(book, data);
    SpreadsheetApp.flush();
    return reply(result);
  } catch {
    return reply({error:'unconfirmed'});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function recordApplication(book, {application:a, type, id}) {
  const rows = book.getSheetByName('Applications');
  const count = rows.getLastRow()-1;
  if (count > 0 && rows.getRange(2,2,count,1).createTextFinder(id).matchEntireCell(true).findNext()) return {receipt:id};
  let name='Direct';
  if (a.referralCode) {
    const directory = book.getSheetByName('Referrers');
    const matches = directory.getRange(2,1,directory.getLastRow()-1,3).getDisplayValues()
      .filter(row => row[0].trim().toUpperCase() === a.referralCode);
    if (matches.length !== 1 || !matches[0][1].trim() || matches[0][2] !== 'Active') return {error:'referral'};
    name=matches[0][1].trim();
  }
  // Keep user input literal in Sheets and spreadsheet exports.
  const literal = value => /^[\s\u0000-\u001f]*[=+@-]/.test(value) ? "'" + value : value;
  rows.appendRow([new Date().toISOString(),id,type,a.referralCode,name,a.fullName,a.email,a.whatsapp,a.college,a.course,a.year,a.domain,a.duration,'New'].map(literal));
  return {receipt:id};
}
