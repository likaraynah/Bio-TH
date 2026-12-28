<p align="center">
  <a href="https://likaraynah.github.io/Bio-TH/"><img src="public/favicon.svg" width="96" alt="Bio-TH logo"></a>
</p>

<h1 align="center">Bio-TH</h1>

<p align="center">
  <em>ลิงก์ทั้งหน้าไบโอ จบในหน้าเดียว แก้เองได้ในเบราว์เซอร์</em>
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Bio-TH/"><img src="https://img.shields.io/badge/Live%20Demo-Bio-TH-111111?style=flat-square" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/React-19-React%2019-111111?style=flat-square" alt="React-19">
  <img src="https://img.shields.io/badge/TypeScript-TypeScript-111111?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-Vite-111111?style=flat-square" alt="Vite">
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Bio-TH/"><img src="assets/screenshot.png" width="880" alt="หน้า Bio-TH: รูปโปรไฟล์ ชื่อ ประวัติสั้น ๆ ลิงก์แนะนำ 6 รายการ และแถวไอคอนโซเชียล"></a>
</p>

<p align="center">
  <strong>ไม่มีแบ็กเอนด์ ไม่มีบัญชี ไม่มีฐานข้อมูล · ทุกอย่างอยู่ใน <code>localStorage</code> ของเบราว์เซอร์คุณ</strong>
</p>

---

## คืออะไร

Bio-TH คือหน้า Link-in-Bio ส่วนตัวแบบ Mobile-first รวมรูปโปรไฟล์ ชื่อ ประวัติสั้น ๆ ลิงก์แนะนำ และไอคอนโซเชียลไว้ในหน้าเดียว เหมาะกับลิงก์ในไบโอของ Instagram, TikTok หรือ X

A personal link-in-bio page. Edit it in the browser, keep it in `localStorage`.

## ฟีเจอร์

- โปรไฟล์พร้อมรูป ชื่อที่แสดง และประวัติสั้น ๆ ถ้าไม่มีรูป จะแสดงอักษรย่อจากชื่อแทน (ข้ามสระหน้าของภาษาไทย)
- ลิงก์แนะนำพร้อมคำอธิบายสั้น ๆ และไอคอนให้เลือก 10 แบบ
- แถวไอคอนโซเชียล: GitHub, X, Instagram, YouTube, LinkedIn และอีเมล
- ปุ่ม **ปรับแต่ง** แก้ชื่อ ประวัติ รูป ลิงก์ และโซเชียล เพิ่ม ลบ และเลื่อนลำดับขึ้น/ลงได้
- ตั้งรูปจากลิงก์ หรืออัปโหลดจากเครื่อง รูปที่อัปโหลดจะถูกครอปเป็นสี่เหลี่ยมจัตุรัสและย่อให้ด้านละไม่เกิน 512px
- ปุ่ม **คืนค่าเริ่มต้น** กลับไปใช้โปรไฟล์ใน `src/profile.ts`
- สลับโหมดสว่าง/มืด จำค่าที่เลือกไว้ และใช้ตามระบบถ้ายังไม่เคยเลือก
- รับเฉพาะลิงก์ `http`, `https` และ `mailto` ลิงก์แบบอื่นจะไม่ถูกบันทึก

## เริ่มใช้งาน

ต้องมี Node.js และ npm

```bash
git clone https://github.com/likaraynah/Bio-TH.git
cd Bio-TH
npm install
npm run dev
```

เปิด [http://127.0.0.1:5173](http://127.0.0.1:5173)

| คำสั่ง | การทำงาน |
| --- | --- |
| `npm run dev` | เปิดเซิร์ฟเวอร์สำหรับพัฒนา |
| `npm run build` | ตรวจชนิดข้อมูลด้วย `tsc -b` แล้วสร้างไฟล์ด้วย `vite build` |
| `npm run preview` | เปิดดูไฟล์ที่ build แล้ว |
| `npm run lint` | ตรวจโค้ดด้วย oxlint |

อยากเปลี่ยนโปรไฟล์เริ่มต้นของเวอร์ชันที่ deploy แก้ที่ `src/profile.ts`

## ทำงานอย่างไร

React 19 + TypeScript + Vite ฟอนต์ IBM Plex Sans และ IBM Plex Sans Thai

โปรไฟล์เก็บใน `localStorage` ที่คีย์ `linkbio.profile` และธีมที่ `linkbio.theme` ตอนโหลด ข้อมูลที่บันทึกไว้จะถูกตรวจรูปแบบก่อนใช้ ถ้าเสียหรืออ่านไม่ได้ จะกลับไปใช้ค่าเริ่มต้น

ทุกครั้งที่ push ขึ้น `main` GitHub Actions จะ build และ deploy ไปที่ GitHub Pages

## FAQ

**ต้องสมัครสมาชิกไหม**
ไม่ต้อง ไม่มีระบบสมาชิกให้สมัคร

**แก้ในหน้าปรับแต่งแล้ว คนอื่นเห็นด้วยไหม**
ไม่เห็น การแก้ไขอยู่ในเบราว์เซอร์ของคุณเท่านั้น ถ้าอยากให้ทุกคนเห็นค่าเริ่มต้นใหม่ ให้แก้ `src/profile.ts` แล้ว deploy

**ใส่ลิงก์ `javascript:` ได้ไหม**
ไม่ได้ แอปรับแค่ `http`, `https` และ `mailto`

**ล้างข้อมูลเบราว์เซอร์แล้วเป็นอย่างไร**
กลับไปเป็นโปรไฟล์เริ่มต้นจาก `src/profile.ts`

---

<p align="center">
  <sub>
    <a href="https://likaraynah.github.io/likaraynah/">Portfolio</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah/Bio-TH">GitHub Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah">@likaraynah</a>
  </sub>
</p>
