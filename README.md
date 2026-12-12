# Yashwan Goddeti, portfolio

Single-page portfolio: cut-out sticker collage + crayon paper, coloured from my Blender hero render.
Plain HTML, CSS and JS. No build step.

## Run it locally
```
python -m http.server 8000
```
then open http://localhost:8000 (opening index.html directly also works, but the video edit lightbox needs a server).

## Folder structure
```
index.html        all the content (search for [PLACEHOLDER] to find what's missing)
styles.css        all styling, mobile first; colours and fonts are at the top in :root
script.js         cursor, menu, smooth scroll, hero intro, parallax, road animation, lightbox
vendor/           GSAP 3.15 + ScrollTrigger, Lenis 1.3 (local copies, no CDN needed)
assets/video/     hero-loop.webm + hero-loop.mp4 (about 1 MB each, from charecter_still)
assets/img/       renders as WebP + the hero poster frame
```

## Assets I still need to add
| What | Where it goes | Size |
|---|---|---|
| Instagram, LinkedIn, email links | `index.html`, footer `.contact-links` | – |
| Bitcoin predictor repo link | `index.html`, `.p-btc .project-link` | – |
| Robotic hand photo or clip + link | replace `.p-hand .media-slot` with an `<img>`/`<video>` | 800×600 |
| Two 5-second muted preview clips of my edits | `assets/video/edit-01-preview.mp4`, `edit-02-preview.mp4` | 9:16, under 1.5 MB each |
| (optional) longer hero loop | export from `charecter_still.mov`, re-encode like below | under 5 MB |

Re-encoding a hero loop (ffmpeg):
```
ffmpeg -i charecter_still.mov -vf scale=1600:-2 -c:v libvpx-vp9 -b:v 0 -crf 38 -an assets/video/hero-loop.webm
ffmpeg -i charecter_still.mov -vf scale=1600:-2 -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an assets/video/hero-loop.mp4
```

## Deploy (GitHub Pages)
1. Push this repo to GitHub.
2. Repo Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://yashacker.github.io/<repo-name>/` in a minute or two.

Netlify or Vercel also work: import the repo, no build command, publish directory `.`.
