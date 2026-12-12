/* ==========================================================================
   ADITYA PALI BOGATI — MY DIGITAL WORLD · Core engine
   Data layer · rendering · navigation · AI assistant · gallery · security
   ========================================================================== */
(function () {
"use strict";

/* ==========================================================================
   1. DATA LAYER
   Everything the site shows lives here. The admin dashboard (admin.html)
   edits the same record in localStorage. No server required.
   ========================================================================== */
const DATA_KEY = "apb:data_v1";
const VISITOR_KEY = "apb:visitor_v1";
const RECENT_KEY = "apb:recent_v1";
const ANALYTICS_KEY = "apb:analytics_v1";
const RATE_KEY = "apb:rate_v1";
const LANG_KEY = "apb:lang_v1";
const MUSIC_KEY = "apb:music_v1";

const SOCIAL_DEFAULTS = [
  { id: "whatsapp",  name: "WhatsApp",   slug: "whatsapp",  color: "#25D366", url: "https://wa.me/9779763835564" },
  { id: "facebook",  name: "Facebook",   slug: "facebook",  color: "#1877F2", url: "https://www.facebook.com/aditya_pali" },
  { id: "instagram", name: "Instagram",  slug: "instagram", color: "#E4405F", url: "https://www.instagram.com/aditya_pali" },
  { id: "tiktok",    name: "TikTok",     slug: "tiktok",    color: "#69C9D0", url: "https://www.tiktok.com/@aditya_pali" },
  { id: "youtube",   name: "YouTube",    slug: "youtube",   color: "#FF0000", url: "https://www.youtube.com/@aditya_pali" },
  { id: "snapchat",  name: "Snapchat",   slug: "snapchat",  color: "#FFC300", url: "https://www.snapchat.com/add/aditya_pali" },
  { id: "telegram",  name: "Telegram",   slug: "telegram",  color: "#26A5E4", url: "https://t.me/aditya_pali" },
  { id: "x",         name: "X (Twitter)",slug: "x",         color: "#E7E9EA", url: "https://x.com/aditya_pali" },
  { id: "linkedin",  name: "LinkedIn",   slug: "linkedin",  color: "#0A66C2", url: "https://www.linkedin.com/in/aditya_pali" },
  { id: "pinterest", name: "Pinterest",  slug: "pinterest", color: "#BD081C", url: "https://www.pinterest.com/aditya_pali" },
  { id: "discord",   name: "Discord",    slug: "discord",   color: "#5865F2", url: "https://discord.com/users/aditya_pali" },
  { id: "github",    name: "GitHub",     slug: "github",    color: "#8B949E", url: "https://github.com/aditya_pali" },
  { id: "threads",   name: "Threads",    slug: "threads",   color: "#FFFFFF", url: "https://www.threads.net/@aditya_pali" },
  { id: "reddit",    name: "Reddit",     slug: "reddit",    color: "#FF4500", url: "https://www.reddit.com/user/aditya_pali" },
  { id: "messenger", name: "Messenger",  slug: "messenger", color: "#00B2FF", url: "https://m.me/aditya_pali" }
];

const DEFAULT_DATA = {
  profile: {
    fullName: "Aditya Pali Bogati",
    tagline: "My Digital World",
    headline: "WELCOME TO MY DIGITAL WORLD.",
    subtitle: "Discover My Journey, Creativity, Projects & Digital Presence.",
    location: "Mahendranagar, Nepal",
    website: "",
    email: "aadityapalibogati@gmail.com",
    whatsapp: "9779763835564",
    whatsappMessage: "Hello Aditya! I found your website and would love to connect.",
    photo: "assets/profile.jpg",
    intro: "I'm Aditya Pali Bogati, a curious creator from Mahendranagar, Nepal. I love exploring technology, building things for the web, experimenting with AI and telling stories through video. This website is my digital home — a place where my journey, creativity and projects come together.",
    education: "Student at Far Western University — currently in the first semester.",
    interests: "Web development, programming, artificial intelligence, video creation and creative design.",
    ambitions: "To keep learning every day, build meaningful digital products and grow into a skilled, impactful technologist.",
    achievements: "",
    footerIntro: "Creator, learner and builder from Mahendranagar, Nepal. Welcome to my digital world."
  },
  timeline: [
    { id: "t1", date: "2026", title: "My digital world goes live", text: "I built this personal website to share my journey, creativity and projects with the world." }
  ],
  skills: [
    { id: "s1", name: "HTML", category: "Web", level: 55, note: "Structuring clean, semantic web pages." },
    { id: "s2", name: "CSS", category: "Web", level: 55, note: "Styling modern, responsive interfaces." },
    { id: "s3", name: "JavaScript", category: "Web", level: 45, note: "Making websites interactive and alive." },
    { id: "s4", name: "Web Development", category: "Web", level: 50, note: "Learning how full websites are built." },
    { id: "s5", name: "Programming Basics", category: "Code", level: 45, note: "Practising logic and problem solving." },
    { id: "s6", name: "AI Tools", category: "AI", level: 40, note: "Exploring AI-assisted creation workflows." },
    { id: "s7", name: "Video Creation", category: "Creative", level: 40, note: "Planning, recording and editing videos." },
    { id: "s8", name: "Creative Design", category: "Creative", level: 45, note: "Experimenting with visuals and layout." }
  ],
  achievements: [],
  projects: [
    {
      id: "p1", title: "My Personal Website", category: "web", placeholder: false,
      description: "My own digital world — a futuristic, fully interactive portfolio with gallery, social hub, digital identity card and AI assistant. (You are looking at it!)",
      image: "", tech: ["HTML", "CSS", "JavaScript"], live: "#home", github: "", date: "2026", featured: true
    },
    {
      id: "p2", title: "Your Next Project", category: "programming", placeholder: true,
      description: "This is a placeholder slot. Add a real project with its description, preview image and links from the admin dashboard.",
      image: "", tech: [], live: "", github: "", date: "", featured: false
    },
    {
      id: "p3", title: "Creative / AI Experiment", category: "ai", placeholder: true,
      description: "Placeholder for your creative, AI-generated or video project. Manage it fully from the admin dashboard.",
      image: "", tech: [], live: "", github: "", date: "", featured: false
    }
  ],
  gallery: [
    { id: "g1", src: "assets/portrait.jpg", caption: "Aditya Pali Bogati — Mahendranagar, Nepal", category: "Portrait", placeholder: false }
  ],
  socials: SOCIAL_DEFAULTS.map(s => ({ ...s, url: s.url || "", followers: "" })),
  site: {
    theme: "dark",
    accent: "blue",
    language: "en",
    notifications: [],
    logoText: "Aditya.",
    fbAppId: ""
  },
  messages: []
};

/* ---- storage helpers ---- */
function deepMerge(base, extra) {
  if (Array.isArray(base)) return Array.isArray(extra) ? extra : base;
  if (base && typeof base === "object") {
    const out = { ...base };
    if (extra && typeof extra === "object") {
      Object.keys(extra).forEach(k => {
        out[k] = (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]))
          ? deepMerge(base[k], extra[k]) : extra[k];
      });
    }
    return out;
  }
  return extra !== undefined ? extra : base;
}
function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return structuredCloneSafe(DEFAULT_DATA);
    return deepMerge(structuredCloneSafe(DEFAULT_DATA), JSON.parse(raw));
  } catch (e) { return structuredCloneSafe(DEFAULT_DATA); }
}
function structuredCloneSafe(obj) { return JSON.parse(JSON.stringify(obj)); }
function saveData() {
  try { localStorage.setItem(DATA_KEY, JSON.stringify(DATA)); return true; }
  catch (e) { toast("Storage full", "Could not save — browser storage is full. Try removing large photos.", "error"); return false; }
}
let DATA = loadData();

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   2. TOASTS / NOTIFICATIONS
   ========================================================================== */
const toastStack = $("#toast-stack");
function toast(title, msg, type = "info", ms = 4200) {
  if (!toastStack) return;
  const el = document.createElement("div");
  el.className = "toast " + (type === "info" ? "" : type);
  el.innerHTML = `<div><b>${esc(title)}</b>${msg ? `<span>${esc(msg)}</span>` : ""}</div>`;
  toastStack.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 420); }, ms);
}

/* ==========================================================================
   3. THEME / ACCENT / LANGUAGE
   ========================================================================== */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  DATA.site.theme = theme; saveData();
}
function applyAccent(accent) {
  document.documentElement.setAttribute("data-accent", accent);
  DATA.site.accent = accent; saveData();
}
$("#theme-btn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  toast(next === "dark" ? "Dark mode" : "Light mode", "Theme updated.", "info", 2200);
});

const I18N = {
  en: {
    greeting: "Hello, I'm", welcomeLine1: "WELCOME TO MY", welcomeLine2: "DIGITAL WORLD.",
    subtitle: "Discover My Journey, Creativity, Projects & Digital Presence.",
    ctaExplore: "Explore My World", ctaAbout: "About Me", ctaPortfolio: "View Portfolio", ctaContact: "Contact Me",
    aboutLabel: "Get to know me", skillsLabel: "What I work with", portfolioLabel: "Selected work",
    projectsLabel: "Things I build", galleryLabel: "Moments", socialLabel: "My networks",
    identityLabel: "Share who I am", contactLabel: "Say hello"
  },
  ne: {
    greeting: "नमस्ते, म छु", welcomeLine1: "मेरो", welcomeLine2: "डिजिटल संसारमा स्वागत छ।",
    subtitle: "मेरो यात्रा, रचनात्मकता, परियोजना र डिजिटल उपस्थिति खोज्नुहोस्।",
    ctaExplore: "मेरो संसार हेर्नुहोस्", ctaAbout: "मेरो बारेमा", ctaPortfolio: "पोर्टफोलियो", ctaContact: "सम्पर्क गर्नुहोस्",
    aboutLabel: "मेरो बारेमा", skillsLabel: "मेरा सीपहरू", portfolioLabel: "छानिएका कामहरू",
    projectsLabel: "मेरा परियोजनाहरू", galleryLabel: "तस्बिरहरू", socialLabel: "सामाजिक सञ्जाल",
    identityLabel: "मेरो परिचय", contactLabel: "सम्पर्क"
  }
};
function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  $$("[data-i18n]").forEach(el => { const k = el.getAttribute("data-i18n"); if (dict[k]) el.textContent = dict[k]; });
  DATA.site.language = lang; saveData();
  localStorage.setItem(LANG_KEY, lang);
  $$("#lang-menu button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
}
$("#lang-btn").addEventListener("click", e => { e.stopPropagation(); $(".lang-wrap").classList.toggle("open"); });
$$("#lang-menu button").forEach(b => b.addEventListener("click", () => { applyLang(b.dataset.lang); $(".lang-wrap").classList.remove("open"); toast("Language", b.dataset.lang === "ne" ? "नेपाली भाषा चयन भयो।" : "English selected.", "info", 2200); }));
document.addEventListener("click", e => { if (!e.target.closest(".lang-wrap")) $(".lang-wrap").classList.remove("open"); });

/* ==========================================================================
   4. PROFILE RENDERING (everything data-driven)
   ========================================================================== */
