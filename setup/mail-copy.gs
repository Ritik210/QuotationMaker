/*
  Mails a copy of each quotation made in the quotation maker.
  The recipient is fixed here, so this web address can only
  send to that one inbox. KEY must match key in mail-config.js.
  Lines are kept short and free of backslashes so the script
  survives being copied out of a document.
*/
var TO = 'ekanshmangal102@gmail.com';
var KEY = 'a4c0f6758242ac4ed8f0fb83';

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) {
      return reply({ ok: false, error: 'wrong key' });
    }
    var isPdf = d.type === 'application/pdf';
    var mime = isPdf ? 'application/pdf' : 'image/jpeg';
    var base = String(d.name || 'Quotation');
    var dot = base.lastIndexOf('.');
    if (dot > 0) {
      base = base.slice(0, dot);
    }
    var name = base.slice(0, 110) + (isPdf ? '.pdf' : '.jpg');
    var bytes = Utilities.base64Decode(String(d.data || ''));
    if (!bytes.length || bytes.length > 10485760) {
      return reply({ ok: false, error: 'bad file' });
    }
    MailApp.sendEmail({
      to: TO,
      subject: String(d.subject || name).slice(0, 200),
      body: String(d.body || '').slice(0, 5000),
      attachments: [Utilities.newBlob(bytes, mime, name)]
    });
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function doGet() {
  return reply({ ok: true, note: 'Quotation mail copy is running.' });
}

function reply(o) {
  var out = ContentService.createTextOutput(JSON.stringify(o));
  return out.setMimeType(ContentService.MimeType.JSON);
}
