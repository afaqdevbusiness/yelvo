const data = window.YELVO;
const app = document.querySelector("#app");

const icons = {
  jobs: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  scholarships: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  learning: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  ai: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  freelancing: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  programming: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  productivity: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  design: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/>',
  food: '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/>',
  shopping: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  career: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  university: '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10"/><path d="M18 5v17"/><path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6"/><path d="M6 5v17"/>',
  marketing: '<path d="m3 11 18-5v12L3 13z"/><path d="M11.6 15.5 13 21l-4-1-1.5-6"/>',
  finance: '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  media: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  travel: '<path d="m3 11 19-8-8 19-2-8z"/><path d="m12 14 4-4"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  security: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  language: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  books: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  gaming: '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>',
  photography: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  govt: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.34-4.34"/>',
  arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  menu: '<path d="M4 12h16"/><path d="M4 18h16"/><path d="M4 6h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};

let query = "";
let localQuery = "";
let faqQuery = "";
let faqFilter = "all";
const broken = new Set();

/* ---------- helpers ---------- */
function debounce(fn, wait) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function icon(name, size) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.search}</svg>`;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

function category(id) { return data.categories.find((item) => item.id === id); }
function categoryName(id) { return category(id)?.name || "Website"; }
function count(id) { return data.websites.filter((site) => site.category === id).length; }

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function tokens(value) {
  return value.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);
}

function matches(site, text) {
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const cat = category(site.category);
  const hay = tokens([site.name, site.description, site.category, cat?.name || "", cat?.description || "", ...(site.tags || [])].join(" "));
  return words.every((word) => (word.length <= 3 ? hay.some((token) => token === word) : hay.some((token) => token.includes(word))));
}

function search(text, categoryId) {
  return data.websites.filter((site) => (!categoryId || site.category === categoryId) && matches(site, text));
}

function initials(name) {
  const parts = name.replace(/&/g, " ").split(/[^A-Za-z0-9]+/).filter((part) => part && !/^(com|pk|org|de|ai|io|www|net)$/i.test(part));
  if (!parts.length) return name.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function favicon(site) {
  if (site.favicon) return site.favicon;
  try {
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(site.url).hostname)}&sz=128`;
  } catch {
    return "";
  }
}

