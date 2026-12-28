const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, cls = "", html = "") => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const repoUrl = (r) => `https://github.com/${PROFILE.github}/${r}`;

/* hero name, typed roles */
[...PROFILE.name].forEach((ch, i) => {
  const s = make("span"); s.textContent = ch; s.style.animationDelay = `${i * 60}ms`; $("#name").append(s);
});
let role = 0, len = 0, dir = 1;
(function type() {
  const word = PROFILE.roles[role];
  len += dir; $("#typed").textContent = word.slice(0, len);
  let wait = dir > 0 ? 80 : 40;
  if (len === word.length) { dir = -1; wait = 1500; }
  else if (len === 0) { dir = 1; role = (role + 1) % PROFILE.roles.length; }
  setTimeout(type, wait);
})();

/* starfield that leans with the mouse */
const sky = $("#sky"), ctx = sky.getContext("2d");
let stars = [], mx = 0, my = 0;
function sizeSky() {
  sky.width = innerWidth; sky.height = sky.offsetHeight;
  stars = Array.from({ length: 160 }, () => ({ x: Math.random() * sky.width, y: Math.random() * sky.height, r: Math.random() * 1.6 + .3, v: Math.random() * .25 + .05 }));
}
function drawSky(t) {
  ctx.clearRect(0, 0, sky.width, sky.height);
  for (const s of stars) {
    s.y -= s.v; if (s.y < 0) s.y = sky.height;
    ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t / 900 + s.x));
    ctx.fillStyle = "#fff"; ctx.beginPath();
    ctx.arc(s.x + mx * s.r * 14, s.y + my * s.r * 14, s.r, 0, 7); ctx.fill();
  }
  if (!calm && scrollY < innerHeight * 1.5) requestAnimationFrame(drawSky); else running = false;
}
let running = true;
sizeSky(); requestAnimationFrame(drawSky); addEventListener("resize", () => { sizeSky(); layoutFan(); });

