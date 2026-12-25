const data = window.YELVO;
const app = document.querySelector("#app");

/* ============================================================
   WHATSAPP CONTACT
   Change WHATSAPP_NUMBER to your own number:
   Format: country code + number, digits only (no +, no spaces)
   Example: "923001234567"
   ============================================================ */
const WHATSAPP_NUMBER = "923089163652";
const WHATSAPP_MESSAGE = "Hi Afaq! I’m exploring Yelvo and loving the collection of websites. I have a quick suggestion/feedback for you — is this a good place to chat?";

function whatsappURL() {
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

const icons = {
  /* ---------- existing 26 category icons ---------- */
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

  /* ---------- 20 new category icons ---------- */
  writing: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  data: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  science: '<path d="M9 3h6"/><path d="M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M8 14h8"/>',
  environment: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  business: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  remote: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  parenting: '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2-2 2c-.8 0-1.5-.4-1.5-1"/>',
  pets: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  fashion: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  arts: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  realestate: '<path d="M2 20h20"/><path d="M4 20V8l8-6 8 6v12"/><path d="M9 20v-6h6v6"/>',
  auto: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  garden: '<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><path d="M12 2a3 3 0 0 1 3 3v2a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z"/>',
  podcast: '<circle cx="12" cy="11" r="1"/><path d="M11 17a1 1 0 0 1 2 0c0 .5-.34 2.4-1 3.5-.66-1.1-1-3-1-3.5Z"/><path d="M12 3a9 9 0 0 0-9 9v2a9 9 0 0 0 3 6.7"/><path d="M12 3a9 9 0 0 1 9 9v2a9 9 0 0 1-3 6.7"/><circle cx="12" cy="11" r="4"/>',
  streaming: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  social: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
  volunteer: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>',
  personal: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4Z"/><path d="M12 12a4 4 0 0 0 4-4 4 4 0 0 0-4-4 4 4 0 0 0-4 4 4 4 0 0 0 4 4Z"/>',
  gamedev: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/>',

  /* ---------- utility icons ---------- */
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.34-4.34"/>',
  arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  menu: '<path d="M4 12h16"/><path d="M4 18h16"/><path d="M4 6h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',

  /* ---------- WhatsApp brand icon ---------- */
  whatsapp: '<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>',
};

let query = "";
let localQuery = "";
let faqQuery = "";
let faqFilter = "all";
let lastRouteKey = null;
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

/* ---------- ROUTES ---------- */
function route() {
  const hash = (location.hash || "#/").replace(/^#/, "");
  if (hash === "/faq") return { page: "faq" };
  if (hash === "/categories") return { page: "categories" };
  if (hash === "/popular") return { page: "popular" };
  if (hash === "/about") return { page: "about" };
  const match = hash.match(/^\/c\/([a-z0-9-]+)/);
  return match ? { page: "category", slug: match[1] } : { page: "home" };
}

function getRouteKey() {
  const current = route();
  if (current.page === "category") return `category:${current.slug}`;
  if (current.page === "faq") return "faq";
  if (current.page === "categories") return "categories";
  if (current.page === "popular") return "popular";
  if (current.page === "about") return "about";
  return "home";
}

/* ---------- KINETIC HERO ---------- */
function kineticHero(text) {
  let index = 0;
  return text
    .split(" ")
    .map((word) => {
      const chars = word
        .split("")
        .map((ch) => {
          const i = index++;
          return `<span class="kinetic-char" style="--i:${i}">${esc(ch)}</span>`;
        })
        .join("");
      index += 2;
      return `<span class="kinetic-word">${chars}</span>`;
    })
    .join(" ");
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
    return `<span class="fallback card-fallback" aria-hidden="true">${esc(initials(site.name))}</span>`;
  }
  return `<span class="icon-box card-icon-box"><img src="${esc(src)}" alt="" width="64" height="64" loading="lazy" decoding="async" data-site="${esc(site.url)}" referrerpolicy="no-referrer"></span>`;
}

function card(site) {
  const domain = getDomain(site.url);
  const catLabel = categoryName(site.category);
  return `<article class="card modern-card">
    <div class="card-glow" aria-hidden="true"></div>
    <div class="card-top">
      ${siteMark(site)}
      <div class="card-top-right">
        ${site.featured ? '<span class="badge card-badge">Popular</span>' : ""}
        <span class="card-domain-pill">${esc(domain)}</span>
      </div>
    </div>
    <div class="card-body">
      <span class="card-cat-pill">${esc(catLabel)}</span>
      <h3 class="card-title">${esc(site.name)}</h3>
      <p class="card-desc">${esc(site.description)}</p>
    </div>
    <a class="card-cta" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">
      <span class="card-cta-text">
        <span class="card-cta-label">Visit ${esc(site.name)}</span>
        <span class="card-cta-sub">${esc(domain)}</span>
      </span>
      <span class="card-cta-icon">${icon("arrow", 16)}</span>
      <span class="sr">(opens in a new tab)</span>
    </a>
  </article>`;
}

function header() {
  const links = [
    ["#/", "Home", "Search and discover every site"],
    ["#/categories", "Explore Categories", "Browse collections by topic"],
    ["#/popular", "Popular Websites", "Trusted sites everyone uses"],
    ["#/about", "About", "Why Yelvo exists"],
    ["#/faq", "FAQs", "Answers to common questions"],
  ];
  return `<header class="header">
    <div class="wrap bar top-controls">
      <div class="menu-area">
        <div class="menu-dropdown">
          <button class="icon-btn menu" type="button" aria-haspopup="true" aria-label="Navigation menu">
            ${icon("menu", 20)}
          </button>
          <nav id="dropdown-nav" class="dropdown-nav" aria-label="Primary">
            ${links.map(([href, label, desc], i) => `<a class="dropdown-link" style="--i:${i}" href="${href}"><span class="dropdown-link-text"><strong>${label}</strong><span>${desc}</span></span>${icon("right", 16)}</a>`).join("")}
          </nav>
        </div>
        <a class="whatsapp-btn" href="${esc(whatsappURL())}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
          <span class="whatsapp-icon">${icon("whatsapp", 18)}</span>
          <span class="whatsapp-label">WhatsApp</span>
        </a>
      </div>
      <div class="top-search">${field("nav-search", query, "Search websites", "Search websites")}</div>
    </div>
  </header>`;
}

function footer() {
  const year = new Date().getFullYear();
  const totalSites = data.websites.length;
  return `<footer class="footer">

    <!-- CODED ANIMATED WEBSITE GRAPHIC (no external image) -->
    <div class="footer-visual">
      <div class="footer-visual-card">
        <div class="footer-visual-copy">
          <p class="kicker">Yelvo in action</p>
          <h3>Every useful site, one clean search.</h3>
          <p>Type what you need, browse curated categories, and open trusted websites directly — no tabs, no clutter, no sign-ups.</p>
        </div>
        <div class="fweb-stage" aria-hidden="true">
          <div class="fweb-window">
            <div class="fweb-bar">
              <span class="fweb-dot is-yellow"></span>
              <span class="fweb-dot"></span>
              <span class="fweb-dot"></span>
              <div class="fweb-url"><span>https://yelvo-xi.vercel.app/</span></div>
            </div>
            <div class="fweb-grid">
              <div class="fweb-tile is-active">
                <span class="fweb-pill">${icon("search", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
              <div class="fweb-tile">
                <span class="fweb-pill is-ghost">${icon("ai", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
              <div class="fweb-tile">
                <span class="fweb-pill is-ghost">${icon("jobs", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
              <div class="fweb-tile">
                <span class="fweb-pill is-ghost">${icon("learning", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
              <div class="fweb-tile">
                <span class="fweb-pill is-ghost">${icon("design", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
              <div class="fweb-tile">
                <span class="fweb-pill is-ghost">${icon("finance", 11)}</span>
                <span class="fweb-line"></span>
                <span class="fweb-line is-short"></span>
              </div>
            </div>
            <span class="fweb-ring"></span>
            <span class="fweb-cursor">
              <svg viewBox="0 0 24 24"><path d="M4 2l16 8-7 2-3 7-6-17z"/></svg>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap foot">
      <div class="foot-brand">
        ${logo()}
        <p class="muted small foot-tagline">A curated directory of useful websites for everyone — students, professionals, freelancers, families, and everyday internet users.</p>
        <p class="small foot-about">Yelvo brings together carefully chosen tools, platforms, and resources so you can spend less time searching and more time doing. Every link is hand-checked, organised by category, and updated as the web evolves — from job boards and scholarship portals to AI assistants and developer tools.</p>
        <div class="foot-dev-row">
          <img class="foot-dev-photo" src="./assets/developer.jpg" alt="${esc(data.brand.developer)}" loading="lazy" decoding="async">
          <div class="foot-dev-meta">
            <strong>${esc(data.brand.developer)}</strong>
            <span>Co-founder of Andro Nexa</span>
          </div>
        </div>
        <ul class="foot-stats">
          <li><strong>${totalSites}+</strong><span>Websites</span></li>
          <li><strong>${data.categories.length}</strong><span>Categories</span></li>
          <li><strong>100%</strong><span>Hand-picked</span></li>
        </ul>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>
          <li><a href="#/">Home</a></li>
          <li><a href="#/categories">Categories</a></li>
          <li><a href="#/popular">Popular websites</a></li>
          <li><a href="#/about">About</a></li>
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

/* ---------- MODERN CATEGORY CARD ---------- */
function categoryCard(item) {
  const all = data.websites.filter((s) => s.category === item.id);
  const previews = all.slice(0, 3).map((s) => {
    const name = s.name.length > 16 ? s.name.slice(0, 14) + "…" : s.name;
    return `<span class="cat-chip">${esc(name)}</span>`;
  }).join("");

  return `<a class="cat modern-cat" href="#/c/${item.id}">
    <div class="cat-glow" aria-hidden="true"></div>
    <div class="cat-top">
      <span class="tile">${icon(item.id, 24)}</span>
      <span class="cat-count-pill">${all.length} sites</span>
    </div>
    <h3>${esc(item.name)}</h3>
    <p>${esc(item.description)}</p>
    ${previews ? `<div class="cat-preview">
      <span class="cat-preview-label">Popular picks</span>
      <div class="cat-chips">${previews}</div>
    </div>` : ""}
    <span class="cat-foot">
      <span>Explore collection</span>
      ${icon("right", 16)}
    </span>
  </a>`;
}

/* ---------- pages ---------- */
function home() {
  const trimmed = query.trim();
  const results = trimmed ? search(trimmed) : [];
  const totalSites = data.websites.length;

  return `<main>
    <section class="wrap hero">
      <div class="hero-content">
        <h1 class="display display-giant">${kineticHero("Every website you need. All in one place.")}</h1>
        <p class="lede">Discover the best websites for work, learning, AI tools, finance, travel, health, home, and more. Everything organized in one simple place for every internet user.</p>
        ${field("hero-search", query, "Search jobs, AI, tools, travel...", "Search websites, categories, and tags")}
        <div class="actions">
          <a class="btn btn-ink" href="#/categories">Explore categories</a>
          <a class="btn btn-ghost" href="#/popular">Discover websites</a>
        </div>
        <p class="meta"><strong>${totalSites}</strong> websites across <strong>${data.categories.length}</strong> categories</p>
      </div>
    </section>

    <div id="results-slot">${resultsHTML(results, trimmed)}</div>

    <!-- GIANT STATS BAND -->
    <section class="wrap section home-section" id="yelvo-stats">
      <div class="stat-band">
        <div class="stat-block">
          <strong>${totalSites}+</strong>
          <span>Curated websites</span>
        </div>
        <div class="stat-block">
          <strong>${data.categories.length}</strong>
          <span>Categories</span>
        </div>
        <div class="stat-block">
          <strong>100%</strong>
          <span>Free forever</span>
        </div>
        <div class="stat-block">
          <strong>0</strong>
          <span>Sign-ups needed</span>
        </div>
      </div>
    </section>

    <!-- WHY YELVO -->
    <section class="wrap section home-section" id="why-yelvo">
      <div class="home-intro">
        <p class="kicker">Why Yelvo</p>
        <h2>Built for every internet user</h2>
        <p>Yelvo brings together hand-checked websites for students, job seekers, freelancers, families, and everyday browsing — all in one simple place.</p>
      </div>
      <div class="home-benefits">
        <article class="benefit-card">
          <span class="benefit-icon">${icon("search", 22)}</span>
          <h3>Instant search</h3>
          <p>Find websites by name, category, description, or keyword in one search bar.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("security", 22)}</span>
          <h3>Hand-checked links</h3>
          <p>Every website is reviewed for usefulness, reliability, and relevance before it is added.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("learning", 22)}</span>
          <h3>Made for everyone</h3>
          <p>Students, professionals, freelancers, families, and everyday users can all find useful tools.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("jobs", 22)}</span>
          <h3>Career & learning</h3>
          <p>Explore job boards, scholarship portals, courses, and skill-building platforms.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("freelancing", 22)}</span>
          <h3>Work & productivity</h3>
          <p>Discover tools for freelancing, remote work, design, marketing, and daily productivity.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("personal", 22)}</span>
          <h3>No account needed</h3>
          <p>Zero sign-ups, zero paywalls. Open Yelvo and visit trusted sites directly in a new tab.</p>
        </article>
      </div>
    </section>

    <!-- WHO IS IT FOR -->
    <section class="wrap section home-section" id="who-for">
      <div class="home-intro">
        <p class="kicker">Made for everyone</p>
        <h2>One directory. Every kind of user.</h2>
        <p>Whether you are studying, job hunting, building a business, managing a home, or just exploring the web — Yelvo has a collection for you.</p>
      </div>
      <div class="home-benefits">
        <article class="benefit-card">
          <span class="benefit-icon">${icon("university", 22)}</span>
          <h3>Students</h3>
          <p>Scholarships, learning platforms, study tools, and university resources in one place.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("jobs", 22)}</span>
          <h3>Job seekers</h3>
          <p>Job boards, internship portals, resume tools, and career growth platforms.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("freelancing", 22)}</span>
          <h3>Freelancers</h3>
          <p>Marketplaces, invoicing tools, portfolio builders, and client-finding platforms.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("business", 22)}</span>
          <h3>Entrepreneurs</h3>
          <p>Startup resources, marketing tools, analytics, and business planning websites.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("parenting", 22)}</span>
          <h3>Families</h3>
          <p>Health, home, parenting, recipes, shopping deals, and everyday family helpers.</p>
        </article>
        <article class="benefit-card">
          <span class="benefit-icon">${icon("personal", 22)}</span>
          <h3>Everyday users</h3>
          <p>AI tools, streaming, travel, finance, news, and quick utilities for daily life.</p>
        </article>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="wrap section home-section" id="how-it-works">
      <div class="home-intro">
        <p class="kicker">How it works</p>
        <h2>Find a useful site in seconds</h2>
        <p>No clutter, no endless tabs. Search, browse a collection, and open the website you need.</p>
      </div>
      <div class="home-steps">
        <article class="step-card">
          <span class="step-num">01</span>
          <h3>Search or browse categories</h3>
          <p>Type what you need or open the categories page to explore ${data.categories.length} collections.</p>
        </article>
        <article class="step-card">
          <span class="step-num">02</span>
          <h3>Compare trusted websites</h3>
          <p>Each card shows the real site name, icon, domain, category, and a short description.</p>
        </article>
        <article class="step-card">
          <span class="step-num">03</span>
          <h3>Open the site directly</h3>
          <p>Every link opens in a new tab so you can use the website right away without losing your place.</p>
        </article>
      </div>
    </section>

    <!-- CTA BAND -->
    <section class="wrap section home-section" id="start-exploring">
      <div class="home-cta-band">
        <div>
          <p class="kicker">Start exploring</p>
          <h2>Ready to discover your next favorite website?</h2>
          <p>Browse ${data.categories.length} categories or jump straight into popular picks chosen for everyday use.</p>
        </div>
        <div class="home-cta-actions">
          <a class="btn btn-ink" href="#/categories">Explore categories</a>
          <a class="btn btn-ghost" href="#/popular">Popular websites</a>
        </div>
      </div>
    </section>
  </main>`;
}

function categoriesPage() {
  const totalSites = data.websites.length;
  return `<main class="wrap section category-page page-standalone">
    <div class="category-hero">
      <p class="kicker">Explore</p>
      <h1 class="display category-giant">Explore Categories</h1>
      <p class="lede">Browse ${data.categories.length} curated collections covering work, learning, health, home, hobbies, and everyday life.</p>
      <p class="category-meta"><strong>${data.categories.length}</strong> categories · <strong>${totalSites}</strong> hand-checked websites</p>
    </div>
    <div class="grid three">
      ${data.categories.map(categoryCard).join("")}
    </div>
  </main>`;
}

function popularPage() {
  const featured = data.websites.filter((site) => site.featured);
  return `<main class="wrap section category-page page-standalone">
    <div class="category-hero">
      <p class="kicker">Popular</p>
      <h1 class="display category-giant">Popular Websites</h1>
      <p class="lede">A short list of widely used websites people already trust. Every card uses the site’s real name and icon.</p>
      <p class="category-meta"><strong>${featured.length}</strong> featured websites</p>
    </div>
    <div class="grid three">
      ${featured.map(card).join("")}
    </div>
  </main>`;
}

function aboutPage() {
  const totalSites = data.websites.length;
  return `<main class="wrap section category-page page-standalone">
    <div class="category-hero">
      <p class="kicker">About Yelvo</p>
      <h1 class="display category-giant">About Yelvo</h1>
      <p class="lede">Yelvo keeps every useful link in one editable file, so the collection can grow without a redesign.</p>
      <p class="category-meta"><strong>${totalSites}+</strong> curated links · <strong>${data.categories.length}</strong> categories</p>
    </div>
    <div class="about-modern">
      <div class="about-copy-modern center-copy">
        <div class="about-badge-row">
          <span class="about-badge">About Yelvo</span>
          <span class="about-meta-pill">${totalSites}+ curated links</span>
        </div>
        <h2>Stop searching.<br>Start discovering.</h2>
        <p>${esc(data.brand.about)}</p>
        <div class="about-highlights">
          <div class="about-stat">
            <strong>${data.categories.length}</strong>
            <span>Curated categories</span>
          </div>
          <div class="about-stat">
            <strong>${totalSites}+</strong>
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
  </main>`;
}

function categoryPage(slug) {
  const item = category(slug);
  if (!item) {
    return `<main class="wrap section category-page page-standalone">
      <div class="category-hero">
        <a class="back category-back" href="#/">${icon("left", 16)} Back to home</a>
        <p class="kicker">Category</p>
        <h1 class="display category-giant">Category not found</h1>
        <p class="lede">That collection is not in the Yelvo directory.</p>
        <p style="margin-top:1.5rem"><a class="btn btn-ink" href="#/">Back to home</a></p>
      </div>
    </main>`;
  }
  const results = search(localQuery, item.id);
  const total = count(item.id);
  const label = total === 1 ? "website" : "websites";
  return `<main class="wrap section category-page page-standalone">
    <div class="category-hero">
      <a class="back category-back" href="#/">${icon("left", 16)} Back to home</a>
      <p class="kicker">Category</p>
      <h1 class="display category-giant">${esc(item.name)}</h1>
      <p class="lede">${esc(item.description)}</p>
      <p class="category-meta"><strong>${total}</strong> ${label} in this collection</p>
      <div class="category-search-wrap">
        ${field("category-search", localQuery, `Search in ${item.name}`, `Search within ${item.name}`)}
      </div>
    </div>
    <div class="category-body" aria-live="polite" id="category-slot">${categoryResultsHTML(results, item, localQuery)}</div>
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
        <a class="btn btn-ink" href="#/categories">Explore categories</a>
        <a class="btn btn-ghost" href="#/popular">Popular websites</a>
      </div>
    </section>
  </main>`;
}

/* ---------- render ---------- */
function render(focusId, isRouteChange) {
  const current = route();
  document.title =
    current.page === "category" && category(current.slug)
      ? `${category(current.slug).name} — Yelvo`
      : current.page === "faq"
        ? "FAQs — Yelvo"
        : current.page === "categories"
          ? "Categories — Yelvo"
          : current.page === "popular"
            ? "Popular Websites — Yelvo"
            : current.page === "about"
              ? "About — Yelvo"
              : "Yelvo — Every website you need";

  const oldField = focusId ? document.getElementById(focusId) : null;
  const selection = oldField ? oldField.selectionStart : null;

  let pageHTML = "";
  if (current.page === "faq") pageHTML = faqPage();
  else if (current.page === "categories") pageHTML = categoriesPage();
  else if (current.page === "popular") pageHTML = popularPage();
  else if (current.page === "about") pageHTML = aboutPage();
  else if (current.page === "category") pageHTML = categoryPage(current.slug);
  else pageHTML = home();

  app.innerHTML = header() + pageHTML + footer();

  if (isRouteChange) {
    window.scrollTo(0, 0);
  }

  const main = app.querySelector("main");
  if (main && isRouteChange) {
    main.classList.add("page-enter");
    window.setTimeout(() => main.classList.remove("page-enter"), 420);
  }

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
}, 120);

const debouncedLocalUpdate = debounce(() => {
  const slot = document.getElementById("category-slot");
  if (!slot) return;
  const current = route();
  if (current.page !== "category") return;
  const item = category(current.slug);
  if (!item) return;
  const results = search(localQuery, item.id);
  slot.innerHTML = categoryResultsHTML(results, item, localQuery);
}, 120);

/* ---------- one-time delegation ---------- */
function toggleClear(fieldEl, value) {
  const btn = fieldEl?.querySelector(".clear");
  if (btn) btn.hidden = !value;
}

function syncSearchInputs(value, exceptId) {
  ["nav-search", "hero-search"].forEach((id) => {
    if (id === exceptId) return;
    const el = document.getElementById(id);
    if (el && el.value !== value) {
      el.value = value;
      toggleClear(el.parentElement, value);
    }
  });
}

/* ---------- TAP RIPPLE ---------- */
const rippleTargets = ".card, .cat, .btn, .faq-card, .faq-filter, .dropdown-link, .category-back, .back, .icon-btn, .card-cta, .whatsapp-btn";

app.addEventListener("pointerdown", (event) => {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = event.target.closest(rippleTargets);
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.35;
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const ripple = document.createElement("span");
  ripple.className = "tap-ripple";
  ripple.style.setProperty("--ripple-x", `${x}px`);
  ripple.style.setProperty("--ripple-y", `${y}px`);
  ripple.style.setProperty("--ripple-size", `${size}px`);

  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  setTimeout(() => { if (ripple.isConnected) ripple.remove(); }, 450);
}, { passive: true });

app.addEventListener("input", (event) => {
  const target = event.target;
  if (!target || target.tagName !== "INPUT") return;

  const id = target.id;
  if (id === "nav-search" || id === "hero-search") {
    query = target.value;
    syncSearchInputs(query, id);
    toggleClear(target.parentElement, query);
    debouncedResultsUpdate();
  } else if (id === "category-search") {
    localQuery = target.value;
    toggleClear(target.parentElement, localQuery);
    debouncedLocalUpdate();
  } else if (id === "faq-search") {
    faqQuery = target.value;
    toggleClear(target.parentElement, faqQuery);
    updateFaqList();
  }
});

app.addEventListener("click", (event) => {
  const clearBtn = event.target.closest("[data-clear]");
  if (clearBtn) {
    const inputId = clearBtn.dataset.clear;
    const input = document.getElementById(inputId);
    if (input) {
      input.value = "";
      if (inputId === "nav-search" || inputId === "hero-search") {
        query = "";
        syncSearchInputs("", inputId);
        debouncedResultsUpdate();
      } else if (inputId === "category-search") {
        localQuery = "";
        debouncedLocalUpdate();
      } else if (inputId === "faq-search") {
        faqQuery = "";
        updateFaqList();
      }
      clearBtn.hidden = true;
      input.focus();
    }
    return;
  }

  const filterBtn = event.target.closest("[data-faq-cat]");
  if (filterBtn) {
    faqFilter = filterBtn.dataset.faqCat;
    app.querySelectorAll("[data-faq-cat]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.faqCat === faqFilter);
    });
    updateFaqList();
    return;
  }

  const trigger = event.target.closest(".faq-trigger");
  if (trigger) {
    const cardEl = trigger.closest(".faq-card");
    if (cardEl) {
      const isOpen = cardEl.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
    return;
  }

  const catLink = event.target.closest('a[href^="#/c/"]');
  if (catLink) {
    localQuery = "";
  }
});

app.addEventListener("error", (event) => {
  const img = event.target;
  if (!img || img.tagName !== "IMG" || !img.dataset.site) return;
  broken.add(img.dataset.site);
  const box = img.closest(".icon-box");
  if (box) {
    const cardEl = box.closest(".card");
    const name = cardEl?.querySelector("h3")?.textContent || "";
    const fb = document.createElement("span");
    fb.className = "fallback card-fallback";
    fb.setAttribute("aria-hidden", "true");
    fb.textContent = initials(name);
    box.replaceWith(fb);
  }
}, true);

window.addEventListener("hashchange", () => {
  const h = location.hash || "#/";
  const nextKey = getRouteKey();
  const isRouteChange = nextKey !== lastRouteKey;

  if (isRouteChange) {
    lastRouteKey = nextKey;
    localQuery = "";
    render(null, true);

    if (h && !h.startsWith("#/") && h.length > 1) {
      const el = document.getElementById(h.slice(1));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
      }
    }
  } else {
    if (h && !h.startsWith("#/") && h.length > 1) {
      const el = document.getElementById(h.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
});

/* ---------- init ---------- */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
lastRouteKey = getRouteKey();
render(null, true);