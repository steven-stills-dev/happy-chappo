# happy-chappo

Website for Happy Chappo, Steven's illustration brand: illustration, things for sale and animations. The address will be
happychappo.com. It starts as one page (28 December 2026) and grows from there.

- Plain HTML and CSS in `site/`, no build step. Only `site/` is published, by `.github/workflows/deploy.yml` on push to `main`
  (GitHub Pages, source set to GitHub Actions). Same setup as `../becky-makes-stuff`, whose `CLAUDE.md` has the Cloudflare settings.
- The look is the comeback Reel in `../tiger-studio`: the Desert theme (`engine/themes.ts`) and the Bonny Chappo font. `chappo.svg` is
  `designs/chappo.svg` from there with its navy ink changed to the Desert ink. The horizon crosses behind Chappo's legs at every width.
- Every word on the page comes from Steven. Ask, never write copy for them.
- Personal repo: account `steven-stills-dev` (global CLAUDE.md section 0). Confirm every commit message with Steven; no AI attribution.