const FALLBACK_HTML = `<div class="photo-fallback"><span>AP</span></div>`;
function setPhoto(imgEl, fallbackEl, src) {
  if (!imgEl) return;
  if (src) {
    imgEl.src = src; imgEl.hidden = false;
    imgEl.onerror = () => { imgEl.hidden = true; if (fallbackEl) fallbackEl.style.display = "grid"; };
    if (fallbackEl) fallbackEl.style.display = "none";
  } else {
    imgEl.hidden = true; imgEl.removeAttribute("src");
    if (fallbackEl) fallbackEl.style.display = "grid";
  }
}
function iconImg(slug, color, alt) {
  // LinkedIn was removed from Simple Icons — use the official colour logo from Iconify instead
  if (slug === "linkedin") return "https://api.iconify.design/logos/linkedin-icon.svg";
  const c = (color || "#4f8cff").replace("#", "");
  return `https://cdn.simpleicons.org/${slug}/${c}`;
}
function socialIconHTML(s, size) {
  const initial = esc(s.name.charAt(0));
  return `<img src="${iconImg(s.slug, s.color)}" alt="${esc(s.name)}" loading="lazy"
    onerror="this.outerHTML='<span class=\\'s-fallback\\'>${initial}</span>'">`;
}

function renderProfile() {
  const p = DATA.profile;
  document.title = `${p.fullName} | My Digital World`;
  $("#nav-logo .nav-logo-text").innerHTML = `${esc(p.fullName.split(" ")[0])}<span class="dot">.</span>`;

  setPhoto($("#profile-photo"), $("#photo-fallback"), p.photo);
  setPhoto($("#about-photo"), $("#about-photo-fallback"), p.photo);
  setPhoto($("#id-photo"), $("#id-photo-fallback"), p.photo);
  setPhoto($("#footer-photo"), $("#footer-photo-fallback"), p.photo);

  $("#typed-name").dataset.name = p.fullName;
  $("#hero-location").textContent = p.location;
  $("#about-name").textContent = p.fullName;
  $("#about-location").textContent = p.location;
  $("#about-intro").textContent = p.intro;
  $("#about-education").textContent = p.education || "Add your educational background from the admin dashboard.";
  $("#about-interests").textContent = p.interests || "—";
  $("#about-ambitions").textContent = p.ambitions || "—";
  $("#about-achievements").textContent = p.achievements || (DATA.achievements.length ? DATA.achievements.map(a => a.title).join(" · ") : "Achievements will be listed here once added.");
  $("#footer-name").textContent = p.fullName;
  $("#footer-copy-name").textContent = p.fullName;
  $("#footer-intro").textContent = p.footerIntro || p.intro;
  $("#contact-name").textContent = p.fullName;
  $("#contact-location").textContent = p.location;

  const emailEl = $("#contact-email");
  if (p.email) { emailEl.innerHTML = `<a href="mailto:${esc(p.email)}" style="color:var(--accent)">${esc(p.email)}</a>`; }
  else emailEl.textContent = "Not published";
  const phoneEl = $("#contact-phone");
  if (phoneEl) {
    const digits = (p.whatsapp || "").replace(/\D/g, "");
    if (digits) phoneEl.innerHTML = `<a href="tel:+${esc(digits)}" style="color:var(--accent)">+${esc(digits)}</a>`;
    else phoneEl.textContent = "Not published";
  }
  $("#contact-wa").textContent = p.whatsapp ? `+${p.whatsapp.replace(/\D/g, "")} — chat now` : "Number not published";

  // timeline
  const tl = $("#timeline-list");
  if (!DATA.timeline.length) tl.innerHTML = `<li class="timeline-empty">Your journey timeline will appear here. Add milestones from the admin dashboard.</li>`;
  else tl.innerHTML = DATA.timeline.map(t => `
    <li><span class="t-date">${esc(t.date || "")}</span>
      <p class="t-title">${esc(t.title)}</p>
      <p class="t-text">${esc(t.text || "")}</p></li>`).join("");

  // identity card
  $("#id-name").textContent = p.fullName;
  $("#id-tagline").textContent = p.tagline || "My Digital World";
  $("#id-location").textContent = p.location;
  const siteUrl = p.website || location.href.split("#")[0];
  $("#id-website").textContent = p.website || "Add your domain in the admin dashboard";
  $("#id-links").innerHTML = [
    p.email ? `<a href="mailto:${esc(p.email)}">✉️ Email</a>` : "",
    p.whatsapp ? `<a href="https://wa.me/${esc(p.whatsapp.replace(/\D/g, ""))}?text=${encodeURIComponent(p.whatsappMessage || "")}" target="_blank" rel="noopener">💬 WhatsApp</a>` : "",
    `<a href="#contact">📨 Contact Form</a>`
  ].join("");

  const activeSocials = DATA.socials.filter(s => s.url);
  $("#id-socials").innerHTML = activeSocials.slice(0, 8).map(s =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener" title="${esc(s.name)}">${socialIconHTML(s)}</a>`).join("")
    || `<span style="font-size:.8rem;color:#a9b6dd">Social links will appear here once added.</span>`;

  renderContactSocials();
  renderFooterSocials();
  renderQRs();
}

function miniSocialHTML(list, limit) {
  return list.slice(0, limit || 15).map(s => `
    <a href="${s.url ? esc(s.url) : "#social"}" ${s.url ? 'target="_blank" rel="noopener"' : ""} title="${esc(s.name)}" data-social="${esc(s.id)}">
      ${socialIconHTML(s)}
    </a>`).join("");
}
function renderContactSocials() { $("#contact-socials").innerHTML = miniSocialHTML(DATA.socials.filter(s => s.url), 8) || `<p style="font-size:.85rem;color:var(--muted)">Social links coming soon.</p>`; }
function renderFooterSocials() { $("#footer-socials").innerHTML = miniSocialHTML(DATA.socials.filter(s => s.url), 10); }

/* ==========================================================================
   5. SOCIAL HUB
   ========================================================================== */
function renderSocials() {
  const grid = $("#social-grid");
  grid.innerHTML = DATA.socials.map(s => {
    const hasUrl = !!s.url;
    const followers = s.followers ? `<p class="s-followers on">${esc(s.followers)} followers</p>` : `<p class="s-followers"></p>`;
    return `
    <article class="s-card reveal" style="--brand:${esc(s.color)}">
      <div class="s-ic">${socialIconHTML(s)}</div>
      <h3 class="s-name">${esc(s.name)}</h3>
      <p class="s-handle">${hasUrl ? esc(shortUrl(s.url)) : "Profile link not published yet"}</p>
      ${followers}
      <div class="s-actions">
        ${hasUrl
          ? `<a class="s-visit" href="${esc(s.url)}" target="_blank" rel="noopener">Visit Profile ↗</a>
             <button data-copy="${esc(s.url)}">⧉ Copy</button>`
          : `<button class="s-visit" data-missing="${esc(s.name)}">Visit Profile ↗</button>
             <button data-missing-copy="1">⧉ Copy</button>`}
      </div>
      ${hasUrl ? "" : `<p class="s-no-link">Add your real profile URL from the admin dashboard — no usernames are invented here.</p>`}
    </article>`;
  }).join("");

  grid.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copy, "Link copied")));
  grid.querySelectorAll("[data-missing]").forEach(b => b.addEventListener("click", () => toast("Link not set", `${b.dataset.missing} profile URL hasn't been added yet.`, "info")));
  grid.querySelectorAll("[data-missing-copy]").forEach(b => b.addEventListener("click", () => toast("Nothing to copy", "No profile URL has been added yet.", "info")));
  observeReveals();
}
function shortUrl(u) { try { return u.replace(/^https?:\/\//, "").replace(/\/$/, ""); } catch (e) { return u; } }

/* ==========================================================================
   6. SKILLS / ACHIEVEMENTS / STATS
   ========================================================================== */
let activeSkillCat = "All";
function renderSkills() {
  const cats = ["All", ...Array.from(new Set(DATA.skills.map(s => s.category).filter(Boolean)))];
  if (!cats.includes(activeSkillCat)) activeSkillCat = "All";
  $("#skill-tabs").innerHTML = cats.map(c =>
    `<button class="skill-tab ${c === activeSkillCat ? "active" : ""}" data-cat="${esc(c)}" role="tab">${esc(c)}</button>`).join("");
  $$("#skill-tabs .skill-tab").forEach(b => b.addEventListener("click", () => { activeSkillCat = b.dataset.cat; renderSkills(); }));

  const list = DATA.skills.filter(s => activeSkillCat === "All" || s.category === activeSkillCat);
  $("#skills-grid").innerHTML = list.length ? list.map(s => `
    <div class="skill-card reveal">
      <div class="sc-top"><span class="sc-name">${esc(s.name)}</span><span class="sc-cat">${esc(s.category || "Skill")}</span></div>
      <p class="sc-note">${esc(s.note || "")}</p>
      <div class="sc-bar"><span class="sc-fill" data-level="${Number(s.level) || 0}"></span></div>
      <div class="sc-val"><span>Self-assessed progress</span><b>${Number(s.level) || 0}%</b></div>
    </div>`).join("")
    : `<div class="empty-state"><b>No skills in this category yet</b>Add skills from the admin dashboard.</div>`;

  // achievements
  $("#ach-grid").innerHTML = DATA.achievements.length ? DATA.achievements.map(a => `
    <div class="ach-card reveal">
      <span class="ach-ic">${esc(a.icon || "🏅")}</span>
      <h5>${esc(a.title)}</h5>
      <p>${esc(a.note || "")}</p>
      ${a.date ? `<span class="ach-date">${esc(a.date)}</span>` : ""}
    </div>`).join("")
    : `<div class="ach-empty">🏆 No achievements added yet — real milestones only. Add yours from the admin dashboard.</div>`;

  updateCounters();
  observeReveals();
  animateFills();
}
function animateFills() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + "%"; io.unobserve(e.target); }
  }), { threshold: 0.4 });
  $$(".sc-fill").forEach(f => io.observe(f));
}
function updateCounters() {
  const projects = DATA.projects.length;
  const skills = DATA.skills.length;
  const socials = DATA.socials.length;
  const photos = DATA.gallery.filter(g => g.src).length + (DATA.profile.photo ? 1 : 0);
  const set = (id, v) => { const el = $(id); if (el) el.dataset.target = v; };
  set("#stat-projects", projects); set("#stat-skills", skills); set("#stat-socials", socials); set("#stat-photos", photos);
  set("#s-projects", projects); set("#s-skills", skills); set("#s-achievements", DATA.achievements.length); set("#s-platforms", socials);
  animateCounters();
}
function animateCounters() {
  $$(".counter").forEach(el => {
    const target = Number(el.dataset.target || el.dataset.countFrom || 0);
    if (el.dataset.done === String(target)) return;
    const start = Number(el.textContent.replace(/\D/g, "")) || 0;
    if (reduceMotion || start === target) { el.textContent = target; el.dataset.done = target; return; }
    const dur = 1100, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.dataset.done = target;
    };
    requestAnimationFrame(step);
  });
}

/* ==========================================================================
   7. PORTFOLIO & PROJECTS
   ========================================================================== */