function route() {
  const hash = (location.hash || "#/").replace(/^#/, "");
  if (hash === "/faq") return { page: "faq" };
  const match = hash.match(/^\/c\/([a-z0-9-]+)/);
  return match ? { page: "category", slug: match[1] } : { page: "home" };
}

/* ---------- FAQ DATA ---------- */
const faqData = [
  {
    cat: "general",
    catLabel: "General",
    q: "What is Yelvo?",
    a: "Yelvo is a curated directory of useful websites for students, job seekers, freelancers, and everyday internet users. Instead of searching across dozens of tabs, you can browse hand-picked tools organized by category in one simple place."
  },
  {
    cat: "general",
    catLabel: "General",
    q: "Is Yelvo free to use?",
    a: "Yes. Browsing, searching, and exploring categories on Yelvo is completely free. Every listed website opens directly in a new tab so you can use it right away."
  },
  {
    cat: "using",
    catLabel: "Using Yelvo",
    q: "How do I search for a website?",
    a: "Use the search bar at the top right or the large search field in the hero section. You can search by website name, category, description keywords, or tags such as jobs, scholarships, AI, programming, or design."
  },
  {
    cat: "using",
    catLabel: "Using Yelvo",
    q: "Do I need an account to use Yelvo?",
    a: "No account is needed. Yelvo works instantly in your browser on desktop, tablet, and mobile devices without sign-up or login."
  },
  {
    cat: "using",
    catLabel: "Using Yelvo",
    q: "Can I browse Yelvo on mobile?",
    a: "Absolutely. The layout, menu, search, and category cards are fully responsive and designed to work smoothly on phones, tablets, and desktops."
  },
  {
    cat: "directory",
    catLabel: "Directory",
    q: "How are websites chosen and organized?",
    a: "Every website is hand-checked for usefulness, reliability, and relevance. Each site is placed into a clear category and tagged so search results stay accurate and easy to scan."
  },
  {
    cat: "directory",
    catLabel: "Directory",
    q: "How often is the directory updated?",
    a: "Yelvo is built to grow continuously. Links are kept in one editable data file, making it easy to add new websites, add categories, and replace outdated resources without redesigning the site."
  },
  {
    cat: "directory",
    catLabel: "Directory",
    q: "Can I suggest a website to add?",
    a: "Yes. If you know a genuinely useful website that fits one of the categories, share it with the developer so it can be reviewed and added to the directory."
  },
  {
    cat: "general",
    catLabel: "General",
    q: "Who built Yelvo?",
    a: `Yelvo was developed by ${data.brand.developer}, co-founder of Andro Nexa.`
  }
];

function faqListHTML() {
  const q = faqQuery.trim().toLowerCase();
  const filtered = faqData.filter((item) => {
    const catOk = faqFilter === "all" || item.cat === faqFilter;
    const hay = `${item.q} ${item.a} ${item.catLabel}`.toLowerCase();
    return catOk && (!q || hay.includes(q));
  });

  if (!filtered.length) {
    return `<div class="faq-empty"><h3>No answers found</h3><p>Try a different keyword or choose another topic above.</p></div>`;
  }

  return `<div class="faq-grid">${filtered.map((item, i) => {
    const num = String(i + 1).padStart(2, "0");
    return `<article class="faq-card" data-cat="${item.cat}">
      <button class="faq-trigger" type="button" aria-expanded="false">
        <span class="faq-num">${num}</span>
        <span class="faq-trigger-main">
          <span class="faq-cat-pill">${esc(item.catLabel)}</span>
          <span class="faq-q">${esc(item.q)}</span>
        </span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-panel">
        <div class="faq-panel-inner">
          <p>${esc(item.a)}</p>
        </div>
      </div>
    </article>`;
  }).join("")}</div>`;
}

function updateFaqList() {
  const slot = document.getElementById("faq-list-slot");
  if (!slot) return;
  slot.innerHTML = faqListHTML();
}

/* ---------- render helpers ---------- */
function logo() {
  return `<span class="brand"><svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#111"/><path fill="#F5C400" d="M10.2 7.2h11.6v16.8l-5.8-3.3-5.8 3.3V7.2z"/></svg>Yelvo</span>`;
}

function field(id, value, placeholder, label) {
  return `<div class="field"><label class="sr" for="${id}">${esc(label)}</label>${icon("search", 18)}<input id="${id}" type="search" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off"><button class="clear" type="button" data-clear="${id}" aria-label="Clear search"${value ? "" : " hidden"}>${icon("x", 16)}</button></div>`;
}

function siteMark(site) {
  const src = favicon(site);
  if (!src || broken.has(site.url)) {
    return `<span class="fallback" aria-hidden="true">${esc(initials(site.name))}</span>`;
  }
  return `<span class="icon-box"><img src="${esc(src)}" alt="" width="64" height="64" loading="lazy" decoding="async" data-site="${esc(site.url)}" referrerpolicy="no-referrer"></span>`;
}

function card(site) {
  const domain = getDomain(site.url);
  const tags = (site.tags || []).slice(0, 4);
  return `<article class="card">
    <div class="head">
      ${siteMark(site)}
      <div class="grow">
        <div class="title-row">
          <h3>${esc(site.name)}</h3>
          ${site.featured ? '<span class="badge">Popular</span>' : ""}
        </div>
        <p class="small muted">${esc(categoryName(site.category))}</p>
      </div>
    </div>
    <p class="card-desc">${esc(site.description)}</p>
    ${tags.length ? `<div class="card-tags">${tags.map((t) => `<span class="card-tag">#${esc(t)}</span>`).join("")}</div>` : ""}
    <a class="btn btn-ink card-btn" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">
      <span class="card-btn-text">
        <span class="card-btn-label">Visit ${esc(site.name)}</span>
        <span class="card-btn-url">${esc(domain)}</span>
      </span>
      ${icon("arrow", 16)}
      <span class="sr">(opens in a new tab)</span>
    </a>
  </article>`;
}

function header() {
  const links = [
    ["#/", "Home", "Search and discover every site"],
    ["#categories", "Explore Categories", "Browse collections by topic"],
    ["#popular", "Popular Websites", "Sites students already trust"],
    ["#about", "About", "Why Yelvo exists"],
    ["#/faq", "FAQs", "Answers to common questions"],
  ];
  return `<header class="header">
    <div class="wrap bar top-controls">
      <div class="menu-dropdown">
        <button class="icon-btn menu" type="button" aria-haspopup="true" aria-label="Navigation menu">
          ${icon("menu", 20)}
        </button>
        <nav id="dropdown-nav" class="dropdown-nav" aria-label="Primary">
          ${links.map(([href, label, desc], i) => `<a class="dropdown-link" style="--i:${i}" href="${href}"><span class="dropdown-link-text"><strong>${label}</strong><span>${desc}</span></span>${icon("right", 16)}</a>`).join("")}
        </nav>
      </div>
      <div class="top-search">${field("nav-search", query, "Search websites", "Search websites")}</div>
    </div>
  </header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="footer">
    <div class="wrap foot">
      <div class="foot-brand">
        ${logo()}
        <p class="muted small foot-tagline">A curated directory of useful websites for students, job seekers, and freelancers.</p>
        <p class="small foot-about">Yelvo brings together carefully chosen tools, platforms, and resources so you can spend less time searching and more time doing. Every link is hand-checked, organised by category, and updated as the web evolves — from job boards and scholarship portals to AI assistants and developer tools.</p>
        <ul class="foot-stats">
          <li><strong>${data.websites.length}+</strong><span>Websites</span></li>
          <li><strong>${data.categories.length}</strong><span>Categories</span></li>
          <li><strong>100%</strong><span>Hand-picked</span></li>
        </ul>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>
          <li><a href="#/">Home</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#popular">Popular websites</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#/faq">FAQs</a></li>
        </ul>
      </div>
      <div>
        <h2>Categories</h2>
        <ul class="cats">${data.categories.map((item) => `<li><a href="#/c/${item.id}">${esc(item.name)}</a></li>`).join("")}</ul>
      </div>
    </div>
    <div class="legal">
      <div class="wrap">
        <p>© ${year} Yelvo. Developed by ${esc(data.brand.developer)}, co-founder of Andro Nexa.</p>
      </div>
    </div>
  </footer>`;
}

/* ---------- results blocks ---------- */
function resultsHTML(results, trimmed) {
  if (!trimmed) return "";
  return `<section class="section" id="results" aria-live="polite"><div class="results-head"><div><h2>Search results</h2><p class="small muted" style="margin-top:0.35rem"><strong>${results.length}</strong> ${results.length === 1 ? "website" : "websites"} for “${esc(trimmed)}”</p></div><button class="btn btn-ghost" type="button" data-clear="hero-search">Clear</button></div>${results.length ? `<div class="grid three">${results.map(card).join("")}</div>` : `<div class="empty"><h3>No websites found</h3><p>Nothing matches “${esc(trimmed)}”. Try jobs, scholarships, AI, or a website name.</p></div>`}</section>`;
}

function categoryResultsHTML(results, item, localQuery) {
  if (results.length) {
    return `<div class="grid three">${results.map(card).join("")}</div>`;
  }
  const msg = localQuery.trim()
    ? `Nothing in ${esc(item.name)} matches “${esc(localQuery.trim())}”.`
    : `No websites in ${esc(item.name)} yet.`;
  return `<div class="empty"><h3>No websites found</h3><p>${msg}</p>${localQuery.trim() ? `<button class="btn btn-ink" style="margin-top:1rem" type="button" data-clear="category-search">Clear search</button>` : ""}</div>`;
}

/* ---------- category card ---------- */
function categoryCard(item) {
  const all = data.websites.filter((s) => s.category === item.id);
  const previews = all.slice(0, 3).map((s) => {
    const name = s.name.length > 16 ? s.name.slice(0, 14) + "…" : s.name;
    return `<span class="cat-chip">${esc(name)}</span>`;
  }).join("");

  return `<a class="cat" href="#/c/${item.id}">
    <span class="tile">${icon(item.id, 24)}</span>
    <h3>${esc(item.name)}</h3>
    <p>${esc(item.description)}</p>
    ${previews ? `<div class="cat-preview">
      <span class="cat-preview-label">Popular picks</span>
      <div class="cat-chips">${previews}</div>
    </div>` : ""}
    <span class="cat-foot">
      <span>${all.length} websites</span>
      ${icon("right", 16)}
    </span>
  </a>`;
}

/* ---------- pages ---------- */
function home() {
  const trimmed = query.trim();
  const results = trimmed ? search(trimmed) : [];

  return `<main>
    <section class="wrap hero">
      <div class="hero-content">
        <h1 class="display display-giant">Every website you need. <span class="mark">All in one place.</span></h1>
        <p class="lede">Discover the best websites for jobs, learning, AI tools, scholarships, freelancing, productivity, and more. Everything organized in one simple place.</p>
        ${field("hero-search", query, "Search jobs, AI, scholarships...", "Search websites, categories, and tags")}
        <div class="actions">
          <a class="btn btn-ink" href="#categories">Explore categories</a>
          <a class="btn btn-ghost" href="#popular">Discover websites</a>
        </div>
        <p class="meta"><strong>${data.websites.length}</strong> websites across <strong>${data.categories.length}</strong> categories</p>
      </div>
    </section>
    <div id="results-slot">${resultsHTML(results, trimmed)}</div>
    <section class="wrap section" id="categories">
      <div class="intro">
        <p class="kicker">Explore categories</p>
        <h2>Find the kind of site you need</h2>
        <p class="muted" style="margin-top:0.6rem">${data.categories.length} collections covering student life, work, and learning.</p>
      </div>
      <div class="grid three">
        ${data.categories.map(categoryCard).join("")}
      </div>
    </section>
    <section class="wrap section" id="popular">
      <div class="intro">
        <p class="kicker">Popular websites</p>
        <h2>Sites students already trust</h2>
        <p class="muted" style="margin-top:0.6rem">A short list. Every card uses the site’s real name and icon.</p>
      </div>
      <div class="grid three">${data.websites.filter((site) => site.featured).map(card).join("")}</div>
    </section>
    <section class="wrap section" id="about">
      <div class="about-modern">
        <div class="about-copy-modern">
          <div class="about-badge-row">
            <span class="about-badge">About Yelvo</span>
            <span class="about-meta-pill">${data.websites.length}+ curated links</span>
          </div>
          <h2>Stop searching.<br>Start discovering.</h2>
          <p>${esc(data.brand.about)}</p>
          <div class="about-highlights">
            <div class="about-stat">
              <strong>${data.categories.length}</strong>
              <span>Curated categories</span>
            </div>
            <div class="about-stat">
              <strong>${data.websites.length}+</strong>
              <span>Hand-checked tools</span>
            </div>
            <div class="about-stat">
              <strong>100%</strong>
              <span>Free to browse</span>
            </div>
          </div>
        </div>
        <aside class="about-dev-modern">
          <div class="dev-card-top">
            <span class="dev-kicker">Developer</span>
            <span class="dev-tag">Andro Nexa</span>
          </div>
          <div class="dev-card-main">
            <h3 class="dev-name-modern">${esc(data.brand.developer)}</h3>
            <p class="dev-role-modern">Co-founder of Andro Nexa</p>
          </div>
          <p class="dev-note-modern">Yelvo keeps every link in one editable file, so the collection can grow without a redesign.</p>
        </aside>
      </div>
    </section>
  </main>`;
}

function categoryPage(slug) {
  const item = category(slug);
  if (!item) {
    return `<main class="wrap section" style="text-align:center"><h1>Category not found</h1><p class="muted" style="margin-top:0.6rem">That collection is not in the Yelvo directory.</p><p style="margin-top:1rem"><a class="btn btn-ink" href="#/">Back to home</a></p></main>`;
  }
  const results = search(localQuery, item.id);
  const total = count(item.id);
  return `<main class="wrap section">
    <a class="back" href="#/">${icon("left", 16)} Back to home</a>
    <p class="kicker" style="margin-top:1.2rem">Category</p>
    <h1 class="display" style="font-size:clamp(2rem,5vw,3.2rem);max-width:16ch">${esc(item.name)}</h1>
    <p class="lede">${esc(item.description)}</p>
    <p class="meta">${total} ${total === 1 ? "website" : "websites"} in this collection</p>
    ${field("category-search", localQuery, `Search in ${item.name}`, `Search within ${item.name}`)}
    <div style="margin-top:1.5rem" aria-live="polite" id="category-slot">${categoryResultsHTML(results, item, localQuery)}</div>
  </main>`;
}

function faqPage() {
  const cats = [
    ["all", "All questions"],
    ["general", "General"],
    ["using", "Using Yelvo"],
    ["directory", "Directory"]
  ];
  return `<main class="wrap faq-page">
    <a class="back" href="#/">${icon("left", 16)} Back to home</a>
    <section class="faq-hero">
      <p class="kicker">Help Center</p>
      <h1 class="faq-giant">Got <span class="mark">questions?</span></h1>
      <p class="lede">Everything you need to know about Yelvo, how websites are curated, and how to get the most out of the directory.</p>
      <div class="faq-search-wrap">${field("faq-search", faqQuery, "Search questions...", "Search FAQs")}</div>
      <div class="faq-filters" role="tablist" aria-label="FAQ topics">
        ${cats.map(([id, label]) => `<button class="faq-filter${faqFilter === id ? " is-active" : ""}" type="button" data-faq-cat="${id}">${label}<span>${id === "all" ? faqData.length : faqData.filter(f => f.cat === id).length}</span></button>`).join("")}
      </div>
    </section>
    <section class="faq-stats" aria-label="Yelvo quick facts">
      <div class="faq-stat-card"><strong>${data.websites.length}+</strong><span>Hand-checked websites</span></div>
      <div class="faq-stat-card"><strong>${data.categories.length}</strong><span>Curated categories</span></div>
      <div class="faq-stat-card"><strong>0</strong><span>Accounts or sign-ups needed</span></div>
    </section>
    <section class="faq-body">
      <div id="faq-list-slot">${faqListHTML()}</div>
    </section>
    <section class="faq-cta">
      <div class="faq-cta-copy">
        <span class="kicker">Still curious?</span>
        <h2>Jump straight into the directory.</h2>
      </div>
      <div class="faq-cta-actions">
        <a class="btn btn-ink" href="#categories">Explore categories</a>
        <a class="btn btn-ghost" href="#popular">Popular websites</a>
      </div>
    </section>
  </main>`;
}

/* ---------- render ---------- */
function render(focusId) {
  const current = route();
  document.title =
    current.page === "category" && category(current.slug)
      ? `${category(current.slug).name} — Yelvo`
      : current.page === "faq"
        ? "FAQs — Yelvo"
        : "Yelvo — Every website you need";

  const oldField = focusId ? document.getElementById(focusId) : null;
  const selection = oldField ? oldField.selectionStart : null;

  let pageHTML = "";
  if (current.page === "faq") pageHTML = faqPage();
  else if (current.page === "category") pageHTML = categoryPage(current.slug);
  else pageHTML = home();

  app.innerHTML = header() + pageHTML + footer();

  if (focusId) {
    const f = document.getElementById(focusId);
    if (f) {
      f.focus();
      if (selection != null) f.setSelectionRange(selection, selection);
    }
  }
}

/* ---------- debounced partial updates ---------- */
const debouncedResultsUpdate = debounce(() => {
  const slot = document.getElementById("results-slot");
  if (!slot) return;
  const trimmed = query.trim();
  const results = trimmed ? search(trimmed) : [];
  slot.innerHTML = resultsHTML(results, trimmed);
}, 150);

const debouncedLocalUpdate = debounce(() => {
  const slot = document.getElementById("category-slot");
  if (!slot) return;
  const current = route();
  if (current.page !== "category") return;
  const item = category(current.slug);
  if (!item) return;
  const results = search(localQuery, item.id);
  slot.innerHTML = categoryResultsHTML(results, item, localQuery);
}, 150);

/* ---------- one-time delegation ---------- */
function toggleClear(container, value) {
  const btn = container?.parentElement?.querySelector(".clear");
  if (btn) btn.hidden = !value;
}

app.addEventListener("input", (event) => {
  const target = event.target;
  if (!target || target.tagName !== "INPUT") return;

  if (target.id === "hero-search") {
    query = target.value;
    toggleClear(target, target.value);
    debouncedResultsUpdate();
  } else if (target.id === "nav-search") {
    query = target.value;
    toggleClear(target, target.value);
    if (route().page !== "home") {
      location.hash = "#/";
    } else {
      debouncedResultsUpdate();
    }
  } else if (target.id === "category-search") {
    localQuery = target.value;
    toggleClear(target, target.value);
    debouncedLocalUpdate();
  } else if (target.id === "faq-search") {
    faqQuery = target.value;
    toggleClear(target, target.value);
    updateFaqList();
  }
});

app.addEventListener("click", (event) => {
  const target = event.target;

  const clearBtn = target.closest?.("[data-clear]");
  if (clearBtn) {
    const id = clearBtn.dataset.clear;
    if (id === "category-search") {
      localQuery = "";
      render(id);
      return;
    }
    if (id === "faq-search") {
      faqQuery = "";
      const input = document.getElementById("faq-search");
      if (input) {
        input.value = "";
        toggleClear(input, "");
      }
      updateFaqList();
      input?.focus();
      return;
    }
    query = "";
    render(id);
    return;
  }

  const faqFilterBtn = target.closest?.("[data-faq-cat]");
  if (faqFilterBtn) {
    faqFilter = faqFilterBtn.dataset.faqCat;
    document.querySelectorAll(".faq-filter").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.faqCat === faqFilter);
    });
    updateFaqList();
    return;
  }

  const faqTrigger = target.closest?.(".faq-trigger");
  if (faqTrigger) {
    const card = faqTrigger.closest(".faq-card");
    if (card) {
      const open = card.classList.toggle("is-open");
      faqTrigger.setAttribute("aria-expanded", String(open));
    }
    return;
  }

  const homeLink = target.closest?.("[data-home]");
  if (homeLink) {
    query = "";
    if ((location.hash === "" || location.hash === "#/" || location.hash === "#") && route().page === "home") {
      render();
    }
    return;
  }

  const catLink = target.closest?.(".cat");
  if (catLink) {
    query = "";
    localQuery = "";
    requestAnimationFrame(() => window.scrollTo(0, 0));
    return;
  }

  const focusBtn = target.closest?.("[data-focus]");
  if (focusBtn) {
    if (route().page !== "home") {
      location.hash = "#/";
      setTimeout(() => document.getElementById("hero-search")?.focus(), 40);
      return;
    }
    document.getElementById("hero-search")?.focus();
    return;
  }
});

/* Image errors — replace in place, no full re-render */
app.addEventListener("error", (event) => {
  const img = event.target;
  if (!img || img.tagName !== "IMG" || !img.dataset.site) return;
  broken.add(img.dataset.site);
  const box = img.closest(".icon-box");
  if (!box) return;
  const name =
    img.closest(".row")?.querySelector("strong")?.textContent ||
    img.closest(".card")?.querySelector("h3")?.textContent ||
    "";
  box.outerHTML = `<span class="fallback" aria-hidden="true">${esc(initials(name))}</span>`;
}, true);

/* ---------- hashchange + boot ---------- */
window.addEventListener("hashchange", () => {
  if (route().page === "home") localQuery = "";
  if (route().page === "faq") { faqQuery = ""; faqFilter = "all"; }
  render();

  const id = location.hash.replace(/^#/, "");
  const isAnchor = id && !id.startsWith("/") && document.getElementById(id);

  if (isAnchor) {
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  } else {
    window.scrollTo(0, 0);
  }
});

render();