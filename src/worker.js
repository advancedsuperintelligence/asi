const UUID_RE = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const SITE_RE = /^[a-z0-9-]{2,48}$/;
const COOKIE_NAME = '__Host-asi-insights';
const OWNER_LIFETIME = 365 * 86400;

const KNOWN_SITES = [
  { slug: 'asi', url: 'https://asi.advancedsuperintelligence.workers.dev/' },
  { slug: 'aitokenmaximizer', url: 'https://aitokenmaximizer.advancedsuperintelligence.workers.dev/' },
  { slug: 'skybench', url: 'https://skybench.advancedsuperintelligence.workers.dev/' },
  { slug: 'ai3dindex', url: 'https://ai3dindex.advancedsuperintelligence.workers.dev/' },
  { slug: 'oneworld', url: 'https://oneworld.advancedsuperintelligence.workers.dev/' },
  { slug: 'virtualcellathome', url: 'https://virtualcellathome.advancedsuperintelligence.workers.dev/' },
  { slug: 'colossus', url: 'https://colossus.advancedsuperintelligence.workers.dev/' },
  { slug: 'openbounds', url: 'https://openbounds.advancedsuperintelligence.workers.dev/' },
  { slug: 'howeverythingworks', url: 'https://howeverythingworks.advancedsuperintelligence.workers.dev/' },
  { slug: 'livingclassicbooks', url: 'https://livingclassicbooks.advancedsuperintelligence.workers.dev/' },
  { slug: 'portal-headview-3d', url: 'https://portal-headview-3d.pages.dev/' },
  { slug: 'the-crawl-index', url: 'https://the-crawl-index.pages.dev/' },
  { slug: 'pause-ai-timeline', url: 'https://pause-ai-timeline.pages.dev/' },
  { slug: 'gods-whisper-clicker', url: 'https://gods-whisper-clicker.pages.dev/' },
  { slug: 'threadline-plot-editor', url: 'https://threadline-plot-editor.pages.dev/' },
  { slug: 'everythingphone', url: 'https://everythingphone.pages.dev/' },
  { slug: 'exeter-math-studio', url: 'https://exeter-math-studio.pages.dev/' },
  { slug: 'biorecall-ap-biology', url: 'https://biorecall-ap-biology.pages.dev/' },
  { slug: 'luma-mandarin', url: 'https://luma-mandarin.pages.dev/' },
  { slug: 'elsewhere-language-town', url: 'https://elsewhere-language-town.pages.dev/' },
  { slug: 'fieldcraft-hockey-iq', url: 'https://fieldcraft-hockey-iq.pages.dev/' }
];

const ALLOWED_ORIGINS = new Set(KNOWN_SITES.map(s => new URL(s.url).origin));

const SOURCE_GROUPS = [
  'x.com', 't.co', 'twitter.com', 'reddit.com', 'youtube.com', 'youtu.be',
  'google.com', 'bing.com', 'github.com', 'gitlab.com', 'chatgpt.com',
  'perplexity.ai', 'claude.ai', 'gemini.google.com', 'duckduckgo.com',
  'facebook.com', 'linkedin.com', 'discord.com', 'bsky.app',
  'news.ycombinator.com', 'advancedsuperintelligence.workers.dev', 'pages.dev'
];

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff'
};

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^https:\/\/[a-z0-9-]+\.advancedsuperintelligence\.workers\.dev$/.test(origin);
}

async function digest(v) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(v)));
  return Array.from(new Uint8Array(buf)).map(n => n.toString(16).padStart(2, '0')).join('');
}

function getSessionToken(req) {
  return req.headers.get('cookie')?.split(/; */).find(v => v.startsWith(COOKIE_NAME + '='))?.slice(COOKIE_NAME.length + 1) || '';
}

