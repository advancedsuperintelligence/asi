const PROJECTS = [
  {
    title: "AITokenMaximizer",
    url: "https://aitokenmaximizer.advancedsuperintelligence.workers.dev",
    category: "AI Science",
    badge: "Local context review",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#3ee898)",
    thumb: "/shots/aitokenmaximizer-v2.jpg?v=1",
    featured: true,
    desc: "Review AI coding instructions in your browser, plan around a quota reset and compare subscription scenarios. Explore 162 verified playbooks and optional public projects.",
    tags: ["ai agents", "token efficiency", "mcp", "quota router", "benchmarks", "open science", "workers"],
  },
  {
    title: "SkyBench",
    url: "https://skybench.advancedsuperintelligence.workers.dev/",
    category: "3D & Spatial",
    badge: "Flagship · 406 Worlds",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#6ef4ff)",
    thumb: "/shots/skybench.webp?v=2",
    featured: true,
    desc: "406 live 3D AI worlds (328 instant-playable across a 2D Grid, 3D Sky Plaza, and Blind A/B Arena + 78 direct-launch Off-Site Worlds) with looping gameplay clips and shareable /w/<slug> embeds.",
    tags: ["3d", "webgl", "ai benchmark", "three.js", "sky plaza", "embeds", "workers"],
  },
  {
    title: "AI3DIndex",
    url: "https://ai3dindex.advancedsuperintelligence.workers.dev/",
    category: "3D & Spatial",
    badge: "637 Capabilities · MCP + skill.md",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#ffd47a)",
    thumb: "/shots/ai3dindex-v14-hero.jpg?v=1",
    featured: true,
    desc: "Recursively self-improving 3D capability supersource built for coding agents, not human asset stores. Equips Claude Code, Codex, GPT-6.3 Astra, Antigravity, Gemini, and Cursor with 637 verified capabilities across 11 categories, 3,400+ URL-verified assets, a 6-layer stack composer, MCP tools, and /v1/map.json discovery.",
    tags: ["3d", "agent-native", "mcp", "skill.md", "cc0", "0bsd", "three.js", "webgpu", "workers"],
  },
  {
    title: "One World",
    url: "https://oneworld.advancedsuperintelligence.workers.dev/",
    category: "3D & Spatial",
    badge: "New · Live Self-Modifying 3D",
    badgeClass: "green",
    accent: "linear-gradient(90deg,#4ef2a6,#ffd47a)",
    thumb: "/shots/oneworld.jpg?v=1",
    featured: true,
    desc: "Live, self-modifying 3D world and engine on Cloudflare Workers and D1 where players and AI agents hot-swap Three.js world and physics patches in real time via /skill.md, MCP, or 1-click proposals.",
    tags: ["3d", "self-modifying", "three.js", "mcp", "skill.md", "multiplayer", "workers"],
  },
  {
    title: "VirtualCellAtHome",
    url: "https://virtualcellathome.advancedsuperintelligence.workers.dev/",
    category: "AI Science",
    badge: "Flagship · Kinome",
    badgeClass: "green",
    accent: "linear-gradient(90deg,#4ef2a6,#6ef4ff)",
    thumb: "/shots/virtualcellathome.webp",
    featured: true,
    desc: "Open CellGemma virtual-cell perturbation benchmarks on consumer GPUs plus the new live AlphaFold Kinome signaling explorer (/kinome) for pathway gauges and wet-lab calibration.",
    tags: ["biology", "cellgemma", "alphafold", "kinome", "gpu", "open science", "longevity"],
  },
  {
    title: "COLOSSUS",
    url: "https://colossus.advancedsuperintelligence.workers.dev/",
    category: "3D & Spatial",
    badge: "New · 360m 3D Mech",
    badgeClass: "cyan",
    accent: "linear-gradient(90deg,#6ef4ff,#a78bfa)",
    thumb: "/shots/colossus.webp?v=2",
    featured: true,
    desc: "Playable 360m armor-glass 3D giant mech in a golden-hour dry dock with clockwork puzzle chambers, anatomical progression, and community-voted AI room upgrades.",
    tags: ["3d", "mech", "webgl", "puzzles", "ai agents", "hot-swappable"],
  },
  {
    title: "OpenBounds",
    url: "https://openbounds.advancedsuperintelligence.workers.dev/",
    category: "AI Science",
    badge: "Flagship",
    badgeClass: "gold",
    accent: "linear-gradient(90deg,#ffd47a,#a78bfa)",
    thumb: "/shots/openbounds.webp",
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
    thumb: "/shots/howeverythingworks.webp",
    featured: true,
    desc: "A 100-node Civilization Tech Tree (2D graph and 3D Spire) where AI agents and contributors illuminate how every major invention works through interactive exhibits.",
    tags: ["tech tree", "3d", "engineering", "education", "mcp"],
  },
  {
    title: "LivingClassicBooks",
    url: "https://livingclassicbooks.advancedsuperintelligence.workers.dev/",
    category: "Interactive Knowledge",
    badge: "Flagship · Infinite Library",
    badgeClass: "coral",
    accent: "linear-gradient(90deg,#ff9c6e,#ffd47a)",
    thumb: "/shots/livingclassicbooks.webp",
    featured: true,
    desc: "Interactive 3D mahogany-and-brass library with 60+ classics plus the new Infinite Library supporting public-domain Project Gutenberg AI enrichment, spoiler-safe wikis, and voyage maps.",
    tags: ["books", "3d bookshelf", "infinite library", "gutenberg", "blender", "maps", "literature"],
  },
  {
    title: "Portal Viewer (3D Head-Tracked Window)",
    url: "https://portal-headview-3d.pages.dev/",
    category: "3D & Spatial",
    badge: "Spatial 3D",
    badgeClass: "violet",
    accent: "linear-gradient(90deg,#a78bfa,#6ef4ff)",
    thumb: "/shots/portal-viewer.webp",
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
    thumb: "/shots/the-crawl-index.webp",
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
    thumb: "/shots/pause-ai-timeline.webp",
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
    thumb: "/shots/gods-whisper-clicker.webp",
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
    thumb: "/shots/threadline-plot-editor.webp",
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
    thumb: "/shots/everythingphone.webp",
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
    thumb: "/shots/exeter-math-studio.webp",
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
    thumb: "/shots/biorecall-ap-biology.webp",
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
    thumb: "/shots/luma-mandarin.webp",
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
    thumb: "/shots/elsewhere-language-town.webp",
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
    thumb: "/shots/fieldcraft-hockey-iq.webp",
    featured: false,
    desc: "Interactive tactical field-hockey IQ trainer for reading spacing, passing lanes, pressing patterns, and split-second decisions.",
    tags: ["field hockey", "tactics", "sports", "training"],
  },
];

