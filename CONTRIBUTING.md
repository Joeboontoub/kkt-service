<h1 align="center">🤝 วิธีร่วมพัฒนา <sub>(Contributing)</sub></h1>

<p align="center">
  คู่มือนี้พาตั้งแต่ clone โปรเจกต์จนถึง merge pull request ได้โดยไม่ต้องถามใคร<br>
  <i>This guide takes you from a fresh clone to a merged pull request without having to ask anyone.</i>
</p>

<p align="center">
  <a href="README.md"><b>← README</b></a>
  &nbsp;·&nbsp;
  <a href="AGENTS.md"><b>🤖 AGENTS.md</b></a>
  &nbsp;·&nbsp;
  <a href="#english">English ↓</a>
</p>

> ⚠️ ไฟล์นี้มีสองภาษาในไฟล์เดียว **แก้ส่วนภาษาไทยต้องแก้ส่วนภาษาอังกฤษใน commit เดียวกันเสมอ** (และกลับกัน)
> This file is bilingual. **Change the Thai and English sections together, in the same commit.**

---

## 🇹🇭 ภาษาไทย

ถ้าส่วนไหนอ่านไม่เข้าใจหรือไม่ตรงกับปัจจุบัน การแก้ไฟล์นี้เป็น PR แรกที่ดีมากครับ

### 1. ติดตั้ง (ประมาณ 5 นาที)

ต้องมี **Node.js 24** และ Git ถ้าจะ deploy ต้องมี Firebase CLI และสิทธิ์เข้าโปรเจกต์ `kkt-service`

```bash
git clone https://github.com/Joeboontoub/kkt-service.git
cd kkt-service
npm ci
npm run dev        # เปิด http://localhost:3000
```

### 2. โครงสร้างโปรเจกต์

```
app/
  layout.tsx        <html>, ฟอนต์ (Prompt + JetBrains Mono), metadata, สคริปต์ตั้ง data-js
  page.tsx          เรียงส่วนต่าง ๆ ของหน้า
  globals.css       สีของร้าน, การ์ดนีออน, รูปโทนเดียว, scroll-reveal, animation
  icon.png          ไอคอนแท็บ (สร้างจากโลโก้ร้าน)
components/         หนึ่งไฟล์ต่อหนึ่งส่วน: Header, Hero, Brands, Services, Works, Contact, FloatingCall
                    effect: SparkField (canvas), CircuitLines (SVG), PointerLight, Reveal
data/
  site.ts           เนื้อหาร้านทั้งหมด: เบอร์โทร, LINE, Facebook, บริการ, แบรนด์, ผลงาน
scripts/
  optimize-images.mjs   แปลงรูปต้นฉบับเป็น WebP ไปไว้ที่ public/images/
assets/images-original/ รูปต้นฉบับขนาดเต็ม (ไม่ขึ้นเว็บ)
public/images/      รูปที่บีบอัดแล้ว (ขึ้นเว็บ)
docs/               รูปที่ใช้ใน README
legacy/             เว็บเดิม เก็บไว้ดูอ้างอิงเท่านั้น
firebase.json       ตั้งค่า hosting: เสิร์ฟ out/, cache header
```

**งานส่วนใหญ่เป็นการแก้เนื้อหา ซึ่งแก้แค่ `data/site.ts`** เช่น จะเพิ่มแบรนด์ ให้เพิ่ม object ใน `brands` แล้วเพิ่มรูปตามขั้นตอนด้านล่าง

#### เพิ่มหรือเปลี่ยนรูป
1. วางรูปต้นฉบับใน `assets/images-original/`
2. เพิ่มบรรทัดในรายการ `jobs` ของ `scripts/optimize-images.mjs` (ไฟล์ต้นฉบับ, ชื่อไฟล์ผลลัพธ์, ความกว้างสูงสุด)
3. รัน `npm run images` แล้วอ้างถึง `/images/<ชื่อ>.webp` ใน `data/site.ts`

### 3. การตัดสินใจด้านดีไซน์ (กรุณาคงไว้ หรือคุยกันก่อนเปลี่ยน)