async function isOwner(req, db) {
  const token = getSessionToken(req);
  if (!/^[a-f0-9]{64}$/.test(token)) return false;
  return Boolean(
    await db.prepare("SELECT 1 FROM fleet_access WHERE slot='session' AND digest=? AND expires>unixepoch()")
      .bind(await digest(token)).first()
  );
}

function signedInResponse(token) {
  return new Response(null, {
    status: 204,
    headers: {
      ...PRIVATE_HEADERS,
      'Set-Cookie': `${COOKIE_NAME}=${token}; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=${OWNER_LIFETIME}`
    }
  });
}

function normalizeRef(site) {
  if (typeof site !== 'string' || !site) return 'direct';
  if (site === 'direct' || site === 'internal') return site;
  const low = site.toLowerCase();
  return SOURCE_GROUPS.find(s => low === s || low.endsWith('.' + s)) || 'other';
}

function cleanPath(p) {
  if (typeof p !== 'string' || !p) return '/';
  const clean = p.split('?')[0].split('#')[0].slice(0, 96);
  return clean.startsWith('/') ? clean : '/' + clean;
}

const BEACON_JS = `(() => {
  const sc = document.currentScript;
  const site = (sc && sc.getAttribute('data-site')) || location.hostname.split('.')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!site) return;

  // 1. Unified Graphical "All 20 ASI Apps" Top Hub Button (always mounts regardless of DNT/GPC; skipped on hub itself & inside iframes)
  const hiddenForSession = (() => { try { return !!sessionStorage.getItem('_asi_hub_btn_hide'); } catch { return false; } })();
  if (site !== 'asi' && window.self === window.top && !hiddenForSession) {
    const mountBtn = () => {
      if (!document.body || document.getElementById('asi-hub-floating-root')) return;
      const host = document.createElement('div');
      host.id = 'asi-hub-floating-root';
      host.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:2147483000;pointer-events:none;';
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.innerHTML = \`
        <style>
          .wrap{display:inline-flex;align-items:center;gap:4px;pointer-events:auto;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;}
          .btn{position:relative;display:inline-flex;align-items:center;gap:8px;padding:5px 13px 5px 7px;border-radius:999px;text-decoration:none;
            color:#fff7e0;font-size:12px;font-weight:800;letter-spacing:.45px;white-space:nowrap;
            background:linear-gradient(180deg,rgba(26,37,56,.94) 0%,rgba(11,17,28,.96) 100%);
            border:1.5px solid rgba(229,184,92,.78);
            box-shadow:0 6px 20px rgba(0,0,0,.55),0 0 14px rgba(229,184,92,.22),inset 0 1px 0 rgba(255,240,196,.32),inset 0 -1px 0 rgba(0,0,0,.7);
            backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
            transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease,background .16s ease;}
          .btn:hover{transform:translateY(-1px) scale(1.02);border-color:#f8dc96;
            background:linear-gradient(180deg,rgba(62,48,22,.96) 0%,rgba(22,19,16,.98) 100%);
            box-shadow:0 8px 24px rgba(0,0,0,.62),0 0 20px rgba(229,184,92,.45),0 0 8px rgba(110,244,255,.28),inset 0 1px 0 rgba(255,244,210,.45);}
          .crest{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;
            background:radial-gradient(circle at 35% 30%,#273852,#0b111d);
            border:1px solid rgba(229,184,92,.75);box-shadow:0 0 8px rgba(110,244,255,.35);}
          .crest img{width:17px;height:17px;object-fit:contain;display:block;}
          .lbl{background:linear-gradient(180deg,#fff6d6 0%,#e9be63 68%,#c58d33 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}
          .dot{width:6px;height:6px;border-radius:50%;background:#6ef4ff;box-shadow:0 0 8px #6ef4ff;flex-shrink:0;}
          .arr{color:#f5d58b;font-size:11px;opacity:.9;}
          .x{pointer-events:auto;border:1px solid rgba(154,179,212,.3);background:rgba(11,17,28,.82);color:#98abc7;
            width:20px;height:20px;border-radius:50%;cursor:pointer;font-size:11px;line-height:1;display:grid;place-items:center;
            opacity:.65;transition:opacity .15s,color .15s,border-color .15s;}
          .x:hover{opacity:1;color:#fff;border-color:#e5b85c;}
          @media (max-width:640px){.btn{padding:4px 10px 4px 6px;font-size:11px;gap:6px;}.crest{width:19px;height:19px;}.crest img{width:14px;height:14px;}}
        </style>
        <div class="wrap">
          <a class="btn" href="https://asi.advancedsuperintelligence.workers.dev/" target="_blank" rel="noopener noreferrer" title="Explore all 20 @advancedsuperintelligence AI &amp; 3D apps">
            <span class="crest"><img src="https://asi.advancedsuperintelligence.workers.dev/ui-frames/crest-emblem.webp" alt="" /></span>
            <span class="dot"></span>
            <span class="lbl">All 20 ASI Apps</span>
            <span class="arr">&#8599;</span>
          </a>
          <button class="x" type="button" title="Hide for this session" aria-label="Hide ASI Apps button">&times;</button>
        </div>
      \`;
      shadow.querySelector('.x').addEventListener('click', () => {
        try { sessionStorage.setItem('_asi_hub_btn_hide', '1'); } catch {}
        host.remove();
      });
      document.body.appendChild(host);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBtn, { once: true });
    else mountBtn();
  }

  // 2. Privacy-First Analytics Beacon (respects DNT / GPC)
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const ENDPOINT = 'https://asi.advancedsuperintelligence.workers.dev/_metrics';
  const DAY = 86400000;
  const rnd = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
  }));
  const now = Date.now();
  let bid = '', bExp = 0;
  try {
    bid = localStorage.getItem('_asi_bid') || '';
    bExp = Number(localStorage.getItem('_asi_bexp') || 0);
    if (!bid || now > bExp) { bid = rnd(); localStorage.setItem('_asi_bid', bid); localStorage.setItem('_asi_bexp', String(now + 30 * DAY)); }
  } catch { bid = rnd(); }
  let sid = '', sLast = 0;
  try {
    sid = sessionStorage.getItem('_asi_sid') || '';
    sLast = Number(sessionStorage.getItem('_asi_slast') || 0);
    if (!sid || now - sLast > 1800000) { sid = rnd(); sessionStorage.setItem('_asi_sid', sid); }
    sessionStorage.setItem('_asi_slast', String(now));
  } catch { sid = rnd(); }
  let ref = 'direct';
  if (document.referrer) {
    try {
      const rh = new URL(document.referrer).hostname.toLowerCase();
      ref = rh === location.hostname.toLowerCase() ? 'internal' : rh;
    } catch { ref = 'other'; }
  }
  const small = innerWidth < 760 ? 1 : 0;
  const auto = navigator.webdriver ? 1 : 0;
  const own = (() => { try { return localStorage.getItem('_asi_owner') === '1' ? 1 : 0; } catch { return 0; } })();
  const send = (rows) => {
    try {
      const body = JSON.stringify(rows);
      if (navigator.sendBeacon) navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      else fetch(ENDPOINT, { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body, keepalive: true }).catch(() => {});
    } catch {}
  };
  send([{ id: bid, sid, event: rnd(), site, kind: 'view', path: location.pathname || '/', ref, small, auto, own, seconds: 0 }]);
  let visStart = document.visibilityState === 'visible' ? Date.now() : 0;
  let acc = 0;
  const flush = () => {
    if (visStart) { acc += Math.floor((Date.now() - visStart) / 1000); visStart = document.visibilityState === 'visible' ? Date.now() : 0; }
    const sec = Math.min(40, acc);
    if (sec >= 3) {
      acc = 0;
      send([{ id: bid, sid, event: rnd(), site, kind: 'visible', path: location.pathname || '/', ref, small, auto, own, seconds: sec }]);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
    else visStart = Date.now();
  });
  setInterval(() => { if (document.visibilityState === 'visible') flush(); }, 30000);
  addEventListener('pagehide', flush);
})();`;