const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Websites" },
  { id: "programming", label: "Programming" },
  { id: "creative", label: "Creative" },
  { id: "ai", label: "AI Projects" },
  { id: "video", label: "Video" },
  { id: "experiment", label: "Experiments" },
  { id: "other", label: "Other" }
];
const catLabel = id => (CATEGORIES.find(c => c.id === id) || { label: id || "Project" }).label;
let pfFilter = "all", prFilter = "all";

function projectMedia(p) {
  if (p.image) return `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
  return `<div class="pf-ph"><span>🖼</span>Preview image not added yet</div>`;
}
function renderFilters() {
  const html = CATEGORIES.map(c => `<button class="filter-btn ${c.id === "all" ? "active" : ""}" data-filter="${c.id}">${c.label}</button>`).join("");
  $("#portfolio-filters").innerHTML = html;
  $("#project-filters").innerHTML = html;
  $$("#portfolio-filters .filter-btn").forEach(b => b.addEventListener("click", () => { pfFilter = b.dataset.filter; renderPortfolio(); }));
  $$("#project-filters .filter-btn").forEach(b => b.addEventListener("click", () => { prFilter = b.dataset.filter; renderProjects(); }));
}
function renderPortfolio() {
  $$("#portfolio-filters .filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === pfFilter));
  const list = DATA.projects.filter(p => pfFilter === "all" || p.category === pfFilter);
  $("#portfolio-grid").innerHTML = list.length ? list.map(p => `
    <article class="pf-item" data-project="${esc(p.id)}">
      <span class="pf-tag">${esc(catLabel(p.category))}</span>
      ${p.placeholder ? `<span class="pf-badge-placeholder">PLACEHOLDER</span>` : ""}
      <div class="pf-media">${projectMedia(p)}</div>
      <div class="pf-overlay"><h4>${esc(p.title)}</h4><p>Click to view details</p></div>
    </article>`).join("")
    : `<div class="empty-state"><b>Nothing in this category yet</b>New work will appear here as it is added.</div>`;
  $$("#portfolio-grid .pf-item").forEach(el => el.addEventListener("click", () => openProject(el.dataset.project)));
}
function renderProjects() {
  $$("#project-filters .filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === prFilter));
  const list = DATA.projects.filter(p => prFilter === "all" || p.category === prFilter);
  $("#projects-grid").innerHTML = list.length ? list.map(p => `
    <article class="project-card reveal">
      <div class="pc-media">${p.image
        ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div class="pf-ph"><span>🖼</span>No preview yet</div>`}
        ${p.placeholder ? `<span class="pf-badge-placeholder">PLACEHOLDER</span>` : ""}
      </div>
      <div class="pc-body">
        <p class="pc-cat">${esc(catLabel(p.category))}${p.date ? " · " + esc(p.date) : ""}</p>
        <h3 class="pc-title">${esc(p.title)}</h3>
        <p class="pc-desc">${esc(p.description)}</p>
        ${p.tech && p.tech.length ? `<div class="pc-tech">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        <div class="pc-foot">
          <button class="primary" data-open="${esc(p.id)}">Details</button>
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        </div>
      </div>
    </article>`).join("")
    : `<div class="empty-state"><b>No projects in this category yet</b>Add your first project from the admin dashboard.</div>`;

  $$("#projects-grid [data-open]").forEach(b => b.addEventListener("click", () => openProject(b.dataset.open)));
  observeReveals();
  renderRecent();
}
function openProject(id) {
  const p = DATA.projects.find(x => x.id === id); if (!p) return;
  $("#pm-img").innerHTML = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : `<div class="pf-ph"><span>🖼</span>Preview image not added yet</div>`;
  $("#pm-cat").textContent = catLabel(p.category) + (p.date ? " · " + p.date : "");
  $("#pm-title").textContent = p.title;
  $("#pm-desc").textContent = p.description;
  $("#pm-tech").innerHTML = (p.tech || []).map(t => `<span>${esc(t)}</span>`).join("");
  $("#pm-links").innerHTML = [
    p.live ? `<a class="btn btn-primary btn-sm" href="${esc(p.live)}" target="_blank" rel="noopener">Live Project ↗</a>` : "",
    p.github ? `<a class="btn btn-outline btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""
  ].join("");
  openModal("#project-modal");
  pushRecent(p.title);
}
function pushRecent(title) {
  let list = []; try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) {}
  list = [title, ...list.filter(t => t !== title)].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  renderRecent();
}
function renderRecent() {
  let list = []; try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) {}
  const wrap = $("#recent-wrap");
  if (!list.length) { wrap.hidden = true; return; }
  wrap.hidden = false;
  $("#recent-chips").innerHTML = list.map(t => `<button data-title="${esc(t)}">${esc(t)}</button>`).join("");
  $$("#recent-chips button").forEach(b => b.addEventListener("click", () => {
    const p = DATA.projects.find(x => x.title === b.dataset.title);
    if (p) openProject(p.id); else toast("Not found", "That project is no longer listed.", "info");
  }));
}

/* ==========================================================================
   8. GALLERY + LIGHTBOX + SLIDESHOW
   ========================================================================== */
let gFilter = "All", lbIndex = 0, lbZoom = 1, slideshowTimer = null;
function renderGallery() {
  const cats = ["All", ...Array.from(new Set(DATA.gallery.map(g => g.category).filter(Boolean)))];
  $("#gallery-filters").innerHTML = cats.map(c =>
    `<button class="filter-btn ${c === gFilter ? "active" : ""}" data-gcat="${esc(c)}">${esc(c)}</button>`).join("");
  $$("#gallery-filters .filter-btn").forEach(b => b.addEventListener("click", () => { gFilter = b.dataset.gcat; renderGallery(); }));

  const list = galleryList();
  $("#gallery-grid").innerHTML = list.length ? list.map((g, i) => g.src
    ? `<figure class="g-item" data-i="${i}">
         <img src="${esc(g.src)}" alt="${esc(g.caption || "Gallery photo")}" loading="lazy">
         <span class="g-cat">${esc(g.category || "Photo")}</span>
         <figcaption class="g-cap">${esc(g.caption || "")}</figcaption>
       </figure>`
    : `<div class="g-item g-placeholder" data-i="${i}"><div><span>📷</span>${esc(g.caption || "Photo slot")}<br><small>Add photos from the admin dashboard</small></div></div>`
  ).join("") : `<div class="empty-state"><b>Gallery is empty</b>Upload photographs from the admin dashboard.</div>`;

  $$("#gallery-grid .g-item").forEach(el => el.addEventListener("click", () => openLightbox(Number(el.dataset.i))));
}
function galleryList() { return DATA.gallery.filter(g => gFilter === "All" || g.category === gFilter); }

function openLightbox(i) {
  const list = galleryList().filter(g => g.src);
  if (!list.length) { toast("No photos", "Add photographs first from the admin dashboard.", "info"); return; }
  lbIndex = ((i % list.length) + list.length) % list.length;
  lbZoom = 1;
  $("#lb-img").src = list[lbIndex].src;
  $("#lb-cap").textContent = list[lbIndex].caption || "";
  $("#lb-count").textContent = `${lbIndex + 1} / ${list.length}`;
  $("#lb-img").style.transform = "scale(1)";
  $("#lightbox").hidden = false;
  document.body.classList.add("no-scroll");
}
function closeLightbox() { $("#lightbox").hidden = true; document.body.classList.remove("no-scroll"); stopSlideshow(); }
function lbMove(d) {
  const list = galleryList().filter(g => g.src); if (!list.length) return;
  lbIndex = (lbIndex + d + list.length) % list.length;
  lbZoom = 1;
  $("#lb-img").src = list[lbIndex].src;
  $("#lb-cap").textContent = list[lbIndex].caption || "";
  $("#lb-count").textContent = `${lbIndex + 1} / ${list.length}`;
  $("#lb-img").style.transform = "scale(1)";
}
function lbSetZoom(z) { lbZoom = Math.max(1, Math.min(4, z)); $("#lb-img").style.transform = `scale(${lbZoom})`; }
function startSlideshow() {
  const list = galleryList().filter(g => g.src);
  if (list.length < 2) { toast("Slideshow", "At least two photos are needed.", "info"); return; }
  openLightbox(0);
  slideshowTimer = setInterval(() => lbMove(1), 3200);
  $("#slideshow-btn").textContent = "⏸ Stop Slideshow";
  toast("Slideshow started", "Photos will advance automatically.", "success", 2600);
}
function stopSlideshow() {
  if (slideshowTimer) { clearInterval(slideshowTimer); slideshowTimer = null; }
  const b = $("#slideshow-btn"); if (b) b.textContent = "▶ Start Slideshow";
}
$("#slideshow-btn").addEventListener("click", () => slideshowTimer ? stopSlideshow() : startSlideshow());
$("#lb-close").addEventListener("click", closeLightbox);
$("#lb-prev").addEventListener("click", () => lbMove(-1));
$("#lb-next").addEventListener("click", () => lbMove(1));
$("#lb-zoom-in").addEventListener("click", () => lbSetZoom(lbZoom + 0.5));
$("#lb-zoom-out").addEventListener("click", () => lbSetZoom(lbZoom - 0.5));
$("#lb-reset").addEventListener("click", () => lbSetZoom(1));
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
$("#lb-img").addEventListener("wheel", e => { e.preventDefault(); lbSetZoom(lbZoom + (e.deltaY < 0 ? 0.25 : -0.25)); }, { passive: false });
let touchX = null;
$("#lightbox").addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
$("#lightbox").addEventListener("touchend", e => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 55) lbMove(dx < 0 ? 1 : -1);
  touchX = null;
});

/* ==========================================================================
   9. MODALS
   ========================================================================== */
function openModal(sel) { const m = $(sel); if (!m) return; m.hidden = false; document.body.classList.add("no-scroll"); }
function closeModals() { $$(".modal").forEach(m => m.hidden = true); document.body.classList.remove("no-scroll"); }
$$("[data-close-modal]").forEach(b => b.addEventListener("click", closeModals));
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModals(); }));
$$("[data-open-privacy]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); openModal("#privacy-modal"); }));
$$("[data-open-terms]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); openModal("#terms-modal"); }));

/* ==========================================================================
   10. NAVIGATION
   ========================================================================== */
const header = $("#site-header"), navMenu = $("#nav-menu"), navToggle = $("#nav-toggle");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  $("#scroll-progress").style.width = pct + "%";
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("no-scroll", open);
});
function closeMobileNav() {
  navMenu.classList.remove("open"); navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll");
}
$$(".nav-link").forEach(l => l.addEventListener("click", e => {
  const parent = l.parentElement;
  if (parent.classList.contains("has-dropdown") && window.innerWidth <= 960 && !parent.classList.contains("open")) {
    e.preventDefault(); parent.classList.add("open"); return;
  }
  closeMobileNav();
}));
$$(".nav-dropdown a").forEach(a => a.addEventListener("click", () => { closeMobileNav(); $$(".has-dropdown").forEach(d => d.classList.remove("open")); }));

// active section
const sectionEls = $$("main section[id]");
const activeObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    $$(".nav-link").forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    trackSection(e.target.id);
  }
}), { rootMargin: "-40% 0px -55% 0px" });
sectionEls.forEach(s => activeObs.observe(s));

