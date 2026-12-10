/**
 * สำเนาเพื่ออ้างอิง — ข้อมูลบริษัท/ลูกค้า/PIN เริ่มต้น ถูกแทนด้วยค่าตัวอย่าง
 * ฉบับที่ใช้จริงอยู่ในโปรเจกต์ Apps Script เท่านั้น
 * =====================================================================
 *  ระบบใบส่งของ — Google Apps Script Web App
 *  ไฟล์: Code.gs (ฝั่งเซิร์ฟเวอร์) คู่กับ Index.html (หน้าเว็บ)
 *
 *  วิธีติดตั้ง (ครั้งแรก)
 *   1) สร้าง Google Sheet ใหม่ > ส่วนขยาย > Apps Script
 *   2) วางโค้ดนี้ใน Code.gs แล้วสร้างไฟล์ HTML ชื่อ Index (ตัว I ใหญ่) วางโค้ดหน้าเว็บ
 *   3) เลือกฟังก์ชัน setup แล้วกด "เรียกใช้" (อนุญาตสิทธิ์ครั้งแรก)
 *      ระบบจะสร้างชีตทั้งหมด + โฟลเดอร์รูปใน Drive + ผู้ใช้ admin / PIN ตามที่ตั้งใน DEFAULT_ADMIN
 *   4) (ไม่บังคับ) รัน seedDemoData เพื่อใส่ข้อมูลตัวอย่างไว้ลองระบบ
 *   5) ทำให้ใช้งานได้ > การทำให้ใช้งานได้รายการใหม่ > เว็บแอป
 *      - เรียกใช้ในฐานะ: ฉัน
 *      - ผู้มีสิทธิ์เข้าถึง: ทุกคน (ระบบมีหน้าเข้าสู่ระบบด้วย PIN ของตัวเอง)
 *   6) เข้าระบบด้วย admin / PIN ที่ตั้งไว้ แล้วเปลี่ยน PIN ทันที (เมนู ตั้งค่า)
 *
 *  แก้โค้ดภายหลัง: จัดการการทำให้ใช้งานได้ > แก้ไข > เวอร์ชันใหม่ (ลิงก์เดิมไม่เปลี่ยน)
 *
 *  หน้าเว็บหลักอยู่บน GitHub Pages และเรียกไฟล์นี้เป็น API (doGet/doPost ด้านล่าง)
 *  ส่วน Index.html ใน Apps Script ยังเปิดได้ที่ URL /exec เป็นทางสำรอง
 * =====================================================================
 */

/* ============================ CONFIG ============================ */
const APP = {
  NAME: 'ระบบใบส่งของ',
  SHORT_NAME: 'EM ใบส่งของ',
  SUBTITLE: 'ไลฟ์ส มูฟวิ่ง · Delivery Note',
  TIMEZONE: 'Asia/Bangkok',
  DOC_PREFIX: 'DO',               // เลขที่เอกสาร DO2569-0001 (เริ่ม 0001 ใหม่ทุกปี พ.ศ.)
  SESSION_DAYS: 7,                // อยู่ในระบบได้นานกี่วันโดยไม่ต้องใส่ PIN ใหม่
  PHOTO_FOLDER_NAME: 'ระบบใบส่งของ - รูปภาพ',
  UNITS: ['EACH', 'ชิ้น', 'ชุด', 'คู่', 'กล่อง', 'แพ็ค'],
  DEFAULT_ADMIN: { username: 'admin', pin: 'CHANGE_ME', name: 'ผู้ดูแลระบบ' },   // ตั้ง PIN ตัวเลข 4–6 หลักก่อนรัน setup
  COMPANY_DEFAULT: {
    companyName: 'ชื่อบริษัทของคุณ',
    companyAddress: 'ที่อยู่บริษัท',
    companyPhone: '0000000000',
    companyTaxId: '0000000000000',
    docTitle: 'ใบส่งของ'
  },
  DEFAULT_CUSTOMER: {
    name: 'ลูกค้าตัวอย่าง', branch: 'HQ',
    address: 'ที่อยู่ลูกค้าตัวอย่าง'
  }
};
/* ========================== END CONFIG ========================== */

const ST = { DRAFT: 'ร่าง', SENT: 'ส่งแล้ว', RECEIVED: 'รับแล้ว', CANCELLED: 'ยกเลิก' };
const LEGACY_STATUS = { 'ตรวจแล้ว': 'ส่งแล้ว' };   // สถานะเก่าที่เลิกใช้ → อ่านเป็นสถานะปัจจุบัน
const ROLE_LABEL = { admin: 'ผู้ดูแล', staff: 'พนักงาน' };