const DASHBOARD_HTML = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ASI Fleet | Live Public Analytics</title>
<style>
*{box-sizing:border-box}body{background:#09111f;color:#f0f5ff;font:15px/1.55 system-ui;margin:0 auto;padding:3.5vw;max-width:1320px}
b,small{color:#72e2cb}b{letter-spacing:.14em;font-size:12px}h1{font-size:clamp(26px,3.6vw,42px);letter-spacing:-.03em;margin:4px 0 8px}h2{font-size:19px;margin:26px 0 10px}
select,button,section,article{color:inherit;background:#111d33;border:1px solid #263956;border-radius:10px}select,button{font:inherit;padding:8px 10px;margin:4px 8px 4px 0}button{cursor:pointer;color:#72e2cb}
section{overflow:auto}table{width:100%;border-collapse:collapse;text-align:right;font-variant-numeric:tabular-nums}td,th{padding:10px 14px;border-bottom:1px solid #20314b;white-space:nowrap}td:first-child,th:first-child{text-align:left}th,p,label{color:#b3c3dc}article{padding:15px;color:#bacce4}strong{display:block;font-size:28px;color:#fff}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px}#channels{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}small{display:block}#status{margin:14px 0}p{max-width:92ch}a{color:#72e2cb}
.pill{display:inline-block;padding:2px 8px;border-radius:999px;background:#172b47;color:#8be9fd;font-size:12px;margin-left:6px}
.site-card{background:#111d33;border:1px solid #263956;border-radius:12px;padding:16px 18px;margin-bottom:14px}
.site-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid #20314b;padding-bottom:10px;margin-bottom:12px}
.site-title{font-size:18px;font-weight:700;color:#fff}.site-kpis{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;color:#b3c3dc}.site-kpis span strong{display:inline;font-size:15px;color:#72e2cb}
.site-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.mini-box{background:#0c1628;border:1px solid #1e2f4a;border-radius:8px;padding:10px 12px}
.mini-box h3{margin:0 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#72e2cb}
.mini-list{margin:0;padding:0;list-style:none;font-size:13px;color:#dbe7f7}.mini-list li{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid rgba(38,57,86,.45)}.mini-list li:last-child{border-bottom:0}
.muted{color:#7f95b5;font-size:13px}
</style>
<b>ASI FLEET &nbsp; / &nbsp; LIVE PUBLIC ANALYTICS</b><h1>Per-Website Traffic Breakdown</h1>
<div id="status" role="status">Loading live metrics...</div>
<main hidden>
<label>Site <select id="site"><option value="all" selected>All 20 Websites</option></select></label>
<label>Window <select id="days"><option value="1">24 hours</option><option value="7" selected>7 days</option><option value="30">30 days</option><option value="0">Since launch</option></select></label>
<label>Audience <select id="group"><option value="browser">Likely browsers</option><option value="owner">Owner</option><option value="automated">Suspected automation</option></select></label>
<label><input type="checkbox" id="hideZero"> Active sites only</label>
<button id="refresh">Refresh</button>
<p id="mix"></p>
<div class="grid" id="summary"></div>
<h2>Websites Summary (Click a site to jump)</h2><section id="sites"></section>
<h2>Detailed Breakdown Per Website</h2>
<div id="perSite"></div>
<h2>How to read these numbers</h2>
<p>Every instrumented website reports views and visible active time to one central Cloudflare D1 database, broken down individually per website. Sessions expire after 30 idle minutes. Privacy signals (DNT / GPC) are respected.</p>
<p><a href="/">Open ASI Hub</a></p>
</main>
<script>
const el = s => document.querySelector(s), statusEl = el('#status'), main = el('main');
function add(parent, tag, value) { const n = document.createElement(tag); n.textContent = value; parent.appendChild(n); return n; }
function fmtSec(s) { s = Number(s || 0); return Math.floor(s / 60) + 'm ' + (s % 60) + 's'; }
function aggList(items, key) {
  const m = new Map();
  for (const it of items) m.set(it[key], (m.get(it[key]) || 0) + Number(it.visits || 0));
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
}
function miniBox(parent, title, pairs) {
  const box = add(parent, 'div', ''); box.className = 'mini-box';
  add(box, 'h3', title);
  if (!pairs.length) { const p = add(box, 'div', 'None yet'); p.className = 'muted'; return; }
  const ul = add(box, 'ul', ''); ul.className = 'mini-list';
  for (const [k, v] of pairs) {
    const li = add(ul, 'li', '');
    add(li, 'span', k);
    add(li, 'span', String(v));
  }
}
function render(data) {
  const { summary: s, sites, paths, breakdown, groups, knownSites } = data;
  const sel = el('#site'), cur = sel.value;
  if (sel.options.length <= 1 && knownSites && knownSites.length) {
    knownSites.forEach(x => { const o = document.createElement('option'); o.value = x.slug; o.textContent = x.slug; sel.appendChild(o); });
    sel.value = cur;
  }
  el('#mix').textContent = 'Sessions by audience  ·  ' + ((groups || []).map(x => x.audience + ' ' + x.visits).join('  /  ') || 'Awaiting activity');
  const box = el('#summary'); box.replaceChildren();
  const activeCount = (sites || []).filter(x => Number(x.sessions || 0) > 0).length;
  for (const [k, v] of Object.entries({
    'Tracked sites': (knownSites || []).length,
    'Sites with traffic': activeCount,
    'Total browsers': s.browsers || 0,
    'New': s.fresh || 0,
    'Returning': s.returned || 0,
    'Total sessions': s.sessions || 0,
    'Page views': s.views || 0,
    'Active time': fmtSec(s.seconds || 0)
  })) { add(add(box, 'article', k), 'strong', v); }

  const statsBySite = new Map((sites || []).map(x => [x.site, x]));
  const urlBySite = new Map((knownSites || []).map(x => [x.slug, x.url]));
  const filterSlug = el('#site').value;
  const hideZero = el('#hideZero').checked;
  const list = (knownSites || [])
    .filter(k => filterSlug === 'all' || k.slug === filterSlug)
    .map(k => {
      const st = statsBySite.get(k.slug) || { site: k.slug, browsers: 0, sessions: 0, views: 0, seconds: 0 };
      return { ...st, url: k.url };
    })
    .sort((a, b) => (b.sessions - a.sessions) || (b.views - a.views) || a.site.localeCompare(b.site));

  const tblWrap = el('#sites'); tblWrap.replaceChildren();
  const t = add(tblWrap, 'table', ''), hr = add(t, 'tr', '');
  ['Website', 'Browsers', 'Sessions', 'Page views', 'Visible time', 'Top Referrer'].forEach(x => add(hr, 'th', x));
  for (const row of list) {
    if (hideZero && !row.sessions && !row.views) continue;
    const sb = (breakdown || []).filter(b => b.site === row.site);
    const topRef = aggList(sb, 'source')[0];
    const tr = add(t, 'tr', '');
    const tdName = add(tr, 'td', '');
    const a = add(tdName, 'a', row.site); a.href = '#site-' + row.site;
    add(tr, 'td', String(row.browsers || 0));
    add(tr, 'td', String(row.sessions || 0));
    add(tr, 'td', String(row.views || 0));
    add(tr, 'td', fmtSec(row.seconds || 0));
    add(tr, 'td', topRef ? topRef[0] + ' (' + topRef[1] + ')' : '-');
  }

  const perSite = el('#perSite'); perSite.replaceChildren();
  for (const row of list) {
    if (hideZero && !row.sessions && !row.views) continue;
    const card = add(perSite, 'div', ''); card.className = 'site-card'; card.id = 'site-' + row.site;
    const head = add(card, 'div', ''); head.className = 'site-head';
    const left = add(head, 'div', '');
    const title = add(left, 'span', row.site); title.className = 'site-title';
    const link = add(left, 'a', 'Open site ↗'); link.href = urlBySite.get(row.site) || '#'; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.className = 'pill';
    const kpis = add(head, 'div', ''); kpis.className = 'site-kpis';
    for (const [lbl, val] of [['Browsers', row.browsers || 0], ['Sessions', row.sessions || 0], ['Views', row.views || 0], ['Time', fmtSec(row.seconds || 0)]]) {
      const sp = add(kpis, 'span', lbl + ': ');
      add(sp, 'strong', String(val));
    }
    const sb = (breakdown || []).filter(b => b.site === row.site);
    const spaths = (paths || []).filter(p => p.site === row.site).slice(0, 6).map(p => [p.path, p.views + ' views · ' + fmtSec(p.seconds)]);
    if (!row.sessions && !row.views) {
      const emptyNote = add(card, 'div', '0 visits recorded in this window.'); emptyNote.className = 'muted';
    } else {
      const cols = add(card, 'div', ''); cols.className = 'site-cols';
      miniBox(cols, 'Referrals', aggList(sb, 'source'));
      miniBox(cols, 'Countries', aggList(sb, 'country'));
      miniBox(cols, 'Viewport', aggList(sb, 'device'));
      miniBox(cols, 'Top Pages', spaths);
    }
  }
}
let seq = 0, renewAfter = 0;
async function refresh() {
  const n = ++seq;
  try {
    const res = await fetch('/analytics/data?days=' + el('#days').value + '&group=' + el('#group').value + '&site=' + encodeURIComponent(el('#site').value), { cache: 'no-store' });
    if (n !== seq) return;
    if (!res.ok) throw Error();
    const data = await res.json();
    if (n !== seq) return;
    render(data);
    main.hidden = false;
    if (data.isOwner) {
      try { localStorage.setItem('_asi_owner', '1'); } catch {}
      if (Date.now() >= renewAfter && !document.hidden) {
        renewAfter = Date.now() + 60000;
        fetch('/analytics/renew', { method: 'POST', cache: 'no-store' }).then(r => { if (r.ok) renewAfter = Date.now() + 86400000; }).catch(() => {});
      }
    }
    statusEl.textContent = 'Updated ' + new Date().toLocaleString() + ' · Auto-refreshes every 60s · Public live telemetry' + (data.isOwner ? ' (Owner browser recognized)' : '');
  } catch { main.hidden = true; statusEl.textContent = 'Data unavailable. Retrying in one minute.'; }
}
(async () => {
  const ticket = location.hash.slice(1);
  history.replaceState(null, '', '/analytics');
  if (ticket) await fetch('/analytics/unlock', { method: 'POST', body: ticket }).catch(() => {});
  el('#site').onchange = el('#days').onchange = el('#group').onchange = el('#hideZero').onchange = el('#refresh').onclick = refresh;
  refresh();
  setInterval(() => { if (!document.hidden) refresh(); }, 60000);
})();
</script></html>`;

async function handleCollect(req, db, origin) {
  const cors = isAllowedOrigin(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin' } : {};
  const empty = (status = 204) => new Response(null, { status, headers: { ...PRIVATE_HEADERS, ...cors } });
  if (!isAllowedOrigin(origin)) return empty(403);
  if (req.headers.get('DNT') === '1' || req.headers.get('Sec-GPC') === '1') return empty(204);
  if (Number(req.headers.get('content-length') || Infinity) > 8192) return empty(400);
  const rows = await req.json().catch(() => null);
  if (!Array.isArray(rows) || !rows.length || rows.length > 12) return empty(400);

  const bot = /bot|headless|spider|crawler|curl|wget|python|preview|lighthouse/i.test(req.headers.get('user-agent') || '') ||
    Boolean(req.cf?.botManagement?.verifiedBot);
  const ownCookie = await isOwner(req, db);
  const country = String(req.cf?.country || 'XX');
  const queries = [];

  for (const v of rows) {
    if (!v || ![v.id, v.sid, v.event].every(x => typeof x === 'string' && UUID_RE.test(x))) return empty(400);
    if (typeof v.site !== 'string' || !SITE_RE.test(v.site)) return empty(400);
    if (!['view', 'visible'].includes(v.kind)) return empty(400);
    const seconds = v.kind === 'visible' ? Number(v.seconds) : 0;
    if (!Number.isInteger(seconds) || seconds < 0 || seconds > 40) return empty(400);
    const audience = (ownCookie || v.own) ? 'owner' : (bot || v.auto) ? 'automated' : 'browser';
    queries.push(
      db.prepare(
        `INSERT OR IGNORE INTO fleet_metrics
         (event_id, stamp, site, browser, visit, audience, country, source, device, path, kind, seconds)
         VALUES (?, unixepoch(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        v.event, v.site, await digest(v.id), await digest(v.sid), audience,
        country, normalizeRef(v.ref), v.small ? 'Narrow' : 'Wide',
        cleanPath(v.path), v.kind, seconds
      )
    );
  }
  await db.batch(queries);
  return empty(204);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('origin') || '';
    const db = env.DB;

    if (url.pathname === '/_m.js' && request.method === 'GET') {
      return new Response(BEACON_JS, {
        status: 200,
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=60, must-revalidate',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }

    if (url.pathname === '/_metrics') {
      if (request.method === 'OPTIONS') {
        if (!isAllowedOrigin(origin)) return new Response(null, { status: 403 });
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
            'Vary': 'Origin'
          }
        });
      }
      if (request.method === 'POST') return handleCollect(request, db, origin);
      return new Response(null, { status: 405, headers: PRIVATE_HEADERS });
    }

    if (url.pathname === '/analytics/unlock' && request.method === 'POST') {
      if (origin && origin !== url.origin) return new Response(null, { status: 403, headers: PRIVATE_HEADERS });
      const ticket = (await request.text()).trim();
      if (!/^[a-f0-9]{64}$/.test(ticket)) return new Response(null, { status: 403, headers: PRIVATE_HEADERS });
      const token = crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
      const ok = await db.prepare(
        `UPDATE OR REPLACE fleet_access SET slot='session', digest=?, expires=unixepoch()+?
         WHERE slot='ticket' AND expires>unixepoch() AND digest=?`
      ).bind(await digest(token), OWNER_LIFETIME, await digest(ticket)).run();
      if (!ok.meta.changes) return new Response(null, { status: 403, headers: PRIVATE_HEADERS });
      return signedInResponse(token);
    }

    if (url.pathname === '/analytics/renew' && request.method === 'POST') {
      const token = getSessionToken(request);
      if (!/^[a-f0-9]{64}$/.test(token)) return new Response(null, { status: 403, headers: PRIVATE_HEADERS });
      const res = await db.prepare(
        `UPDATE fleet_access SET expires=unixepoch()+? WHERE slot='session' AND digest=? AND expires>unixepoch()`
      ).bind(OWNER_LIFETIME, await digest(token)).run();
      return res.meta.changes ? signedInResponse(token) : new Response(null, { status: 403, headers: PRIVATE_HEADERS });
    }

    if (url.pathname === '/analytics' && request.method === 'GET') {
      return new Response(DASHBOARD_HTML, {
        status: 200,
        headers: {
          ...PRIVATE_HEADERS,
          'Content-Type': 'text/html; charset=UTF-8',
          'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
        }
      });
    }

    if (url.pathname === '/analytics/data' && request.method === 'GET') {
      const ownerSignedIn = await isOwner(request, db);
      const days = Number(url.searchParams.get('days'));
      const start = [1, 7, 30].includes(days) ? Math.floor(Date.now() / 1000) - days * 86400 : 0;
      const audience = ['owner', 'automated'].includes(url.searchParams.get('group') || '') ? url.searchParams.get('group') : 'browser';
      const siteParam = (url.searchParams.get('site') || 'all').toLowerCase().trim();
      const siteFilter = siteParam !== 'all' && SITE_RE.test(siteParam) ? siteParam : null;

      const siteClause = siteFilter ? ' AND site = ?' : '';
      const bindBase = siteFilter ? [start, audience, siteFilter] : [start, audience];

      const [summary, sites, paths, breakdown, groups, allSites] = await db.batch([
        db.prepare(
          `WITH visits AS (
             SELECT visit, browser, MIN(stamp) arrival, SUM(kind='view') views, SUM(seconds) seconds
             FROM fleet_metrics WHERE stamp >= ? AND audience = ?${siteClause} GROUP BY visit, browser
           ),
           firsts AS (SELECT browser, MIN(stamp) first FROM fleet_metrics WHERE audience = ?2${siteClause ? ' AND site = ?3' : ''} GROUP BY browser)
           SELECT COUNT(DISTINCT browser) browsers,
                  COUNT(DISTINCT CASE WHEN first >= ?1 THEN browser END) fresh,
                  COUNT(DISTINCT CASE WHEN arrival > first THEN browser END) returned,
                  COUNT(*) sessions,
                  COALESCE(SUM(views), 0) views,
                  COALESCE(SUM(seconds), 0) seconds
           FROM visits JOIN firsts USING(browser)`
        ).bind(...bindBase),
        db.prepare(
          `SELECT site, COUNT(DISTINCT browser) browsers, COUNT(DISTINCT visit) sessions,
                  SUM(kind='view') views, COALESCE(SUM(seconds), 0) seconds
           FROM fleet_metrics WHERE stamp >= ? AND audience = ?${siteClause}
           GROUP BY site ORDER BY sessions DESC, views DESC LIMIT 100`
        ).bind(...bindBase),
        db.prepare(
          `SELECT site, path, SUM(kind='view') views, COALESCE(SUM(seconds), 0) seconds
           FROM fleet_metrics WHERE stamp >= ? AND audience = ?${siteClause}
           GROUP BY site, path ORDER BY views DESC LIMIT 50`
        ).bind(...bindBase),
        db.prepare(
          `SELECT site, country, source, device, COUNT(DISTINCT visit) visits
           FROM fleet_metrics WHERE stamp >= ? AND audience = ? AND kind = 'view'${siteClause}
           GROUP BY site, country, source, device ORDER BY visits DESC LIMIT 1000`
        ).bind(...bindBase),
        db.prepare(
          `SELECT audience, COUNT(DISTINCT visit) visits FROM fleet_metrics WHERE stamp >= ?${siteFilter ? ' AND site = ?' : ''} GROUP BY audience`
        ).bind(...(siteFilter ? [start, siteFilter] : [start])),
        db.prepare(`SELECT DISTINCT site FROM fleet_metrics ORDER BY site ASC`)
      ]);

      return Response.json({
        isOwner: ownerSignedIn,
        knownSites: KNOWN_SITES,
        summary: summary.results[0] || {},
        sites: sites.results || [],
        paths: paths.results || [],
        breakdown: breakdown.results || [],
        groups: groups.results || [],
        allSites: (allSites.results || []).map(r => r.site)
      }, { headers: { 'Cache-Control': 'public, max-age=15', 'Access-Control-Allow-Origin': '*' } });
    }

    return env.ASSETS.fetch(request);
  }
};