| การตัดสินใจ | เหตุผล |
| --- | --- |
| Static export (`output: "export"`) ไม่มี server | Firebase Hosting เสิร์ฟแค่ไฟล์ธรรมดา: ฟรี เร็ว ไม่ต้องดูแล server |
| รูปต้องผ่าน `scripts/optimize-images.mjs` | เว็บเดิมโหลดรูป 109 MB ตอนนี้ทั้งเว็บเหลือ ~1.7 MB ซึ่งสำคัญมากกับเน็ตมือถือ |
| ใช้สีเดิมของร้านเป็นแสงนีออนบนพื้นมืด | เจ้าของร้านเลือกแบบนี้จาก 3 แบบ เพราะยังเป็นสีของร้าน (อีกสองแบบเก็บไว้ที่ `design/1-showroom` และ `design/2-light-editorial`) |
| รูปปรับเป็นโทนน้ำเงิน/ม่วง (`.duotone`) และกลับเป็นสีจริงเมื่อชี้เมาส์ | ทำให้รูปจากหลายแหล่งดูเป็นชุดเดียวกัน |
| ห้ามใส่ระยะห่างตัวอักษร (`tracking-*`) กับข้อความไทย | ทำให้สระและวรรณยุกต์หลุดจากพยัญชนะ ("ร้ า น") |
| animation รองรับ reduce motion และ reveal ทำงานเฉพาะเมื่อมี `html[data-js]` | เคารพผู้ใช้ที่ปิดการเคลื่อนไหว และเนื้อหายังแสดงได้ถ้า JavaScript ล้มเหลว |
| เนื้อหาอยู่ไฟล์เดียว (`data/site.ts`) | แก้ข้อความ ลิงก์ และรูปได้โดยไม่ต้องแตะโค้ด layout |
| ไม่ใช้ไลบรารี animation | ไฟล์เว็บเล็ก CSS, canvas และ SVG เพียงพอสำหรับหน้านี้ |
| ทุกอย่างบน GitHub มีสองภาษา (ไทยก่อน แล้วอังกฤษ) และเอกสารใช้ไฟล์เดียวมีสองภาษา | ให้คนที่ไม่เก่งภาษาอังกฤษตามงานได้ทุกขั้น และถ้าแยกไฟล์ ฉบับแปลจะค่อย ๆ ไม่ตรงกัน (เกิดกับ README ภาษาไทยของ supabase และ hayabusa เลิกทำฉบับแปลไปแล้ว) |

### 4. ขั้นตอนการแก้ไข

1. **เลือกหรือเปิด issue** เพื่อให้คนอื่นรู้ว่ามีคนทำเรื่องนี้อยู่
2. **สร้าง branch** จาก `main` ล่าสุด:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # หรือ fix/…, docs/…, chore/…
   ```
3. **แก้งาน** ให้มีเรื่องเดียวต่อ PR เพราะ PR เล็กรีวิวได้เร็วกว่า
4. **ตรวจในเครื่อง** ตอนนี้ยังไม่มีเทสต์อัตโนมัติ จึงใช้คำสั่งเหล่านี้ (CI จะรันซ้ำให้ทุก PR):
   ```bash
   npm run check      # lint + ตรวจ type + ตรวจว่าเอกสารมีครบสองภาษา
   npm run build      # ต้องผ่าน
   ```
   ถ้าแก้ UI ให้เปิดดูที่ความกว้างมือถือ (390px) และเดสก์ท็อป (1440px) และลองเปิดโหมดลดการเคลื่อนไหวด้วย
5. **Commit** บรรทัดแรกใช้รูปแบบ `English / ไทย` ขึ้นต้นด้วยคำกริยา รวมไม่เกิน ~72 ตัวอักษร เช่น `Add LINE button / เพิ่มปุ่ม LINE` (ไม่ใช่ `update`) ถ้ายาวเกิน ให้บรรทัดแรกเป็นอังกฤษ แล้วใส่ภาษาไทยเป็นบรรทัดแรกของเนื้อหา เนื้อหาอธิบายว่า*ทำไม* เป็นภาษาไทยก่อนแล้วตามด้วยอังกฤษ
6. **Push แล้วเปิด pull request** ตั้งชื่อ PR แบบเดียวกับ commit เพราะ PR จะถูก squash และชื่อ PR จะกลายเป็น commit บน `main` template จะถามว่าเปลี่ยนอะไร ทำไม ทดสอบอย่างไร ให้เขียนภาษาไทยก่อน แล้วตามด้วยอังกฤษใต้เส้น `---` และแนบ screenshot ถ้าแก้ UI ใส่ `Closes #<เลข issue>` เพื่อให้ issue ปิดเองเมื่อ merge
7. **เอกสารสองภาษา** ถ้าแก้ README, CONTRIBUTING หรือ SECURITY ต้องแก้ทั้งสองภาษาใน commit เดียวกัน ถ้าจำนวนหัวข้อสองภาษาไม่เท่ากัน `npm run check` จะไม่ผ่าน

