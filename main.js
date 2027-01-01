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
const wordmark = `<a href="${ROOT}index.html" class="brand logo" aria-label="Sahil Azad, home"><span aria-hidden="true">sah<span class="dot-i">ı</span>l<b>azad</b></span></a>`;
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
// Theme
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});

// Services dropdown
(function submenu() {
  const wrap = document.querySelector(".has-menu"); if (!wrap) return;
  const btn = wrap.querySelector(".sub-toggle");
  const set = (open) => { wrap.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!wrap.classList.contains("open")));
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) set(false); });
  wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
})();

// One gentle reveal, only for content below the first screen
(function reveal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((list) => list.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll(".section-heading-v2, .problem-grid, .service-grid-v2, .solution-list, .steps-grid, .svc-block, .closing, .closing-v2").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("reveal"); io.observe(el);
  });
})();