/** โครงสร้างชีต [key, หัวคอลัมน์] — ห้ามเปลี่ยน key หลังใช้งานจริง (เปลี่ยนหัวคอลัมน์ภาษาไทยได้ถ้าแก้ตรงนี้ด้วย) */
const SCHEMA = {
  Docs: [['id', 'ID'], ['no', 'เลขที่'], ['date', 'วันที่'], ['customer', 'ลูกค้า'], ['branch', 'รหัสสาขา'],
    ['address', 'ที่อยู่'], ['note', 'หมายเหตุ'], ['status', 'สถานะ'], ['lines', 'จำนวนรายการ'], ['qty', 'จำนวนชิ้นรวม'],
    ['createdBy', 'ผู้สร้าง'], ['createdAt', 'สร้างเมื่อ'], ['updatedBy', 'แก้ไขโดย'], ['updatedAt', 'แก้ไขเมื่อ'],
    ['sentBy', 'ผู้ส่งของ'], ['sentAt', 'ส่งเมื่อ'],
    ['receivedBy', 'บันทึกรับโดย'], ['receivedAt', 'รับเมื่อ'], ['proof', 'รูปใบเซ็น (File ID)'],
    ['cancelBy', 'ยกเลิกโดย'], ['cancelAt', 'ยกเลิกเมื่อ'], ['cancelReason', 'เหตุผลยกเลิก']],
  Items: [['docId', 'DocID'], ['no', 'เลขที่'], ['line', 'ลำดับ'], ['code', 'รหัสสินค้า'], ['name', 'รายการ'],
    ['qty', 'จำนวน'], ['unit', 'หน่วย'], ['photo', 'รูป (File ID)']],
  Customers: [['id', 'ID'], ['name', 'ชื่อลูกค้า'], ['branch', 'รหัสสาขา'], ['address', 'ที่อยู่'], ['active', 'ใช้งาน']],
  Users: [['username', 'ชื่อผู้ใช้'], ['name', 'ชื่อที่แสดง'], ['role', 'บทบาท'], ['active', 'ใช้งาน'],
    ['salt', 'Salt'], ['pinHash', 'PIN Hash'], ['createdAt', 'สร้างเมื่อ'], ['lastLogin', 'เข้าใช้ล่าสุด']],
  Settings: [['key', 'Key'], ['value', 'ค่า'], ['label', 'คำอธิบาย']],
  Log: [['at', 'เวลา'], ['user', 'ผู้ใช้'], ['action', 'การกระทำ'], ['no', 'เลขที่'], ['detail', 'รายละเอียด']]
};
const DATE_KEYS = { date: 1 };
const TS_KEYS = { createdAt: 1, updatedAt: 1, sentAt: 1, receivedAt: 1, cancelAt: 1, lastLogin: 1, at: 1 };
const NUM_KEYS = { lines: 1, qty: 1, line: 1 };
const BOOL_KEYS = { active: 1 };

/* ============================ PAGE ============================ */

/**
 * GET
 *  - ไม่มี action      → หน้าเว็บเดิม (HtmlService) เก็บไว้เป็นทางสำรอง
 *  - ?action=ping      → { ok, data:{ app, serverTime } } ใช้ตรวจว่า API ทำงาน
 * คำสั่งที่ใช้ token ทั้งหมดต้องส่งแบบ POST (ไม่ใส่ token ใน URL)
 */
function doGet(e) {
  const action = e && e.parameter ? String(e.parameter.action || '') : '';
  if (!action) return htmlPage_();
  if (action === 'ping') return json_({ ok: true, data: { app: APP.NAME, serverTime: new Date().toISOString() }, message: '' });
  return json_({ ok: false, data: null, message: 'คำสั่งนี้ต้องส่งแบบ POST' });
}

/**
 * POST (Content-Type: text/plain เพื่อเลี่ยง CORS preflight)
 * body: { "action": "saveDoc", "args": [token, input] }
 * ตอบ: { ok, data, message, auth? }   auth=true → token หมดอายุ/ไม่ถูกต้อง ให้หน้าเว็บกลับไปหน้าเข้าสู่ระบบ
 */
