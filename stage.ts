import { frames } from "../tiger-studio/engine/film.ts";
import { scene } from "../tiger-studio/videos/website/scene.ts";

const FPS = 30, WIDE = 1080, stage = document.querySelector<HTMLElement>(".stage")!;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const film = () => {
    const unit = parseFloat(getComputedStyle(stage).width) / WIDE;
    // the page itself is the sky and the sand
    const show = { ...scene(document.documentElement.clientWidth / 2 / unit), fps: FPS, page: "none", back: () => "" };
    return { ends: show.seconds, frames: frames(show) };
  };
  let playing = film(), seconds = 0, drawn = 0, last: number | undefined, wide = innerWidth;
  const again = () => { playing = film(); seconds = drawn = 0; };
  const tick = (now: number) => {
    // a tab that was hidden carries on from where it was
    seconds += Math.min(0.1, (now - (last ?? now)) / 1000); last = now;
    if (seconds >= playing.ends || innerWidth !== wide) { wide = innerWidth; again(); }
    let frame: string | void;
    for (; drawn <= seconds * FPS; drawn++) frame = playing.frames.next().value ?? frame;
    if (frame) stage.innerHTML = frame;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
