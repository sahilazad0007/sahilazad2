const ROOT = location.pathname.includes("/notes/") ? "../" : "";
const SHOW_BLOG = false; // change to true to bring the blog back

const navigation = [
  ["home", "index.html", "Home"],
  ["services", "services.html", "Services"],
  ["projects", "projects.html", "Projects"],
  ...(SHOW_BLOG ? [["blog", "blog.html", "Blog"]] : []),
  ["about", "about.html", "About"],
  ["contact", "contact.html", "Contact"]
];
const currentPage = document.body.dataset.page;
const arrow = '<span aria-hidden="true">↗</span>';
const SERVICES = [["data-analytics.html","Data analytics"],["ai-automation.html","AI and automation"],["business-intelligence.html","Business intelligence"],["process-automation.html","Business process automation"],["web-development.html","Web development"]];
const servicesMenu = () => `<div class="has-menu"><a href="${ROOT}services.html"${currentPage === "services" ? ' aria-current="page"' : ""}>Services</a><button type="button" class="sub-toggle" aria-label="Show services" aria-expanded="false">▾</button><div class="submenu">${SERVICES.map(([href, label]) => `<a href="${ROOT}${href}">${label}</a>`).join("")}</div></div>`;
const navLink = ([page, href, label]) => page === "services" ? servicesMenu() : `<a href="${ROOT}${href}"${page === currentPage ? ' aria-current="page"' : ""}${page === "contact" ? ' class="nav-contact"' : ""}>${label}${page === "contact" ? arrow : ""}</a>`;
const wordmark = `<a href="${ROOT}index.html" class="brand logo cv-logo" aria-label="Sahil Azad, home"><svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><path class="lg a" d="M2 22l7-4 7 4-7 4z M2 22v7l7 4v-7z"/><path class="lg b" d="M11 15l7-4 7 4-7 4z M11 15v14l7 4V19z"/><path class="lg c" d="M20 8l7-4 7 4-7 4z M20 8v21l7 4V12z M34 8v21l-7 4V12z"/></svg><span aria-hidden="true">sahil<b>azad</b></span></a>`;
document.body.insertAdjacentHTML("afterbegin", `
  <div class="progress" aria-hidden="true"></div>
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark}
      <button class="menu-button" type="button" aria-controls="site-nav" aria-expanded="false">Menu <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M2 6h14M2 12h14" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <nav class="site-nav" aria-label="Main navigation" id="site-nav">${navigation.map(navLink).join("")}<button class="theme-toggle" type="button" aria-label="Switch between light and dark mode"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg></button></nav>
    </div>
  </header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="wrap footer-top"><p class="footer-line">Messy data in. Clear answers out.</p><a class="button" href="${ROOT}contact.html">Start a conversation ${arrow}</a></div>
    <div class="wrap footer-inner"><p>© ${new Date().getFullYear()} Sahil Azad</p><nav aria-label="Footer navigation"><a href="${ROOT}about.html">About</a>${SHOW_BLOG ? `<a href="${ROOT}blog.html">Blog</a>` : ""}<a href="${ROOT}contact.html">Contact ${arrow}</a><a href="https://www.linkedin.com/in/sahil-azad-64802a252/" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow}</a><a href="https://github.com/sahilazad0007" target="_blank" rel="noopener noreferrer">GitHub ${arrow}</a></nav><a class="to-top" href="#">Back to top <span aria-hidden="true">↑</span></a></div>
  </footer>`);

