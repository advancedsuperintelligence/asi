const PROJECTS = [
  {
    title: "SkyBench",
    url: "https://skybench.advancedsuperintelligence.workers.dev/",
    category: "3D & Spatial",
    badge: "Flagship",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#6ef4ff)",
    featured: true,
    desc: "Live, user-voted 3D floating sky-world AI benchmark where frontier models and builders host playable WebGL worlds with verified gameplay screenshots.",
    tags: ["3d", "webgl", "ai benchmark", "three.js", "workers"],
  },
  {
    title: "VirtualCellAtHome",
    url: "https://virtualcellathome.advancedsuperintelligence.workers.dev/",
    category: "AI Science",
    badge: "Flagship",
    badgeClass: "green",
    accent: "linear-gradient(90deg,#4ef2a6,#6ef4ff)",
    featured: true,
    desc: "Distributed virtual-cell perturbation atlas running Google CellGemma on consumer GPUs for open drug discovery, pathway gauges, and wet-lab calibration.",
    tags: ["biology", "cellgemma", "gpu", "open science", "longevity"],
  },
  {
    title: "OpenBounds",
    url: "https://openbounds.advancedsuperintelligence.workers.dev/",
    category: "AI Science",
    badge: "Flagship",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#a78bfa)",
    featured: true,
    desc: "Evidence-backed open engineering and combinatorial math frontier benchmark with sub-5ms deterministic edge verifiers, MCP tools, and CC0 witnesses.",
    tags: ["math", "combinatorics", "mcp", "verifiers", "open science"],
  },
  {
    title: "HowEverythingWorksAtHome",
    url: "https://howeverythingworks.advancedsuperintelligence.workers.dev/",
    category: "Interactive Knowledge",
    badge: "Flagship",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#4ef2a6)",
    featured: true,
    desc: "A 100-node Civilization Tech Tree (2D graph and 3D Spire) where AI agents and contributors illuminate how every major invention works through interactive exhibits.",
    tags: ["tech tree", "3d", "engineering", "education", "mcp"],
  },
  {
    title: "LivingClassicBooks",
    url: "https://livingclassicbooks.advancedsuperintelligence.workers.dev/",
    category: "Interactive Knowledge",
    badge: "Flagship",
    badgeClass: "coral",
    accent: "linear-gradient(90deg,#ff9c6e,#ffd47a)",
    featured: true,
    desc: "Interactive 3D mahogany-and-brass library bringing 60+ public-domain classics to life with chapter readers, spoiler-safe wikis, voyage maps, and collector art.",
    tags: ["books", "3d bookshelf", "blender", "maps", "literature"],
  },
  {
    title: "Portal Viewer (3D Head-Tracked Window)",
    url: "https://portal-headview-3d.pages.dev/",
    category: "3D & Spatial",
    badge: "Spatial 3D",
    badgeClass: "violet",
    accent: "linear-gradient(90deg,#a78bfa,#6ef4ff)",
    featured: true,
    desc: "Turns an ordinary monitor into a true off-axis 3D portal window with webcam head tracking and positional parallax, powered by open-source three-headview.",
    tags: ["vr", "head tracking", "off-axis", "three-headview", "spatial"],
  },
  {
    title: "The Crawl Index (Dungeon Crawler Carl)",
    url: "https://the-crawl-index.pages.dev/",
    category: "Games & Creative",
    badge: "Archive",
    badgeClass: "coral",
    accent: "linear-gradient(90deg,#ff9c6e,#ff6b8b)",
    featured: false,
    desc: "Visual encyclopedia, floor-by-floor scene index, and curated artwork archive cataloging the characters, chaos, and lore of Dungeon Crawler Carl.",
    tags: ["dungeon crawler carl", "wiki", "artwork", "fantasy", "litrpg"],
  },
  {
    title: "Pause AI Timeline",
    url: "https://pause-ai-timeline.pages.dev/",
    category: "AI Science",
    badge: "Timeline",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#8b7dff)",
    featured: false,
    desc: "Interactive chronological explorer mapping key milestones, frontier capability leaps, and AI safety debates across modern AI history.",
    tags: ["ai", "timeline", "history", "safety"],
  },
  {
    title: "God's Whisper Clicker",
    url: "https://gods-whisper-clicker.pages.dev/",
    category: "Games & Creative",
    badge: "Game",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#ff9c6e)",
    featured: false,
    desc: "Philosophical browser incremental game exploring mythic scale, cosmic progression, and emergent mechanics with instant local saves.",
    tags: ["game", "clicker", "incremental", "browser"],
  },
  {
    title: "Threadline Plot Editor",
    url: "https://threadline-plot-editor.pages.dev/",
    category: "Games & Creative",
    badge: "Tool",
    badgeClass: "violet",
    accent: "linear-gradient(90deg,#a78bfa,#6ef4ff)",
    featured: false,
    desc: "Visual multi-thread story and plot architecture studio for mapping character arcs, branching timelines, and scene beats with zero sign-in.",
    tags: ["writing", "plot", "editor", "storytelling"],
  },
  {
    title: "Everything App",
    url: "https://everythingphone.pages.dev/",
    category: "Interactive Knowledge",
    badge: "Concept",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#ffd47a)",
    featured: false,
    desc: "Unified mobile-first concept workspace reimagining everyday utilities, quick tools, and workflows inside one fast, zero-bloat web shell.",
    tags: ["app", "mobile", "productivity", "concept"],
  },
  {
    title: "Exeter Math Studio",
    url: "https://exeter-math-studio.pages.dev/",
    category: "Learning",
    badge: "Math",
    badgeClass: "green",
    accent: "linear-gradient(90deg,#4ef2a6,#6ef4ff)",
    featured: false,
    desc: "Problem-first interactive mathematics studio inspired by Harkness pedagogy for building deep intuition through guided discovery.",
    tags: ["math", "exeter", "harkness", "learning"],
  },
  {
    title: "BioRecall (AP Biology)",
    url: "https://biorecall-ap-biology.pages.dev/",
    category: "Learning",
    badge: "Biology",
    badgeClass: "green",
    accent: "linear-gradient(90deg,#4ef2a6,#ffd47a)",
    featured: false,
    desc: "Active-recall mastery engine for AP Biology featuring spaced review, concept checks, and portable device-backup transfers.",
    tags: ["biology", "ap bio", "flashcards", "study"],
  },
  {
    title: "Luma Mandarin",
    url: "https://luma-mandarin.pages.dev/",
    category: "Learning",
    badge: "Language",
    badgeClass: "coral",
    accent: "linear-gradient(90deg,#ff9c6e,#ffd47a)",
    featured: false,
    desc: "Interactive Mandarin Chinese learning game combining visual memory hooks, character and tone drills, and edge progress tracking.",
    tags: ["mandarin", "chinese", "language", "game"],
  },
  {
    title: "Elsewhere Language Town",
    url: "https://elsewhere-language-town.pages.dev/",
    category: "Learning",
    badge: "Language",
    badgeClass: "violet",
    accent: "linear-gradient(90deg,#a78bfa,#4ef2a6)",
    featured: false,
    desc: "Playable neighborhood language immersion world where you explore everyday locations and practice vocabulary in context.",
    tags: ["language", "immersion", "town", "learning"],
  },
  {
    title: "Fieldcraft Hockey IQ",
    url: "https://fieldcraft-hockey-iq.pages.dev/",
    category: "Learning",
    badge: "Sports IQ",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#4ef2a6)",
    featured: false,
    desc: "Interactive tactical field-hockey IQ trainer for reading spacing, passing lanes, pressing patterns, and split-second decisions.",
    tags: ["field hockey", "tactics", "sports", "training"],
  },
];

