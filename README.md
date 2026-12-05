# Mohammad Mahdi Hosseini - Portfolio

A static, bilingual (English / Persian, RTL), responsive portfolio. Plain HTML, CSS and JavaScript: no build step, no dependencies. Open `index.html` or upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages...).

## What is in the page
- Sidebar with contact info, **Download CV** and **Contact me** buttons, theme switch (sun/moon) and language switch (EN / فا).
- Tabs: About (intro, stats, services, skills, certificates), Resume, Portfolio (filters + details popup), Contact (copy email, form, map). Blog is hidden (see below).
- Background: soft glow, dot grid and a light **AI neural-network animation** (`js/network.js`). It pauses in background tabs and shows one still frame if the visitor prefers reduced motion.
- Mobile: floating pill navigation dock; the active tab expands to show its label.

## Where to edit
| What | Where |
|---|---|
| English texts, projects, skills, links | `index.html` |
| Persian texts | the `FA` object at the top of `js/main.js` (same keys as the `data-i18n` attributes) |
| Email, map place, time zone, form key | `CONFIG` at the top of `js/main.js` |
| Colors (dark + light) | the tokens at the top of `css/style.css` (`:root` and `[data-theme="light"]`) |
| Default theme | `data-theme="dark"` (or `"light"`) on the `<html>` tag. The visitor's choice is remembered. |
| Background animation | `SETTINGS` at the top of `js/network.js` (nodes, speed, link distance) |
| Photo | replace `assets/images/avatar.svg` (or point the `<img>` to a `.jpg`/`.webp`) |
| CV | two files in `assets/cv/`: `mohammad-mahdi-hosseini-cv.pdf` (English) and `mohammad-mahdi-hosseini-cv-fa.pdf` (Persian). The Download CV buttons (`data-cv`) pick the file that matches the current language; change the paths in `CONFIG.cv` in `js/main.js` |
| Project pictures | `assets/images/projects/` (4:3 images look best) |

### Add a project
Copy one `<li class="project-item">` in the Portfolio section, change the image, `data-category` (`apps`, `ai` or `web`), title, description and tags. Add the matching `pN.t` / `pN.d` keys to `FA`. To show an "Open project" button in the popup, add `data-link="https://..."` to the `<a class="project-card">`.

### Enable the Blog
The Blog is commented out in `index.html` in **two places**: the tab in the navbar and the `<article data-page="blog">` page. In each place, delete the line that starts with `<!-- ===== BLOG ...` and the matching `===== END BLOG ... -->` line. Nothing else is needed.

### Contact form
Without a key the form opens the visitor's email app. For real sending, create a free key at https://web3forms.com and paste it into `CONFIG.web3formsKey`.

## Placeholders to check
Data was taken from mmahdihosseini.github.io. These are **not** from that site, so please correct them: job and degree dates, the project descriptions and tech tags, the project cover pictures (generated illustrations), the avatar, and the numbers in the stats row.