function doPost(e) {
  let req;
  try { req = JSON.parse(e && e.postData ? e.postData.contents : ''); }
  catch (err) { return json_({ ok: false, data: null, message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง' }); }
  const action = req && typeof req.action === 'string' ? req.action : '';
  const args = req && Array.isArray(req.args) ? req.args : [];
  if (!Object.prototype.hasOwnProperty.call(API_, action)) return json_({ ok: false, data: null, message: 'ไม่รู้จักคำสั่ง ' + action });
  try {
    return json_({ ok: true, data: API_[action](args), message: '' });
  } catch (err) {
    const m = String(err && err.message || err);
    return json_({ ok: false, data: null, auth: /^AUTH:/.test(m), message: m.replace(/^AUTH:\s*/, '') });
  }
}

/** whitelist คำสั่งที่เปิดผ่าน API — setup / seedDemoData / ฟังก์ชันที่ลงท้าย _ เรียกจากภายนอกไม่ได้ */
const API_ = {
  login: a => login(a[0], a[1]),
  resume: a => resume(a[0]),
  logout: a => logout(a[0]),
  changePin: a => changePin(a[0], a[1], a[2]),
  getData: a => getData(a[0]),
  saveDoc: a => saveDoc(a[0], a[1]),
  setStatus: a => setStatus(a[0], a[1], a[2], a[3]),
  deleteDoc: a => deleteDoc(a[0], a[1]),
  uploadPhoto: a => uploadPhoto(a[0], a[1], a[2]),
  saveCustomer: a => saveCustomer(a[0], a[1]),
  saveUser: a => saveUser(a[0], a[1]),
  saveSettings: a => saveSettings(a[0], a[1])
};

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** หน้าเว็บเดิม — ส่งเฉพาะค่าตั้งต้น (ข้อมูลจริงส่งหลังเข้าสู่ระบบในการเรียกครั้งเดียว) */
function htmlPage_() {
  const t = HtmlService.createTemplateFromFile('Index');
  t.bootJson = JSON.stringify({
    app: { name: APP.NAME, shortName: APP.SHORT_NAME, subtitle: APP.SUBTITLE, units: APP.UNITS, status: ST, roles: ROLE_LABEL },
    serverTime: new Date().toISOString()
  }).replace(/</g, '\\u003c');
  return t.evaluate()
    .setTitle(APP.NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ============================ AUTH API ============================ */

/** เข้าสู่ระบบ → คืน token + ข้อมูลทั้งหมดในครั้งเดียว (เร็ว ไม่ต้องเรียกซ้ำ) */
function login(username, pin) {
  username = String(username || '').trim().toLowerCase();
  pin = String(pin || '').trim();
  if (!username || !pin) throw new Error('กรุณากรอกชื่อผู้ใช้และ PIN');
  const cache = CacheService.getScriptCache();
  const failKey = 'fail_' + username;      // ผิด 5 ครั้ง → รอ 5 นาที
  const longKey = 'faill_' + username;     // ผิดรวม 10 ครั้งใน 6 ชม. → ล็อก 30 นาที
  const lockKey = 'lock_' + username;
  if (cache.get(lockKey)) throw new Error('ใส่ PIN ผิดหลายครั้ง บัญชีถูกล็อก 30 นาที กรุณาติดต่อผู้ดูแลระบบ');
  const fails = Number(cache.get(failKey) || 0);
  if (fails >= 5) throw new Error('ใส่ PIN ผิดหลายครั้ง กรุณารอ 5 นาทีแล้วลองใหม่');

  const t = table_('Users');
  const u = t.rows.find(r => String(r.username).toLowerCase() === username);
  if (!u || !u.active || hashPin_(pin, u.salt) !== u.pinHash) {
    cache.put(failKey, String(fails + 1), 300);
    const longFails = Number(cache.get(longKey) || 0) + 1;
    if (longFails >= 10) { cache.put(lockKey, '1', 1800); cache.remove(longKey); }
    else cache.put(longKey, String(longFails), 21600);
    throw new Error('ชื่อผู้ใช้หรือ PIN ไม่ถูกต้อง');
  }
  cache.removeAll([failKey, longKey]);
  t.sh.getRange(u._row, t.map.lastLogin + 1).setValue(new Date());

  const token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  const sess = JSON.stringify({ u: u.username, exp: Date.now() + APP.SESSION_DAYS * 864e5 });
  PropertiesService.getScriptProperties().setProperty('s_' + token, sess);
  cache.put('s_' + token, sess, 21600);
  cleanupSessions_();
  return Object.assign({ token: token }, payload_(publicUser_(u)));
}

/** เปิดแอปซ้ำด้วย token ที่จำไว้ในเครื่อง */
function resume(token) { return payload_(auth_(token)); }

function logout(token) {
  if (!token) return true;
  PropertiesService.getScriptProperties().deleteProperty('s_' + token);
  CacheService.getScriptCache().remove('s_' + token);
  return true;
}

function changePin(token, oldPin, newPin) {
  const me = auth_(token);
  checkPinFormat_(newPin);
  const lock = lock_();
  try {
    const t = table_('Users');
    const u = t.rows.find(r => r.username === me.username);
    if (!u || hashPin_(String(oldPin || ''), u.salt) !== u.pinHash) throw new Error('PIN เดิมไม่ถูกต้อง');
    const salt = Utilities.getUuid();
    t.sh.getRange(u._row, t.map.salt + 1).setValue(salt);
    t.sh.getRange(u._row, t.map.pinHash + 1).setValue(hashPin_(String(newPin), salt));
    log_(me, 'เปลี่ยน PIN', '', '');
    return true;
  } finally { lock.releaseLock(); }
}

/* ============================ DATA API ============================ */

function getData(token) { return payload_(auth_(token)); }

/** สร้าง/แก้ไขใบส่งของ  input: {id?, updatedAt?, date, customer, branch, address, note, items[], send?} */
function saveDoc(token, input) { return saveDoc_(auth_(token), input); }

/** เปลี่ยนสถานะ  action: send | check | return | receive | cancel  extra: {reason, proof, updatedAt} */
function setStatus(token, id, action, extra) { return setStatus_(auth_(token), id, action, extra || {}); }

/** ลบใบร่าง (ใบที่ส่งแล้วใช้ "ยกเลิก" แทน เพื่อให้เลขที่ไม่ขาดช่วง) */
function deleteDoc(token, id) {
  const me = auth_(token);
  const lock = lock_();
  let photos = [];
  try {
    const d = findDoc_(id);
    if (!can_(me, 'delete', d.rec)) throw new Error('ลบได้เฉพาะใบร่าง (ใบที่ส่งแล้วให้ใช้ "ยกเลิก")');
    photos = (readItems_()[id] || []).map(i => i.photo).filter(Boolean);
    d.t.sh.deleteRow(d.rec._row);
    replaceItems_(id, '', []);
    log_(me, 'ลบใบร่าง', d.rec.no, '');
  } finally { lock.releaseLock(); }
  photos.forEach(pid => { try { DriveApp.getFileById(pid).setTrashed(true); } catch (e) {} });
  return { ok: true, id: id };
}

/** อัปโหลดรูป (ย่อจากเครื่องมาแล้ว) → คืน File ID */
function uploadPhoto(token, dataUrl, name) {
  const me = auth_(token);
  const m = String(dataUrl || '').match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
  if (!m) throw new Error('ไฟล์รูปไม่ถูกต้อง');
  if (m[2].length > 2.8e6) throw new Error('รูปใหญ่เกินไป');
  const safe = String(name || 'photo').replace(/[^\w\-.ก-๙]/g, '_').slice(0, 60);
  const ext = m[1] === 'image/png' ? '.png' : m[1] === 'image/webp' ? '.webp' : '.jpg';
  const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], safe + ext);
  const file = photoFolder_().createFile(blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) { /* โดเมนบางแห่งห้ามแชร์สาธารณะ */ }
  return file.getId();
}

/* ---------- ผู้ดูแล: ลูกค้า / ผู้ใช้ / ตั้งค่า ---------- */

function saveCustomer(token, c) {
  const me = auth_(token); requireAdmin_(me);
  if (!c || !String(c.name || '').trim()) throw new Error('กรุณากรอกชื่อลูกค้า');
  const lock = lock_();
  try {
    const t = table_('Customers');
    let row = c.id ? t.rows.find(r => r.id === c.id) : null;
    const rec = row ? Object.assign({}, row) : { id: Utilities.getUuid() };
    rec.name = c.name; rec.branch = c.branch || ''; rec.address = c.address || '';
    rec.active = c.active !== false;
    writeObj_(t, row ? row._row : 0, rec);
    log_(me, row ? 'แก้ไขลูกค้า' : 'เพิ่มลูกค้า', '', rec.name);
    return readCustomers_();
  } finally { lock.releaseLock(); }
}

function saveUser(token, u) {
  const me = auth_(token); requireAdmin_(me);
  if (!u) throw new Error('ข้อมูลไม่ถูกต้อง');
  const username = String(u.username || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,20}$/.test(username)) throw new Error('ชื่อผู้ใช้ต้องเป็น a-z, 0-9 ยาว 3–20 ตัว');
  if (!ROLE_LABEL[u.role]) throw new Error('กรุณาเลือกบทบาท');
  if (!String(u.name || '').trim()) throw new Error('กรุณากรอกชื่อที่แสดง');
  const lock = lock_();
  try {
    const t = table_('Users');
    const row = t.rows.find(r => r.username === username);
    if (u.isNew && row) throw new Error('ชื่อผู้ใช้นี้มีอยู่แล้ว');
    if (!u.isNew && !row) throw new Error('ไม่พบผู้ใช้นี้');
    const rec = row ? Object.assign({}, row) : { username: username, createdAt: new Date() };
    rec.name = u.name; rec.role = u.role; rec.active = u.active !== false;
    if (username === me.username && (rec.role !== 'admin' || !rec.active)) throw new Error('ไม่สามารถลดสิทธิ์หรือปิดบัญชีของตัวเองได้');
    if (u.pin || !row) {
      checkPinFormat_(u.pin);
      rec.salt = Utilities.getUuid(); rec.pinHash = hashPin_(String(u.pin), rec.salt);
    }
    writeObj_(t, row ? row._row : 0, rec);
    log_(me, row ? 'แก้ไขผู้ใช้' : 'เพิ่มผู้ใช้', '', username + (u.pin && row ? ' (รีเซ็ต PIN)' : ''));
    return readUsers_();
  } finally { lock.releaseLock(); }
}

function saveSettings(token, s) {
  const me = auth_(token); requireAdmin_(me);
  const lock = lock_();
  try {
    Object.keys(APP.COMPANY_DEFAULT).forEach(k => { if (s && s[k] !== undefined) setSetting_(k, String(s[k]).slice(0, 500)); });
    log_(me, 'แก้ไขหัวกระดาษ', '', '');
    return readSettings_();
  } finally { lock.releaseLock(); }
}

/* ============================ CORE ============================ */

function payload_(me) {
  return {
    me: me,
    docs: readDocs_(),
    customers: readCustomers_(),
    users: readUsers_(),
    settings: readSettings_(),
    serverTime: new Date().toISOString()
  };
}

/** กฎสิทธิ์ตามสถานะ (หน้าเว็บใช้กฎชุดเดียวกันเพื่อซ่อนปุ่ม แต่ตัดสินจริงที่นี่) */
function can_(me, action, d) {
  const r = me.role, s = d ? d.status : '';
  switch (action) {
    case 'create': return r === 'admin' || r === 'staff';
    case 'edit': return (r === 'admin' && [ST.DRAFT, ST.SENT].indexOf(s) >= 0) || (r === 'staff' && s === ST.DRAFT);
    case 'delete': return (r === 'admin' || r === 'staff') && s === ST.DRAFT;
    case 'send': return (r === 'admin' || r === 'staff') && s === ST.DRAFT;
    case 'receive': return (r === 'admin' || r === 'staff') && s === ST.SENT;
    case 'cancel': return r === 'admin' && s !== ST.CANCELLED && s !== '';
  }
  return false;
}

function saveDoc_(me, input) {
  if (!input || typeof input !== 'object') throw new Error('ข้อมูลไม่ถูกต้อง');
  const items = cleanItems_(input.items);
  const errs = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(input.date || ''))) errs.push('กรุณาเลือกวันที่');
  if (!String(input.customer || '').trim()) errs.push('กรุณาเลือกลูกค้า');
  if (!items.length) errs.push('กรุณาเพิ่มรายการสินค้าอย่างน้อย 1 รายการ');
  items.forEach((it, i) => {
    if (!it.code) errs.push('บรรทัด ' + (i + 1) + ': กรุณากรอกรหัสสินค้า');
    if (!it.name) errs.push('บรรทัด ' + (i + 1) + ': กรุณากรอกรายการ');
    if (!(it.qty > 0)) errs.push('บรรทัด ' + (i + 1) + ': จำนวนต้องมากกว่า 0');
  });
  if (errs.length) throw new Error(errs.join('\n'));

  const lock = lock_();
  try {
    const now = now_();
    let t, rec, rowIndex = 0;
    if (input.id) {
      const d = findDoc_(input.id);
      t = d.t; rec = Object.assign({}, d.rec); rowIndex = d.rec._row;
      if (input.updatedAt && d.rec.updatedAt && !sameTime_(d.rec.updatedAt, input.updatedAt))
        throw new Error('มีผู้อื่นแก้ไขใบ ' + d.rec.no + ' ไปแล้ว กรุณารีเฟรชแล้วลองใหม่');
      if (!can_(me, 'edit', d.rec)) throw new Error('ใบนี้อยู่สถานะ "' + d.rec.status + '" คุณแก้ไขไม่ได้');
    } else {
      if (!can_(me, 'create')) throw new Error('คุณไม่มีสิทธิ์สร้างใบส่งของ');
      t = table_('Docs');
      rec = { id: Utilities.getUuid(), no: nextNo_(t), status: ST.DRAFT, createdBy: me.username, createdAt: now };
    }
    rec.date = Utilities.parseDate(input.date, tz_(), 'yyyy-MM-dd');
    rec.customer = input.customer; rec.branch = input.branch || ''; rec.address = input.address || ''; rec.note = input.note || '';
    rec.lines = items.length; rec.qty = items.reduce((a, i) => a + i.qty, 0);
    rec.updatedBy = me.username; rec.updatedAt = now;
    if (input.send && rec.status === ST.DRAFT && can_(me, 'send', rec)) {
      rec.status = ST.SENT; rec.sentBy = me.username; rec.sentAt = now;
    }
    writeObj_(t, rowIndex, rec);
    replaceItems_(rec.id, rec.no, items);
    log_(me, input.id ? 'แก้ไข' : 'สร้าง', rec.no, rec.status === ST.SENT && input.send ? 'และกดส่งแล้ว' : '');
    return docToClient_(rec, items);
  } finally { lock.releaseLock(); }
}