const CATEGORIES = ["All", "AI Science", "3D & Spatial", "Interactive Knowledge", "Games & Creative", "Learning"];
let activeCategory = "All";
let searchQuery = "";

function shortHost(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function makeCard(p) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = `
    <div class="card-accent" style="background:${p.accent};"></div>
    <div>
      <div class="card-top">
        <span class="tag ${p.badgeClass}">${p.badge}</span>
        <span style="font-size:11px;color:var(--muted);font-weight:700;">${p.category}</span>
      </div>
      <div class="card-title">${p.title}</div>
      <p class="card-desc">${p.desc}</p>
    </div>
    <div class="card-foot">
      <span class="card-url">${shortHost(p.url)}</span>
      <span class="card-cta">Open &#8599;</span>
    </div>
  `;
  return a;
}

function renderFlagships() {
  const el = document.getElementById("flagship-grid");
  if (!el) return;
  el.innerHTML = "";
  PROJECTS.filter((p) => p.featured).forEach((p) => el.appendChild(makeCard(p)));
}

function renderFilters() {
  const bar = document.getElementById("filter-bar");
  if (!bar) return;
  bar.innerHTML = "";
  for (const cat of CATEGORIES) {
    const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = `${cat} (${count})`;
    btn.onclick = () => {
      activeCategory = cat;
      renderFilters();
      renderDirectory();
    };
    bar.appendChild(btn);
  }
}

