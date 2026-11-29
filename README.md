# infyLink

A free, open-source **link-in-bio + project portfolio** page. One static page, no build step, no framework, no tracking — hosted free on GitHub Pages.

This is [Yang Kai's](https://github.com/zhshimul815) own bio link: his projects, his open source tools, and his only two socials (GitHub & X) in one place.

![Design: profile photo, name, two social icons, big orange link buttons — based on a clean mobile-first layout](assets/avatar.jpg)

## Use it for yourself (free)

1. **Fork** this repo (or click *Use this template*).
2. Edit **`config.js`** — that's the only file you need to touch:
   - your name, tagline, location
   - your socials (round icon buttons)
   - your link sections and buttons (projects, open source, anything)
   - the footer link
3. Replace **`assets/avatar.jpg`** with your own photo (square works best).
4. Turn on **GitHub Pages**: Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
5. Your page is live at `https://<your-username>.github.io/infylink/`

## What's inside

| File | What it does |
|---|---|
| `index.html` | The whole page — layout, orange-button design, smooth animations |
| `config.js` | All your content: name, socials, links, footer. Edit only this. |
| `assets/avatar.jpg` | Profile photo |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Features

- Mobile-first design based on a classic link-in-bio layout (photo → name → socials → big buttons)
- Smooth entrance animations, hover lift + shine sweep on buttons, animated avatar ring
- Respects `prefers-reduced-motion`
- "Coming soon" state for projects that aren't live yet (just leave `url` empty in `config.js`)
- Zero dependencies, zero build, ~15 KB total

## License

MIT — use it, fork it, ship your own.