function setStatus_(me, id, action, extra) {
  const lock = lock_();
  try {
    const d = findDoc_(id);
    const rec = Object.assign({}, d.rec), now = now_();
    if (extra.updatedAt && rec.updatedAt && !sameTime_(rec.updatedAt, extra.updatedAt))
      throw new Error('ใบ ' + rec.no + ' ถูกเปลี่ยนแปลงไปแล้ว กรุณารีเฟรช');
    if (!can_(me, action, rec)) throw new Error('ทำรายการนี้ไม่ได้ (สถานะปัจจุบัน: ' + rec.status + ')');
    const reason = String(extra.reason || '').trim();
    if (action === 'send') { rec.status = ST.SENT; rec.sentBy = me.username; rec.sentAt = now; }
    else if (action === 'receive') {
      if (!extra.proof) throw new Error('กรุณาแนบรูปใบส่งของที่ผู้รับเซ็นแล้ว');
      rec.status = ST.RECEIVED; rec.receivedBy = me.username; rec.receivedAt = now; rec.proof = String(extra.proof);
    } else if (action === 'cancel') {
      if (!reason) throw new Error('กรุณาระบุเหตุผลที่ยกเลิก');
      rec.status = ST.CANCELLED; rec.cancelBy = me.username; rec.cancelAt = now; rec.cancelReason = reason;
    } else throw new Error('ไม่รู้จักคำสั่ง ' + action);
    rec.updatedBy = me.username; rec.updatedAt = now;
    writeObj_(d.t, rec._row, rec);
    log_(me, rec.status, rec.no, reason);
    return docToClient_(rec, readItems_()[rec.id] || []);
  } finally { lock.releaseLock(); }
}

