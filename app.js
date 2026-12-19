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
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.34-4.34"/>',
  arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  menu: '<path d="M4 12h16"/><path d="M4 18h16"/><path d="M4 6h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};

let query = "";
let localQuery = "";
let menuOpen = false;
const broken = new Set();

function icon(name, size) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.search}</svg>`;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "\u0026amp;";
      case "<":
        return "\u0026lt;";
      case ">":
        return "\u0026gt;";
      case '"':
        return "\u0026quot;";
      default:
        return "\u0026#39;";
    }
  });
}

function category(id) {
  return data.categories.find((item) => item.id === id);
}

function categoryName(id) {
  return category(id)?.name || "Website";
}

function count(id) {
  return data.websites.filter((site) => site.category === id).length;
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
  const match = hash.match(/^\/c\/([a-z0-9-]+)/);
  return match ? { page: "category", slug: match[1] } : { page: "home" };
}

function logo() {
  return `<span class="brand"><svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#111"/><path fill="#F5C400" d="M10.2 7.2h11.6v16.8l-5.8-3.3-5.8 3.3V7.2z"/></svg>Yelvo</span>`;
}

function field(id, value, placeholder, label) {
  return `<div class="field"><label class="sr" for="${id}">${esc(label)}</label>${icon("search", 18)}<input id="${id}" type="search" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off">${value ? `<button class="clear" type="button" data-clear="${id}" aria-label="Clear search">${icon("x", 16)}</button>` : ""}</div>`;
}

function siteMark(site) {
  const src = favicon(site);
  if (!src || broken.has(site.url)) {
    return `<span class="fallback" aria-hidden="true">${esc(initials(site.name))}</span>`;
  }
  return `<span class="icon-box"><img src="${esc(src)}" alt="" width="64" height="64" data-site="${esc(site.url)}" referrerpolicy="no-referrer"></span>`;
}

function card(site) {
  return `<article class="card">${siteMark(site) ? "" : "" }<div class="head">${siteMark(site)}<div class="grow"><div class="title-row"><h3>${esc(site.name)}</h3>${site.featured ? '<span class="badge">Popular</span>' : ""}</div><p class="small muted">${esc(categoryName(site.category))}</p></div></div><p>${esc(site.description)}</p><a class="btn btn-ink" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">Visit website ${icon("arrow", 16)}<span class="sr">(opens in a new tab)</span></a></article>`;
}

function header() {
  const links = [
    ["#/", "Home"],
    ["#categories", "Explore Categories"],
    ["#popular", "Popular Websites"],
    ["#about", "About"],
  ];
  return `<header class="header"><div class="wrap bar"><a href="#/" data-home="1" aria-label="Yelvo, home">${logo()}</a><nav class="nav" aria-label="Primary">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</nav><div class="search">${field("nav-search", query, "Search websites", "Search websites")}</div><button class="icon-btn" type="button" data-focus="hero-search" aria-label="Search websites">${icon("search", 20)}</button><button class="icon-btn menu" type="button" aria-expanded="${menuOpen}" aria-controls="mobile-nav">${menuOpen ? icon("x", 20) : icon("menu", 20)}<span class="sr">${menuOpen ? "Close menu" : "Open menu"}</span></button></div>${menuOpen ? `<nav id="mobile-nav" class="mobile-nav wrap" aria-label="Mobile">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</nav>` : ""}</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="footer"><div class="wrap foot"><div>${logo()}<p class="muted small" style="margin-top:0.8rem;max-width:18rem">A curated directory of useful websites for students, job seekers, and freelancers.</p></div><div><h2>Explore</h2><ul><li><a href="#/">Home</a></li><li><a href="#categories">Categories</a></li><li><a href="#popular">Popular websites</a></li><li><a href="#about">About</a></li></ul></div><div><h2>Categories</h2><ul class="cats">${data.categories.map((item) => `<li><a href="#/c/${item.id}">${esc(item.name)}</a></li>`).join("")}</ul></div></div><div class="legal"><div class="wrap"><p>© ${year} Yelvo. Developed by ${esc(data.brand.developer)}.</p><p>Suggested domain: ${esc(data.brand.domain)}</p></div></div></footer>`;
}

