// Turns scrolling and the mouse into numbers that style.css draws with.
// --p goes from 0 to 1 while a scene is on screen. --x and --y follow the mouse.
// Without this file, or with reduced motion, the page is a normal still page.

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 52rem)");
const root = document.documentElement;
const header = document.querySelector(".top");
const hero = document.querySelector(".threshold");
// An empty element that is always exactly 100svh tall.
const ruler = document.querySelector(".shapes");
const privacy = document.querySelector(".privacy");
const title = privacy.querySelector(".pinned-title");
const road = privacy.querySelector(".road");
const roadPath = road.querySelector(".road-line path");
const roadLength = roadPath.getTotalLength();
const stops = [...road.querySelectorAll(".stop")];

// `hold` is how many pixels of scrolling the scene stays pinned for. 0 means it is never pinned.
const scenes = [
  { el: hero, hold: (height) => height * 0.9 },
  { el: document.querySelector(".saying"), hold: (height) => height * 1.15 },
  {
    el: document.querySelector(".beta"),
    hold: (height) => (wide.matches ? height * 1.1 : 0),
    // Unpinned, the phone sits below the form, so follow the phone and not the whole section.
    follow: document.querySelector(".phone"),
  },
];

let measuredAt = "";

const clamp = (n) => Math.min(1, Math.max(0, n));

// Measuring makes the page shorter for a moment, so put the visitor back where they were.
function measure() {
  const { scrollY } = window;
  root.classList.toggle("motion", !reduced.matches);
  root.classList.add("measuring");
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
  root.classList.remove("measuring");
  scrollTo({ top: scrollY, behavior: "instant" });
  measuredAt = screenSize();
  draw();
}

// On phones the address bar hides and shows while scrolling. That is a resize too, but it
// changes neither of these, so there is nothing to measure again.
function screenSize() {
  return `${innerWidth} ${ruler.getBoundingClientRect().height}`;
}

function draw() {
  header.classList.toggle("covering", scrollY > 4);
  if (reduced.matches) return;
  for (const { el, pinned, follow } of scenes) {
    const { top } = (pinned ? el : (follow ?? el)).getBoundingClientRect();
    const p = pinned ? -top / pinned : (innerHeight * 0.6 - top) / (innerHeight * 0.5);
    el.style.setProperty("--p", clamp(p).toFixed(4));
    // By now the words in the doorway have faded, so a tap must not reach their button.
    if (el === hero) el.classList.toggle("passed", pinned > 0 && p >= 0.4);
  }
  drawRoad();
}

// The road only ever goes down, so halving finds the point on it at a given height (0 to 100).
function roadXAt(y) {
  let low = 0;
  let high = roadLength;
  for (let i = 0; i < 14; i++) {
    const middle = (low + high) / 2;
    if (roadPath.getPointAtLength(middle).y < y) low = middle;
    else high = middle;
  }
  return roadPath.getPointAtLength(low).x;
}

function drawRoad() {
  // The title starts to shrink shortly before the section reaches the top, and is done when it pins.
  const pinnedAt = -parseFloat(getComputedStyle(title).top);
  const early = innerHeight * 0.1;
  const shrink = clamp((early - privacy.getBoundingClientRect().top) / (early + pinnedAt));
  title.style.setProperty("--shrink", shrink.toFixed(4));

  // The light on the road stays 62% of the way down the screen.
  const box = road.getBoundingClientRect();
  const front = innerHeight * 0.62;
  const p = clamp((front - box.top) / box.height);
  road.style.setProperty("--p", p.toFixed(4));
  if (wide.matches) road.style.setProperty("--walker-x", `${roadXAt(p * 100).toFixed(2)}%`);
  else road.style.removeProperty("--walker-x");

  for (const stop of stops) {
    const row = stop.getBoundingClientRect();
    const star = wide.matches ? row.top + row.height / 2 : row.top + 16;
    stop.classList.toggle("reached", star <= front);
    const card = stop.lastElementChild;
    // offsetTop ignores the card's own movement, so the movement can't feed back into itself.
    const top = row.top + card.offsetTop;
    card.style.setProperty("--p", clamp((innerHeight - top) / (innerHeight * 0.6)).toFixed(4));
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

// Someone using the keyboard can still reach the faded button, so bring it back into view.
// Returning to the tab focuses the button again too, and that must not move the page.
let returning = false;
addEventListener("blur", () => (returning = true));
addEventListener("focus", () => setTimeout(() => (returning = false)));
hero.addEventListener("focusin", () => {
  if (returning || !hero.classList.contains("passed")) return;
  scrollTo({ top: 0, behavior: "instant" });
});

// Both names write themselves every time the visitor arrives at them. They are wiped only
// once they are fully out of view, so nobody sees them disappear.
const names = new IntersectionObserver(
  (entries) => {
    for (const { target, intersectionRatio, isIntersecting } of entries) {
      if (intersectionRatio >= 0.4) target.classList.add("seen");
      else if (!isIntersecting) target.classList.remove("seen");
    }
  },
  { threshold: [0, 0.4] },
);
names.observe(document.querySelector(".wordmark"));

// The first name is on screen at once, so give its font a moment to arrive before it is drawn.
const name = hero.querySelector(".name");
Promise.race([
  document.fonts.load(`1em ${getComputedStyle(name).fontFamily}`, name.textContent),
  new Promise((done) => setTimeout(done, 1500)),
])
  .catch(() => {})
  .then(() => names.observe(name));

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => (screenSize() === measuredAt ? draw() : measure()));
reduced.addEventListener("change", measure);

// Each measure can change the height of the page, so a link such as /#beta has to be
// followed again, unless the visitor has already scrolled away.
function followLink() {
  if (!location.hash) return;
  document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
}

measure();
followLink();
const landedAt = window.scrollY;
document.fonts.ready.then(() => {
  const stayed = window.scrollY === landedAt;
  measure();
  if (stayed) followLink();
});