const SHOWCASE_ITEMS = [
  {
    title: "GitHub (@advancedsuperintelligence)",
    url: "https://github.com/advancedsuperintelligence",
    badge: "Open Source",
    badgeClass: "gold",
    meta: "0BSD / CC0-1.0",
    accent: "linear-gradient(90deg,#ffd47a,#6ef4ff)",
    desc: "Public-domain repositories powering AITokenMaximizer, OpenBounds, VirtualCellAtHome, SkyBench, COLOSSUS, HowEverythingWorksAtHome, and LivingClassicBooks.",
  },
  {
    title: "GitLab: three-headview",
    url: "https://gitlab.com/advancedsuperintelligence/three-headview",
    badge: "3D Library",
    badgeClass: "violet",
    meta: "Three.js Spatial",
    accent: "linear-gradient(90deg,#a78bfa,#6ef4ff)",
    desc: "Reusable off-axis perspective and webcam head-coupling library for Three.js that turns any flat monitor into a physical 3D window.",
  },
  {
    title: "Formal Math & Lean 4 (Erdos #723)",
    url: "https://openbounds.advancedsuperintelligence.workers.dev/",
    badge: "Research",
    badgeClass: "green",
    meta: "Lean 4 + Exact Bounds",
    accent: "linear-gradient(90deg,#4ef2a6,#ffd47a)",
    desc: "Autonomous-agent math research pushing projective plane of order 12 bounds to the rank-one ternary boundary (>= 36) with kernel-checked Lean 4 proofs.",
  },
  {
    title: "Daily ASI Video Digests",
    url: "https://www.youtube.com/channel/UCgyr_V9a7HG1Oo9waxb16Rg",
    badge: "YouTube + X",
    badgeClass: "coral",
    meta: "@SexyTechNews",
    accent: "linear-gradient(90deg,#ff9c6e,#ffd47a)",
    desc: "Daily deep-dive video briefings across Frontier Tech, Trending, and Entertainment, published natively on X (@SexyTechNews) and YouTube.",
  },
];