> **Windows:** หยุด `npm run dev` ก่อนรัน `npm ci` หรือลบ `node_modules` เพราะ dev server ล็อกไฟล์ของ Next.js ไว้ ทำให้ `npm ci` ล้มกลางทางและ `node_modules` เสียหาย

### 5. รีวิวและปล่อยขึ้นเว็บ

- `main` เปลี่ยนได้ผ่าน pull request เท่านั้น อ่าน diff ให้ครบก่อน merge รวมถึงโค้ดที่ AI เขียน
- ถ้าแก้หน้าตา ให้แนบ screenshot เพื่อให้คนรีวิวเห็นผลโดยไม่ต้องรันเอง
- **GitHub บังคับกฎเหล่านี้ด้วย ruleset** ไม่ได้มีแค่ในเอกสาร:

  | ตั้งค่า | ทำไม |
  | --- | --- |
  | `main`: ต้องผ่าน PR และ CI (`check-build`) ห้าม force push ห้ามลบ ใช้กับผู้ดูแลด้วย | โค้ดที่ lint หรือ build ไม่ผ่านจะเข้า `main` ไม่ได้ ไม่ว่าใครเป็นคนทำ |
  | จำนวนคน approve ที่ต้องมี: **0** | ตอนนี้มีผู้ดูแลคนเดียว และ GitHub ไม่ให้ approve PR ของตัวเอง ถ้าตั้งเป็น 1 จะ merge ไม่ได้เลย **เมื่อมีคนเข้าทีมเพิ่ม ให้เปลี่ยนเป็น 1** และเปิด "Require review from Code Owners" |
  | `design/*`: ห้ามลบ ห้าม force push | เป็นดีไซน์อีกสองแบบที่เจ้าของร้านอาจกลับมาเลือก |
  | merge ได้แบบ squash อย่างเดียว และลบ branch อัตโนมัติหลัง merge | `main` มีหนึ่ง commit ต่อหนึ่งเรื่อง อ่านประวัติได้ง่าย |
  | Dependabot, secret scanning และ push protection | ดู [SECURITY.md](SECURITY.md) |
- **การ deploy เป็นขั้นตอนแยก ทำด้วยมือ และเปลี่ยนเว็บจริงทันที** ผู้ดูแลทำหลัง merge แล้ว:
  ```bash
  git switch main && git pull
  npm ci
  npm run check && npm run build
  firebase deploy --only hosting
  ```
- ถ้าปล่อยแล้วมีปัญหา: Firebase Console → Hosting → Release history → Rollback

### 6. ห้าม commit

ไฟล์ `.env*`, service-account JSON, API key หรือ token เพราะ repo นี้เป็น public ถ้า key หลุดต้องเปลี่ยนใหม่ทันที

---

<a id="english"></a>

## 🇬🇧 English

If something here is unclear or out of date, fixing this file is a welcome first PR.

### 1. Set up (about 5 minutes)

You need **Node.js 24** and Git. To deploy you also need the Firebase CLI and access to the `kkt-service` project.

```bash
git clone https://github.com/Joeboontoub/kkt-service.git
cd kkt-service
npm ci
npm run dev        # open http://localhost:3000
```

### 2. How the project is organised

```
app/
  layout.tsx        <html>, fonts (Prompt + JetBrains Mono), metadata, the data-js script
  page.tsx          puts the sections in order
  globals.css       shop colours, neon cards, duotone photos, scroll-reveal, animations
  icon.png          favicon (generated from the shop logo)
components/         one file per section: Header, Hero, Brands, Services, Works, Contact, FloatingCall
                    effects: SparkField (canvas), CircuitLines (SVG), PointerLight, Reveal
data/
  site.ts           ALL shop content: phone, LINE, Facebook, services, brands, portfolio
scripts/
  optimize-images.mjs   turns originals into WebP for public/images/
assets/images-original/ full-size source photos (not deployed)
public/images/      optimized images (deployed)
docs/               images used in the README
legacy/             the previous hand-written HTML site, reference only
firebase.json       hosting: serves out/, cache headers
```

**Most changes are content changes, and those only touch `data/site.ts`.** For example, to add a brand, append
an object to `brands` and add its image (see below).

