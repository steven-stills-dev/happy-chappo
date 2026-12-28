# happy-chappo

Website for Happy Chappo, Steven's illustration brand: illustration, things for sale and animations. It is served at
https://happychappo.com. It starts as one page (28 December 2026) and grows from there.

- Plain HTML and CSS in `site/`, plus one built file, `site/stage.js`. Only `site/` is published, by `.github/workflows/deploy.yml` on push to `main`
  (GitHub Pages, source set to GitHub Actions). Same setup as `../becky-makes-stuff`, whose `CLAUDE.md` has the Cloudflare settings.
- The domain renews on 28 December each year, in the Cloudflare account opened with Google sign-in. Its records stay Proxied, because the padlock comes from Cloudflare.
- The look is the comeback Reel in `../tiger-studio`: the Desert theme (`engine/themes.ts`) and the Bonny Chappo font. `chappo.svg` is
  `designs/chappo.svg` from there with its navy ink changed to the Desert ink. The horizon
  is 54% down the page and everyone stands 30% of the way from it to the bottom.
- The animation is the studio's own engine drawing live, on a loop of just under twenty seconds. The scene is `../tiger-studio/videos/website/scene.ts`: the tiger
  ride, then Chappo waits three seconds and the tiger tackles him off to the left. `stage.ts` plays it. After changing either, run `./build.sh` and commit
  `site/stage.js`, never editing that file by hand. Anyone who has asked for less motion gets the still `chappo.svg`.
- Every word on the page comes from Steven. Ask, never write copy for them.
- Personal repo: account `steven-stills-dev` (global CLAUDE.md section 0). Confirm every commit message with Steven; no AI attribution.