function renderDirectory() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  const q = searchQuery.trim().toLowerCase();
  const list = PROJECTS.filter((p) => {
    const catOk = activeCategory === "All" || p.category === activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    );
  });
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<div style="color:var(--muted);padding:16px 4px;">No matching projects found.</div>`;
    return;
  }
  list.forEach((p) => grid.appendChild(makeCard(p)));
}

const searchEl = document.getElementById("project-search");
if (searchEl) {
  searchEl.addEventListener("input", () => {
    searchQuery = searchEl.value;
    renderDirectory();
  });
}

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
function syncThemeLabel() {
  if (!themeBtn) return;
  const light = document.documentElement.getAttribute("data-theme") === "light";
  themeBtn.textContent = light ? "Dark Mode" : "Light Mode";
}
if (themeBtn) {
  syncThemeLabel();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("asi_hub_theme", next); } catch {}
    syncThemeLabel();
  });
}

// Calm ambient constellation background (zero flicker)
const bgCanvas = document.getElementById("bg-canvas");
if (bgCanvas) {
  const ctx = bgCanvas.getContext("2d");
  const nodes = Array.from({ length: 46 }, (_, i) => ({
    x: ((i * 197) % 1000) / 1000,
    y: ((i * 353) % 1000) / 1000,
    vx: (((i * 71) % 100) / 100 - 0.5) * 0.00018,
    vy: (((i * 131) % 100) / 100 - 0.5) * 0.00018,
    r: 1.2 + (i % 3) * 0.7,
  }));

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeBg);
  resizeBg();

  function stepBg() {
    const w = bgCanvas.width;
    const h = bgCanvas.height;
    const light = document.documentElement.getAttribute("data-theme") === "light";
    ctx.clearRect(0, 0, w, h);

    for (const n of nodes) {
      n.x = (n.x + n.vx + 1) % 1;
      n.y = (n.y + n.vy + 1) % 1;
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = (nodes[i].x - nodes[j].x) * w;
        const dy = (nodes[i].y - nodes[j].y) * h;
        const d = Math.hypot(dx, dy);
        if (d < 155) {
          const a = (1 - d / 155) * (light ? 0.1 : 0.14);
          ctx.strokeStyle = light ? `rgba(22,74,160,${a})` : `rgba(110,244,255,${a})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
          ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.fillStyle = light ? "rgba(22,74,160,0.28)" : "rgba(255,212,122,0.45)";
      ctx.beginPath();
      ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(stepBg);
  }
  requestAnimationFrame(stepBg);
}

renderFlagships();
renderFilters();
renderDirectory();