// portfolio dropdown filters
$$("#portfolio-filter-menu a").forEach(a => a.addEventListener("click", () => {
  pfFilter = a.dataset.filter; renderPortfolio();
}));

// back to top
$("#to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

// explore button -> search palette
$("#explore-btn").addEventListener("click", () => openSearch());

// notifications
function renderNotifications() {
  const list = DATA.site.notifications || [];
  const dot = $("#notif-dot");
  const seen = JSON.parse(localStorage.getItem("apb:notif_seen") || "[]");
  dot.hidden = !list.some(n => !seen.includes(n.id));
  $("#notif-list").innerHTML = list.length
    ? list.map(n => `<li><b>${esc(n.title)}</b>${esc(n.text || "")}</li>`).join("")
    : `<li class="notif-empty">No notifications right now.</li>`;
}
$("#notif-btn").addEventListener("click", e => {
  e.stopPropagation();
  const p = $("#notif-panel");
  p.hidden = !p.hidden;
  if (!p.hidden) {
    const seen = (DATA.site.notifications || []).map(n => n.id);
    localStorage.setItem("apb:notif_seen", JSON.stringify(seen));
    $("#notif-dot").hidden = true;
  }
});
document.addEventListener("click", e => { if (!e.target.closest("#notif-panel") && !e.target.closest("#notif-btn")) $("#notif-panel").hidden = true; });

/* ==========================================================================
   11. SEARCH / EXPLORE PALETTE
   ========================================================================== */
const searchModal = $("#search-modal"), searchInput = $("#search-input"), searchResults = $("#search-results");
function buildSearchIndex() {
  const items = [];
  sectionEls.forEach(s => {
    const title = s.querySelector(".section-title");
    items.push({ kind: "Section", icon: "🧭", title: title ? title.textContent.trim() : s.id, sub: "Jump to section", action: () => scrollToId(s.id) });
  });
  DATA.projects.forEach(p => items.push({ kind: "Project", icon: "🚀", title: p.title, sub: catLabel(p.category), action: () => openProject(p.id) }));
  DATA.skills.forEach(s => items.push({ kind: "Skill", icon: "⚡", title: s.name, sub: "Skill · " + (s.category || ""), action: () => scrollToId("skills") }));
  DATA.socials.filter(s => s.url).forEach(s => items.push({ kind: "Social", icon: "🔗", title: s.name, sub: "Open profile", action: () => window.open(s.url, "_blank", "noopener") }));
  items.push({ kind: "Page", icon: "🛡", title: "Privacy Policy", sub: "Legal", action: () => openModal("#privacy-modal") });
  items.push({ kind: "Page", icon: "📄", title: "Terms & Conditions", sub: "Legal", action: () => openModal("#terms-modal") });
  items.push({ kind: "Page", icon: "✦", title: "Ask Aditya's AI Assistant", sub: "Chat about this portfolio", action: () => openAI() });
  items.push({ kind: "Page", icon: "⚙", title: "Admin Dashboard", sub: "Manage this website", action: () => window.open("admin.html", "_blank", "noopener") });
  items.push({ kind: "Page", icon: "404", title: "Custom 404 Page", sub: "See the not-found experience", action: () => window.open("404.html", "_blank", "noopener") });
  return items;
}
function openSearch() {
  searchModal.hidden = false; document.body.classList.add("no-scroll");
  searchInput.value = ""; renderSearch(""); setTimeout(() => searchInput.focus(), 60);
}
function closeSearch() { searchModal.hidden = true; document.body.classList.remove("no-scroll"); }
function renderSearch(q) {
  const items = buildSearchIndex();
  const ql = q.trim().toLowerCase();
  const list = ql ? items.filter(i => (i.title + " " + i.sub).toLowerCase().includes(ql)) : items.slice(0, 8);
  searchResults.innerHTML = list.length ? list.map((i, idx) => `
    <li data-idx="${idx}" class="${idx === 0 ? "selected" : ""}">
      <span class="sr-ic">${i.icon}</span>
      <span class="sr-main"><b>${esc(i.title)}</b><span>${esc(i.sub)}</span></span>
      <span class="sr-kind">${i.kind}</span>
    </li>`).join("") : `<li class="search-empty">No results — try "projects", "skills", "gallery"…</li>`;
  $$("#search-results li[data-idx]").forEach(li => li.addEventListener("click", () => { closeSearch(); list[Number(li.dataset.idx)].action(); }));
  searchResults._list = list;
}
function scrollToId(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
searchInput.addEventListener("input", () => renderSearch(searchInput.value));
searchModal.addEventListener("click", e => { if (e.target === searchModal) closeSearch(); });
$("#search-btn").addEventListener("click", openSearch);
searchInput.addEventListener("keydown", e => {
  const items = $$("#search-results li[data-idx]");
  let sel = items.findIndex(li => li.classList.contains("selected"));
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!items.length) return;
    items[sel]?.classList.remove("selected");
    sel = e.key === "ArrowDown" ? (sel + 1) % items.length : (sel - 1 + items.length) % items.length;
    items[sel].classList.add("selected");
    items[sel].scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    const list = searchResults._list || [];
    if (list[sel >= 0 ? sel : 0]) { closeSearch(); list[sel >= 0 ? sel : 0].action(); }
  }
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); searchModal.hidden ? openSearch() : closeSearch(); }
  if (e.key === "Escape") {
    if (!searchModal.hidden) closeSearch();
    closeModals();
    if (!$("#lightbox").hidden) closeLightbox();
    if (!$("#ai-panel").hidden) closeAI();
  }
  if (!$("#lightbox").hidden) {
    if (e.key === "ArrowLeft") lbMove(-1);
    if (e.key === "ArrowRight") lbMove(1);
  }
});

/* ==========================================================================
   12. AI ASSISTANT (local knowledge base — no external API, no keys)
   ========================================================================== */
const aiPanel = $("#ai-panel"), aiMsgs = $("#ai-msgs");
function openAI() { aiPanel.hidden = false; if (!aiMsgs.children.length) aiGreet(); setTimeout(() => $("#ai-text").focus(), 80); }
function closeAI() { aiPanel.hidden = true; }
$("#ai-float").addEventListener("click", () => aiPanel.hidden ? openAI() : closeAI());
$("#ai-close").addEventListener("click", closeAI);
$$("[data-open-ai]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); closeMobileNav(); openAI(); }));

const AI_CHIPS = ["Who is Aditya?", "His skills", "Show projects", "Contact him", "Social links", "Take me to the gallery"];
function aiGreet() {
  aiMsgs.innerHTML = "";
  aiPush("bot", "Hi! I'm <b>Aditya's AI Assistant</b> 🤖 — ask me anything about this portfolio: skills, projects, gallery, contact or how to navigate.");
  $("#ai-chips").innerHTML = AI_CHIPS.map(c => `<button data-chip="${esc(c)}">${esc(c)}</button>`).join("");
  $$("#ai-chips button").forEach(b => b.addEventListener("click", () => aiSend(b.dataset.chip)));
}
function aiPush(who, html) {
  const el = document.createElement("div");
  el.className = "msg " + who;
  el.innerHTML = html;
  aiMsgs.appendChild(el);
  aiMsgs.scrollTop = aiMsgs.scrollHeight;
  return el;
}
function aiTyping() { return aiPush("bot", `<span class="typing"><i></i><i></i><i></i></span>`); }

function aiAnswer(qRaw) {
  const q = qRaw.toLowerCase();
  const p = DATA.profile;
  const has = (...words) => words.some(w => q.includes(w));

  if (has("hello", "hi ", "hey", "namaste", "who are you", "what are you"))
    return `I'm <b>Aditya's AI Assistant</b>, a guide to this website. I can tell you about <b>Aditya Pali Bogati</b>, his skills, projects, gallery and how to get in touch.`;

  if (has("who is", "about aditya", "about you", "introduce", "aditya who", "yourself", "bio"))
    return `<b>${esc(p.fullName)}</b> is a creator from <b>${esc(p.location)}</b>. ${esc(p.intro)}<br><br>👉 <a href="#about" data-nav="about">Read the full About section</a>`;

  if (has("skill", "can do", "ability", "technolog", "stack"))
    return `Aditya is currently working with: <b>${esc(DATA.skills.map(s => s.name).join(", "))}</b>.<br><br>Levels are self-assessed and honest — see <a href="#skills" data-nav="skills">My Skills</a> for details.`;

  if (has("project", "portfolio", "work", "built", "made"))
    return `There ${DATA.projects.length === 1 ? "is 1 project" : "are " + DATA.projects.length + " projects"} listed: <b>${esc(DATA.projects.map(x => x.title).join(", "))}</b>.<br><br>👉 <a href="#projects" data-nav="projects">View all projects</a>`;

  if (has("photo", "gallery", "picture", "image"))
    return `The photo gallery has ${DATA.gallery.filter(g => g.src).length} photo(s) so far. <a href="#gallery" data-nav="gallery">Open the gallery</a> — you can click any photo to zoom, or start a slideshow.`;

  if (has("social", "instagram", "facebook", "tiktok", "youtube", "follow", "linkedin", "twitter", "github"))
    return `Aditya's connected platforms are listed in <a href="#social" data-nav="social">My Social World</a>.<br><br>${DATA.socials.filter(s => s.url).length ? "Active: <b>" + esc(DATA.socials.filter(s => s.url).map(s => s.name).join(", ")) + "</b>" : "Profile links haven't been published yet — they will appear here as soon as they're added."}`;

  if (has("whatsapp", "chat"))
    return p.whatsapp
      ? `You can chat on WhatsApp: <a href="https://wa.me/${esc(p.whatsapp.replace(/\D/g, ""))}?text=${encodeURIComponent(p.whatsappMessage || "")}" target="_blank" rel="noopener">open WhatsApp chat</a>, or use the floating green button.`
      : `Aditya's WhatsApp number isn't public right now — the best way to reach him is the <a href="#contact" data-nav="contact">contact form</a>.`;

  if (has("contact", "email", "reach", "hire", "message", "talk"))
    return `You can reach Aditya through the <a href="#contact" data-nav="contact">contact form</a> (name, email, subject, message).${p.email ? `<br>Or email directly: <b>${esc(p.email)}</b>` : " His email is not published publicly."}`;

  if (has("location", "where", "live", "nepal"))
    return `Aditya is based in <b>${esc(p.location)}</b> 🇳🇵 and works with people worldwide online.`;

  if (has("education", "study", "school", "college", "degree"))
    return p.education
      ? `Aditya's education: ${esc(p.education)}`
      : `Education details haven't been published yet. They'll appear in <a href="#about" data-nav="about">About Me</a> once added.`;

  if (has("card", "identity", "qr", "business"))
    return `Grab his <a href="#identity" data-nav="identity">Digital Identity card</a> — you can download it as an image, share it, or scan its QR code to open this website.`;

  if (has("navigate", "where is", "how do i", "find", "go to", "section"))
    return `Quick map of this site:<br>• <a href="#home" data-nav="home">Home</a> — welcome<br>• <a href="#about" data-nav="about">About Me</a><br>• <a href="#skills" data-nav="skills">My Skills</a><br>• <a href="#portfolio" data-nav="portfolio">Portfolio</a><br>• <a href="#projects" data-nav="projects">Projects</a><br>• <a href="#gallery" data-nav="gallery">Gallery</a><br>• <a href="#social" data-nav="social">Social Hub</a><br>• <a href="#identity" data-nav="identity">Digital Identity</a><br>• <a href="#contact" data-nav="contact">Contact</a><br><br>Tip: press <b>Ctrl+K</b> to search anything.`;

  if (has("download", "share"))
    return `You can download his <a href="#identity" data-nav="identity">digital card</a>, share the profile, or copy the website link from the Digital Identity section. There's also a "Share This Website" link in the footer.`;

  if (has("achievement", "award", "certificate"))
    return DATA.achievements.length
      ? `Achievements: <b>${esc(DATA.achievements.map(a => a.title).join(", "))}</b>`
      : `No achievements have been published yet — Aditya only lists real ones. They'll show up in <a href="#skills" data-nav="skills">Skills &amp; Achievements</a>.`;

  if (has("thanks", "thank you", "cool", "nice", "awesome"))
    return `Thank you! 😊 Feel free to explore — press <b>Ctrl+K</b> anytime to jump anywhere, or open the <a href="#contact" data-nav="contact">contact form</a> to say hello.`;

  // fuzzy: find best matching knowledge
  const kb = [
    { words: ["about", "bio", "intro", "who"], nav: "about", text: "About section" },
    { words: ["skill", "learn"], nav: "skills", text: "Skills section" },
    { words: ["portfolio", "gallery of work"], nav: "portfolio", text: "Portfolio" },
    { words: ["project", "code", "build"], nav: "projects", text: "Projects section" },
    { words: ["photo", "picture", "image"], nav: "gallery", text: "Gallery" },
    { words: ["social", "follow", "link"], nav: "social", text: "Social Hub" },
    { words: ["card", "qr", "identity"], nav: "identity", text: "Digital Identity" },
    { words: ["contact", "email", "message"], nav: "contact", text: "Contact section" }
  ];
  const hit = kb.find(k => k.words.some(w => q.includes(w)));
  if (hit) return `That sounds like the <a href="#${hit.nav}" data-nav="${hit.nav}">${hit.text}</a> — let's go there! You can also press <b>Ctrl+K</b> to search the whole site.`;

  return `I'm not sure about that one yet 🤔 Try asking about <b>skills</b>, <b>projects</b>, <b>gallery</b>, <b>social links</b>, <b>contact</b> or how to <b>navigate</b> the site.`;
}
function aiSend(text) {
  const t = (text || "").trim(); if (!t) return;
  aiPush("user", esc(t));
  const typing = aiTyping();
  setTimeout(() => {
    typing.remove();
    const answer = aiAnswer(t);
    const el = aiPush("bot", answer);
    el.querySelectorAll("a[data-nav]").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); closeAI(); scrollToId(a.dataset.nav); }));
  }, 500 + Math.random() * 500);
}
$("#ai-form").addEventListener("submit", e => { e.preventDefault(); const v = $("#ai-text").value; $("#ai-text").value = ""; aiSend(v); });

