<div align="center">

# Bio-TH · ลิงก์ในไบโอ

**หน้า Link-in-Bio ส่วนตัวแบบ Mobile-first รวมโปรไฟล์ ลิงก์แนะนำ และโซเชียลไว้ในที่เดียว**
*A mobile-first personal link-in-bio page with profile, featured links, socials, and theme toggle.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://likaraynah.github.io/Bio-TH/)
![React 19](https://img.shields.io/badge/React%2019-0F172A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-0F172A?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-0F172A?style=for-the-badge&logo=vite&logoColor=white)

</div>

## 🔗 Live Demo

**[https://likaraynah.github.io/Bio-TH/](https://likaraynah.github.io/Bio-TH/)**

## ✨ ฟีเจอร์หลัก (Features)

- โปรไฟล์พร้อมรูป ชื่อที่แสดง และประวัติสั้น ๆ
- ลิงก์แนะนำพร้อมคำอธิบายสั้น ๆ และไอคอนให้เลือก (พอร์ตโฟลิโอ, GitHub, บันทึก, โปรเจกต์, อีเมล, ลิงก์, เว็บไซต์, โค้ด, รูปภาพ, หนังสือ)
- แถวไอคอนโซเชียล: GitHub, X, Instagram, YouTube, LinkedIn และอีเมล
- ปุ่ม **ปรับแต่ง** สำหรับแก้ชื่อ ประวัติ รูป ลิงก์ และโซเชียล เพิ่ม ลบ และเลื่อนลำดับขึ้น/ลงได้
- ตั้งรูปโปรไฟล์จากลิงก์ หรืออัปโหลดรูปจากเครื่อง
- แก้ค่าเริ่มต้นของโปรไฟล์ได้ใน `src/profile.ts`
- สลับโหมดสว่าง/มืด จำค่าที่เลือกไว้ และใช้ค่าตามระบบเมื่อยังไม่เคยเลือก
- เก็บข้อมูลใน `localStorage` ของเบราว์เซอร์ ไม่มีแบ็กเอนด์หรือบัญชีผู้ใช้
- เลย์เอาต์ Mobile-first พร้อมฟอนต์ IBM Plex Sans และ IBM Plex Sans Thai

## 🛠 เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วน | รายละเอียด |
| --- | --- |
| UI | React 19, React DOM |
| ภาษา | TypeScript |
| Build tool | Vite, `@vitejs/plugin-react` |
| ฟอนต์ | `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-sans-thai` |
| Lint | oxlint |
| ที่เก็บข้อมูล | `localStorage` |

## 💻 การใช้งานในเครื่อง (Local Development)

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

---

<div align="center">
  <sub>
    <a href="https://likaraynah.github.io/likaraynah/">Portfolio</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah/Bio-TH">GitHub Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah">@likaraynah</a>
  </sub>
</div>
