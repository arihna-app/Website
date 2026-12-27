// Turns scrolling and the mouse into numbers that style.css draws with.
// --p goes from 0 to 1 while a scene is on screen. --x and --y follow the mouse.
// Without this file, or with reduced motion, the page is a normal still page.

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 52rem)");
const root = document.documentElement;
const hero = document.querySelector(".threshold");
const track = document.querySelector(".track");

// `hold` is how many pixels of scrolling the scene stays pinned for. 0 means it is never pinned.
const scenes = [
  { el: hero, hold: (height) => height * 0.9 },
  { el: document.querySelector(".saying"), hold: () => 0 },
  {
    el: document.querySelector(".arcade"),
    hold: () => track.scrollWidth - track.parentElement.clientWidth,
  },
  { el: document.querySelector(".beta"), hold: (height) => (wide.matches ? height * 1.1 : 0) },
];

const clamp = (n) => Math.min(1, Math.max(0, n));

function measure() {
  root.classList.toggle("motion", !reduced.matches);
  for (const scene of scenes) {
    const { el } = scene;
    const stage = el.firstElementChild;
    el.style.height = "";
    el.style.setProperty("--p", 0);
    el.classList.remove("flat");
    scene.pinned = 0;
    if (reduced.matches) continue;

    const hold = Math.max(0, scene.hold(stage.clientHeight));
    const fits = stage.scrollHeight <= stage.clientHeight + 1;
    if (hold && fits) {
      el.style.height = `${stage.clientHeight + hold}px`;
      scene.pinned = hold;
    } else {
      // A pinned scene that is taller than the screen would hide its own end.
      el.classList.add("flat");
    }
  }
  draw();
}

function draw() {
  if (reduced.matches) return;
  for (const { el, pinned } of scenes) {
    const { top } = el.getBoundingClientRect();
    const p = pinned ? -top / pinned : (innerHeight * 0.6 - top) / (innerHeight * 0.5);
    el.style.setProperty("--p", clamp(p).toFixed(4));
  }
}

let waiting = false;
function onScroll() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => {
    waiting = false;
    draw();
  });
}

hero.addEventListener("pointermove", (event) => {
  const box = hero.firstElementChild.getBoundingClientRect();
  hero.style.setProperty("--x", `${event.clientX - box.left}px`);
  hero.style.setProperty("--y", `${event.clientY - box.top}px`);
  hero.classList.add("lit");
});
hero.addEventListener("pointerleave", () => hero.classList.remove("lit"));

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", measure);
reduced.addEventListener("change", measure);
document.fonts.ready.then(measure);
measure();