function cleanItems_(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.slice(0, 200).map(it => ({
    code: String(it && it.code || '').trim().slice(0, 60),
    name: String(it && it.name || '').trim().slice(0, 300),
    qty: Number(String(it && it.qty != null ? it.qty : '').replace(/,/g, '')) || 0,
    unit: String(it && it.unit || 'EACH').trim().slice(0, 30) || 'EACH',
    photo: /^[\w-]{10,}$/.test(String(it && it.photo || '')) ? String(it.photo) : ''
  })).filter(it => it.code || it.name || it.qty);
}

/** เลขที่ถัดไป: DO2569-0001 — ล็อกไว้แล้วจากผู้เรียก จึงไม่ซ้ำแม้กดพร้อมกัน */
function nextNo_(t) {
  const be = Number(Utilities.formatDate(new Date(), tz_(), 'yyyy')) + 543;
  const prefix = APP.DOC_PREFIX + be + '-';
  let max = 0;
  t.rows.forEach(r => { const s = String(r.no || ''); if (s.indexOf(prefix) === 0) max = Math.max(max, Number(s.slice(prefix.length)) || 0); });
  const props = PropertiesService.getScriptProperties();
  const n = Math.max(max, Number(props.getProperty('seq_' + be) || 0)) + 1;
  props.setProperty('seq_' + be, String(n));
  return prefix + ('000' + n).slice(-4);
}

/* ============================ READERS ============================ */

function readDocs_() {
  const items = readItems_();
  return table_('Docs').rows.filter(r => r.id).map(r => docToClient_(r, items[r.id] || []));
}

function readItems_() {
  const by = {};
  table_('Items').rows.forEach(r => {
    if (!r.docId) return;
    (by[r.docId] = by[r.docId] || []).push({ line: r.line, code: r.code, name: r.name, qty: Number(r.qty) || 0, unit: r.unit || 'EACH', photo: r.photo || '' });
  });
  Object.keys(by).forEach(k => by[k].sort((a, b) => (a.line || 0) - (b.line || 0)));
  return by;
}