function home() {
  const trimmed = query.trim();
  const results = trimmed ? search(trimmed) : [];
  const picks = ["LinkedIn Jobs", "Coursera", "ChatGPT", "GitHub"].map((name) => data.websites.find((site) => site.name === name)).filter(Boolean);
  const resultBlock = trimmed
    ? `<section class="section" id="results" aria-live="polite"><div class="results-head"><div><h2>Search results</h2><p class="small muted" style="margin-top:0.35rem"><strong>${results.length}</strong> ${results.length === 1 ? "website" : "websites"} for “${esc(trimmed)}”</p></div><button class="btn btn-ghost" type="button" data-clear="hero-search">Clear</button></div>${results.length ? `<div class="grid three">${results.map(card).join("")}</div>` : `<div class="empty"><h3>No websites found</h3><p>Nothing matches “${esc(trimmed)}”. Try jobs, scholarships, AI, or a website name.</p></div>`}</section>`
    : "";
  return `<main><section class="wrap hero"><div><p class="pill eyebrow"><span class="dot"></span>Built for students</p><h1 class="display">Every website you need. <span class="mark">All in one place.</span></h1><p class="lede">Discover the best websites for jobs, learning, AI tools, scholarships, freelancing, productivity, and more. Everything organized in one simple place.</p>${field("hero-search", query, "Search jobs, AI, scholarships...", "Search websites, categories, and tags")}<div class="actions"><a class="btn btn-ink" href="#categories">Explore categories</a><a class="btn btn-ghost" href="#popular">Discover websites</a></div><p class="meta"><strong>${data.websites.length}</strong> websites across <strong>${data.categories.length}</strong> categories</p></div><div class="panel"><p>Open a useful site</p>${picks.map((site) => `<a class="row" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${siteMark(site)}<span class="grow"><strong class="truncate" style="display:block">${esc(site.name)}</strong><span class="small muted truncate" style="display:block">${esc(categoryName(site.category))}</span></span>${icon("arrow", 16)}<span class="sr">(opens in a new tab)</span></a>`).join("")}</div></section>${resultBlock}<section class="wrap section" id="categories"><div class="intro"><p class="kicker">Explore categories</p><h2>Find the kind of site you need</h2><p class="muted" style="margin-top:0.6rem">Twelve collections covering student life, work, and learning.</p></div><div class="grid three">${data.categories.map((item) => `<a class="cat" href="#/c/${item.id}"><span class="tile">${icon(item.id, 24)}</span><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><span class="cat-foot"><span>${count(item.id)} websites</span>${icon("right", 16)}</span></a>`).join("")}</div></section><section class="wrap section" id="popular"><div class="intro"><p class="kicker">Popular websites</p><h2>Sites students already trust</h2><p class="muted" style="margin-top:0.6rem">A short list. Every card uses the site’s real name and icon.</p></div><div class="grid three">${data.websites.filter((site) => site.featured).map(card).join("")}</div></section><section class="wrap section" id="about"><div class="about"><div class="about-copy"><p class="kicker">About</p><h2>Stop searching. Start discovering.</h2><p>${esc(data.brand.about)}</p></div><aside class="about-dev"><div><p class="kicker">Developer</p><strong>${esc(data.brand.developer)}</strong></div><p>Yelvo keeps every link in one editable file, so the collection can grow without a redesign. Suggested domain: ${esc(data.brand.domain)}.</p></aside></div></section></main>`;
}