/* fanned cards that scatter on scroll */
const pageUrl = (p) => `projects/${p.id}.html`;
const fan = $("#fan"), cards = PROJECTS.slice(0, 5).map((p) => {
  const f = make("figure", "", `<a href="${pageUrl(p)}"><img src="${cover(p)}" alt="${esc(p.title)}"></a>`);
  fan.append(f); return f;
});
const shapes = ["#ff5fa2", "#ffc54d", "#35d0a5", "#6c5cff"].map((c, i) => {
  const s = make("div", "shape", `<svg viewBox="0 0 40 40" fill="${c}">${[0, 45, 90, 135].map((a) => `<rect x="16" y="1" width="8" height="38" rx="4" transform="rotate(${a} 20 20)"/>`).join("")}</svg>`);
  fan.append(s); return s;
});
function layoutFan() {
  const k = Math.min(scrollY / (innerHeight * .7), 1), gap = Math.min(innerWidth * .15, 210);
  cards.forEach((c, i) => {
    const o = i - 2;
    c.style.transform = `translate(${o * gap * (1 + k * 1.3) + mx * 14}px, ${Math.abs(o) * 22 - k * (260 - Math.abs(o) * 60)}px) rotate(${o * (7 + k * 14)}deg)`;
  });
  shapes.forEach((s, i) => {
    const o = i - 1.5;
    s.style.transform = `translate(${o * gap * 1.5 - 22 + mx * 34 * (i % 2 ? 1 : -1)}px, ${-120 - (i % 2) * 90 - k * 300 + my * 24}px)`;
  });
}
layoutFan();
addEventListener("pointermove", (e) => {
  mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
  $("#cursor").style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`;
  layoutFan();
});

/* project grid with filter and search */
const grid = $("#grid");
PROJECTS.forEach((p) => {
  const el = make("a", "project reveal", `<div class="shot" style="--c:${p.color}"><img src="${cover(p)}" alt="${esc(p.title)}" loading="lazy"></div>
    <p class="tags">${p.tags.map(esc).join(" • ")}</p><h3>${esc(p.title)}</h3><p class="muted">${esc(p.text)}</p>`);
  el.href = pageUrl(p);
  el.dataset.type = p.type;
  el.dataset.find = [p.title, p.text, p.context, ...p.tags, ...p.stack].join(" ").toLowerCase();
  const shot = $(".shot", el);
  el.onpointermove = (e) => {
    const r = shot.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    shot.style.transform = `perspective(900px) rotateY(${(x - .5) * 9}deg) rotateX(${(.5 - y) * 9}deg)`;
    shot.style.setProperty("--x", `${x * 100}%`); shot.style.setProperty("--y", `${y * 100}%`);
  };
  el.onpointerenter = () => $("#cursor").classList.add("on");
  el.onpointerleave = () => { shot.style.transform = ""; $("#cursor").classList.remove("on"); };
  grid.append(el);
});
let type = "All";
const search = $("#search");
function applyFilter() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  $$(".project").forEach((el) => {
    const ok = (type === "All" || el.dataset.type === type) && el.dataset.find.includes(q);
    el.classList.toggle("hide", !ok); if (ok) { shown++; el.classList.add("in"); }
  });
  $("#none").hidden = shown > 0;
}
["All", ...new Set(PROJECTS.map((p) => p.type))].forEach((name, i) => {
  const count = name === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.type === name).length;
  const b = make("button", i ? "" : "on", `${name} <sup>${count}</sup>`);
  b.onclick = () => { type = name; $$("#filters button").forEach((x) => x.classList.toggle("on", x === b)); applyFilter(); };
  $("#filters").append(b);
});
search.oninput = applyFilter;
addEventListener("keydown", (e) => {
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault(); $("#work").scrollIntoView(); search.focus({ preventScroll: true });
  }
});
$("#surprise").onclick = () => (location.href = pageUrl(PROJECTS[Math.floor(Math.random() * PROJECTS.length)]));

/* hero numbers count up */
[[PROJECTS.length, "projects"], [PROJECTS.filter((p) => p.live).length, "live demos"], [90, "WPM typing"]].forEach(([n, label]) => {
  const d = make("div", "", `<b>0</b><span>${label}</span>`); $("#stats").append(d);
  const t0 = performance.now();
  (function step(t) { const k = Math.min(Math.max((t - t0) / 1400, 0), 1); $("b", d).textContent = Math.round(n * k); if (k < 1) requestAnimationFrame(step); })(t0);
});
$("#theme").onclick = () => {
  const dark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
};

/* skills, marquee, journey, links */
SKILLS.forEach((s, i) => {
  const d = make("div", `bar reveal${i ? "" : " open"}`, `<b>${esc(s.title)}<i>+</i></b><p>${esc(s.items)}</p>`);
  d.style.setProperty("--g", s.grad); d.onclick = () => d.classList.toggle("open"); $("#bars").append(d);
});
const words = ["React", "✳", "TypeScript", "✳", "JavaScript", "✳", "Tailwind", "✳", "AI tools", "✳", "90 WPM", "✳"];
$("#marquee").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>`).join("");
JOURNEY.forEach((j) => $("#timeline").append(make("li", "reveal", `<time>${esc(j.when)}</time><div><b>${esc(j.what)}</b><br><span class="muted">${esc(j.note)}</span></div>`)));
const links = [["GitHub", `https://github.com/${PROFILE.github}`], ["LinkedIn", PROFILE.linkedin]];
if (PROFILE.email) links.unshift(["Email me", `mailto:${PROFILE.email}`]);
$("#links").innerHTML = links.map(([t, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join("");

/* live repositories */
fetch(`https://api.github.com/users/${PROFILE.github}/repos?sort=pushed&per_page=100`)
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then((list) => {
    $("#repos").innerHTML = list.filter((r) => !r.fork).slice(0, 9).map((r) => `<a href="${esc(r.html_url)}" target="_blank" rel="noopener"><b>${esc(r.name)}</b>
      <small>${esc(r.language || "Code")} · updated ${new Date(r.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</small></a>`).join("");
  })
  .catch(() => { $("#repos").innerHTML = `<a href="https://github.com/${PROFILE.github}" target="_blank" rel="noopener"><b>See everything on GitHub ↗</b></a>`; });

/* scroll effects */
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: .12 });
$$(".reveal").forEach((el) => io.observe(el));
document.documentElement.classList.add("js");
function onScroll() {
  $("#progress").style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
  layoutFan();
  if (!running && !calm && scrollY < innerHeight * 1.5) { running = true; requestAnimationFrame(drawSky); }
  let current;
  $$("section").forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  $$(".side a").forEach((a) => a.classList.toggle("active", a.hash === `#${current}`));
  const t = $("#timeline").getBoundingClientRect();
  $("#timeline").style.setProperty("--line", Math.max(0, Math.min(1, (innerHeight * .75 - t.top) / t.height)));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* typing race */
const lines = [
  "Small projects teach big lessons when you finish them and let real people try them.",
  "A good website loads quickly, reads clearly and never makes the visitor guess.",
  "Every bug is a clue, so slow down, read the error and follow the trail.",
  "Delhi mornings are busy, but a quiet hour of code can still change your week.",
];
let line = -1, start = 0;
const box = $("#typing");
function newLine() {
  line = (line + 1) % lines.length; start = 0; box.value = ""; box.disabled = false;
  $("#sample").innerHTML = [...lines[line]].map((c) => `<span>${c}</span>`).join("");
  $("#wpm").textContent = 0; $("#acc").textContent = 100; $("#verdict").textContent = "";
}
box.onpaste = (e) => e.preventDefault();
box.oninput = () => {
  const target = lines[line], v = box.value;
  if (!start) start = performance.now();
  let good = 0;
  $$("#sample span").forEach((s, i) => {
    const ok = v[i] === target[i]; if (i < v.length && ok) good++;
    s.className = i >= v.length ? "" : ok ? "ok" : "bad";
  });
  const mins = Math.max(performance.now() - start, 1000) / 60000;
  const wpm = Math.round(good / 5 / mins);
  $("#wpm").textContent = wpm;
  $("#acc").textContent = v.length ? Math.round((good / v.length) * 100) : 100;
  if (v.length >= target.length) {
    box.disabled = true;
    $("#verdict").textContent = wpm > 90 ? "You beat me! 🏆" : `${90 - wpm} WPM to go. Try another line.`;
  }
};
$("#again").onclick = () => { newLine(); box.focus(); };
newLine();

/* draggable sticker tag */
const colors = ["#ff5fa2", "#ffc54d", "#35d0a5", "#6c5cff", "#ff7a45", "#3aa0ff"];
const radii = ["50%", "14px", "50% 50% 8px 50%", "22px 6px"];
function stickers(word) {
  const board = $("#board"); board.innerHTML = "";
  const step = Math.min(64, (board.clientWidth - 70) / Math.max(word.length, 1));
  [...word.replace(/\s/g, "")].forEach((ch, i) => {
    const s = make("div", "sticker"); s.textContent = ch.toUpperCase();
    Object.assign(s.style, { left: `${12 + i * step}px`, top: `${90 + (i % 2 ? 22 : -12)}px`, background: colors[i % 6], borderRadius: radii[i % 4], rotate: `${(i % 3 - 1) * 9}deg`, animationDelay: `${i * 50}ms` });
    s.onpointerdown = (e) => {
      s.setPointerCapture(e.pointerId);
      const dx = e.clientX - s.offsetLeft, dy = e.clientY - s.offsetTop;
      s.style.zIndex = Date.now() % 100000;
      s.onpointermove = (m) => {
        s.style.left = `${Math.max(0, Math.min(board.clientWidth - 58, m.clientX - dx))}px`;
        s.style.top = `${Math.max(0, Math.min(board.clientHeight - 58, m.clientY - dy))}px`;
      };
      s.onpointerup = s.onpointercancel = () => (s.onpointermove = null);
    };
    board.append(s);
  });
}
$("#tagname").oninput = (e) => stickers(e.target.value || PROFILE.first);
stickers(PROFILE.first);