function docToClient_(r, items) {
  const o = {};
  SCHEMA.Docs.forEach(([k]) => {
    const v = r[k];
    if (DATE_KEYS[k]) o[k] = v instanceof Date ? Utilities.formatDate(v, tz_(), 'yyyy-MM-dd') : parseDateText_(String(v || ''));
    else if (TS_KEYS[k]) o[k] = toIso_(v);
    else if (NUM_KEYS[k]) o[k] = Number(v) || 0;
    else o[k] = v == null ? '' : String(v);
  });
  o.status = LEGACY_STATUS[o.status] || o.status || ST.DRAFT;
  o.items = (items || []).map((it, i) => ({ code: String(it.code || ''), name: String(it.name || ''), qty: Number(it.qty) || 0, unit: String(it.unit || 'EACH'), photo: String(it.photo || ''), line: i + 1 }));
  o.qty = o.items.reduce((a, i) => a + i.qty, 0); o.lines = o.items.length;
  return o;
}

function readCustomers_() {
  return table_('Customers').rows.filter(r => r.name).map(r => ({ id: r.id, name: r.name, branch: r.branch || '', address: r.address || '', active: r.active }));
}
function readUsers_() { return table_('Users').rows.filter(r => r.username).map(publicUser_); }
function publicUser_(r) { return { username: r.username, name: r.name || r.username, role: roleKey_(r.role), active: r.active }; }
function roleKey_(v) {
  v = String(v || '').trim();
  if (ROLE_LABEL[v]) return v;
  for (const k in ROLE_LABEL) if (ROLE_LABEL[k] === v) return k;
  return 'staff';
}
function readSettings_() {
  const out = Object.assign({}, APP.COMPANY_DEFAULT);
  table_('Settings').rows.forEach(r => { if (r.key && out.hasOwnProperty(r.key)) out[r.key] = String(r.value); });
  return out;
}

/* ============================ AUTH HELPERS ============================ */

function auth_(token) {
  if (!token) throw new Error('AUTH: กรุณาเข้าสู่ระบบ');
  const cache = CacheService.getScriptCache();
  let s = cache.get('s_' + token);
  if (!s) {
    s = PropertiesService.getScriptProperties().getProperty('s_' + token);
    if (s) cache.put('s_' + token, s, 21600);
  }
  const sess = s ? JSON.parse(s) : null;
  if (!sess || sess.exp < Date.now()) { if (sess) logout(token); throw new Error('AUTH: เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่'); }
  const u = table_('Users').rows.find(r => r.username === sess.u);
  if (!u || !u.active) { logout(token); throw new Error('AUTH: บัญชีนี้ถูกปิดใช้งาน'); }
  return publicUser_(u);
}
function requireAdmin_(me) { if (me.role !== 'admin') throw new Error('เฉพาะผู้ดูแลระบบเท่านั้น'); }
function hashPin_(pin, salt) {
  let bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(salt) + '|' + String(pin), Utilities.Charset.UTF_8);
  return Utilities.base64Encode(bytes);
}
function checkPinFormat_(pin) { if (!/^\d{4,6}$/.test(String(pin || ''))) throw new Error('PIN ต้องเป็นตัวเลข 4–6 หลัก'); }
function cleanupSessions_() {
  try {
    const props = PropertiesService.getScriptProperties(), all = props.getProperties(), now = Date.now();
    Object.keys(all).forEach(k => { if (k.indexOf('s_') === 0) { try { if (JSON.parse(all[k]).exp < now) props.deleteProperty(k); } catch (e) { props.deleteProperty(k); } } });
  } catch (e) {}
}

/* ============================ SETUP ============================ */

/** รันครั้งแรก: สร้างชีต หัวคอลัมน์ ผู้ดูแล ลูกค้าตัวอย่าง หัวกระดาษ และโฟลเดอร์รูป */
function setup() {
  Object.keys(SCHEMA).forEach(name => {
    const t = table_(name), sh = t.sh, cols = sh.getLastColumn();
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cols).setFontWeight('bold').setFontColor('#ffffff').setBackground('#14684a').setHorizontalAlignment('center');
    const max = sh.getMaxRows() - 1;
    SCHEMA[name].forEach(([k]) => {
      const c = t.map[k] + 1;
      if (DATE_KEYS[k]) sh.getRange(2, c, max, 1).setNumberFormat('dd/mm/yyyy');
      if (TS_KEYS[k]) sh.getRange(2, c, max, 1).setNumberFormat('dd/mm/yyyy hh:mm');
      if (k === 'qty') sh.getRange(2, c, max, 1).setNumberFormat('#,##0.##');
    });
    if (t.map.id !== undefined) sh.hideColumns(t.map.id + 1);
    if (name === 'Items') sh.hideColumns(t.map.docId + 1);
    if (name === 'Users') { sh.hideColumns(t.map.salt + 1); sh.hideColumns(t.map.pinHash + 1); }
  });
  const users = table_('Users');
  if (!users.rows.some(r => roleKey_(r.role) === 'admin')) {
    const a = APP.DEFAULT_ADMIN, salt = Utilities.getUuid();
    writeObj_(users, 0, { username: a.username, name: a.name, role: 'admin', active: true, salt: salt, pinHash: hashPin_(a.pin, salt), createdAt: new Date() });
  }
  const cust = table_('Customers');
  if (!cust.rows.length) writeObj_(cust, 0, Object.assign({ id: Utilities.getUuid(), active: true }, APP.DEFAULT_CUSTOMER));
  const st = table_('Settings');
  const labels = { companyName: 'ชื่อบริษัท (หัวกระดาษ)', companyAddress: 'ที่อยู่บริษัท', companyPhone: 'เบอร์โทร', companyTaxId: 'เลขประจำตัวผู้เสียภาษี', docTitle: 'ชื่อเอกสาร' };
  Object.keys(APP.COMPANY_DEFAULT).forEach(k => {
    if (!st.rows.some(r => r.key === k)) writeObj_(st, 0, { key: k, value: APP.COMPANY_DEFAULT[k], label: labels[k] || k });
  });
  const folder = photoFolder_();
  Object.keys(SCHEMA).forEach(n => { try { table_(n).sh.autoResizeColumns(1, table_(n).sh.getLastColumn()); } catch (e) {} });
  return 'ตั้งค่าเรียบร้อย ✓  เข้าสู่ระบบด้วย ' + APP.DEFAULT_ADMIN.username + ' / PIN ' + APP.DEFAULT_ADMIN.pin +
    ' แล้วเปลี่ยน PIN ทันที  (โฟลเดอร์รูป: ' + folder.getName() + ')';
}