function categoryPage(slug) {
  const item = category(slug);
  if (!item) {
    return `<main class="wrap section" style="text-align:center"><h1>Category not found</h1><p class="muted" style="margin-top:0.6rem">That collection is not in the Yelvo directory.</p><p style="margin-top:1rem"><a class="btn btn-ink" href="#/">Back to home</a></p></main>`;
  }
  const results = search(localQuery, item.id);
  const total = count(item.id);
  return `<main class="wrap section"><a class="back" href="#/">${icon("left", 16)} Back to home</a><p class="kicker" style="margin-top:1.2rem">Category</p><h1 class="display" style="font-size:clamp(2rem,5vw,3.2rem);max-width:16ch">${esc(item.name)}</h1><p class="lede">${esc(item.description)}</p><p class="meta">${total} ${total === 1 ? "website" : "websites"} in this collection</p>${field("category-search", localQuery, `Search in ${item.name}`, `Search within ${item.name}`)}<div style="margin-top:1.5rem" aria-live="polite">${results.length ? `<div class="grid three">${results.map(card).join("")}</div>` : `<div class="empty"><h3>No websites found</h3><p>Nothing in ${esc(item.name)} matches “${esc(localQuery.trim())}”.</p><button class="btn btn-ink" style="margin-top:1rem" type="button" data-clear="category-search">Clear search</button></div>`}</div></main>`;
}

function render(focusId) {
  const current = route();
  document.title = current.page === "category" && category(current.slug) ? `${category(current.slug).name} — Yelvo` : "Yelvo — Every website you need";
  const selection = focusId && document.getElementById(focusId) ? document.getElementById(focusId).selectionStart : null;
  app.innerHTML = header() + (current.page === "home" ? home() : categoryPage(current.slug)) + footer();
  bind(focusId, selection);
}

function bind(focusId, selection) {
  document.querySelectorAll("img[data-site]").forEach((image) => {
    image.addEventListener("error", () => {
      broken.add(image.dataset.site);
      render(document.activeElement?.id);
    });
  });
  const hero = document.getElementById("hero-search");
  const nav = document.getElementById("nav-search");
  const local = document.getElementById("category-search");
  hero?.addEventListener("input", (event) => {
    query = event.target.value;
    render("hero-search");
  });
  nav?.addEventListener("input", (event) => {
    query = event.target.value;
    if (route().page !== "home") location.hash = "#/";
    else render("nav-search");
  });
  local?.addEventListener("input", (event) => {
    localQuery = event.target.value;
    render("category-search");
  });
  document.querySelectorAll("[data-clear]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.clear;
      if (id === "category-search") localQuery = "";
      else query = "";
      render(id);
    });
  });
  document.querySelector("[data-home]")?.addEventListener("click", () => {
    query = "";
    if ((location.hash === "" || location.hash === "#/" || location.hash === "#") && route().page === "home") render();
  });
  document.querySelectorAll(".cat").forEach((link) => link.addEventListener("click", () => {
    query = "";
    localQuery = "";
  }));
  document.querySelector(".menu")?.addEventListener("click", () => {
    menuOpen = !menuOpen;
    render();
  });
  document.querySelector("[data-focus]")?.addEventListener("click", () => {
    menuOpen = false;
    if (route().page !== "home") {
      location.hash = "#/";
      setTimeout(() => document.getElementById("hero-search")?.focus(), 40);
      return;
    }
    document.getElementById("hero-search")?.focus();
  });
  document.querySelectorAll(".mobile-nav a, .nav a").forEach((link) => link.addEventListener("click", () => {
    menuOpen = false;
  }));
  if (focusId) {
    const field = document.getElementById(focusId);
    if (field) {
      field.focus();
      if (selection != null) field.setSelectionRange(selection, selection);
    }
  }
}

window.addEventListener("hashchange", () => {
  menuOpen = false;
  if (route().page === "home") localQuery = "";
  render();
  const id = location.hash.replace("#", "");
  if (id && !id.startsWith("/")) document.getElementById(id)?.scrollIntoView();
});

render();