/* ==========================================================================
   13. CONTACT FORM (validation + honeypot + rate limit)
   ========================================================================== */
const contactForm = $("#contact-form");
const formOpenedAt = Date.now();
function setErr(id, msg) {
  const input = $("#" + id); if (!input) return;
  const small = $(`.field-err[data-for="${id}"]`);
  input.closest(".form-group").classList.toggle("invalid", !!msg);
  if (small) small.textContent = msg || "";
}
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
contactForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#cf-name").value.trim(), email = $("#cf-email").value.trim(),
        subject = $("#cf-subject").value.trim(), message = $("#cf-message").value.trim();
  let ok = true;
  setErr("cf-name", name.length < 2 ? "Please enter your name (min 2 characters)." : "");
  if (name.length < 2) ok = false;
  setErr("cf-email", !validEmail(email) ? "Please enter a valid email address." : "");
  if (!validEmail(email)) ok = false;
  setErr("cf-subject", subject.length < 3 ? "Please add a subject (min 3 characters)." : "");
  if (subject.length < 3) ok = false;
  setErr("cf-message", message.length < 10 ? "Please write at least 10 characters." : "");
  if (message.length < 10) ok = false;
  if (!ok) { $("#form-status").textContent = "Please fix the highlighted fields."; $("#form-status").className = "form-status error"; return; }

  // spam protection: honeypot
  if ($("#website-field").value) { $("#form-status").textContent = "Thank you! Your message was received."; $("#form-status").className = "form-status success"; contactForm.reset(); return; }
  // spam protection: too-fast submission
  if (Date.now() - formOpenedAt < 2500) { $("#form-status").textContent = "Please take a moment and try again."; $("#form-status").className = "form-status error"; return; }
  // spam protection: rate limit (3 per 10 minutes)
  let rate = []; try { rate = JSON.parse(localStorage.getItem(RATE_KEY) || "[]"); } catch (err) {}
  rate = rate.filter(t => Date.now() - t < 10 * 60 * 1000);
  if (rate.length >= 3) { $("#form-status").textContent = "Too many messages sent recently — please try again in a few minutes."; $("#form-status").className = "form-status error"; return; }
  rate.push(Date.now()); localStorage.setItem(RATE_KEY, JSON.stringify(rate));

  DATA.messages.unshift({ id: uid(), name, email, subject, message, date: new Date().toISOString(), read: false });
  saveData();

  $("#form-status").textContent = `Thank you, ${name}! Your message has been delivered successfully ✅`;
  $("#form-status").className = "form-status success";
  toast("Message sent", "Thanks for reaching out — it's now in the inbox.", "success");
  contactForm.reset();
  trackEvent("contact_form_submit");
});

/* ==========================================================================
   14. WHATSAPP FLOAT
   ========================================================================== */
$("#wa-float").addEventListener("click", e => {
  const p = DATA.profile;
  if (p.whatsapp) {
    e.preventDefault();
    window.open(`https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(p.whatsappMessage || "Hello!")}`, "_blank", "noopener");
    trackEvent("whatsapp_click");
  } else {
    e.preventDefault();
    toast("WhatsApp not configured", "The number is kept private until it's added in the admin dashboard.", "info");
    scrollToId("contact");
  }
});

/* ==========================================================================
   15. SHARE / COPY / DIGITAL CARD
   ========================================================================== */
function copyText(text, label) {
  const done = () => toast(label || "Copied", text.length > 60 ? text.slice(0, 57) + "…" : text, "success", 2600);
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); cb(); } catch (e) { toast("Copy failed", "Please copy manually.", "error"); }
  ta.remove();
}
$("#copy-site-btn").addEventListener("click", () => copyText(DATA.profile.website || location.href.split("#")[0], "Website link copied"));

$("#share-profile-btn").addEventListener("click", async () => {
  const p = DATA.profile;
  const data = { title: p.fullName, text: `${p.fullName} — ${p.tagline}`, url: p.website || location.href.split("#")[0] };
  if (navigator.share) { try { await navigator.share(data); trackEvent("share"); } catch (e) {} }
  else copyText(data.url, "Profile link copied — share it anywhere!");
});
$("#footer-share").addEventListener("click", e => { e.preventDefault(); $("#share-profile-btn").click(); });

$("#download-card-btn").addEventListener("click", async () => {
  const card = $("#id-card");
  if (window.html2canvas) {
    toast("Rendering card", "Preparing your downloadable image…", "info", 2200);
    try {
      const canvas = await html2canvas(card, { backgroundColor: "#0d1430", scale: 2, useCORS: true });
      const a = document.createElement("a");
      a.download = `${DATA.profile.fullName.replace(/\s+/g, "-")}-digital-card.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast("Downloaded", "Digital card saved as PNG.", "success");
      trackEvent("card_download");
      return;
    } catch (e) {}
  }
  toast("Unavailable offline", "Card rendering needs the internet connection for the first load. Try again.", "error");
});

/* QR codes */
function renderQRs() {
  try {
    const url = DATA.profile.website || location.href.split("#")[0];
    ["#id-qr-mini", "#id-qr-lg"].forEach(sel => {
      const el = $(sel); if (!el) return;
      el.innerHTML = "";
      if (window.QRCode) {
        new QRCode(el, { text: url, width: sel === "#id-qr-lg" ? 152 : 62, height: sel === "#id-qr-lg" ? 152 : 62, correctLevel: QRCode.CorrectLevel.M });
      } else {
        el.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}" alt="QR code to this website">`;
      }
    });
  } catch (e) { console.warn("QR render skipped:", e); }
}
$("#download-qr-btn").addEventListener("click", () => {
  const url = DATA.profile.website || location.href.split("#")[0];
  const canvas = $("#id-qr-lg canvas"), img = $("#id-qr-lg img");
  if (canvas) {
    const a = document.createElement("a");
    a.download = "aditya-digital-world-qr.png";
    a.href = canvas.toDataURL("image/png"); a.click();
    toast("QR downloaded", "Save it, print it, share it!", "success");
  } else if (img) {
    window.open(img.src, "_blank", "noopener");
    toast("QR opened", "Right-click the image and choose 'Save image as…'.", "info");
  } else {
    window.open(`https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=${encodeURIComponent(url)}`, "_blank", "noopener");
  }
});
window.addEventListener("load", () => setTimeout(renderQRs, 400));

/* ==========================================================================
   16. CLOCK / DATE / COUNTERS / REVEALS
   ========================================================================== */
function tickClock() {
  const now = new Date();
  $("#live-clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  $("#live-date").textContent = now.toLocaleDateString([], { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}
setInterval(tickClock, 1000); tickClock();
$("#current-year").textContent = new Date().getFullYear();

const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); revealObs.unobserve(e.target); }
}), { threshold: 0.12 });
function observeReveals() { $$(".reveal:not(.show)").forEach(el => revealObs.observe(el)); }

/* ==========================================================================
   17. PARTICLES / CURSOR / TILT
   ========================================================================== */
function initParticles() {
  if (reduceMotion) return;
  const canvas = $("#hero-particles"), ctx = canvas.getContext("2d");
  let w, h, dots = [];
  function resize() {
    w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight;
    const n = Math.min(70, Math.floor(w / 22));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6
    }));
  }
  function loop() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7);
      ctx.fillStyle = "rgba(120,160,255,0.5)"; ctx.fill();
    });
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.hypot(dx, dy);
      if (dist < 120) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(120,160,255,${0.16 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.7; ctx.stroke();
      }
    }
    requestAnimationFrame(loop);
  }
  resize(); window.addEventListener("resize", resize); loop();
}
function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches || reduceMotion) return;
  const dot = $("#cursor-dot"), ring = $("#cursor-ring");
  document.body.classList.add("cursor-on");
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
  });
  (function follow() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
    requestAnimationFrame(follow);
  })();
  document.addEventListener("mouseover", e => {
    ring.classList.toggle("hovering", !!e.target.closest("a, button, input, textarea, .g-item, .pf-item"));
  });
}
function initTilt() {
  const frame = $("#photo-frame"); if (!frame || reduceMotion) return;
  const visual = frame.closest(".hero-visual");
  visual.addEventListener("mousemove", e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  });
  visual.addEventListener("mouseleave", () => { frame.style.transform = ""; });
}
function initOrbParallax() {
  if (reduceMotion) return;
  const orbs = $$(".hero-orbs .orb");
  document.addEventListener("mousemove", e => {
    const x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
    orbs.forEach((o, i) => {
      const depth = (i + 1) * 9;
      o.style.marginLeft = `${x * depth}px`;
      o.style.marginTop = `${y * depth}px`;
    });
  });
}