/** (ไม่บังคับ) ข้อมูลตัวอย่าง + ผู้ใช้ทดลอง staff1/1111 — ลบแถวทิ้งได้ภายหลัง */
function seedDemoData() {
  setup();
  const users = table_('Users');
  [['staff1', 'นรีรัตน์ (ผู้ส่งของ)', 'staff', '1111']].forEach(([u, n, r, p]) => {
    if (!users.rows.some(x => x.username === u)) { const salt = Utilities.getUuid(); writeObj_(users, 0, { username: u, name: n, role: r, active: true, salt: salt, pinHash: hashPin_(p, salt), createdAt: new Date() }); }
  });
  const staff = { username: 'staff1', role: 'staff' }, admin = { username: APP.DEFAULT_ADMIN.username, role: 'admin' };
  const catalog = [
    ['MM220001-G', 'พลาสติกใต้เบาะส่วนล่าง ด้านซ้าย สีแดง'], ['MM220002-G', 'พลาสติกใต้เบาะส่วนล่าง ด้านขวา สีแดง'],
    ['MM220003-G', 'พลาสติกใต้บังลมหน้า สีแดง'], ['MM220004-G', 'พลาสติกบนบังลมหน้า สีแดง'], ['MM220005-G', 'พลาสติกครอบไฟหน้า สีแดง'],
    ['MM222020', 'ตะขอแขวนของ สีแดง'], ['MM210023', 'แร็คหลัง สีแดง'], ['MM211011', 'วงล้อหน้า สีแดงแคนดี้'],
    ['MM230101', 'กระจกมองข้าง ซ้าย'], ['MM230102', 'กระจกมองข้าง ขวา'], ['MM240310', 'ชุดสายไฟหลัก']
  ];
  const cust = readCustomers_()[0];
  const today = new Date();
  for (let i = 35; i >= 0; i--) { // เก่า → ใหม่ เลขที่จะเรียงตามวันที่
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - Math.floor(i * 1.6));
    const n = 2 + (i * 7) % 6, start = (i * 3) % catalog.length;
    const items = [];
    for (let k = 0; k < n; k++) { const c = catalog[(start + k) % catalog.length]; items.push({ code: c[0], name: c[1], qty: 1 + ((i + k) * 5) % 6, unit: 'EACH' }); }
    const doc = saveDoc_(staff, { date: Utilities.formatDate(day, tz_(), 'yyyy-MM-dd'), customer: cust.name, branch: cust.branch, address: cust.address,
      note: i % 5 === 0 ? 'ส่ง GZ 5 ไร่ สับเปลี่ยนรถ FG ใช้ SKU สีเดิม' : '', items: items, send: i > 1 });
    if (i > 4 && i % 9 !== 0) setStatus_(staff, doc.id, 'receive', { proof: 'demo-proof-0000' });
    if (i === 12 || i === 25) setStatus_(admin, doc.id, 'cancel', { reason: 'ทดสอบยกเลิก' });
  }
  return 'ใส่ข้อมูลตัวอย่างแล้ว · ผู้ใช้ทดลอง staff1/1111';
}

/* =========================== SHEET HELPERS =========================== */

let TZ_CACHE_ = '';
function tz_() {
  if (!TZ_CACHE_) {
    try { TZ_CACHE_ = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(); } catch (e) {}
    TZ_CACHE_ = TZ_CACHE_ || APP.TIMEZONE;
  }
  return TZ_CACHE_;
}
function lock_() { const l = LockService.getScriptLock(); l.waitLock(20000); return l; }

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('สคริปต์ต้องผูกกับ Google Sheet (เปิดจาก ส่วนขยาย > Apps Script)');
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

/** อ่านทั้งชีตครั้งเดียว → { sh, map{key:colIndex}, width, rows[{...,_row}] } */
function table_(name) {
  const sh = sheet_(name), cols = SCHEMA[name];
  let lastCol = sh.getLastColumn();
  let headers = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h).trim()) : [];
  const missing = cols.filter(([k, l]) => headers.indexOf(l) < 0 && headers.indexOf(k) < 0);
  if (missing.length) {
    sh.getRange(1, lastCol + 1, 1, missing.length).setValues([missing.map(c => c[1])]);
    lastCol += missing.length;
    headers = headers.concat(missing.map(c => c[1]));
  }
  const map = {};
  cols.forEach(([k, l]) => { let i = headers.indexOf(l); if (i < 0) i = headers.indexOf(k); map[k] = i; });
  const lastRow = sh.getLastRow();
  const values = lastRow > 1 ? sh.getRange(2, 1, lastRow - 1, lastCol).getValues() : [];
  const rows = [];
  values.forEach((v, i) => {
    if (v.every(x => x === '' || x === null)) return;
    const o = { _row: i + 2 };
    cols.forEach(([k]) => { o[k] = fromSheet_(k, v[map[k]]); });
    rows.push(o);
  });
  return { sh: sh, map: map, width: lastCol, rows: rows, name: name };
}

