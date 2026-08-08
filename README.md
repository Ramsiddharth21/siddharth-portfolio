# Poosarla Ram Siddharth — Portfolio

A premium, dark, developer-focused portfolio built with React, Vite, Tailwind CSS,
Framer Motion, and Lenis smooth scroll.

## Design direction

- **Palette:** near-black base (`#08090B`) with a cool violet → cyan signature
  gradient (`#7C6CFF → #45D8FF`), not the generic warm-cream or acid-green defaults.
- **Type:** Space Grotesk (display) + Inter (body) + JetBrains Mono (eyebrows,
  code-style labels, terminal cursor) — a pairing that reads as "developer product,"
  not a generic SaaS template.
- **Signature element:** a terminal/CLI motif used sparingly — the blinking
  caret after the typewriter name, the `>` prompt before the rotating role,
  and the `// section` eyebrows — tying the whole site back to "this person
  writes code" without leaning on numbered-step clichés.

## 1. Install dependencies

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

## 3. Add your real content

This is the only step that matters — right now every section is wired up but
uses placeholder data so you can see the real layout immediately.

| What | Where |
|---|---|
| Your name / rotating roles | `src/components/Hero.jsx` (top of file) |
| Profile photos | `public/images/profile.jpg`, `public/images/profile-about.jpg` |
| Resume PDF | `public/resume.pdf` |
| Projects (video, links, copy) | `src/data/projects.js` |
| Project demo videos | `public/videos/*.mp4` (keep each under ~5–8MB, muted, looped, ~10–20s) |
| Skills | `src/data/skills.js` |
| Timeline / journey | `src/data/timeline.js` |
| About bio, experience, education | `src/components/About.jsx` |
| Contact links + form endpoint | `src/components/Contact.jsx` (wire `handleSubmit` to Formspree/Resend/your API) |
| SEO meta, OG image, structured data | `index.html` + `public/og-image.jpg` |
| Favicon | `public/favicon.svg` |

## 4. Project videos — recommended workflow

Videos autoplay muted/looped **only while their card is in view** (see
`ProjectCard.jsx`, which uses an `IntersectionObserver` to play/pause). To keep
Lighthouse scores high:

- Compress with `ffmpeg -i in.mov -vcodec h264 -crf 28 -an out.mp4`
- Keep clips short (10–20s) and silent (`-an` strips audio — they're muted anyway)
- Provide a `cover` poster image per project so the layout doesn't shift before the video loads

## 5. Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

## Notes on what was intentionally left out

- No GitHub activity/contribution dashboard, per request — the Skills and
  Timeline sections cover technical breadth and progression instead.
- No React Router — this is a single-page site with smooth-scroll anchor
  navigation, matching how Navbar highlighting/hide-on-scroll is implemented.
  If you later add case-study routes or a blog, `react-router-dom` is already
  in `package.json`.

## Accessibility & performance already handled

- Visible keyboard focus states (`index.css`)
- `prefers-reduced-motion` respected globally (Lenis skips init, CSS animations collapse)
- Custom cursor auto-disables on touch devices
- Below-the-fold sections are code-split (`React.lazy`) so the hero paints first
- Videos use `preload="none"` and only `play()` when scrolled into view