/* ==========================================================================
   18. BACKGROUND MUSIC (WebAudio ambient pad — no audio files needed)
   ========================================================================== */
let audioCtx = null, musicNodes = [], musicOn = false;
function startMusic() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const master = audioCtx.createGain();
    master.gain.value = 0.0;
    master.connect(audioCtx.destination);
    const freqs = [130.81, 164.81, 196.00, 246.94]; // C3 E3 G3 B3 — soft pad
    freqs.forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = i % 2 ? "sine" : "triangle";
      osc.frequency.value = f;
      g.gain.value = 0.05 / (i + 1);
      const lfo = audioCtx.createOscillator();
      const lfoG = audioCtx.createGain();
      lfo.frequency.value = 0.06 + i * 0.03;
      lfoG.gain.value = 0.02;
      lfo.connect(lfoG); lfoG.connect(g.gain);
      osc.connect(g); g.connect(master);
      osc.start(); lfo.start();
      musicNodes.push(osc, lfo);
    });
    master.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 2);
    musicNodes.push(master);
    musicOn = true;
    $("#music-btn").classList.add("playing");
    const amb = $("#mh-ambient"); if (amb) amb.classList.add("active");
    toast("Music on", "Ambient background pad playing.", "success", 2600);
  } catch (e) { toast("Audio unavailable", "Your browser blocked audio playback.", "error"); }
}
function stopMusic(silent) {
  musicNodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch (e) {} });
  musicNodes = []; musicOn = false;
  $("#music-btn").classList.remove("playing");
  const amb = $("#mh-ambient"); if (amb) amb.classList.remove("active");
  if (!silent) toast("Music off", "Ambient pad stopped.", "info", 2200);
}
$("#music-btn").addEventListener("click", () => { openModal("#music-modal"); mhOpen(); });

/* ==========================================================================
   18b. MUSIC HUB — thousands of free tracks (iTunes previews + Internet Archive)
   ========================================================================== */
const MH = {
  queue: [], pool: [], shown: 60, index: -1, playingKey: null, statusText: "",
  pane: "discover", loaded: false, loading: false, built: false, tradLoaded: false,
  favs: [], vol: 0.8, listening: false, rec: null, errs: 0, micTimer: null
};
const MH_GENRES = [
  ["Trending", "top hits"], ["Pop", "pop"], ["Rock", "rock"], ["Hip-Hop", "hip hop"],
  ["R&B", "r and b"], ["Dance", "dance"], ["Country", "country"], ["Jazz", "jazz"],
  ["Classical", "classical"], ["Latin", "latin"], ["Reggae", "reggae"], ["K-Pop", "k pop"],
  ["Bollywood", "bollywood"], ["Folk", "folk music"], ["Indie", "indie"], ["Metal", "metal"],
  ["Ambient", "ambient music"], ["World", "world music"]
];
const MH_TRAD_CATS = [
  ["Nepali Folk", "nepali folk songs"],
  ["Nepali Traditional", "nepali traditional music"],
  ["Dohori & Geet", "dohori nepali song"],
  ["Indian Classical", "indian classical music"],
  ["Himalayan / Tibetan", "tibetan music"],
  ["Devotional Bhajan", "bhajan songs"],
  ["World Folk", "world folk music"],
  ["Traditional Instrumental", "traditional instrumental music"]
];
const MH_TRAD_SONGS = ["Resham Firiri", "Phool Ko Aankhama", "Kumari", "Jhyaure Geet",
  "Dohori Geet", "Sindoor", "Raghupati Raghav", "Vaishnav Jan To", "Bhajan", "Raag Bhairavi"];

const $mh = id => document.getElementById(id);
function mhTime(s) {
  s = Math.max(0, Math.round(s || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function mhPrefsSave() {
  try { localStorage.setItem(MUSIC_KEY, JSON.stringify({ favs: MH.favs, vol: MH.vol })); } catch (e) {}
}
function mhPrefsLoad() {
  try {
    const d = JSON.parse(localStorage.getItem(MUSIC_KEY) || "null");
    if (d) {
      MH.favs = Array.isArray(d.favs) ? d.favs : [];
      if (typeof d.vol === "number" && d.vol >= 0 && d.vol <= 1) MH.vol = d.vol;
    }
  } catch (e) {}
}
function mhArt(u) { return String(u || "").replace("100x100bb", "300x300bb"); }
function mhStatus(t) { const el = $mh("mh-status"); if (el) { el.hidden = false; el.textContent = t; } }
function mhDedupe(list) {
  const seen = new Set();
  return list.filter(t => { if (!t || !t.key || seen.has(t.key)) return false; seen.add(t.key); return true; });
}
function mhLen(str) {
  if (!str) return 0;
  const s = String(str);
  if (s.indexOf(":") > -1) {
    const p = s.split(":").map(Number);
    if (p.some(isNaN)) return 0;
    return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
  }
  const n = parseFloat(s);
  if (isNaN(n)) return 0;
  return n > 100000 ? Math.round(n / 1000) : Math.round(n);
}

/* ---- sources ---- */
async function mhItunes(q, limit) {
  try {
    const r = await fetch("https://itunes.apple.com/search?term=" + encodeURIComponent(q) +
      "&media=music&entity=song&limit=" + (limit || 60));
    if (!r.ok) return [];
    const j = await r.json();
    return (j.results || []).filter(x => x.previewUrl).map(x => ({
      key: "it_" + x.trackId,
      title: x.trackName || "Unknown title",
      artist: x.artistName || "Unknown artist",
      art: mhArt(x.artworkUrl100),
      src: x.previewUrl,
      dur: Math.round((x.trackTimeMillis || 0) / 1000),
      source: "Preview"
    }));
  } catch (e) { return []; }
}
async function mhArchive(q, rows) {
  try {
    const u = "https://archive.org/advancedsearch.php?q=" + encodeURIComponent(q) +
      "&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=creator&rows=" + (rows || 40) + "&page=1&output=json";
    const r = await fetch(u);
    if (!r.ok) return [];
    const j = await r.json();
    const docs = (j.response && j.response.docs) || [];
    return docs.filter(d => d.identifier).map(d => ({
      key: "ia_" + d.identifier,
      title: Array.isArray(d.title) ? d.title[0] : (d.title || "Untitled recording"),
      artist: Array.isArray(d.creator) ? d.creator.join(", ") : (d.creator || "Internet Archive"),
      art: "https://archive.org/services/img/" + d.identifier,
      src: "", dur: 0, source: "Full track",
      identifier: d.identifier
    }));
  } catch (e) { return []; }
}
async function mhResolveArchive(t) {
  try {
    const r = await fetch("https://archive.org/metadata/" + t.identifier);
    const j = await r.json();
    const files = (j.files || []).filter(f => /\.(mp3|ogg|m4a)$/i.test(f.name || ""));
    if (!files.length) return "";
    const pick = files.find(f => /mp3/i.test(f.name) && !/vbr/i.test(f.name)) ||
                 files.find(f => /mp3/i.test(f.name)) || files[0];
    if (!t.dur) t.dur = mhLen(pick.length);
    return "https://archive.org/download/" + t.identifier + "/" + encodeURI(pick.name);
  } catch (e) { return ""; }
}

/* ---- rendering ---- */
function mhRender(list, statusText, resetShown) {
  if (resetShown) MH.shown = 60;
  MH.queue = list;
  MH.statusText = statusText || (list.length + " tracks");
  const ul = $mh("mh-list");
  if (!ul) return;
  ul.innerHTML = "";
  $mh("mh-more").hidden = list.length <= MH.shown;
  if (!list.length) { mhStatus(MH.statusText); return; }
  mhStatus(MH.statusText + " · " + list.length + " total");
  const frag = document.createDocumentFragment();
  list.slice(0, MH.shown).forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "mh-item" + (t.key === MH.playingKey ? " active" : "");
    const thumb = t.art
      ? `<img class="mh-thumb" src="${esc(t.art)}" alt="" loading="lazy" onerror="this.style.opacity=0">`
      : `<span class="mh-thumb mh-thumb--ph">♪</span>`;
    li.innerHTML = `<span class="mh-num">${i + 1}</span>${thumb}
      <span class="mh-info"><b>${esc(t.title)}</b><i>${esc(t.artist)}</i></span>
      <span class="mh-src${t.source === "Full track" ? " full" : ""}">${esc(t.source)}</span>
      <span class="mh-len">${t.dur ? mhTime(t.dur) : "–"}</span>
      <span class="mh-playhint">▶</span>`;
    li.addEventListener("click", () => mhPlay(i));
    frag.appendChild(li);
  });
  ul.appendChild(frag);
}
function mhHighlight() {
  $$("#mh-list .mh-item").forEach((el, i) =>
    el.classList.toggle("active", !!MH.queue[i] && MH.queue[i].key === MH.playingKey));
}

/* ---- player ---- */
function mhShowMeta(t) {
  $mh("mh-title").textContent = t.title;
  $mh("mh-artist").textContent = t.artist;
  const art = $mh("mh-art");
  if (t.art) { art.src = t.art; art.hidden = false; } else { art.hidden = true; }
  $mh("mh-dur").textContent = t.dur ? mhTime(t.dur) : "--:--";
  $mh("mh-cur").textContent = "0:00";
  mhFavSync();
}
async function mhPlay(i) {
  if (i < 0 || i >= MH.queue.length) return;
  const t = MH.queue[i];
  MH.index = i;
  MH.playingKey = t.key;
  MH.errs = 0;
  if (musicOn) stopMusic(true);
  mhShowMeta(t);
  let url = t.src;
  if (!url && t.identifier) {
    $mh("mh-artist").textContent = "Loading full track from the Internet Archive…";
    url = await mhResolveArchive(t);
    if (!url) {
      MH.playingKey = null;
      mhShowMeta(t);
      toast("Stream unavailable", "This recording can't be streamed right now — try another.", "error");
      mhHighlight();
      return;
    }
    t.src = url;
    if (t.dur) $mh("mh-dur").textContent = mhTime(t.dur);
  }
  if (!url) { toast("No audio source", "No playable file for this track.", "error"); return; }
  const a = $mh("mh-audio");
  a.src = url;
  a.volume = MH.vol;
  mhHighlight();
  try { await a.play(); } catch (e) { mhStatus("Press ▶ to start playback."); }
}
function mhToggle() {
  const a = $mh("mh-audio");
  if (!a.src) {
    if (MH.queue.length) mhPlay(MH.index >= 0 ? MH.index : 0);
    else toast("Pick a track", "Choose a song from the list first.", "info");
    return;
  }
  if (a.paused) a.play().catch(() => {}); else a.pause();
}
function mhNext() {
  if (MH.queue.length) mhPlay((Math.max(MH.index, 0) + 1) % MH.queue.length);
}
function mhPrev() {
  if (MH.queue.length) mhPlay(MH.index <= 0 ? MH.queue.length - 1 : MH.index - 1);
}

/* ---- favorites ---- */
function mhFavCount() { const el = $mh("mh-fav-count"); if (el) el.textContent = MH.favs.length; }
function mhFavSync() {
  const btn = $mh("mh-fav");
  if (!btn) return;
  const t = MH.queue[MH.index];
  const on = !!(t && MH.favs.some(f => f.key === t.key));
  btn.textContent = on ? "♥" : "♡";
  btn.classList.toggle("on", on);
}
function mhFavToggle() {
  const t = MH.queue[MH.index];
  if (!t) { toast("Nothing playing", "Play a track first, then tap ♡.", "info"); return; }
  const i = MH.favs.findIndex(f => f.key === t.key);
  if (i >= 0) { MH.favs.splice(i, 1); toast("Removed from favorites", t.title, "info", 2000); }
  else { MH.favs.push(t); toast("Added to favorites", t.title, "success", 2000); }
  mhFavCount(); mhFavSync(); mhPrefsSave();
  if (MH.pane === "favorites") mhShowFavorites();
}
function mhShowFavorites() {
  mhRender(MH.favs.slice(), MH.favs.length
    ? "Your favorites"
    : "No favorites yet — play a track and tap ♡ to keep it here.");
}

/* ---- loaders ---- */
async function mhLoadDiscover() {
  if (MH.loaded) { mhRender(MH.pool, "The library", true); return; }
  if (MH.loading) return;
  MH.loading = true;
  mhStatus("Loading thousands of tracks — first visit only…");
  $mh("mh-more").hidden = true;
  const results = await Promise.all(MH_GENRES.map(g => mhItunes(g[1], 100)));
  MH.loading = false;
  MH.pool = mhDedupe([].concat.apply([], results));
  MH.loaded = true;
  try { sessionStorage.setItem("apb:music_cache", JSON.stringify({ t: Date.now(), pool: MH.pool })); } catch (e) {}
  const c = $mh("mh-count");
  if (c) c.textContent = MH.pool.length ? MH.pool.length.toLocaleString() : "1,000+";
  if (!MH.pool.length) { mhRender([], "Couldn't reach the music sources — check your internet connection and reopen the hub."); return; }
  mhRender(MH.pool, "Tap any song to play", true);
}
async function mhLoadQuery(q, archiveFirst, label) {
  mhStatus("Loading “" + q + "”…");
  $mh("mh-more").hidden = true;
  const results = await Promise.all([mhArchive(q, 40), mhItunes(q, 40)]);
  const ia = results[0], it = results[1];
  const list = mhDedupe(archiveFirst ? ia.concat(it) : it.concat(ia));
  if (!list.length) { mhRender([], "No free tracks found for “" + q + "” — try another search."); return; }
  mhRender(list, (label || "Results") + " for “" + q + "”", true);
}
async function mhSearch(q) {
  q = String(q || "").trim();
  if (!q) return;
  await mhLoadQuery(q, false, "Results");
}

/* ---- chips & tabs ---- */
function mhMarkChip(container, btn) {
  $$("#" + container + " .mh-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
}
function mhBuildChips() {
  if (MH.built) return;
  MH.built = true;
  const g = $mh("mh-genres");
  MH_GENRES.forEach(([label, q]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip" + (q === "top hits" ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", async () => {
      mhMarkChip("mh-genres", b);
      mhStatus("Loading " + label + "…");
      const list = mhDedupe(await mhItunes(q, 100));
      if (!list.length) { mhRender([], "Couldn't load " + label + " — check your connection."); return; }
      mhRender(list, label, true);
    });
    g.appendChild(b);
  });
  const c = $mh("mh-trad-cats");
  MH_TRAD_CATS.forEach(([label, q], idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip" + (idx === 0 ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", () => { mhMarkChip("mh-trad-cats", b); mhLoadQuery(q, true, label); });
    c.appendChild(b);
  });
  const s = $mh("mh-trad-songs");
  MH_TRAD_SONGS.forEach(name => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mh-chip";
    b.textContent = name;
    b.addEventListener("click", () => { mhMarkChip("mh-trad-songs", b); mhLoadQuery(name, true, "Song"); });
    s.appendChild(b);
  });
}