function fromSheet_(k, v) {
  if (BOOL_KEYS[k]) return !(v === false || /^(false|no|0|ไม่|ปิด)$/i.test(String(v).trim()));
  if (v instanceof Date) return v;
  if (v === null || v === undefined) return '';
  if (typeof v === 'string' && v.charAt(0) === "'") return v.slice(1);
  return v;
}

/** เขียน object ลงแถว (rowIndex=0 → เพิ่มแถวใหม่) */
function writeObj_(t, rowIndex, obj) {
  const arr = rowIndex ? t.sh.getRange(rowIndex, 1, 1, t.width).getValues()[0] : new Array(t.width).fill('');
  SCHEMA[t.name].forEach(([k]) => { if (obj[k] !== undefined) arr[t.map[k]] = toSheet_(k, obj[k]); });
  if (rowIndex) t.sh.getRange(rowIndex, 1, 1, t.width).setValues([arr]);
  else { t.sh.appendRow(arr); obj._row = t.sh.getLastRow(); t.rows.push(Object.assign({}, obj)); }
}

function toSheet_(k, v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date) return v;
  if (BOOL_KEYS[k]) return !!v;
  if (NUM_KEYS[k] || typeof v === 'number') return Number(v) || 0;
  if (TS_KEYS[k] || DATE_KEYS[k]) { if (!v) return ''; const d = new Date(v); return isNaN(d) ? '' : d; }
  let s = String(v).trim().slice(0, 5000);
  // ' นำหน้า = กันสูตรแปลกปลอม และกันชีตแปลงเลข/วันที่ (00123, 1/2, 0812...) — อย่าตั้งคอลัมน์เป็นข้อความธรรมดาร่วมด้วย
  if (/^[=+\-@]/.test(s) || (/\d/.test(s) && /^[\d\s.,+\-()\/:]+$/.test(s))) s = "'" + s;
  return s;
}

function findDoc_(id) {
  const t = table_('Docs');
  const rec = t.rows.find(r => r.id === id);
  if (!rec) throw new Error('ไม่พบใบส่งของนี้ อาจถูกลบไปแล้ว กรุณารีเฟรช');
  rec.status = LEGACY_STATUS[rec.status] || rec.status || ST.DRAFT;
  return { t: t, rec: rec };
}

/** แทนที่รายการสินค้าของใบนี้ทั้งหมด (ลบช่วงแถวเดิมทีเดียว แล้วต่อท้าย) */
function replaceItems_(docId, no, items) {
  const sh = sheet_('Items'), t = table_('Items');
  const rows = t.rows.filter(r => r.docId === docId).map(r => r._row);
  const build = items.map((it, i) => {
    const a = new Array(t.width).fill('');
    a[t.map.docId] = docId; a[t.map.no] = toSheet_('no', no); a[t.map.line] = i + 1;
    a[t.map.code] = toSheet_('code', it.code); a[t.map.name] = toSheet_('name', it.name);
    a[t.map.qty] = it.qty; a[t.map.unit] = toSheet_('unit', it.unit); a[t.map.photo] = it.photo || '';
    return a;
  });
  const contiguous = rows.length && rows[rows.length - 1] - rows[0] === rows.length - 1;
  if (contiguous && rows.length === build.length) { sh.getRange(rows[0], 1, build.length, t.width).setValues(build); return; }
  rows.sort((a, b) => b - a);
  for (let i = 0; i < rows.length;) {
    let end = rows[i], start = end;
    while (i + 1 < rows.length && rows[i + 1] === start - 1) { start--; i++; }
    sh.deleteRows(start, end - start + 1); i++;
  }
  if (build.length) sh.getRange(sh.getLastRow() + 1, 1, build.length, t.width).setValues(build);
}

function setSetting_(k, v) {
  const t = table_('Settings'), r = t.rows.find(x => x.key === k);
  writeObj_(t, r ? r._row : 0, { key: k, value: v });
}

function photoFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('photoFolderId');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  const f = DriveApp.createFolder(APP.PHOTO_FOLDER_NAME);
  props.setProperty('photoFolderId', f.getId());
  return f;
}

function log_(me, action, no, detail) {
  try { sheet_('Log').appendRow([new Date(), me.username, action, no || '', detail || '']); } catch (e) {}
}

/** เวลาปัจจุบันตัดเศษมิลลิวินาที (ชีตเก็บละเอียดระดับวินาที) */
function now_() { return new Date(Math.floor(Date.now() / 1000) * 1000); }
function sameTime_(a, b) { const x = new Date(a).getTime(), y = new Date(b).getTime(); return !isNaN(x) && !isNaN(y) && Math.abs(x - y) < 1500; }

function toIso_(v) {
  if (!v) return '';
  if (v instanceof Date) return v.toISOString();
  const d = new Date(v); return isNaN(d) ? String(v) : d.toISOString();
}

/** วันที่ที่พิมพ์เองในชีต: 2026-11-04, 4/11/2026, 4/11/2569 (พ.ศ.) → yyyy-MM-dd */
function parseDateText_(s) {
  s = String(s || '').trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/), y, mo, d;
  if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/))) { d = +m[1]; mo = +m[2]; y = +m[3]; if (y < 100) y += y > 50 ? 2500 : 2000; }
  else return '';
  if (y > 2400) y -= 543;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return '';
  return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + d).slice(-2);
}
