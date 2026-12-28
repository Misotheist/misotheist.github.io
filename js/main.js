/* Shared behaviour for every page of the portfolio. */
(function () {
  "use strict";

  const PROFILE = {
    name: "Muhammad Faiz Fitrie bin Muhamad Alias",
    short: "Faiz Fitrie",
    email: "faizfitriq@gmail.com",
    linkedin: "https://www.linkedin.com/in/faiz-fitrie-alias-b155481a2/",
    github: "https://github.com/Misotheist"
  };
  window.PROFILE = PROFILE;

  const PAGES = [
    { id: "home", href: "index.html", label: "Home", key: "1" },
    { id: "about", href: "about.html", label: "About", key: "2" },
    { id: "education", href: "education.html", label: "Education", key: "3" },
    { id: "projects", href: "projects.html", label: "Projects", key: "4" },
    { id: "skills", href: "skills.html", label: "Skills & Qualities", key: "5" },
    { id: "resume", href: "resume.html", label: "Resume", key: "6" },
    { id: "contact", href: "contact.html", label: "Contact", key: "7" }
  ];

  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const STATIC = params.has("static");
  if (STATIC) root.classList.add("static");

  // ---- Theme (remembered between visits) ----
  const savedTheme = params.get("theme") || localStorage.getItem("theme") || "dark";
  root.setAttribute("data-theme", savedTheme);

  // ---- Icons (simple stroke icons drawn for this site) ----
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 6-6 6 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16.5" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="800" font-size="13" fill="currentColor">in</text></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2"/><path d="m9 9-2 2 2 2M15 9l2 2-2 2"/><path d="M12 15v6"/></svg>',
    behance: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16.5" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="800" font-size="11" fill="currentColor">Bē</text></svg>'
  };
  window.ICONS = ICONS;

  const current = document.body.dataset.page || "home";
  const idx = Math.max(0, PAGES.findIndex(p => p.id === current));

  // ---- Header ----
  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="container nav">
        <a class="brand" href="index.html" aria-label="Faiz Fitrie, home"><span class="brand-node">FF</span><span>faiz<b>.</b>net</span></a>
        <ul class="nav-links" id="nav-links">
          ${PAGES.map(p => `<li><a href="${p.href}" ${p.id === current ? 'aria-current="page"' : ""}>${p.label}</a></li>`).join("")}
        </ul>
        <div class="nav-tools">
          <button class="icon-btn" id="open-palette" title="Find a page or action (Ctrl+K)" aria-label="Search: find a page or action">${ICONS.search}<span class="btn-text">Search</span></button>
          <button class="icon-btn" id="text-size" title="Make text larger" aria-label="Larger text" aria-pressed="false"><b>A+</b></button>
          <button class="icon-btn" id="theme-toggle" aria-label="Toggle light or dark theme" title="Toggle theme"></button>
          <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
        </div>
      </div>
      <div class="site-progress" aria-hidden="true"><span style="width:${((idx + 1) / PAGES.length) * 100}%"></span></div>
    </header>`;
  }

  // ---- Footer + previous/next pager ----
  const footer = document.getElementById("site-footer");
  if (footer) {
    const prev = PAGES[idx - 1], next = PAGES[idx + 1];
    const pager = `<nav class="container pager" aria-label="Page navigation">
        ${prev ? `<a class="card hover" href="${prev.href}"><small>&larr; Previous · ${prev.key}/7</small><b>${prev.label}</b></a>` : "<span></span>"}
        ${next ? `<a class="card hover next" href="${next.href}"><small>Next · ${next.key}/7 &rarr;</small><b>${next.label}</b></a>` : "<span></span>"}
      </nav>`;
    footer.outerHTML = pager + `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <a class="brand" href="index.html"><span class="brand-node">FF</span><span>faiz<b>.</b>net</span></a>
          <p class="muted" style="margin-top:12px;max-width:40ch">Computer Networking undergraduate at Universiti Teknikal Malaysia Melaka (UTeM), who enjoys building networks people can rely on.</p>
          <div class="socials">
            <a class="icon-btn" href="${PROFILE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
            <a class="icon-btn" href="${PROFILE.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
            <a class="icon-btn" href="mailto:${PROFILE.email}" aria-label="Email">${ICONS.mail}</a>
          </div>
        </div>
        <div><h4>All pages</h4><ul>${PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul></div>
        <div><h4>Get in touch</h4><ul>
          <li><a href="mailto:${PROFILE.email}">${PROFILE.email}</a></li>
          <li class="muted">Melaka, Malaysia</li>
          <li class="muted shortcut-tip">Keyboard shortcuts: 1–7 opens a page, T changes the theme, Ctrl+K searches.</li>
        </ul></div>
      </div>
      <div class="container copyright"><span>&copy; 2026 ${PROFILE.name}</span><span class="mono">BITM2313 Human-Computer Interaction · Individual Project</span></div>
    </footer>
    <button class="icon-btn to-top" id="to-top" aria-label="Back to top">${ICONS.up}</button>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <div class="palette-backdrop" id="palette" aria-hidden="true">
      <div class="palette" role="dialog" aria-modal="true" aria-label="Find a page or action">
        <input id="palette-input" placeholder="What are you looking for? Try “projects” or “email”" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-label="Find a page or action">
        <ul id="palette-list" role="listbox"></ul>
      </div>
    </div>`;
  }

  // ---- Theme toggle ----
  const themeBtn = document.getElementById("theme-toggle");
  function paintThemeBtn() {
    if (!themeBtn) return;
    const dark = root.getAttribute("data-theme") !== "light";
    themeBtn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    themeBtn.querySelector("svg").style.width = "20px";
    themeBtn.title = dark ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.setAttribute("aria-label", themeBtn.title);
  }
  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    paintThemeBtn();
    toast(next === "light" ? "Light mode on" : "Dark mode on");
  }
  paintThemeBtn();
  themeBtn && themeBtn.addEventListener("click", toggleTheme);

  // ---- Larger text (remembered between visits) ----
  const sizeBtn = document.getElementById("text-size");
  function setLargeText(on) {
    root.classList.toggle("large-text", on);
    sizeBtn && sizeBtn.setAttribute("aria-pressed", String(on));
    if (sizeBtn) sizeBtn.title = on ? "Back to normal text size" : "Make text larger";
  }
  function toggleTextSize() {
    const on = !root.classList.contains("large-text");
    setLargeText(on);
    localStorage.setItem("largeText", on ? "1" : "");
    toast(on ? "Larger text on" : "Normal text size");
  }
  setLargeText(!STATIC && !!localStorage.getItem("largeText"));
  sizeBtn && sizeBtn.addEventListener("click", toggleTextSize);
  document.querySelectorAll(".icon-btn svg").forEach(s => { s.style.width = s.style.width || "20px"; });

  // ---- Mobile menu ----
  const menuBtn = document.getElementById("menu-toggle");
  function setMenu(open) {
    document.getElementById("nav-links").classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("click", e => { if (!e.target.closest(".site-header")) setMenu(false); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
    });
  }

  // ---- Toast ----
  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
  }
  window.toast = toast;

  // ---- Copy helper ----
  function copy(text, label) {
    const done = () => toast(`${label || "Text"} copied to clipboard`);
    const failed = () => toast("Copying was blocked. Please select the text and copy it.");
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, failed);
    else failed();
  }
  window.copyText = copy;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-copy]");
    if (b) copy(b.dataset.copy, b.dataset.copyLabel);
  });

  // ---- Voice greeting (Web Speech API) ----
  window.speakGreeting = function (onEnd) {
    if (!("speechSynthesis" in window)) { toast("Sorry, this browser cannot play the spoken intro"); onEnd && onEnd(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      "Hi, I'm Faiz Fitrie, a second year Computer Networking student at Universiti Teknikal Malaysia Melaka. Welcome to my portfolio. Feel free to look around, and get in touch if you'd like to work together.");
    u.rate = 1; u.lang = "en-GB";
    u.onend = u.onerror = onEnd || null;
    speechSynthesis.speak(u);
  };

  // ---- Command palette ----
  const COMMANDS = [
    ...PAGES.map(p => ({ label: `Go to ${p.label}`, hint: p.key, run: () => (location.href = p.href) })),
    { label: "Switch dark / light theme", hint: "T", run: toggleTheme },
    { label: "Switch larger / normal text", hint: "A+", run: toggleTextSize },
    { label: "Copy email address", hint: "copy", run: () => copy(PROFILE.email, "Email") },
    { label: "Hear my spoken intro", hint: "audio", run: () => window.speakGreeting() },
    { label: "Open LinkedIn profile", hint: "link", run: () => window.open(PROFILE.linkedin, "_blank") },
    { label: "Open GitHub profile", hint: "link", run: () => window.open(PROFILE.github, "_blank") },
    { label: "Print / save resume as PDF", hint: "print", run: () => (location.href = "resume.html#print") }
  ];
  const pal = document.getElementById("palette");
  const palInput = document.getElementById("palette-input");
  const palList = document.getElementById("palette-list");
  let palItems = [], palActive = 0;
  function renderPalette() {
    const q = palInput.value.toLowerCase().trim();
    palItems = COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    palActive = Math.min(palActive, Math.max(0, palItems.length - 1));
    palList.innerHTML = palItems.length
      ? palItems.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === palActive}" data-i="${i}" class="${i === palActive ? "active" : ""}">${c.label}<small>${c.hint}</small></li>`).join("")
      : `<li class="muted">Nothing found. Try “projects”, “resume” or “contact”.</li>`;
    palInput.setAttribute("aria-activedescendant", palItems.length ? "pal-" + palActive : "");
    const act = palList.querySelector(".active"); act && act.scrollIntoView({ block: "nearest" });
  }
  // The search box closes on Escape, a click outside, or after choosing something
  function openPalette() { pal.classList.add("open"); pal.setAttribute("aria-hidden", "false"); palInput.value = ""; palActive = 0; renderPalette(); palInput.focus(); }
  const palOpener = document.getElementById("open-palette");
  function closePalette() { pal.classList.remove("open"); pal.setAttribute("aria-hidden", "true"); palOpener.focus(); }
  if (pal) {
    document.getElementById("open-palette").addEventListener("click", openPalette);
    pal.addEventListener("click", e => { if (e.target === pal) closePalette(); const li = e.target.closest("li[data-i]"); if (li) { closePalette(); palItems[+li.dataset.i].run(); } });
    palInput.addEventListener("input", () => { palActive = 0; renderPalette(); });
    palInput.addEventListener("keydown", e => {
      if (e.key === "Tab") { e.preventDefault(); return; }
      if (e.key.startsWith("Arrow") && !palItems.length) return;
      if (e.key === "ArrowDown") { palActive = (palActive + 1) % palItems.length; renderPalette(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { palActive = (palActive - 1 + palItems.length) % palItems.length; renderPalette(); e.preventDefault(); }
      else if (e.key === "Enter" && palItems[palActive]) { closePalette(); palItems[palActive].run(); }
      else if (e.key === "Escape") closePalette();
    });
  }

  // ---- Keyboard shortcuts ----
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal && (pal.classList.contains("open") ? closePalette() : openPalette()); return; }
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector(".modal-backdrop.open")) return;
    const page = PAGES.find(p => p.key === e.key);
    if (page) location.href = page.href;
    if (e.key.toLowerCase() === "t") toggleTheme();
  });

  // ---- Back to top ----
  const toTop = document.getElementById("to-top");
  if (toTop) {
    addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 500), { passive: true });
    toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }

  // ---- Reveal on scroll, skill bars, counters ----
  function activate(el) {
    el.classList.add("in");
    el.querySelectorAll(".bar i[data-level]").forEach(b => (b.style.width = b.dataset.level + "%"));
    el.querySelectorAll("[data-count]").forEach(countUp);
  }
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
    if (STATIC) { el.textContent = end.toFixed(dec) + (el.dataset.suffix || ""); return; }
    const t0 = performance.now(), dur = 1200;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec) + (el.dataset.suffix || "");
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  const reveals = document.querySelectorAll(".reveal");
  if (STATIC || !("IntersectionObserver" in window)) reveals.forEach(activate);
  else {
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { activate(en.target); io.unobserve(en.target); } }), { threshold: .12 });
    reveals.forEach(r => io.observe(r));
  }
  if (STATIC) document.querySelectorAll("details.more").forEach(d => (d.open = true));

  // Inline any icon placeholders: <span data-icon="mail"></span>
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ""; });

  // Report page height for the screenshot script
  window.addEventListener("load", () => {
    document.body.setAttribute("data-height", String(document.documentElement.scrollHeight));
  });
})();
