# ระบบใบส่งของ (Delivery Note)

หน้าเว็บอยู่บน **GitHub Pages** ส่วนข้อมูลอยู่ใน **Google Sheet** ผ่าน **Google Apps Script** ที่ทำหน้าที่เป็น API

- หน้าเว็บ: https://ronnakornemmotor-dotcom.github.io/delivery-note/
- ทุกคนต้องเข้าสู่ระบบด้วยชื่อผู้ใช้และ PIN ก่อน จึงจะอ่านหรือแก้ข้อมูลได้ Apps Script ตรวจ token ทุกคำสั่ง

## โครงสร้าง

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | หน้าเว็บ |
| `assets/css/app.css` | สไตล์ |
| `assets/js/app.js` | โค้ดหน้าเว็บ (เรียก API ด้วย `fetch`) |
| `config.js` | **`API_URL`** = URL `/exec` ของ Apps Script (แก้ที่นี่ที่เดียว) |
| `apps-script/Code.gs` | สำเนาโค้ด Apps Script ไว้อ้างอิง (ข้อมูลบริษัท/ลูกค้า/PIN เป็นค่าตัวอย่าง) |
| `.nojekyll` | ให้ GitHub Pages ส่งไฟล์ตรงๆ ไม่ผ่าน Jekyll |

## API (Apps Script)

- `GET  /exec?action=ping` → ตรวจว่า API ทำงาน
- `GET  /exec` (ไม่มี action) → หน้าเว็บเดิมบน Apps Script (ทางสำรอง)
- `POST /exec` body `{"action":"getData","args":[token]}` ส่งเป็น `Content-Type: text/plain`
- ตอบกลับ `{ ok, data, message }` และมี `auth: true` เมื่อ token หมดอายุ

คำสั่งที่เปิดผ่าน API: `login, resume, logout, changePin, getData, saveDoc, setStatus, deleteDoc, uploadPhoto, saveCustomer, saveUser, saveSettings`
ส่วน `setup` และ `seedDemoData` รันได้จาก Apps Script editor เท่านั้น

## Deploy Apps Script

1. Apps Script > **Deploy > Manage deployments** > เลือก deployment เดิม > ✏️ **Edit**
2. Version: **New version**
3. Execute as: **Me** · Who has access: **Anyone**
   - ห้ามเลือก "Anyone with Google account" เพราะผู้ใช้ที่ล็อกอิน Google หลายบัญชีจะเปิดไม่ได้
4. กด **Deploy** แล้ว URL `/exec` จะยังเป็นอันเดิม

## วิธีอัปเดต

| แก้อะไร | ทำอย่างไร |
|---|---|
| หน้าเว็บ (`index.html`, `assets/`) | แก้ไฟล์ แล้วเพิ่มเลข `?v=` ใน `index.html` (เช่น `?v=1` → `?v=2`) จากนั้น `git commit` + `git push` ภายใน 1–3 นาทีหน้าเว็บจะอัปเดตเอง |
| Code.gs | วางโค้ดใหม่ใน Apps Script แล้วทำตาม **Deploy Apps Script** ด้านบน (เลือก New version บน deployment เดิม) จากนั้นคัดลอกลง `apps-script/Code.gs` โดยลบข้อมูลจริงออกก่อน |
| เปลี่ยน URL `/exec` | แก้ `config.js` เพิ่มเลข `?v=` แล้ว push |

## ทดสอบในเครื่อง

```powershell
python -m http.server 8000
```

เปิด http://localhost:8000 ต้องเปิดผ่าน http เท่านั้น ห้ามเปิดไฟล์ตรงจาก `file://`

## Rollback

- **หน้าเว็บ:** `git revert <commit>` แล้ว `git push`
- **Apps Script:** Manage deployments > Edit > Version เลือกเวอร์ชันก่อนหน้า > Deploy

## ความปลอดภัย

- repo นี้เป็น public ห้าม commit รหัสผ่าน, PIN, Sheet ID, token หรือข้อมูลลูกค้า
- URL `/exec` เปิดเผยได้ เพราะทุกคำสั่งต้องมี token จากการเข้าสู่ระบบ
- ถ้าใส่ PIN ผิด 5 ครั้ง ต้องรอ 5 นาที ถ้าผิดรวม 10 ครั้งภายใน 6 ชั่วโมง บัญชีจะถูกล็อก 30 นาที
- token เก็บใน localStorage ของเบราว์เซอร์ และหมดอายุใน 7 วัน