/* ---- voice search ---- */
function mhVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast("Voice search unavailable", "Your browser doesn't support speech recognition — try Chrome or Edge, or just type.", "info", 4200);
    return;
  }
  if (MH.listening) { try { MH.rec.stop(); } catch (e) {} return; }
  try {
    const rec = new SR();
    MH.rec = rec;
    rec.lang = (localStorage.getItem(LANG_KEY) === "np") ? "ne-NP" : "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => {
      MH.listening = true;
      $mh("mh-mic").classList.add("listening");
      $mh("mh-listening").hidden = false;
    };
    rec.onend = () => {
      MH.listening = false;
      $mh("mh-mic").classList.remove("listening");
      $mh("mh-listening").hidden = true;
    };
    rec.onerror = e => {
      const msg = e && e.error === "not-allowed"
        ? "Microphone permission was denied."
        : "Couldn't hear that — please try again.";
      toast("Voice search", msg, "error");
    };
    rec.onresult = e => {
      const said = e && e.results && e.results[0] && e.results[0][0]
        ? e.results[0][0].transcript : "";
      if (!said) return;
      $mh("mh-q").value = said;
      mhSearch(said);
    };
    rec.start();
    // If the permission prompt hangs (or nothing happens), give feedback anyway
    clearTimeout(MH.micTimer);
    MH.micTimer = setTimeout(() => {
      if (!MH.listening) {
        toast("Voice search", "Waiting for microphone permission — allow it in your browser, or just type your search.", "info", 5000);
      }
    }, 5000);
  } catch (e) {
    toast("Voice search unavailable", "Speech recognition failed to start.", "info");
  }
}

/* ---- open ---- */
function mhOpen() {
  try {
    mhPrefsLoad();
    const v = $mh("mh-vol"); if (v) v.value = MH.vol;
    const a = $mh("mh-audio"); if (a && !a.src) a.volume = MH.vol;
    mhFavCount(); mhFavSync();
    mhBuildChips();
    mhInitPlayer();
    if (!MH.queue.length && !MH.loading) mhLoadDiscover();
    setTimeout(() => { const q = $mh("mh-q"); if (q) q.focus(); }, 320);
  } catch (e) { console.warn("Music hub:", e); }
}

/* ---- wiring ---- */
function mhInitPlayer() {
  const a = $mh("mh-audio");
  if (!a || a.dataset.bound) return;
  a.dataset.bound = "1";
  a.volume = MH.vol;
  $mh("mh-play").addEventListener("click", mhToggle);
  $mh("mh-next").addEventListener("click", mhNext);
  $mh("mh-prev").addEventListener("click", mhPrev);
  $mh("mh-fav").addEventListener("click", mhFavToggle);
  $mh("mh-vol").addEventListener("input", e => {
    MH.vol = parseFloat(e.target.value);
    a.volume = MH.vol;
    mhPrefsSave();
  });
  $mh("mh-seek").addEventListener("input", e => {
    if (a.duration) a.currentTime = (parseInt(e.target.value, 10) / 1000) * a.duration;
  });
  a.addEventListener("timeupdate", () => {
    const d = a.duration || 0;
    $mh("mh-seek").value = d ? Math.round((a.currentTime / d) * 1000) : 0;
    $mh("mh-cur").textContent = mhTime(a.currentTime);
  });
  a.addEventListener("loadedmetadata", () => {
    if (a.duration && isFinite(a.duration)) $mh("mh-dur").textContent = mhTime(a.duration);
  });
  a.addEventListener("play", () => {
    $mh("mh-play").textContent = "⏸";
    $mh("mh-play").setAttribute("aria-label", "Pause");
    $("#music-btn").classList.add("playing");
    MH.errs = 0;
  });
  a.addEventListener("pause", () => {
    $mh("mh-play").textContent = "▶";
    $mh("mh-play").setAttribute("aria-label", "Play");
    if (!musicOn) $("#music-btn").classList.remove("playing");
  });
  a.addEventListener("ended", mhNext);
  a.addEventListener("error", () => {
    if (!a.src || !MH.playingKey) return;
    MH.errs++;
    if (MH.errs >= 3) {
      toast("Playback stopped", "Several streams failed — check your connection.", "error");
      return;
    }
    toast("Track skipped", "That stream couldn't load.", "error", 2200);
    mhNext();
  });

  $mh("mh-search-btn").addEventListener("click", () => mhSearch($mh("mh-q").value));
  $mh("mh-q").addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); mhSearch($mh("mh-q").value); }
  });
  $mh("mh-mic").addEventListener("click", mhVoice);
  $mh("mh-more").addEventListener("click", () => { MH.shown += 60; mhRender(MH.queue, MH.statusText); });
  $mh("mh-ambient").addEventListener("click", () => {
    if (musicOn) { stopMusic(); return; }
    if (!a.paused) a.pause();
    startMusic();
  });
  $$(".mh-tabs .mh-tab[data-mh]").forEach(btn => btn.addEventListener("click", () => {
    $$(".mh-tabs .mh-tab[data-mh]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    MH.pane = btn.dataset.mh;
    ["discover", "traditional", "favorites"].forEach(p => { $mh("mh-pane-" + p).hidden = p !== MH.pane; });
    if (MH.pane === "discover") {
      MH.loaded ? mhRender(MH.pool, "Tap any song to play", true) : mhLoadDiscover();
    } else if (MH.pane === "traditional") {
      if (!MH.tradLoaded) {
        MH.tradLoaded = true;
        mhLoadQuery(MH_TRAD_CATS[0][1], true, MH_TRAD_CATS[0][0]);
      }
    } else {
      mhShowFavorites();
    }
  }));
}

(function initMusicHub() {
  try {
    mhPrefsLoad();
    const cached = JSON.parse(sessionStorage.getItem("apb:music_cache") || "null");
    if (cached && Array.isArray(cached.pool) && cached.pool.length && Date.now() - cached.t < 864e5) {
      MH.pool = cached.pool;
      MH.loaded = true;
      const c = $mh("mh-count");
      if (c) c.textContent = MH.pool.length.toLocaleString();
    }
    mhInitPlayer();
  } catch (e) { console.warn("Music hub init:", e); }
})();

/* ==========================================================================
   19. ANALYTICS (local, privacy-friendly — no third parties)
   ========================================================================== */