const menuButton = document.querySelector(".menu-button");
const siteNav = document.getElementById("site-nav");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("is-open", open);
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
// Progressive scroll reveals. Native IntersectionObserver keeps the site lightweight.
(function addScrollMotion() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = [
    '.section-head', '.expertise-card', '.project-card', '.background-group',
    '.timeline-entry', '.skill', '.feature-post', '.post-row', '.page-intro',
    '.reading-head', '.chips', '.dashboard', '.reading > h2', '.reading > p',
    '.reading > ol', '.reading > ul', '.contact-layout > *', '.contact-form',
    '.closing > *', '.article-next'
  ].join(',');

  if (reduceMotion) return;
  document.body.classList.add('js-motion');

  const targets = [...document.querySelectorAll(revealTargets)];
  targets.forEach((element, index) => {
    if (element.closest('.hero')) return;
    const direction = element.matches('.contact-form, .feature-art') ? 'reveal-right' : 'reveal-up';
    element.classList.add(direction);
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex * 75, 300)}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(element => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });

  targets.forEach(element => {
    if (!element.closest('.hero')) observer.observe(element);
  });
})();

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Home hero: noisy points settle into a trend.
(function signal() {
  const canvas = document.getElementById("signal");
  if (!canvas) return;
  const c = canvas.getContext("2d");
  const dots = Array.from({ length: 90 }, (_, i) => ({ x: i / 89, noise: Math.random(), y: 0.82 - 0.6 * (i / 89) - 0.07 * Math.sin(i / 8) }));
  let start, frame;
  function draw(now) {
    start ??= now;
    const t = still ? 1 : Math.min((now - start) / 2600, 1), e = 1 - (1 - t) ** 3;
    const w = canvas.clientWidth, h = canvas.clientHeight, r = devicePixelRatio || 1;
    canvas.width = w * r; canvas.height = h * r; c.scale(r, r);
    const px = (d) => 16 + d.x * (w - 32), py = (d) => (d.noise * (1 - e) + d.y * e) * h;
    c.strokeStyle = "#ffffff14";
    for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(0, h * k / 5); c.lineTo(w, h * k / 5); c.stroke(); }
    c.globalAlpha = e; c.strokeStyle = "#ffb020"; c.lineWidth = 3; c.beginPath();
    dots.forEach((d, i) => c[i ? "lineTo" : "moveTo"](px(d), py(d))); c.stroke(); c.globalAlpha = 1;
    dots.forEach((d) => { c.fillStyle = "#9db0ff"; c.beginPath(); c.arc(px(d), py(d), 3, 0, 7); c.fill(); });
    if (t < 1) frame = requestAnimationFrame(draw);
  }
  const play = () => { cancelAnimationFrame(frame); start = undefined; frame = requestAnimationFrame(draw); };
  document.getElementById("replay").onclick = play;
  addEventListener("resize", () => { cancelAnimationFrame(frame); start = -1e9; frame = requestAnimationFrame(draw); });
  play();
})();
// Tabs: show one section at a time (home services, about skills)
function makeTabs(panels, mount, label) {
  if (!panels.length) return;
  const bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("role", "tablist");
  bar.setAttribute("aria-label", label);
  mount(bar);
  const buttons = panels.map((panel) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = panel.querySelector("h2, h3").textContent;
    b.setAttribute("role", "tab");
    panel.setAttribute("role", "tabpanel");
    bar.append(b);
    return b;
  });
  const select = (n) => panels.forEach((panel, i) => {
    panel.hidden = i !== n;
    panel.classList.toggle("tab-in", i === n);
    buttons[i].setAttribute("aria-selected", i === n);
  });
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  const fromHash = () => panels.findIndex((p) => p.id && "#" + p.id === location.hash);
  select(Math.max(fromHash(), 0));
  addEventListener("hashchange", () => { if (fromHash() >= 0) select(fromHash()); });
}

document.querySelectorAll(".skills-grid").forEach((grid) => {
  grid.classList.add("tabbed");
  makeTabs([...grid.querySelectorAll(".skill")], (bar) => grid.prepend(bar), "Skills");
});

(function progress() {
  const bar = document.querySelector(".progress"); let queued = false;
  const update = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", max > 0 ? scrollY / max : 0); };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

(function words() {
  const h = document.querySelector(".home-hero h1"); if (!h || still) return;
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((c) => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) return frag.append(t);
        const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = t; frag.append(s);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
  });
  walk(h);
})();


// Keep all service cards permanently open
document.querySelectorAll(".topics details").forEach((d) => {
  d.open = true;
  d.querySelector("summary").addEventListener("click", (e) => e.preventDefault());
  d.addEventListener("toggle", () => { d.open = true; });
});
// ===== Subtle pointer spotlight (keeps the native cursor visible) =====
(function pointerSpotlight() {
  if (still || !matchMedia("(pointer:fine)").matches) return;
  const spot = document.createElement("div");
  spot.className = "pointer-spotlight";
  document.body.append(spot);
  let raf = 0, x = 0, y = 0;
  addEventListener("pointermove", (event) => {
    x = event.clientX; y = event.clientY;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${x}px`);
      document.documentElement.style.setProperty("--pointer-y", `${y}px`);
      raf = 0;
    });
    const card = event.target.closest?.(".problem-grid>a,.service-grid-v2>a,.portfolio-v2 article,.steps-grid>div,.about-cap-grid>div,.svc-card,.svc-cap,.project-card");
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${x-r.left}px`);
      card.style.setProperty("--card-y", `${y-r.top}px`);
    }
  }, { passive: true });
})();

