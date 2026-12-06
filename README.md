<h1 align="center">⚡ KKT งานไฟฟ้า <sub>(ล้างแอร์ชุมพร)</sub></h1>

<p align="center">
  เว็บไซต์ร้านช่างในชุมพร: จำหน่ายและติดตั้งแอร์ กล้องวงจรปิด จานดาวเทียม และเดินระบบไฟฟ้าภายในบ้าน<br>
  <i>Website for a local electrical shop in Chumphon, Thailand: air conditioners, CCTV, satellite dishes and home wiring.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black" alt="Firebase Hosting">
  <br>
  <a href="https://github.com/Joeboontoub/kkt-service/actions/workflows/ci.yml"><img src="https://github.com/Joeboontoub/kkt-service/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT%20(code%20only)-blue" alt="License: MIT (code only)"></a>
</p>

<p align="center">
  <a href="https://kkt-service.web.app"><b>▶ เปิดเว็บ / Live site</b></a>
  &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md"><b>🤝 วิธีร่วมพัฒนา / Contributing</b></a>
  &nbsp;·&nbsp;
  <a href="#english">English ↓</a>
</p>

<p align="center">
  <img src="docs/screenshot-desktop.jpg" alt="KKT website on desktop" width="66%">
  &nbsp;
  <img src="docs/screenshot-mobile.jpg" alt="KKT website on a phone" width="26%">
</p>

---

## 🇹🇭 ภาษาไทย

### ที่มา
เว็บเดิมของร้านเป็นไฟล์ HTML ไฟล์เดียว ใช้หลายสีปนกัน และต้องโหลด**รูปภาพรวม 109 MB** (บางรูปใหญ่ถึง 6 MB) ทำให้เปิดบนมือถือช้ามาก ทั้งที่ลูกค้าส่วนใหญ่เข้าจากมือถือแล้วกดโทรทันที
เว็บนี้สร้างใหม่ด้วย Next.js โดย**คงสีเดิมของร้าน** (น้ำเงิน ชมพูม่วง ส้ม ทอง) แต่ใช้เป็นแสงนีออนบนพื้นมืด และทั้งเว็บเหลือ**ประมาณ 1.7 MB**

| ก่อน | หลัง |
| :---: | :---: |
| <img src="docs/before-mobile.jpg" alt="เว็บเดิมบนมือถือ" width="260"> | <img src="docs/screenshot-mobile.jpg" alt="เว็บใหม่บนมือถือ" width="260"> |
| HTML ไฟล์เดียว · รูป 109 MB | Next.js static export · ~1.7 MB |

### ลูกค้าใช้งานอย่างไร
```
ค้นหาร้าน / เปิดลิงก์จาก Facebook หรือ LINE
        │
        ▼
หน้าแรก: บริการ · 8 แบรนด์แอร์ · ผลงานจริง
        │
        ├──▶ 📞 ปุ่มโทร (ลอยอยู่มุมจอบนมือถือตลอด)
        ├──▶ 📘 ดูรุ่นและราคาแต่ละแบรนด์บน Facebook
        └──▶ 💬 LINE ของร้าน
```

### ฟีเจอร์
- **Hero แบบ Tech:** ประกายไฟบน `<canvas>` ที่ขยับหลบเมาส์ เส้นวงจรไฟฟ้า SVG ที่วิ่งเอง และพื้นตารางเคลื่อนที่
- **การ์ดนีออน:** ขอบไล่สีที่หมุนรอบ และแสงส่องตามตำแหน่งเมาส์
- **รูปโทนเดียวกันทั้งชุด:** รูปทุกใบถูกปรับเป็นโทนน้ำเงินกับม่วง แล้วกลับเป็นสีจริงเมื่อเอาเมาส์ไปชี้
- **เน้นมือถือ:** ปุ่มโทรลอยมุมจอ, แชร์ลิงก์แล้วมีรูปตัวอย่าง (Open Graph)
- **เคารพผู้ใช้:** ถ้าเครื่องตั้งให้ลดการเคลื่อนไหว (`prefers-reduced-motion`) animation จะหยุด และถ้า JavaScript โหลดไม่ได้ เนื้อหายังแสดงครบ
- **ไม่มีไลบรารี animation:** ใช้ CSS, canvas และ SVG ล้วน

### รูปภาพไปอยู่ที่ไหน
```
assets/images-original/   รูปต้นฉบับขนาดเต็ม (ไม่ขึ้นเว็บ)
        │  npm run images   (scripts/optimize-images.mjs)
        ▼
public/images/*.webp      รูปที่บีบอัดแล้ว ขึ้นเว็บ  ← อ้างถึงใน data/site.ts
```

### วิธีรัน
```bash
npm ci               # ครั้งแรก (ถ้าเปิด npm run dev อยู่ ให้หยุดก่อน)
npm run dev          # เปิด http://localhost:3000
npm run check        # lint + ตรวจ type
npm run build        # สร้างเว็บแบบ static ไว้ที่ out/
npm run images       # สร้างรูป WebP ใหม่จาก assets/images-original/
firebase deploy --only hosting   # หลัง build แล้ว (เปลี่ยนเว็บจริงทันที)
```

