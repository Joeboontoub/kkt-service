# Contributing

This guide should get you from a fresh clone to a merged pull request without having to ask anyone.
If something here is unclear or out of date, fixing this file is a welcome first PR.

## 1. Set up (about 5 minutes)

You need **Node.js 24** and Git. To deploy you also need the Firebase CLI and access to the `kkt-service` project.

```bash
git clone https://github.com/Joeboontoub/kkt-service.git
cd kkt-service
npm ci
npm run dev        # open http://localhost:3000
```

## 2. How the project is organised

```
app/
  layout.tsx        <html>, fonts (Prompt + JetBrains Mono), metadata, the data-js script
  page.tsx          puts the sections in order
  globals.css       theme colours, neon cards, duotone photos, scroll-reveal, animations
  icon.png          favicon (generated from the shop logo)
components/         one file per section: Header, Hero, Brands, Services, Works, Contact, FloatingCall
                    effects: SparkField (canvas), CircuitLines (SVG), PointerLight, Reveal
data/
  site.ts           ALL shop content: phone, LINE, Facebook, services, brands, portfolio
scripts/
  optimize-images.mjs   turns originals into WebP for public/images/
assets/images-original/ full-size source photos (not deployed)
public/images/      optimized images (deployed)
legacy/             the previous hand-written HTML site, reference only
firebase.json       hosting: serves out/, cache headers
```

**Most changes are content changes, and those only touch `data/site.ts`.** For example, to add a brand, append
an object to `brands` and add its image (see below).

### Adding or replacing an image

1. Put the original in `assets/images-original/`.
2. Add a line to the `jobs` list in `scripts/optimize-images.mjs` (source file, output name, max width).
3. Run `npm run images` and reference `/images/<name>.webp` in `data/site.ts`.

## 3. Design decisions (please keep them, or discuss first)

| Decision                                                  | Why                                                                                                    |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Static export (`output: "export"`), no server             | Firebase Hosting serves plain files: free, fast, nothing to maintain.                                  |
| Images go through `scripts/optimize-images.mjs`           | The old site loaded 109 MB of photos; the whole site is now ~1.7 MB, which matters on mobile data.     |
| Shop's original colours used as neon on a dark base       | The owner chose this design (out of three) because it keeps their colours. Other designs are kept on `design/1-showroom` and `design/2-light-editorial`. |
| Photos toned blue/magenta (`.duotone`), true colour on hover | Makes photos from different sources look like one set.                                              |
| No letter-spacing on Thai text                            | It detaches Thai vowel and tone marks from their consonants.                                            |
| Animations respect reduced motion; reveal needs `html[data-js]` | Visitors who turn motion off are respected, and content stays visible if JavaScript fails.        |
| Content in one file (`data/site.ts`)                      | Text, links and photos can be updated without touching layout code.                                    |
| Effects without an animation library                      | Keeps the bundle small; CSS, canvas and SVG are enough for this page.                                  |

## 4. Making a change

1. **Pick or open an issue** so others know you are on it.
2. **Create a branch** from an up-to-date `main`:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # or fix/…, docs/…, chore/…
   ```
3. **Make the change.** Keep it to one topic; small PRs get reviewed faster.
4. **Check locally.** There are no automated tests yet, so these are the checks:
   ```bash
   npm run check      # lint + type check
   npm run build      # must succeed
   ```
   For UI changes, look at the page at phone width (390px) and desktop width (1440px), and with reduced motion on.
5. **Commit** with an imperative subject under ~72 characters (`Add LINE button`, not `update`).
   Use the body to explain _why_.
6. **Push and open a pull request.** The template asks for what, why, how you tested, and screenshots for UI
   changes. Write `Closes #<issue>` so the issue closes when the PR merges.

> Windows: stop `npm run dev` before running `npm ci` or deleting `node_modules`. The dev server locks a Next.js
> file, so `npm ci` fails half-way and leaves `node_modules` broken.

## 5. Review and release

- `main` changes only through pull requests. Read the whole diff before merging, including code written by AI.
- For visual changes, attach screenshots so reviewers can see the result without running it.
- **Deploying is a separate, manual step** that changes the live site, done by the maintainer after merging:
  ```bash
  git switch main && git pull
  npm ci
  npm run check && npm run build
  firebase deploy --only hosting
  ```
- To undo a bad release: Firebase Console → Hosting → Release history → Rollback.

## 6. Never commit

`.env*` files, service-account JSON, API keys or tokens. This repository is public; a leaked key has to be rotated.