// ===== Scroll choreography and gentle 2D reveals =====
(function detailMotion() {
  if (still) return;
  document.body.classList.add("motion-ready");
  const selectors = [
    ".hero-copy-v2 > *", ".section-heading-v2", ".problem-grid > *",
    ".service-grid-v2 > *", ".solution-list > *", ".steps-grid > *", ".portfolio-v2 article",
    ".about-hero-v2 > *", ".about-row-v2", ".about-cap-grid > *", ".about-principles > *",
    ".contact-layout > *", ".contact-form", ".closing-v2 > *", ".page-hero-v2 > *",
    ".svc-card", ".svc-cap", ".topics details", ".faq details", ".post-row", ".feature-post"
  ].join(",");
  const targets = [...document.querySelectorAll(selectors)];
  targets.forEach((el) => {
    if (el.closest(".hero-copy-v2") && el.matches(".eyebrow")) return;
    el.classList.add("motion-item");
    const siblings = [...el.parentElement.children].filter((node) => node.matches(selectors));
    el.style.setProperty("--motion-delay", `${Math.min(siblings.indexOf(el), 5) * 85}ms`);
  });
  if (!("IntersectionObserver" in window)) { targets.forEach((el) => el.classList.add("is-in")); return; }
  const observer = new IntersectionObserver((entries, io) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-in");
    io.unobserve(entry.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
  targets.forEach((el) => observer.observe(el));


})();

// ===== Contact form -> Google Sheet =====
(function contactForm() {
  const form = document.querySelector(".contact-form"); if (!form) return;
  const URL = "https://script.google.com/macros/s/AKfycbwkfPe_SqVc-InQUZZnDStVBvL0jPwz-q4onI32fi331GIHav5nvQRfGa80dwkjNv0/exec";
  const btn = form.querySelector("button[type=submit]"), status = form.querySelector(".form-status");
  const label = btn.innerHTML;
  const requestedInterest = new URLSearchParams(location.search).get("interest");
  const interestField = form.querySelector('[name="interest"]');
  if (requestedInterest && interestField) {
    const option = [...interestField.options].find((item) => item.text.toLowerCase() === requestedInterest.toLowerCase());
    if (option) interestField.value = option.value;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    try {
  const res = await fetch(URL, { method: "POST", body: new URLSearchParams(new FormData(form)) });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error);
  location.href = "thanks.html";
} catch {
  btn.disabled = false; btn.innerHTML = label;
  status.textContent = "Something went wrong. Please try again or message me on WhatsApp.";
}
  });
})();
// ===== Loading screen =====
(function loader() {
  const el = document.getElementById("loader"); if (!el) return;
  let seen = null; try { seen = sessionStorage.getItem("loaded"); } catch {}
  if (seen || still) { el.remove(); return; } // only once per visit, skipped for reduced motion

  const line = el.querySelector(".loader-line i"), count = el.querySelector(".loader-count");
  const MIN = 1400, t0 = performance.now();
  let ready = document.readyState === "complete", shown = 0;
  addEventListener("load", () => (ready = true), { once: true });

  (function tick(now) {
    const t = Math.min((now - t0) / MIN, 1);
    const target = ready ? 1 : Math.min(t, 0.9);        // waits at 90% until the page has truly loaded
    shown += (target - shown) * 0.12;
    if (target - shown < 0.002) shown = target;
    line.style.setProperty("--p", shown);
    count.textContent = Math.round(shown * 100) + "%";
    if (shown >= 1 && t >= 1) {
      el.classList.add("done");
      try { sessionStorage.setItem("loaded", "1"); } catch {}
      setTimeout(() => el.remove(), 1100);
      return;
    }
    requestAnimationFrame(tick);
  })(t0);
})();

// Services dropdown: the arrow opens it on touch and keyboard
(function submenu() {
  const wrap = document.querySelector(".has-menu"); if (!wrap) return;
  const btn = wrap.querySelector(".sub-toggle");
  const set = (open) => { wrap.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!wrap.classList.contains("open")));
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) set(false); });
  wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
})();

// ===== Animations: click ripple and staggered scroll reveal =====
(function extraMotion() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll(".topics details, .process li, .faq details, .area-head, .closing, .showcase");
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("fx-in");
    io.unobserve(entry.target);
  }), { threshold: 0.1 });
  items.forEach((el, i) => {
    el.style.setProperty("--d", `${(i % 3) * 0.1}s`);
    el.classList.add("fx");
    io.observe(el);
  });
})();

// ===== Home services: spotlight and staggered entrance =====
(function bento() {
  const cards = document.querySelectorAll(".bx-card");
  if (!cards.length) return;
  cards.forEach((c) => c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.replace("wait", "show");
    io.unobserve(entry.target);
  }), { threshold: 0.15 });
  cards.forEach((c, i) => { c.style.setProperty("--d", `${(i % 3) * 0.12}s`); c.classList.add("wait"); io.observe(c); });
})();

// Problem tabs (click and arrow keys)
(function cvTabs() {
  const tabs = [...document.querySelectorAll(".cv-tabs [role=tab]")];
  const pick = (t) => tabs.forEach((b) => { const on = b === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute("aria-controls")).hidden = !on; });
  tabs.forEach((t, i) => {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n);
    });
  });
})();

// Home motion: reveal sections as they scroll into view
(function cvReveal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll(".cv-sec h2, .cv-tabs, .cv-row, .cv-case, .cv-map, .cv-cta .cv-in");
  const io = new IntersectionObserver((list) => list.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("cv-in-view"); io.unobserve(en.target);
  }), { threshold: 0.15 });
  items.forEach((el, i) => { el.style.setProperty("--d", `${(i % 3) * 90}ms`); el.classList.add("cv-rv"); io.observe(el); });
})();