### อะไรอยู่ที่ไหน
| ที่อยู่ | คืออะไร |
| --- | --- |
| `data/site.ts` | เนื้อหาร้านทั้งหมด: เบอร์โทร, LINE, Facebook, บริการ, แบรนด์, ผลงาน **แก้เนื้อหาที่นี่ที่เดียว** |
| `components/` | หนึ่งไฟล์ต่อหนึ่งส่วนของหน้า และ effect ต่าง ๆ (`SparkField`, `CircuitLines`) |
| `app/globals.css` | สีของร้าน (`volt`, `orchid`, `ember`, `gold` บนพื้น `void`), การ์ดนีออน, รูปโทนเดียว |
| `assets/images-original/` | รูปต้นฉบับ (ไม่ขึ้นเว็บ) |
| `public/images/` | รูป WebP ที่ขึ้นเว็บ |
| `docs/` | รูปที่ใช้ใน README |
| `.github/` | CI, Dependabot, CODEOWNERS, template ของ PR และ issue (สองภาษา) |
| `legacy/` | เว็บเดิม เก็บไว้ดูอ้างอิง |

### สิ่งที่จะทำต่อ
- [ ] ปุ่ม LINE ที่กดได้จริง ([#2](https://github.com/Joeboontoub/kkt-service/issues/2))
- [ ] เชื่อมโดเมนของร้าน ([#3](https://github.com/Joeboontoub/kkt-service/issues/3))
- [ ] ทดสอบบนมือถือจริง Safari และ Firefox ([#4](https://github.com/Joeboontoub/kkt-service/issues/4))

### สัญญาอนุญาต
โค้ดใช้สัญญาอนุญาต [MIT](LICENSE) **ยกเว้นรูปภาพ โลโก้ ชื่อร้าน และข้อมูลของร้าน** ซึ่งเป็นของร้าน KKT งานไฟฟ้า (รายละเอียดอยู่ท้ายไฟล์ LICENSE)

ร่วมพัฒนา: อ่าน [CONTRIBUTING.md](CONTRIBUTING.md) · ความปลอดภัย: [SECURITY.md](SECURITY.md) · สำหรับ AI agent: [AGENTS.md](AGENTS.md)

---

<a id="english"></a>

## 🇬🇧 English

### Background
The shop's old site was a single HTML file with clashing colours that loaded **109 MB of photos** (some 6 MB each), so it was very slow on phones, even though most customers visit on a phone and call straight away.
This rebuild uses Next.js, **keeps the shop's original colours** (blue, magenta, orange, gold) as neon light on a dark base, and the whole site is now **about 1.7 MB**.

| Before | After |
| :---: | :---: |
| <img src="docs/before-mobile.jpg" alt="Old site on a phone" width="260"> | <img src="docs/screenshot-mobile.jpg" alt="New site on a phone" width="260"> |
| Single HTML file · 109 MB of images | Next.js static export · ~1.7 MB |

### How customers use it
```
Search for the shop / open a link from Facebook or LINE
        │
        ▼
Home page: services · 8 air-con brands · real jobs
        │
        ├──▶ 📞 Call button (always floating on phones)
        ├──▶ 📘 Models and prices for each brand on Facebook
        └──▶ 💬 The shop's LINE
```

### Features
- **Tech-style hero:** a `<canvas>` spark field that moves away from the pointer, self-drawing SVG circuit traces and a moving grid floor
- **Neon cards:** rotating gradient borders and a light that follows the pointer
- **Consistent photos:** every photo is toned blue/magenta and returns to true colour on hover
- **Mobile first:** floating call button, Open Graph image for link previews
- **Respectful:** animations stop under `prefers-reduced-motion`, and content stays visible if JavaScript fails
- **No animation library:** plain CSS, canvas and SVG

### Where images go
```
assets/images-original/   full-size originals (not deployed)
        │  npm run images   (scripts/optimize-images.mjs)
        ▼
public/images/*.webp      optimized, deployed  ← referenced from data/site.ts
```

### Run locally
```bash
npm ci               # first time (stop npm run dev first if it is running)
npm run dev          # open http://localhost:3000
npm run check        # lint + type check
npm run build        # static site in out/
npm run images       # regenerate WebP images from assets/images-original/
firebase deploy --only hosting   # after build (changes the live site)
```

### Where things live
| Path | What |
| --- | --- |
| `data/site.ts` | All shop content: phone, LINE, Facebook, services, brands, portfolio. **Edit content here only.** |
| `components/` | One file per page section, plus effects (`SparkField`, `CircuitLines`) |
| `app/globals.css` | Shop colours (`volt`, `orchid`, `ember`, `gold` on `void`), neon cards, duotone photos |
| `assets/images-original/` | Original photos (not deployed) |
| `public/images/` | Deployed WebP images |
| `docs/` | Images used in this README |
| `.github/` | CI, Dependabot, CODEOWNERS, bilingual PR and issue templates |
| `legacy/` | The old site, kept for reference |

### Roadmap
- [ ] Working LINE button ([#2](https://github.com/Joeboontoub/kkt-service/issues/2))
- [ ] Custom domain ([#3](https://github.com/Joeboontoub/kkt-service/issues/3))
- [ ] Test on real phones, Safari and Firefox ([#4](https://github.com/Joeboontoub/kkt-service/issues/4))

### License
The code is [MIT](LICENSE) licensed, **except the shop's photos, logos, name and content**, which belong to
ร้าน KKT งานไฟฟ้า (see the end of the LICENSE file).

Contributing: see [CONTRIBUTING.md](CONTRIBUTING.md) · Security: [SECURITY.md](SECURITY.md) · AI agents: [AGENTS.md](AGENTS.md)
