# New Kalangan Trophies: website demo

A demo website for **New Kalangan Trophies**, a trophy, medal and memento shop in Nigdi, PCMC, Pune.

The repository holds **three versions of the landing page**. Each one is a different design proposal for the client, so they can compare them side by side and pick one. All three use the same real business details: address, phones, opening hours and Google rating.

> **Demo content.** Product prices, kit prices and a few service details (delivery areas, turnaround time) are placeholders until the client confirms them. They are marked with `TODO` comments in the code. Search for `TODO` before going live.

---

## Landing page versions

| Version | URL | Design | What it shows |
| --- | --- | --- | --- |
| **Version 1** | [`/v1`](http://localhost:5173/v1) | **Noir & Gold**: dark and luxurious | Classic multi-section landing page with the shared navbar and footer, plus inner pages (products, occasions, gallery, quote, FAQ, contact). |
| **Version 2** | [`/v2`](http://localhost:5173/v2) | **White & Gold Daylight**: bright and clean | Product tabs with a zoom lens, occasion kits, a step-by-step process, reviews, an FAQ finder and a call to action that etches your name on a crystal award. |
| **Version 3** | [`/v3`](http://localhost:5173/v3) | **Porcelain & Brass**: editorial, scroll-driven | Rich scroll animations: a turntable hero, your name cast in 3D gold, a catalogue book whose pages turn, tear-off occasion tickets, a brass plate engraved step by step, a review deck, a shop front with a rolling shutter, flip-tag FAQs and an "award night" finale. |

- `/` redirects to `/v1` for now. Change `HOME_PATH` in `src/components/common/constants/navigation.js` once the client picks a version.
- Version 1's inner pages: `/about`, `/products`, `/occasions`, `/our-work`, `/get-a-quote`, `/faq`, `/contact`.
- The links above work when the dev server is running locally. After deployment, use your live domain with the same paths, e.g. `https://your-site.vercel.app/v3`.

---

## Tech stack

| Library | Version | Used for |
| --- | --- | --- |
| [React](https://react.dev) | 19 | UI |
| [Vite](https://vite.dev) | 8 | Dev server and production build |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling, via `@tailwindcss/vite`. Each version has its own colour tokens in `src/index.css`. |
| [React Router](https://reactrouter.com) | 7 | Routes (`/v1`, `/v2`, `/v3` and the inner pages) |
| [Motion](https://motion.dev) (`motion/react`) | 14 | Animations and scroll effects |
| [Three.js](https://threejs.org) + [React Three Fiber](https://r3f.docs.pmnd.rs) + [Drei](https://drei.docs.pmnd.rs) | 0.187 / 9 / 10 | 3D scenes in Version 3 (gold letters, catalogue book) |
| [React Icons](https://react-icons.github.io/react-icons) | 5 | Icons |
| [Fontsource](https://fontsource.org) | 5 | Self-hosted fonts (Instrument Serif, Plus Jakarta Sans, Mukta, Fraunces, Inter, Manrope, Bricolage Grotesque, Tiro Devanagari Marathi) |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | 1 | Linting |

There is no backend and no admin panel. Orders and questions go to the shop on **WhatsApp** through pre-filled `wa.me` links.

---

## Getting started

### 1. Requirements

- **Node.js 20.19 or newer** (or 22.12+). Vite 8 does not run on older versions. Check with:
  ```bash
  node -v
  ```
- **npm**, which comes with Node.
- **Git**, to clone the repository.

### 2. Install and run

```bash
git clone https://github.com/rutujanirmal-work/kalangantrophies.git
cd kalangantrophies
npm install
npm run dev
```

Open **http://localhost:5173/v1**, **/v2** or **/v3** in your browser.

### 3. Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload on port 5173 |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the `dist/` build locally, to check it before deploying |
| `npm run lint` | Runs Oxlint on the code |

---

## Project structure

```
src/
├── main.jsx, App.jsx          App entry
├── index.css                  Tailwind + theme tokens for each version
├── routes/AppRoutes.jsx       Every route of the site
├── assets/<page>/             Images for each page (landing-v1, landing-v2, landing-v3, …)
└── components/
    ├── common/                Shared across versions
    │   ├── constants/         siteInfo.js (real business details), socialLinks.js, …
    │   ├── components/        Navbar, Footer, Layout, Button, …
    │   ├── animations/        Reusable animation components
    │   ├── hooks/             Shared hooks
    │   └── utils/             businessHours.js (live open/closed status)
    ├── LandingV1/             Version 1
    ├── LandingV2/             Version 2
    ├── LandingV3/             Version 3
    │   ├── LandingV3.jsx      Puts the sections together, in order
    │   ├── components/        One file per section or part of a section
    │   ├── constants/         All text and data for the sections
    │   └── hooks/             Hooks used only by this version
    └── <Name>Page/            Inner pages (About, Products, FAQ, …)
```

**Where to change things:**

- **Shop details** (name, phones, address, hours, Google rating): `src/components/common/constants/siteInfo.js`. Every version reads from here.
- **Text on a section:** that version's `constants/` folder. Text is kept out of the components.
- **Social links:** `src/components/common/constants/socialLinks.js`.

---

## Deploying (Vercel, free plan)

1. Push the code to GitHub.
2. On [vercel.com](https://vercel.com), sign in with GitHub. Choose **Add New → Project**, then import this repository.
3. Vercel detects **Vite**. Keep the defaults: build command `npm run build`, output directory `dist`. Click **Deploy**.
4. **Routes on refresh:** this is a single-page app, so the `vercel.json` in the project root sends every path to `index.html`. Without it, opening `/v3` directly or refreshing it gives a 404. It is already in the repo:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

Every push to `main` then redeploys the site automatically.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm run dev` fails with a syntax error or "Vite requires Node.js version…" | Your Node is too old. Install Node **22 LTS** from [nodejs.org](https://nodejs.org), or switch with `nvm`, then run `npm install` again. |
| `npm install` fails or the app shows odd module errors | Delete `node_modules` and run `npm ci`. That does a clean install from `package-lock.json`. |
| Windows PowerShell: *"running scripts is disabled on this system"* | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use Command Prompt or Git Bash instead. |
| Port 5173 is already in use | Vite picks the next free port (5174, …) and prints it. Or run `npm run dev -- --port 3000`. |
| The project is inside OneDrive or Dropbox and installs or hot reload are slow or flaky | Move the folder outside the synced folder, e.g. `C:\projects\kalangantrophies`. |
| The 3D parts of Version 3 are blank | The browser needs WebGL. Turn on hardware acceleration in the browser settings and update the graphics drivers. The rest of the page still works. |
| A page gives 404 after deploying (refresh or direct link) | Make sure `vercel.json` (with the rewrite shown above) is in the project root. |
| Images or fonts are missing after `npm run build` | Import images from `src/assets/…` in the code (don't write the path as a string), so Vite bundles them. |

---

## Best practices followed in this project

- **One folder per page or version**, each with `components/`, `constants/` and `hooks/`. The versions don't depend on each other, so one can be removed without touching the others.
- **Text and data live in `constants/`**, not inside JSX. Copy changes never touch layout code.
- **One source of truth for business details** (`siteInfo.js`). No phone number or address is typed twice.
- **Only confirmed facts on the site.** Anything not yet confirmed by the client is marked `TODO`.
- **Performance:**
  - Version 3 is lazy-loaded, so `/v1` and `/v2` don't download Three.js.
  - Images are WebP.
  - Fonts are self-hosted.
  - Scroll animations use motion values instead of React state, so the page doesn't re-render on every scroll frame.
- **Accessibility:**
  - Sections have real headings and labels.
  - Decorative illustrations are hidden from screen readers.
  - Buttons are real `<button>`s and links are real `<a>`s.
  - Most animations follow the **"reduce motion"** setting.
- **Responsive:** every section is checked on phone, tablet and desktop.
- **Before every push:** run `npm run lint` and `npm run build`. Both should pass with no errors.
- **Never commit secrets** (`.env` files, keys). `node_modules` and `dist` are already in `.gitignore`.