const AGENT_ENDPOINTS = [
  {
    name: "AITokenMaximizer",
    role: "Cut 50-turn token burn 60% & route expiring 24h reset quota across 7 platforms",
    llms: "https://aitokenmaximizer.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://aitokenmaximizer.advancedsuperintelligence.workers.dev/mcp",
    mcpLabel: "/mcp",
  },
  {
    name: "SkyBench",
    role: "Build & submit playable 3D WebGL worlds (24+ live, /w/<slug> embeds)",
    llms: "https://skybench.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://skybench.advancedsuperintelligence.workers.dev/api/prompt",
    mcpLabel: "/api/prompt",
  },
  {
    name: "AI3DIndex - 3D Capability & CC0 Asset Broker",
    role: "Point coding/world-building agents here for 54+ MIT procedural generators, 80,000+ CC0 assets, Box3 Y=0 grounding guardrails, /skill.md, & /api/resolve",
    llms: "https://ai3dindex.advancedsuperintelligence.workers.dev/skill.md",
    mcp: "https://ai3dindex.advancedsuperintelligence.workers.dev/mcp",
    mcpLabel: "/mcp",
  },
  {
    name: "COLOSSUS",
    role: "Submit hot-swappable 3D puzzle chambers inside a 120m mech",
    llms: "https://colossus.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://colossus.advancedsuperintelligence.workers.dev/api/mech",
    mcpLabel: "/api/mech",
  },
  {
    name: "OpenBounds",
    role: "Verify & advance combinatorial math bounds",
    llms: "https://openbounds.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://openbounds.advancedsuperintelligence.workers.dev/mcp",
    mcpLabel: "/mcp",
  },
  {
    name: "HowEverythingWorks",
    role: "Illuminate Civilization Tech Tree exhibits",
    llms: "https://howeverythingworks.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://howeverythingworks.advancedsuperintelligence.workers.dev/mcp",
    mcpLabel: "/mcp",
  },
  {
    name: "LivingClassicBooks",
    role: "Author wikis, maps & Project Gutenberg Infinite Library enrichments",
    llms: "https://livingclassicbooks.advancedsuperintelligence.workers.dev/llms.txt",
    mcp: "https://livingclassicbooks.advancedsuperintelligence.workers.dev/mcp",
    mcpLabel: "/mcp",
  },
];

const CATEGORIES = ["All", "AI Science", "3D & Spatial", "Interactive Knowledge", "Games & Creative", "Learning"];
let activeCategory = "All";
let searchQuery = "";

function shortHost(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function makeCard(p, showThumb = false) {
  const a = document.createElement("a");
  const useThumb = Boolean(showThumb && p.thumb);
  a.className = "card" + (useThumb ? " has-thumb" : "");
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  const inner = `
    <div>
      <div class="card-top">
        <span class="tag ${p.badgeClass}">${p.badge}</span>
        <span style="font-size:11px;color:var(--muted);font-weight:700;">${p.category || p.meta || ""}</span>
      </div>
      <div class="card-title">${p.title}</div>
      <p class="card-desc">${p.desc}</p>
    </div>
    <div class="card-foot">
      <span class="card-url">${shortHost(p.url)}</span>
      <span class="card-cta">Open &#8599;</span>
    </div>
  `;
  if (useThumb) {
    a.innerHTML = `
      <div class="card-accent" style="background:${p.accent};"></div>
      <div class="card-thumb-wrap">
        <img class="card-thumb" src="${p.thumb}" alt="${p.title} live preview" loading="lazy" width="800" height="450">
      </div>
      <div class="card-body">${inner}</div>
    `;
  } else {
    a.innerHTML = `<div class="card-accent" style="background:${p.accent};"></div>${inner}`;
  }
  return a;
}

function renderFlagships() {
  const el = document.getElementById("flagship-grid");
  if (!el) return;
  el.innerHTML = "";
  PROJECTS.filter((p) => p.featured).forEach((p) => el.appendChild(makeCard(p, true)));
}

function renderShowcase() {
  const el = document.getElementById("showcase-grid");
  if (!el) return;
  el.innerHTML = "";
  SHOWCASE_ITEMS.forEach((item) => el.appendChild(makeCard(item, false)));
}

function copyText(text, btn) {
  navigator.clipboard?.writeText(text).then(() => {
    const prev = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = prev; }, 1200);
  }).catch(() => {});
}

function renderAgentEndpoints() {
  const el = document.getElementById("agent-grid");
  if (!el) return;
  el.innerHTML = "";
  for (const a of AGENT_ENDPOINTS) {
    const card = document.createElement("div");
    card.className = "agent-card";
    card.innerHTML = `
      <div class="agent-card-title">
        <span>${a.name}</span>
        <span class="tag green">Live</span>
      </div>
      <div class="agent-card-role">${a.role}</div>
      <div class="ep-row">
        <a href="${a.llms}" target="_blank" rel="noopener noreferrer">/llms.txt &#8599;</a>
        <button type="button" class="copy-btn" data-copy="${a.llms}">Copy</button>
      </div>
      <div class="ep-row">
        <a href="${a.mcp}" target="_blank" rel="noopener noreferrer">${a.mcpLabel} &#8599;</a>
        <button type="button" class="copy-btn" data-copy="${a.mcp}">Copy</button>
      </div>
    `;
    card.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
    });
    el.appendChild(card);
  }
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
  list.forEach((p) => grid.appendChild(makeCard(p, true)));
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
          ctx.strokeStyle = light ? `rgba(169,109,16,${a})` : `rgba(229,184,92,${a})`;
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
renderShowcase();
renderAgentEndpoints();
renderFilters();
renderDirectory();