function loadAnalytics() {
  try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY)) || null; } catch (e) { return null; }
}
function saveAnalytics(a) { try { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(a)); } catch (e) {} }
function deviceType() {
  const w = innerWidth;
  return w < 768 ? "Mobile" : w < 1024 ? "Tablet" : "Desktop";
}
function trackInit() {
  let a = loadAnalytics() || { visits: 0, pageviews: 0, sections: {}, devices: {}, referrers: {}, events: {}, first: null, last: null, perf: null };
  a.visits += 1; a.pageviews += 1;
  a.first = a.first || new Date().toISOString();
  a.last = new Date().toISOString();
  a.devices[deviceType()] = (a.devices[deviceType()] || 0) + 1;
  const ref = document.referrer ? new URL(document.referrer).hostname : "Direct";
  a.referrers[ref] = (a.referrers[ref] || 0) + 1;
  window.addEventListener("load", () => {
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav) a.perf = { loadMs: Math.round(nav.loadEventEnd || 0), domMs: Math.round(nav.domContentLoadedEventEnd || 0) };
    } catch (e) {}
    saveAnalytics(a);
  });
  window._apbAnalytics = a;
}
function trackSection(id) {
  const a = window._apbAnalytics; if (!a) return;
  a.sections[id] = (a.sections[id] || 0) + 1;
  saveAnalytics(a);
}
function trackEvent(name) {
  const a = window._apbAnalytics; if (!a) return;
  a.events[name] = (a.events[name] || 0) + 1;
  saveAnalytics(a);
}
trackInit();

/* ==========================================================================
   20. COOKIE CONSENT
   ========================================================================== */
if (!localStorage.getItem("apb:consent")) setTimeout(() => { $("#cookie-bar").hidden = false; }, 4500);
$("#cookie-accept").addEventListener("click", () => { localStorage.setItem("apb:consent", "accepted"); $("#cookie-bar").hidden = true; });
$("#cookie-decline").addEventListener("click", () => { localStorage.setItem("apb:consent", "dismissed"); $("#cookie-bar").hidden = true; });

/* ==========================================================================
   21. TYPING EFFECT / ENTRANCE SEQUENCE
   ========================================================================== */
function typeName() {
  const el = $("#typed-name");
  const name = el.dataset.name || DATA.profile.fullName;
  if (reduceMotion) { el.textContent = name; return; }
  let i = 0;
  (function type() {
    el.textContent = name.slice(0, ++i);
    if (i < name.length) setTimeout(type, 65);
  })();
}
const LOADER_MSGS = ["Preparing your experience…", "Loading portfolio…", "Arranging the gallery…", "Connecting my world…", "Almost ready…"];
function runLoader() {
  return new Promise(resolve => {
    const loader = $("#loader"), fill = $("#loader-bar-fill"), pct = $("#loader-percent"), msg = $("#loader-msg");
    let p = 0, mi = 0;
    const msgTimer = setInterval(() => { mi = (mi + 1) % LOADER_MSGS.length; msg.textContent = LOADER_MSGS[mi]; }, 700);
    const step = () => {
      p += Math.random() * 16 + 7;
      if (p >= 100) p = 100;
      fill.style.width = p + "%"; pct.textContent = Math.round(p) + "%";
      if (p < 100) setTimeout(step, 130 + Math.random() * 140);
      else {
        clearInterval(msgTimer);
        msg.textContent = "Welcome, Aditya's Digital World ✨";
        setTimeout(() => { loader.classList.add("done"); resolve(); }, 650);
      }
    };
    setTimeout(step, 300);
  });
}
let welcomeFinish = null;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function prettyName(email) {
  const base = String(email).split("@")[0].replace(/[._\-]+/g, " ").trim();
  return base.split(" ").filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Friend";
}
function showWelcome() {
  return new Promise(resolve => {
    const w = $("#welcome");
    w.classList.remove("hide");
    w.hidden = false;
    requestAnimationFrame(() => w.classList.add("show"));
    welcomeFinish = (identity) => {
      const rec = Object.assign({ done: true, first: Date.now(), name: "", email: "", via: "guest" }, identity || {});
      try { localStorage.setItem(VISITOR_KEY, JSON.stringify(rec)); } catch (e) { /* private mode */ }
      if (rec.name) showVisitorChip(rec.name, rec.via);
      w.classList.add("hide");
      setTimeout(() => { w.hidden = true; resolve(); }, 700);
    };
    // Bind once so replaying the entrance never stacks duplicate listeners
    if (!w.dataset.bound) {
      w.dataset.bound = "1";
      $("#welcome-form").addEventListener("submit", e => {
        e.preventDefault();
        const input = $("#visitor-email"), err = $("#welcome-email-err");
        const email = (input.value || "").trim().toLowerCase();
        if (!EMAIL_RE.test(email)) {
          if (err) err.hidden = false;
          input.classList.add("input-err");
          input.focus();
          return;
        }
        if (err) err.hidden = true;
        input.classList.remove("input-err");
        welcomeFinish({ name: prettyName(email), email: email, via: "email" });
      });
      $("#fb-login").addEventListener("click", () => fbLogin());
      $("#welcome-skip").addEventListener("click", () => { if (welcomeFinish) welcomeFinish(null); });
    }
  });
}

/* ---- Facebook sign-in (client-side; needs an App ID from admin → Settings) ---- */
function loadFbSdk() {
  return new Promise((resolve, reject) => {
    if (window.FB && window.FB.api) return resolve();
    const s = document.createElement("script");
    s.src = "https://connect.facebook.net/en_US/sdk.js";
    s.async = true; s.defer = true;
    let settled = false;
    s.onload = () => { if (!settled) { settled = true; resolve(); } };
    s.onerror = () => { if (!settled) { settled = true; reject(new Error("sdk-blocked")); } };
    document.head.appendChild(s);
    setTimeout(() => { if (!settled) { settled = true; reject(new Error("sdk-timeout")); } }, 9000);
  });
}
function fbHint(msg) {
  const h = $("#fb-hint");
  if (h) { h.hidden = false; h.textContent = msg; }
}
function fbLogin() {
  try {
    const appId = String((DATA.site && DATA.site.fbAppId) || "").trim();
    if (!appId) {
      fbHint("Facebook sign-in isn't configured yet. Add your Facebook App ID in admin → Settings.");
      toast("Facebook not set up", "Add your Facebook App ID in the admin dashboard → Settings.", "info");
      return;
    }
    if (location.protocol === "file:") {
      fbHint("Facebook sign-in needs the site hosted on HTTPS, with your domain added in the Facebook app settings.");
      toast("Deployment needed", "Facebook login only works on a hosted HTTPS site.", "error");
      return;
    }
    const hint = $("#fb-hint");
    if (hint) hint.hidden = true;
    loadFbSdk().then(() => {
      window.FB.init({ appId: appId, cookie: true, xfbml: false, version: "v19.0", autoLogAppEvents: false });
      window.FB.login(resp => {
        if (!resp || !resp.authResponse) {
          toast("Facebook sign-in cancelled", "You can also enter with your email.", "info");
          return;
        }
        window.FB.api("/me", { fields: "name,email" }, prof => {
          if (welcomeFinish) welcomeFinish({
            name: (prof && prof.name) || "Friend",
            email: (prof && prof.email) || "",
            via: "facebook"
          });
        });
      }, { scope: "public_profile,email" });
    }).catch(() => {
      fbHint("Couldn't load Facebook (blocked or offline). Try entering with your email instead.");
      toast("Facebook unavailable", "The Facebook SDK could not load.", "error");
    });
  } catch (e) { console.warn("FB login error:", e); }
}
function showVisitorChip(name, via) {
  const chip = $("#visitor-chip");
  if (!chip) return;
  const label = name
    ? `✨ Welcome back, <b>${esc(name)}</b>!`
    : via === "facebook" ? "✨ Signed in with Facebook"
    : "✨ Visiting as a guest";
  chip.innerHTML = `${label}<button type="button" class="chip-x" aria-label="Log out" title="Log out">×</button>`;
  chip.hidden = false;
}
function restoreVisitor() {
  try {
    const v = JSON.parse(localStorage.getItem(VISITOR_KEY) || "null");
    if (v && (v.name || v.done)) showVisitorChip(v.name || "", v.via || "guest");
    return v;
  } catch (e) { return null; }
}

/* ==========================================================================
   22. EASTER EGGS
   ========================================================================== */
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let konamiPos = 0, typedBuf = "";
document.addEventListener("keydown", e => {
  if (e.key === KONAMI[konamiPos]) {
    konamiPos++;
    if (konamiPos === KONAMI.length) {
      konamiPos = 0;
      document.body.classList.add("party");
      toast("🎉 Secret unlocked!", "You found the hidden party mode. Konami code champion!", "success", 5000);
      setTimeout(() => document.body.classList.remove("party"), 8000);
    }
  } else konamiPos = 0;

  if (e.key.length === 1) {
    typedBuf = (typedBuf + e.key.toLowerCase()).slice(-8);
    if (typedBuf.endsWith("aditya")) {
      typedBuf = "";
      toast("✦ You found me", "Thanks for typing my name — you're a true explorer!", "success", 5000);
    }
  }
});
let logoClicks = 0;
$("#nav-logo").addEventListener("click", e => {
  logoClicks++;
  setTimeout(() => { logoClicks = 0; }, 900);
  if (logoClicks >= 3) {
    e.preventDefault();
    const accents = ["blue", "purple", "cyan", "amber", "rose"];
    const next = accents[(accents.indexOf(DATA.site.accent) + 1) % accents.length];
    applyAccent(next);
    toast("🎨 Theme reshuffled", `Accent colour: ${next}`, "success");
    logoClicks = 0;
  }
});
$("#footer-replay").addEventListener("click", e => {
  e.preventDefault();
  localStorage.removeItem(VISITOR_KEY);
  location.reload();
});

/* ==========================================================================
   23. WIRING MISC UI
   ========================================================================== */
// [data-open-ai] buttons are wired once in the navigation section above.

// Visitor chip: click × to log out and see the sign-in screen again
const chipEl = $("#visitor-chip");
if (chipEl) chipEl.addEventListener("click", e => {
  if (e.target && e.target.closest && e.target.closest(".chip-x")) {
    try { localStorage.removeItem(VISITOR_KEY); } catch (err) { /* ignore */ }
    location.reload();
  }
});

/* ==========================================================================
   24. BOOT
   ========================================================================== */
function renderAll() {
  // Each step is isolated so one failure can never blank out the rest of the site
  const steps = [
    () => applyTheme(DATA.site.theme || "dark"),
    () => applyAccent(DATA.site.accent || "blue"),
    () => applyLang(localStorage.getItem(LANG_KEY) || DATA.site.language || "en"),
    renderProfile, renderSocials, renderSkills, renderFilters, renderPortfolio,
    renderProjects, renderGallery, renderNotifications, updateCounters, observeReveals
  ];
  steps.forEach(fn => { try { fn(); } catch (e) { console.error("Render step failed:", fn.name || "anon", e); } });
}

async function boot() {
  renderAll();
  initParticles();
  initCursor();
  initTilt();
  initOrbParallax();
  const visitor = restoreVisitor();

  await runLoader();

  const signedIn = visitor && (visitor.done || visitor.name);
  if (!signedIn) await showWelcome();
  else if (visitor.name) {
    // returning visitor: quick personalised greeting toast
    setTimeout(() => toast(`Welcome back, ${visitor.name}! 👋`, "Great to see you again.", "success", 3200), 800);
  }
  typeName();
  animateCounters();
  trackEvent("site_enter");

  // live-update when the admin dashboard saves changes in another tab
  window.addEventListener("storage", e => {
    if (e.key === DATA_KEY) { DATA = loadData(); renderAll(); toast("Content updated", "Changes from the admin dashboard are now live.", "info", 3000); }
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

})();
