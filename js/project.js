const p = PROJECTS.find((x) => x.id === document.body.dataset.id);
const i = PROJECTS.indexOf(p), prev = PROJECTS.at(i - 1), next = PROJECTS[(i + 1) % PROJECTS.length];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const li = (items, cls = "") => items.map((x) => `<li class="${cls}">${esc(x)}</li>`).join("");
const code = `https://github.com/${PROFILE.github}/${p.repo}`;
document.documentElement.style.setProperty("--c", p.color);
document.getElementById("app").innerHTML = `
<div class="progress" id="progress"></div>
<nav class="pill"><a href="../index.html">← Home</a><a href="../index.html#work">All work</a><a href="../index.html#contact">Contact</a></nav>
<header class="phero">
  <p class="kicker">${esc(p.context)}</p><h1>${esc(p.title)}</h1><p>${esc(p.text)}</p>
  ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">Open live demo ↗</a>` : ""}
  <a class="btn" href="${code}" target="_blank" rel="noopener">View code ↗</a>
</header>
<main class="page"><div class="wrap">
  <div class="screen"><img src="${cover(p, "../")}" alt="${esc(p.title)}"></div>
  <section class="reveal"><h2>Why I <em>built it</em></h2><p class="lead">${esc(p.why)}</p></section>
  <section class="reveal"><h2>What it <em>does</em></h2><ul class="list">${li(p.features, "panel")}</ul></section>
  <section class="reveal"><h2>How it <em>works</em></h2><ol class="steps">${li(p.how)}</ol></section>
  <section class="reveal"><h2>Built <em>with</em></h2><ul class="chips">${li(p.stack)}</ul></section>
  <section class="reveal"><h2>Honest <em>limits</em></h2><ul class="plain">${li(p.limits)}</ul></section>
  <div class="pager"><a class="panel" href="${prev.id}.html"><small class="muted">← Previous</small><br><b>${esc(prev.title)}</b></a>
  <a class="panel" href="${next.id}.html"><small class="muted">Next →</small><br><b>${esc(next.title)}</b></a></div>
</div></main>`;
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: .08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
document.documentElement.classList.add("js");
addEventListener("scroll", () => (document.getElementById("progress").style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`), { passive: true });
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") location.href = `${next.id}.html`;
  if (e.key === "ArrowLeft") location.href = `${prev.id}.html`;
});