#### Adding or replacing an image
1. Put the original in `assets/images-original/`.
2. Add a line to the `jobs` list in `scripts/optimize-images.mjs` (source file, output name, max width).
3. Run `npm run images` and reference `/images/<name>.webp` in `data/site.ts`.

### 3. Design decisions (please keep them, or discuss first)

| Decision | Why |
| --- | --- |
| Static export (`output: "export"`), no server | Firebase Hosting serves plain files: free, fast, nothing to maintain. |
| Images go through `scripts/optimize-images.mjs` | The old site loaded 109 MB of photos; the whole site is now ~1.7 MB, which matters on mobile data. |
| Shop's original colours used as neon on a dark base | The owner chose this design (out of three) because it keeps their colours. The others are kept on `design/1-showroom` and `design/2-light-editorial`. |
| Photos toned blue/magenta (`.duotone`), true colour on hover | Makes photos from different sources look like one set. |
| No letter-spacing (`tracking-*`) on Thai text | It detaches Thai vowel and tone marks from their consonants. |
| Animations respect reduced motion; reveal needs `html[data-js]` | Visitors who turn motion off are respected, and content stays visible if JavaScript fails. |
| Content in one file (`data/site.ts`) | Text, links and photos can be updated without touching layout code. |
| No animation library | Keeps the bundle small; CSS, canvas and SVG are enough for this page. |
| Everything on GitHub is bilingual (Thai first, then English); docs are one bilingual file | Teammates who are not strong in English can follow every step, and separate translated files drift (supabase's Thai README is out of date; hayabusa dropped its translation). |

### 4. Making a change

1. **Pick or open an issue** so others know you are on it.
2. **Create a branch** from an up-to-date `main`:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # or fix/…, docs/…, chore/…
   ```
3. **Make the change.** Keep it to one topic; small PRs get reviewed faster.
4. **Check locally.** There are no automated tests yet, so these are the checks (CI runs them again on every PR):
   ```bash
   npm run check      # lint + type check + bilingual docs check
   npm run build      # must succeed
   ```
   For UI changes, look at the page at phone width (390px) and desktop width (1440px), and with reduced motion on.
5. **Commit** with an `English / ไทย` subject, imperative, under ~72 characters in total, e.g.
   `Add LINE button / เพิ่มปุ่ม LINE` (not `update`). If both do not fit, use an English subject and put the Thai as
   the first body line. Use the body to explain _why_, in Thai and then English.
6. **Push and open a pull request.** Title it like a commit: PRs are squash-merged, so the title becomes the commit
   on `main`. The template asks for what, why and how you tested; write Thai first, then English below the `---`
   line, and attach screenshots for UI changes. Write `Closes #<issue>` so the issue closes when the PR merges.
7. **Bilingual docs.** When you change README, CONTRIBUTING or SECURITY, change both languages in the same commit.
   `npm run check` fails if the two languages do not have the same headings.

> **Windows:** stop `npm run dev` before running `npm ci` or deleting `node_modules`. The dev server locks a Next.js
> file, so `npm ci` fails half-way and leaves `node_modules` broken.

### 5. Review and release

- `main` changes only through pull requests. Read the whole diff before merging, including code written by AI.
- For visual changes, attach screenshots so reviewers can see the result without running it.
- **GitHub enforces these rules with rulesets**, not only this document:

  | Setting | Why |
  | --- | --- |
  | `main`: pull request and passing CI (`check-build`) required; no force push or deletion; applies to the maintainer too | Code that fails lint or build cannot reach `main`, whoever wrote it. |
  | Required approvals: **0** | There is one maintainer, and GitHub does not let you approve your own PR, so 1 would block every merge. **When a teammate joins, raise it to 1** and turn on "Require review from Code Owners". |
  | `design/*`: no deletion or force push | The two alternative designs the owner may come back to. |
  | Squash merge only; branches deleted after merge | One commit per topic on `main`, so the history is easy to read. |
  | Dependabot, secret scanning and push protection | See [SECURITY.md](SECURITY.md). |
- **Deploying is a separate, manual step** that changes the live site, done by the maintainer after merging:
  ```bash
  git switch main && git pull
  npm ci
  npm run check && npm run build
  firebase deploy --only hosting
  ```
- To undo a bad release: Firebase Console → Hosting → Release history → Rollback.

### 6. Never commit

`.env*` files, service-account JSON, API keys or tokens. This repository is public; a leaked key has to be rotated.
