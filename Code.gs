/* Snowy Records
   Songs are saved in the "Records" tab of the Google Sheet this script is bound to.
   See README.md for setup. */
var SHEET = 'Records';
var HEAD = ['id', 'Song', 'Artist', 'From', 'Note', 'YouTube', 'Art', 'Color', 'Added', 'Delete key'];
/* Sample songs added when the sheet is first created. Use [] to start empty. */
var FIRST = [
  ['sing-leesora', 'Happy Christmas', 'Lee So-ra', 'Sing', '', 'https://www.youtube.com/watch?v=8Fqhk_fdsGI', 4, 1],
  ['sing-bigmama', 'Christmas Carols', 'Big Mama', 'Sing', '', 'https://www.youtube.com/watch?v=BCTck-HacVg&list=PLGN03eJZ67wJj3bOktFge2h1zDIOhMlTj', 7, 0],
  ['sing-higgins', 'The First Noel', 'Eddie Higgins Trio', 'Sing', '', 'https://www.youtube.com/watch?v=wfY5w6mfm4E', 5, 4],
  ['sing-ozaki', 'Sweet Christmas Song', 'Ami Ozaki', 'Sing', '', 'https://www.youtube.com/watch?v=9O1vcZTLpSw', 2, 3]
];
var MAX = 500;

/* Two looks share one shelf: painted (index) and 1950s retro.
   Add ?theme=retro to the web app URL to switch. */
var THEMES = { painted: 'index', retro: 'retro' };
var DEFAULT_THEME = 'painted';

function doGet(e) {
  var theme = (e && e.parameter && e.parameter.theme) || DEFAULT_THEME;
  return HtmlService.createHtmlOutputFromFile(THEMES[theme] || THEMES[DEFAULT_THEME])
    .setTitle('Snowy Records')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* A leading apostrophe stops Sheets from turning text into formulas or dates */
function text_(v, n) { return "'" + String(v == null ? '' : v).trim().slice(0, n); }
function plain_(v) { return String(v == null ? '' : v).replace(/^'/, ''); }
function whole_(v, n) { v = Number(v); return v === Math.floor(v) && v >= 0 && v < n ? v : 0; }
function row_(r, at) {
  return [text_(r[0], 60), text_(r[1], 80), text_(r[2], 80), text_(r[3], 20), text_(r[4], 120), text_(r[5], 200), whole_(r[6], 8), whole_(r[7], 6), at, text_(r[8], 60)];
}

function sheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet(), sh = book.getSheetByName(SHEET);
  if (!sh) {
    sh = book.insertSheet(SHEET);
    var rows = [HEAD].concat(FIRST.map(function (r) { return row_(r, new Date()); }));
    sh.getRange(1, 1, rows.length, HEAD.length).setValues(rows);
    sh.setFrozenRows(1);
  }
  return sh;
}

function locked_(work) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { var out = work(); SpreadsheetApp.flush(); return out; } finally { lock.releaseLock(); }
}

function read_(sh) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, HEAD.length).getValues().filter(function (r) { return r[1] !== ''; }).map(function (r, i) {
    return { id: plain_(r[0]) || 'row' + i, title: plain_(r[1]), artist: plain_(r[2]), from: plain_(r[3]) || 'A friend', note: plain_(r[4]), url: plain_(r[5]), a: whole_(r[6], 8), p: whole_(r[7], 6) };
  }).reverse();
}

function listRecords() {
  return locked_(function () { return read_(sheet_()); });
}

function addRecord(x) {
  x = x || {};
  if (!String(x.title || '').trim() || !String(x.artist || '').trim() || !String(x.from || '').trim()) throw new Error('Missing song, artist or name');
  var url = /^https:\/\/([a-z0-9-]+\.)*(youtube\.com|youtu\.be)\//i.test(String(x.url || '')) ? x.url : '';
  return locked_(function () {
    var sh = sheet_();
    if (sh.getLastRow() > MAX) throw new Error('The shelf is full');
    var id = Utilities.getUuid(), key = Utilities.getUuid();
    sh.getRange(sh.getLastRow() + 1, 1, 1, HEAD.length).setValues([row_([id, x.title, x.artist, x.from, x.note, url, x.a, x.p, key], new Date())]);
    return { id: id, key: key, list: read_(sh) };
  });
}

/* Deletes only when the key matches the one kept in the adder's browser */
function deleteRecord(x) {
  x = x || {};
  return locked_(function () {
    var sh = sheet_(), n = sh.getLastRow() - 1;
    var rows = n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
    for (var i = 0; i < rows.length; i++) {
      if (plain_(rows[i][0]) !== String(x.id)) continue;
      var key = plain_(rows[i][HEAD.length - 1]);
      if (!key || key !== String(x.key)) throw new Error('You can only remove your own record');
      sh.deleteRow(i + 2);
      break;
    }
    return read_(sh);
  });
}
