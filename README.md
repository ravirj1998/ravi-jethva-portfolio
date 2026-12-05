# Ravi Jethva — Portfolio

React + TypeScript + Tailwind CSS (Vite). No other runtime dependencies.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in /dist (static — host anywhere)
```

Deploy `/dist` to Vercel, Netlify, GitHub Pages or any static host. Paths are relative, so sub-folders work too.

## Editing content — one file

Everything (text, projects, screenshots, videos, contact links, skills, experience) is in
**`src/data/portfolio.ts`**. Empty strings (`''`) show as clearly labelled placeholders.

### Add screenshots
1. Put images in `public/images/<game>/` — e.g. `public/images/christmas-blast/screenshot-01.jpg`
2. In `portfolio.ts`, set that screenshot's `src: 'images/christmas-blast/screenshot-01.jpg'`
   (set `orientation: 'landscape'` for 16:9 shots). Images are shown uncropped (`object-contain`).

### Add videos
- Local MP4: put it in `public/videos/gameplay|animation|vfx/` and set `src: 'videos/gameplay/christmas-blast-gameplay.mp4'`.
- YouTube / Vimeo: paste the normal link as `src` — it becomes an embedded player automatically.
- Optional `poster` image for the thumbnail. Keep MP4s H.264, ~1080p, under ~20 MB for fast loading.

### Covers, photo, contact
- `cover: 'images/christmas-blast/icon.png'` for each project (app icon, square).
- `profile.photo: 'images/profile/ravi-jethva.jpg'`
- `contact.email`, `contact.linkedin`, `contact.resume` (put the PDF in `public/resume/`).
- `socials` array for footer links.
- **`contributions`** per project — intentionally empty; add only what you actually did.

## Folder structure
```
public/
  images/christmas-blast  mansion-mystery  american-cooking-star  profile
  videos/gameplay  animation  vfx
  resume/
src/
  data/portfolio.ts      ← all content
  components/            Header, Hero, Projects, Sections (About, Showreel, Gallery, Skills, Experience, Contact, Footer), media (lightbox + video player), ui
  lib/                   media helpers, scroll reveal
```
