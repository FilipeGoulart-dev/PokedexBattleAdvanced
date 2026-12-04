/* ==========================================================================
   Pokédex FireRed — lógica do app (sem dependências externas)
   ========================================================================== */
(function () {
"use strict";
const D = window.POKEDEX;
const EMB = window.__EMBEDDED__ || null;
const P = D.pokemon, LOCS = D.locations, TP = D.typePt, MP = D.methodPt;
const byId = {}; P.forEach(p => byId[p.id] = p);
const locById = {}; LOCS.forEach(l => locById[l.id] = l);
const NAMES = D.names;
const OBT = new Set(D.obtainable);
const DEXSET = new Set(P.map(p => p.id));

const sprite = id => EMB ? (EMB.sprites[id] || "") : "assets/sprites/" + id + ".gif";
const cryUrl = id => EMB ? (EMB.cries[id] || "") : "assets/cries/" + id + ".ogg";
const pad = n => String(n).padStart(3, "0");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const $ = s => document.querySelector(s);
const norm_id = s => s.replace(/[^a-z0-9]/g, "");

const TRADE_PT = { "trade-nidoran-m": "Nidoran♂", "trade-nidorino": "Nidorino", "trade-spearow": "Spearow",
  "trade-ponyta": "Ponyta", "trade-raichu": "Raichu", "trade-golduck": "Golduck", "trade-venonat": "Venonat",
  "trade-abra": "Abra", "trade-poliwhirl": "Poliwhirl" };
const ITEM_PT = { "item-helix-fossil": "Helix Fossil", "item-dome-fossil": "Dome Fossil", "item-old-amber": "Old Amber" };
const WILD = new Set(["walk", "surf", "old-rod", "good-rod", "super-rod", "rock-smash", "pokeflute", "roaming-grass"]);

/* -------------------------------------------------------------- capturados */
const LS = "pokedex-firered-caught-v1";
let caught = new Set();
try { caught = new Set(JSON.parse(localStorage.getItem(LS) || "[]")); } catch (e) {}
function saveCaught() {
  try { localStorage.setItem(LS, JSON.stringify([...caught])); } catch (e) {}
  const n = [...caught].filter(id => DEXSET.has(id)).length;
  $("#pcount").textContent = n + "/" + P.length;
  $("#pbar").style.width = (100 * n / P.length) + "%";
}

/* -------------------------------------------------------------- helpers UI */
const tp = t => `<span class="tp" style="background:var(--t-${t})">${TP[t] || t}</span>`;
function lvl(e) { return e.min === e.max ? "nv. " + e.min : "nv. " + e.min + "–" + e.max; }
function rarity(ch) {
  if (ch >= 40) return ["c", "comum"];
  if (ch >= 15) return ["u", "incomum"];
  if (ch >= 5) return ["r", "raro"];
  return ["v", "muito raro"];
}
function condText(c) {
  if (c.startsWith("coins-")) return c.slice(6) + " moedas";
  if (c.startsWith("starter-")) return "inicial " + ({ bulbasaur: "Bulbasaur", charmander: "Charmander", squirtle: "Squirtle" }[c.slice(8)] || c.slice(8));
  if (c === "story-progress-beat-elite-four-round-two") return "pós-jogo: entregue a Sapphire ao Celio";
  if (c === "tanoby-key") return "resolva o enigma da Tanoby Key";
  if (TRADE_PT[c]) return "entregue " + TRADE_PT[c];
  if (ITEM_PT[c]) return "use " + ITEM_PT[c];
  return c;
}
function methodLabel(m) { return (MP[m] ? MP[m][1] + " " + MP[m][0] : m); }
function ballIcon() {
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#f6ece6" stroke="#1a1413" stroke-width="8"/><path d="M6 50a44 44 0 0 1 88 0z" fill="#e3350d"/><rect x="6" y="45" width="88" height="10" fill="#1a1413"/><circle cx="50" cy="50" r="13" fill="#fff" stroke="#1a1413" stroke-width="7"/></svg>`;
}
function locHint(p) {
  if (!p.locs.length) {
    if (p.obtain.length) return p.obtain[0].split(":")[0].slice(0, 46);
    return "—";
  }
  const first = locById[p.locs[0]];
  return first.name + (p.locs.length > 1 ? " +" + (p.locs.length - 1) : "");
}
function badges(p) {
  let h = "";
  if (p.flags.includes("lendário") || p.flags.includes("mítico")) h += `<span class="bdg legend">★</span>`;
  if (p.flags.includes("exclusivo FireRed")) h += `<span class="bdg fr">FR</span>`;
  if (p.flags.includes("exclusivo LeafGreen")) h += `<span class="bdg lg">LG</span>`;
  if (p.flags.includes("evento")) h += `<span class="bdg ev">EV</span>`;
  if (p.flags.includes("andarilho")) h += `<span class="bdg legend">🐾</span>`;
  return h;
}
/* A PokeAPI separa um registro por nivel. Somamos as chances do mesmo
   Pokemon na mesma sub-area e metodo para mostrar a chance REAL de encontro. */
const AGG = {};
function agg(p) {
  if (AGG[p.id]) return AGG[p.id];
  const m = new Map();
  p.enc.forEach(e => {
    const k = e.loc + "|" + e.area + "|" + e.method;
    let o = m.get(k);
    if (!o) { o = { loc: e.loc, area: e.area, method: e.method, min: e.min, max: e.max, chance: 0, cond: [], slots: [] }; m.set(k, o); }
    o.chance += e.chance; o.min = Math.min(o.min, e.min); o.max = Math.max(o.max, e.max);
    (e.cond || []).forEach(c => { if (!o.cond.includes(c)) o.cond.push(c); });
    o.slots.push(e);
  });
  const rows = [...m.values()].sort((a, b) => (locById[a.loc].rank - locById[b.loc].rank) || b.chance - a.chance);
  AGG[p.id] = rows; return rows;
}
function slotTitle(r) {
  return r.slots.slice().sort((a, b) => a.min - b.min).map(e => "nv. " + e.min + (e.max !== e.min ? "-" + e.max : "") + ": " + e.chance + "%").join(" · ");
}
function minChance(p) {
  const w = agg(p).filter(e => WILD.has(e.method));
  if (!w.length) return -1;
  return Math.min(...w.map(e => e.chance));
}
const HAY = {};
P.forEach(p => {
  HAY[p.id] = norm([p.name, pad(p.id), p.id, p.genus, p.types.map(t => TP[t]).join(" "),
    p.flags.join(" "), p.locs.map(l => locById[l].name + " " + locById[l].pt).join(" ")].join(" "));
});

/* -------------------------------------------------------------- estado */
const S = { tab: "dex", q: "", type: "", loc: "", sort: "num", flags: new Set(),
            region: "kanto", selLoc: null, hl: null, list: [], mode: "3d" };

/* -------------------------------------------------------------- detonado */
const WT = window.WALKTHROUGH || null;
const WLS = "pokedex-firered-walkthrough-v1";
let wDone = new Set(), wStarter = "bulbasaur", wFilter = "all";
try {
  const raw = JSON.parse(localStorage.getItem(WLS) || "{}");
  wDone = new Set(raw.done || []);
  if (raw.starter && ["bulbasaur", "charmander", "squirtle"].includes(raw.starter)) wStarter = raw.starter;
} catch (e) {}
function wSave() { try { localStorage.setItem(WLS, JSON.stringify({ done: [...wDone], starter: wStarter })); } catch (e) {} }
const STARTER_ID = { bulbasaur: 1, charmander: 4, squirtle: 7 };
const RIVAL_STARTER = { bulbasaur: "Charmander", charmander: "Squirtle", squirtle: "Bulbasaur" };
const monName = id => (byId[id] ? byId[id].name : (WT && WT.extraNames[id]) || NAMES[id] || ("#" + id));

const FLAG_DEFS = [
  ["legend", "★ Lendários", p => p.flags.includes("lendário") || p.flags.includes("mítico")],
  ["fr", "Exclusivos FireRed", p => p.flags.includes("exclusivo FireRed")],
  ["lg", "Exclusivos LeafGreen", p => p.flags.includes("exclusivo LeafGreen")],
  ["gift", "🎁 Presentes / trocas", p => p.flags.includes("presente/prêmio") || p.flags.includes("troca")],
  ["post", "🌙 Pós-jogo / Sevii", p => p.flags.includes("pós-jogo")],
  ["event", "🎟️ Só por evento", p => p.flags.includes("evento")],
  ["starter", "Iniciais", p => p.flags.includes("inicial")],
  ["kanto", "Só os 151 de Kanto", p => p.id <= 151],
  ["todo", "Só não capturados", p => !caught.has(p.id)],
];

function filtered() {
  let out = P.filter(p => {
    if (S.q && !HAY[p.id].includes(norm(S.q))) return false;
    if (S.type && !p.types.includes(S.type)) return false;
    if (S.loc && !p.locs.includes(S.loc)) return false;
    for (const f of S.flags) { const d = FLAG_DEFS.find(x => x[0] === f); if (d && !d[2](p)) return false; }
    return true;
  });
  const cmp = { num: (a, b) => a.id - b.id, name: (a, b) => a.name.localeCompare(b.name),
    total: (a, b) => b.total - a.total || a.id - b.id, rare: (a, b) => minChance(a) - minChance(b) || a.id - b.id };
  return out.sort(cmp[S.sort] || cmp.num);
}

/* -------------------------------------------------------------- grid */
function renderChips() {
  $("#chips").innerHTML = FLAG_DEFS.map(([id, label, fn]) =>
    `<button class="chip ${S.flags.has(id) ? "on" : ""}" data-flag="${id}">${label} <span class="n">${P.filter(fn).length}</span></button>`
  ).join("") + `<span class="count" id="count"></span>`;
}
function fitSprites(root) {
  root.querySelectorAll(".sprite-wrap img").forEach(img => {
    const fix = () => {
      const h = img.naturalHeight || 0;
      if (h && h < 58) img.style.transform = "scale(" + Math.min(1.85, 58 / h).toFixed(2) + ")";
    };
    if (img.complete) fix(); else img.addEventListener("load", fix, { once: true });
  });
}
function renderGrid() {
  const list = filtered(); S.list = list;
  $("#grid").innerHTML = list.map(p => `
    <article class="card ${caught.has(p.id) ? "caught" : ""}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <span class="num">Nº ${pad(p.id)}</span>
      <button class="catch" data-catch="${p.id}" title="${caught.has(p.id) ? "Desmarcar" : "Marcar como capturado"}">${ballIcon()}</button>
      <div class="sprite-wrap"><img src="${sprite(p.id)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>
      <h3>${esc(p.name)}</h3>
      <div class="types">${p.types.map(tp).join("")}</div>
      <div class="loc-hint">${esc(locHint(p))}</div>
      <div class="badges">${badges(p)}</div>
    </article>`).join("");
  fitSprites($("#grid"));
  $("#empty").classList.toggle("hide", list.length > 0);
  const c = $("#count"); if (c) c.innerHTML = `<b>${list.length}</b> de ${P.length} Pokémon`;
}

/* -------------------------------------------------------------- ficha */
function weakness(p) {
  const out = {};
  Object.keys(D.chart).forEach(atk => {
    let m = 1;
    p.types.forEach(def => { const row = D.chart[atk] || {}; m *= (def in row) ? row[def] : 1; });
    if (m !== 1) out[atk] = m;
  });
  return out;
}
function evoNode(n) {
  const inDex = DEXSET.has(n.id), obt = OBT.has(n.id);
  const tag = inDex ? "no jogo" : (obt ? "evolução / ovo" : (D.lgExcl.includes(n.id) ? "só LeafGreen" : "fora do FireRed"));
  return `<div class="evo-node ${inDex ? "click" : (obt ? "" : "dim")}" ${inDex ? `data-open="${n.id}"` : ""} title="${esc(tag)}">
    <img src="${sprite(n.id)}" alt="${esc(n.name)}" loading="lazy">
    <div class="en">${esc(n.name)}</div><div class="tag">${pad(n.id)} · ${tag}</div></div>`;
}
function evoTree(n) {
  if (!n.next || !n.next.length) return evoNode(n);
  return `<div class="evo">${evoNode(n)}<div class="evo-col">${n.next.map(c =>
    `<div class="evo"><div class="evo-arrow">➜<small>${esc(c.how || "")}${c.where ? "<br>" + esc(c.where) : ""}</small></div>${evoTree(c)}</div>`
  ).join("")}</div></div>`;
}
function encBlock(p) {
  if (!p.enc.length) return `<p class="desc" style="color:var(--dim)">Não aparece selvagem nem como presente no FireRed — veja abaixo como conseguir.</p>`;
  const groups = {};
  agg(p).forEach(e => { (groups[e.loc] = groups[e.loc] || []).push(e); });
  return `<div class="enc-list">${Object.keys(groups).map(gid => {
    const l = locById[gid], rows = groups[gid];
    const areas = [...new Set(rows.map(r => r.area))];
    return `<div class="enc">
      <div class="enc-top"><b>${esc(l.name)}</b><span class="sub">${esc(l.pt)}</span>
        <button class="btn" data-map="${gid}" data-poke="${p.id}">📍 ver no mapa</button></div>
      ${areas.length > 1 || areas[0] !== "Grama" ? `<div class="sub" style="font-size:11.5px;color:var(--dim);margin-bottom:6px">${esc(areas.join(" · "))}</div>` : ""}
      <div class="enc-rows">${rows.map(e => {
        const r = WILD.has(e.method) ? rarity(e.chance) : null;
        const cond = e.cond.length ? " · " + e.cond.map(condText).join(", ") : "";
        return `<span class="er" title="${esc(slotTitle(e))}"><span class="m">${methodLabel(e.method)}</span><span class="lv">${lvl(e)}${esc(cond)}</span>${
          r ? `<span class="ch">${e.chance}%</span><span class="rar ${r[0]}">${r[1]}</span>` : `<span class="rar u">único</span>`}</span>`;
      }).join("")}</div></div>`;
  }).join("")}</div>`;
}
function statColor(v) { return v < 50 ? "#e0563c" : v < 80 ? "#e8a33d" : v < 110 ? "#c9d13f" : v < 140 ? "#5fc47a" : "#3fbfb0"; }
function openDetail(id) {
  const p = byId[id]; if (!p) return;
  const wk = weakness(p);
  const wkeys = Object.keys(wk).sort((a, b) => wk[b] - wk[a]);
  const idx = S.list.findIndex(x => x.id === id);
  const prev = idx > 0 ? S.list[idx - 1] : null, next = idx >= 0 && idx < S.list.length - 1 ? S.list[idx + 1] : null;
  $("#modal").innerHTML = `
    <button class="close" id="mclose" aria-label="Fechar">✕</button>
    <div class="mhead">
      <div class="stage"><img src="${sprite(p.id)}" alt="${esc(p.name)}">
        <button class="cry" id="cry" title="Ouvir o grito">🔊</button></div>
      <div class="mtitle">
        <div class="n">Nº ${pad(p.id)} ${p.id > 251 ? "· extra de Hoenn (evento)" : p.id > 151 ? "· extra de Johto (pós-jogo)" : "· Pokédex de Kanto"}</div>
        <h2>${esc(p.name)}</h2>
        <div class="genus">Pokémon ${esc(p.genus)}${p.genus_en ? " · " + esc(p.genus_en) : ""}</div>
        <div class="types">${p.types.map(tp).join("")}</div>
        <div style="margin-top:9px;display:flex;gap:5px;flex-wrap:wrap">${p.flags.map(f => `<span class="bdg ${f.includes("FireRed") ? "fr" : f.includes("LeafGreen") ? "lg" : f.includes("lend") || f.includes("mít") || f.includes("andarilho") ? "legend" : f.includes("evento") ? "ev" : ""}">${esc(f)}</span>`).join("")}</div>
      </div>
      <div class="mactions">
        <button class="btn ${caught.has(p.id) ? "on" : "primary"}" data-catch="${p.id}">${caught.has(p.id) ? "✓ Capturado" : "Marcar capturado"}</button>
        ${p.locs.length ? `<button class="btn" data-map="${p.locs[0]}" data-poke="${p.id}" data-all="1">📍 Onde encontrar</button>` : ""}
        <div style="display:flex;gap:6px">
          ${prev ? `<button class="btn" data-open="${prev.id}" title="${esc(prev.name)}">‹</button>` : ""}
          ${next ? `<button class="btn" data-open="${next.id}" title="${esc(next.name)}">›</button>` : ""}
        </div>
      </div>
    </div>
    <div class="mbody">
      <div class="sec">
        <h4>📖 Descrição</h4>
        <p class="desc">${esc(p.desc)}</p>
        <div class="facts">
          <div class="fact"><span>Altura</span><b>${p.height.toFixed(1)} m</b></div>
          <div class="fact"><span>Peso</span><b>${p.weight.toFixed(1)} kg</b></div>
        </div>
        <h4 style="margin-top:14px">✨ Habilidade${p.abilities.length > 1 ? "s" : ""} (Gen 3)</h4>
        ${p.abilities.map(a => `<div class="ab"><b>${esc(a.name)}</b><p>${esc(a.effect)}</p></div>`).join("") || "<p class='desc'>—</p>"}
      </div>
      <div class="sec">
        <h4>📊 Status base</h4>
        ${Object.keys(p.stats).map(k => `<div class="stat"><span>${D.statPt[k] || k}</span><b>${p.stats[k]}</b>
          <div class="bar"><i style="width:${Math.min(100, p.stats[k] / 180 * 100)}%;background:${statColor(p.stats[k])}"></i></div></div>`).join("")}
        <div class="total"><span>Total</span><b>${p.total}</b></div>
        <h4 style="margin-top:14px">🛡️ Fraquezas e resistências</h4>
        <div class="weak">${wkeys.map(k => `<span class="wk">${tp(k)}<b style="color:${wk[k] > 1 ? "#ff8f6b" : "#8fd6ac"}">×${wk[k]}</b></span>`).join("") || "<span class='wk'>nenhuma</span>"}</div>
      </div>
      ${p.chain ? `<div class="sec wide"><h4>🧬 Linha evolutiva</h4>${evoTree(p.chain)}</div>` : ""}
      <div class="sec wide">
        <h4>📍 Onde encontrar no FireRed</h4>
        ${encBlock(p)}
        ${p.obtain.length ? `<h4 style="margin-top:14px">💡 Como conseguir</h4>${p.obtain.map(o => `<div class="how">${esc(o)}</div>`).join("")}` : ""}
      </div>
    </div>`;
  $("#overlay").classList.add("on");
  document.body.style.overflow = "hidden";
  $("#overlay").scrollTop = 0;
  const big = $("#modal .stage img");
  const fitBig = () => { const h = big.naturalHeight || 0; if (h && h < 110) big.style.transform = "scale(" + Math.min(2.3, 110 / h).toFixed(2) + ")"; };
  if (big.complete) fitBig(); else big.addEventListener("load", fitBig, { once: true });
  const cry = $("#cry");
  if (cry) cry.onclick = () => { try { const a = new Audio(cryUrl(p.id)); a.volume = .55; a.play().catch(() => {}); } catch (e) {} };
  $("#mclose").onclick = closeDetail;
}
function closeDetail() { $("#overlay").classList.remove("on"); document.body.style.overflow = ""; }

/* -------------------------------------------------------------- mapa */
const LAND = {
  kanto: `M 60,120 C 40,180 45,250 65,300 C 90,350 120,380 150,410 C 170,450 175,500 190,545
    C 205,585 240,600 290,608 C 350,620 400,645 460,662 C 520,678 580,678 630,668
    C 690,656 760,630 820,600 C 870,575 905,530 925,480 C 945,430 950,390 935,355
    C 920,320 900,300 905,270 C 915,235 950,215 965,180 C 975,145 960,115 920,100
    C 880,88 850,95 825,80 C 800,60 770,40 720,32 C 660,22 600,30 545,38
    C 490,45 440,40 390,42 C 340,45 300,55 260,45 C 210,32 150,30 110,50 C 80,65 65,90 60,120 Z`,
  islands: [
    "M 190,705 a 30,22 0 1,0 60,0 a 30,22 0 1,0 -60,0", // placeholder (nao usado)
  ]
};
const KANTO_ISLES = [
  { cx: 215, cy: 705, rx: 58, ry: 40 },   // Cinnabar
  { cx: 340, cy: 722, rx: 26, ry: 18 },   // Seafoam W
  { cx: 372, cy: 726, rx: 22, ry: 16 }    // Seafoam E
];
const SEVII_BLOBS = [
  { cx: 292, cy: 105, rx: 118, ry: 76 },  // Four Island + Icefall
  { cx: 336, cy: 345, rx: 92, ry: 82 },   // One Island + Treasure Beach
  { cx: 432, cy: 212, rx: 78, ry: 78 },   // Kindle Road + Mt. Ember
  { cx: 544, cy: 272, rx: 74, ry: 80 },   // Two Island + Cape Brink
  { cx: 650, cy: 355, rx: 62, ry: 52 },   // Three Island
  { cx: 782, cy: 358, rx: 86, ry: 58 },   // Bond Bridge + Berry Forest
  { cx: 168, cy: 486, rx: 104, ry: 96 },  // Five Island + Meadow + Memorial
  { cx: 118, cy: 398, rx: 46, ry: 34 },   // Resort Gorgeous
  { cx: 88, cy: 482, rx: 40, ry: 30 },    // Water Labyrinth
  { cx: 292, cy: 524, rx: 48, ry: 42 },   // Lost Cave
  { cx: 470, cy: 496, rx: 60, ry: 60 },   // Outcast + Altering Cave
  { cx: 648, cy: 540, rx: 128, ry: 108 }, // Six Island cluster
  { cx: 560, cy: 634, rx: 46, ry: 34 },   // Pattern Bush
  { cx: 876, cy: 566, rx: 96, ry: 148 },  // Seven Island cluster
  { cx: 395, cy: 560, rx: 34, ry: 26, ev: true }, // Navel Rock
  { cx: 700, cy: 682, rx: 34, ry: 26, ev: true }  // Birth Island
];
const ROADS = {
  kanto: [
    ["indigo-plateau", "victory-road"], ["victory-road", "route-23"], ["route-23", "route-22"],
    ["route-22", "viridian-city"], ["viridian-city", "route-2"], ["route-2", "viridian-forest"],
    ["viridian-forest", "pewter-city"], ["pewter-city", "route-3"], ["route-3", "mt-moon"],
    ["mt-moon", "route-4"], ["route-4", "cerulean-city"], ["cerulean-city", "route-24"],
    ["route-24", "route-25"], ["cerulean-city", "route-9"], ["route-9", "route-10"],
    ["route-10", "rock-tunnel"], ["rock-tunnel", "lavender-town"], ["cerulean-city", "route-5"],
    ["saffron-city", "route-6"], ["route-6", "vermilion-city"], ["saffron-city", "route-7"],
    ["route-7", "celadon-city"], ["celadon-city", "route-16"], ["route-16", "route-17"],
    ["route-17", "route-18"], ["route-18", "fuchsia-city"], ["saffron-city", "route-8"],
    ["route-8", "lavender-town"], ["lavender-town", "pokemon-tower"], ["lavender-town", "route-12"],
    ["route-12", "route-13"], ["route-13", "route-14"], ["route-14", "route-15"],
    ["route-15", "fuchsia-city"], ["vermilion-city", "route-11"], ["route-11", "route-12"],
    ["vermilion-city", "ss-anne"], ["fuchsia-city", "safari-zone"], ["cinnabar-island", "pokemon-mansion"],
    ["pallet-town", "route-1"], ["route-1", "viridian-city"]
  ],
  kantoWater: [
    ["cerulean-city", "cerulean-cave"], ["route-10", "power-plant"], ["fuchsia-city", "route-19"],
    ["route-19", "route-20"], ["route-20", "seafoam-islands"], ["seafoam-islands", "cinnabar-island"],
    ["cinnabar-island", "route-21"], ["route-21", "pallet-town"]
  ],
  kantoTunnel: [["route-2", "digletts-cave"], ["digletts-cave", "route-11"], ["route-5", "saffron-city"], ["route-7", "route-8"]],
  sevii: [
    ["one-island", "treasure-beach"], ["one-island", "kindle-road"], ["kindle-road", "mt-ember"],
    ["two-island", "cape-brink"], ["three-island", "bond-bridge"], ["bond-bridge", "berry-forest"],
    ["four-island", "icefall-cave"], ["five-island", "five-isle-meadow"], ["six-island", "ruin-valley"],
    ["ruin-valley", "dotted-hole"], ["six-island", "pattern-bush"], ["seven-island", "trainer-tower"],
    ["seven-island", "canyon-entrance"], ["canyon-entrance", "sevault-canyon"], ["sevault-canyon", "tanoby-ruins"],
    ["outcast-island", "altering-cave"]
  ],
  seviiWater: [
    ["five-island", "memorial-pillar"], ["five-island", "water-labyrinth"], ["five-island", "resort-gorgeous"],
    ["memorial-pillar", "lost-cave"], ["six-island", "water-path"], ["six-island", "green-path"],
    ["green-path", "outcast-island"]
  ],
  ferry: [
    ["one-island", "two-island"], ["two-island", "three-island"], ["one-island", "four-island"],
    ["four-island", "five-island"], ["five-island", "six-island"], ["six-island", "seven-island"],
    ["three-island", "seven-island"], ["one-island", "navel-rock"], ["six-island", "birth-island"]
  ]
};
window.__MAPGEO = { LAND, KANTO_ISLES, SEVII_BLOBS, ROADS };
const LABEL_POS = {
  "power-plant": { anchor: "end", dx: 14 }, "route-20": { dy: 21 }, "rock-tunnel": { anchor: "end", dx: -10 },
  "seafoam-islands": { dy: -15 }, "pokemon-mansion": { dy: -15 }, "cerulean-cave": { dy: -15 },
  "route-25": { dy: -15 }, "digletts-cave": { anchor: "start", dx: 8 },
  "tanoby-ruins": { anchor: "end", dx: 12 }, "sevault-canyon": { anchor: "end", dx: 12 },
  "icefall-cave": { dy: -15 }, "mt-ember": { dy: -15 }, "cape-brink": { dy: -15 },
  "resort-gorgeous": { dy: -15 }, "water-labyrinth": { dy: -15 },
  "trainer-tower": { dy: -15 }, "kindle-road": { anchor: "start", dx: 10 }
};
const SHORT = { "route-17": "Route 17", "route-12": "Route 12", "ss-anne": "S.S. Anne" };
const KIND_COLOR = { city: "#ffcb05", route: "#78c850", cave: "#b8a038", water: "#6890f0", special: "#f85888" };
const VB0 = { kanto: { x: 0, y: 0, w: 1000, h: 800 }, sevii: { x: 0, y: 0, w: 1000, h: 740 } };
let vb = Object.assign({}, VB0.kanto);

function nodeShape(l) {
  const c = KIND_COLOR[l.kind] || "#ccc";
  if (l.kind === "city") return `<rect class="dot" x="${l.x - 7}" y="${l.y - 7}" width="14" height="14" rx="3" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`;
  if (l.kind === "cave") return `<path class="dot" d="M${l.x},${l.y - 9} L${l.x + 9},${l.y + 7} L${l.x - 9},${l.y + 7} Z" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`;
  if (l.kind === "special") return `<path class="dot" d="M${l.x},${l.y - 9} L${l.x + 9},${l.y} L${l.x},${l.y + 9} L${l.x - 9},${l.y} Z" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`;
  return `<circle class="dot" cx="${l.x}" cy="${l.y}" r="6.5" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`;
}
function line(a, b, style) {
  const A = locById[a], B = locById[b]; if (!A || !B) return "";
  return `<path d="M${A.x},${A.y} L${B.x},${B.y}" ${style}/>`;
}
function mapSVG() {
  const reg = S.region;
  const list = LOCS.filter(l => l.region === reg);
  const hlLocs = S.hl ? new Set(byId[S.hl].locs) : null;
  let s = `<svg id="mapsvg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12384f"/><stop offset="1" stop-color="#0a1d2b"/></linearGradient>
    <linearGradient id="landg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4e7a45"/><stop offset="1" stop-color="#3a5c34"/></linearGradient>
    <pattern id="waves" width="46" height="26" patternUnits="userSpaceOnUse">
      <path d="M0,18 q11,-8 23,0 q11,8 23,0" fill="none" stroke="#2b6b8f" stroke-width="1.4" opacity=".45"/></pattern>
    <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <rect x="-500" y="-500" width="2500" height="2000" fill="url(#sea)"/>
  <rect x="-500" y="-500" width="2500" height="2000" fill="url(#waves)"/>`;
  if (reg === "kanto") {
    s += `<path d="${LAND.kanto}" fill="#0b2130" opacity=".8" filter="url(#soft)" transform="translate(6,10)"/>`;
    s += `<path d="${LAND.kanto}" fill="url(#landg)" stroke="#d9c48a" stroke-width="4"/>`;
    s += `<path d="${LAND.kanto}" fill="none" stroke="#6d9a5c" stroke-width="1.5" opacity=".8" transform="scale(.985) translate(8,8)"/>`;
    KANTO_ISLES.forEach(i => {
      s += `<ellipse cx="${i.cx}" cy="${i.cy}" rx="${i.rx}" ry="${i.ry}" fill="url(#landg)" stroke="#d9c48a" stroke-width="3.5"/>`;
    });
    // decoracao: montanhas e florestas
    s += `<g opacity=".55" fill="#7d6a4a">
      <path d="M430,132 l16,-22 l16,22 z"/><path d="M452,138 l13,-18 l13,18 z"/>
      <path d="M862,240 l14,-20 l14,20 z"/><path d="M78,132 l14,-20 l14,20 z"/></g>`;
    s += `<g opacity=".5" fill="#2f5c2c">
      <circle cx="222" cy="232" r="9"/><circle cx="238" cy="226" r="10"/><circle cx="254" cy="234" r="9"/>
      <circle cx="330" cy="430" r="8"/><circle cx="346" cy="424" r="9"/>
      <circle cx="560" cy="520" r="9"/><circle cx="578" cy="514" r="10"/><circle cx="596" cy="522" r="9"/></g>`;
    s += `<g stroke="#c9b183" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85">${ROADS.kanto.map(r => line(r[0], r[1], 'stroke="#c9b183" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"')).join("")}</g>`;
    s += `<g>${ROADS.kantoWater.map(r => line(r[0], r[1], 'stroke="#7fd0f0" stroke-width="2.5" fill="none" stroke-dasharray="7 6" opacity=".75"')).join("")}</g>`;
    s += `<g>${ROADS.kantoTunnel.map(r => line(r[0], r[1], 'stroke="#b39c92" stroke-width="2" fill="none" stroke-dasharray="2 6" opacity=".7"')).join("")}</g>`;
    s += `<text x="500" y="792" text-anchor="middle" fill="#7fb6cf" font-size="13" opacity=".7" font-style="italic">Kanto — mapa esquemático do FireRed (posições relativas)</text>`;
  } else {
    SEVII_BLOBS.forEach(b => {
      s += `<ellipse cx="${b.cx}" cy="${b.cy + 8}" rx="${b.rx}" ry="${b.ry}" fill="#0b2130" opacity=".75" filter="url(#soft)"/>`;
      s += `<ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}" fill="url(#landg)" stroke="${b.ev ? "#f85888" : "#d9c48a"}" stroke-width="${b.ev ? 2.5 : 3.5}" ${b.ev ? 'stroke-dasharray="8 6"' : ""}/>`;
    });
    s += `<g opacity=".5" fill="#7d6a4a"><path d="M436,196 l18,-26 l18,26 z"/><path d="M330,80 l14,-20 l14,20 z"/></g>`;
    s += `<g opacity=".45" fill="#2f5c2c"><circle cx="806" cy="372" r="10"/><circle cx="824" cy="366" r="11"/><circle cx="842" cy="374" r="10"/>
      <circle cx="548" cy="626" r="8"/><circle cx="566" cy="620" r="9"/></g>`;
    s += `<g>${ROADS.sevii.map(r => line(r[0], r[1], 'stroke="#c9b183" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"')).join("")}</g>`;
    s += `<g>${ROADS.seviiWater.map(r => line(r[0], r[1], 'stroke="#7fd0f0" stroke-width="2.5" fill="none" stroke-dasharray="7 6" opacity=".75"')).join("")}</g>`;
    s += `<g>${ROADS.ferry.map(r => line(r[0], r[1], 'stroke="#ffd9a0" stroke-width="1.8" fill="none" stroke-dasharray="1 7" opacity=".65"')).join("")}</g>`;
    s += `<text x="500" y="726" text-anchor="middle" fill="#7fb6cf" font-size="13" opacity=".7" font-style="italic">Ilhas Sevii — balsas Seagallop (linhas pontilhadas) · ilhas tracejadas em rosa são de evento</text>`;
  }
  list.forEach(l => {
    const lp = LABEL_POS[l.id] || {};
    const dx = lp.dx || 0, dy = lp.dy === undefined ? 21 : lp.dy, an = lp.anchor || "middle";
    const cls = ["node", S.selLoc === l.id ? "sel" : "", hlLocs ? (hlLocs.has(l.id) ? "hl" : "dim") : ""].join(" ");
    s += `<g class="${cls}" data-loc="${l.id}" tabindex="0" role="button" aria-label="${esc(l.name)}">
      <circle class="ring" cx="${l.x}" cy="${l.y}" r="12"/>
      ${nodeShape(l)}
      <circle class="hit" cx="${l.x}" cy="${l.y}" r="18"/>
      <text x="${l.x + dx}" y="${l.y + dy}" text-anchor="${an}">${esc(SHORT[l.id] || l.name)}</text>
      ${l.pokemon.length ? "" : `<text x="${l.x + dx}" y="${l.y + dy + 12}" text-anchor="${an}" style="font-size:9px;fill:#b39c92">sem encontros</text>`}
    </g>`;
  });
  return s + "</svg>";
}
function renderMap() {
  const is3d = S.mode === "3d" && window.Map3D && window.Map3D.supported();
  $("#svgbox").classList.toggle("hide", is3d);
  $("#box3d").classList.toggle("hide", !is3d);
  document.querySelectorAll(".only3d").forEach(b => b.style.display = is3d ? "" : "none");
  $("#maphint").textContent = is3d
    ? "Clique num marcador para ver os Pokémon daquele local"
    : "Clique num local para ver os Pokémon · arraste e use +/− para navegar";
  if (is3d) render3D(); else { $("#svgbox").style.aspectRatio = S.region === "kanto" ? "1000/800" : "1000/740"; $("#svgbox").innerHTML = mapSVG(); }
  syncMapUI();
  $("#locjump").innerHTML = `<option value="">Ir para um local…</option>` + ["kanto", "sevii"].map(r =>
    `<optgroup label="${r === "kanto" ? "Kanto" : "Ilhas Sevii"}">` +
    LOCS.filter(l => l.region === r).map(l => `<option value="${l.id}" ${l.id === S.selLoc ? "selected" : ""}>${esc(l.name)} (${l.pokemon.length})</option>`).join("") + "</optgroup>").join("");
  renderLocPanel();
  const bar = $("#hlbar");
  if (S.hl) {
    const p = byId[S.hl];
    bar.classList.remove("hide");
    bar.innerHTML = `<img src="${sprite(p.id)}" alt=""><span>Mostrando onde encontrar <b>${esc(p.name)}</b> — ${p.locs.length} ${p.locs.length === 1 ? "local" : "locais"} em Kanto/Sevii</span><button class="btn" id="hlclear">limpar destaque</button>`;
    $("#hlclear").onclick = () => { S.hl = null; renderMap(); };
  } else { bar.classList.add("hide"); bar.innerHTML = ""; }
}
function renderLocPanel() {
  const l = locById[S.selLoc];
  const box = $("#locpanel");
  if (!l) {
    const tot = LOCS.filter(x => x.region === S.region);
    box.innerHTML = `<h3>${S.region === "kanto" ? "Região de Kanto" : "Ilhas Sevii"}</h3>
      <div class="sub">${tot.length} locais mapeados</div>
      <div class="note">Clique em qualquer ponto do mapa para ver <b>quais Pokémon aparecem</b>, com método (grama, Surf, vara de pesca), níveis e chance de cada encontro.<br><br>
      ${S.region === "kanto" ? "As linhas bege são caminhos por terra, as azuis tracejadas são trechos de Surf e as pontilhadas cinzas são túneis (Diglett's Cave e Underground Path)." :
        "As linhas pontilhadas claras são as rotas das balsas Seagallop. Ilhas 1–3 abrem com o Tri-Pass (depois do Blaine); ilhas 4–7 só com o Rainbow Pass (pós-jogo)."}</div>
      <h5>Locais com mais Pokémon</h5>
      <div class="plist">${tot.slice().sort((a, b) => b.pokemon.length - a.pokemon.length).slice(0, 8).map(x =>
        `<button class="prow" data-loc="${x.id}"><span class="pn">${esc(x.name)}</span><span class="pc">${x.pokemon.length} Pokémon</span></button>`).join("")}</div>`;
    return;
  }
  const rows = [];
  l.pokemon.forEach(id => {
    const p = byId[id]; if (!p) return;
    const es = agg(p).filter(e => e.loc === l.id);
    const best = es.filter(e => WILD.has(e.method)).sort((a, b) => b.chance - a.chance)[0] || es[0];
    rows.push({ p, es, best });
  });
  rows.sort((a, b) => (b.best ? b.best.chance : 0) - (a.best ? a.best.chance : 0) || a.p.id - b.p.id);
  box.innerHTML = `<h3>${esc(l.name)}</h3><div class="sub">${esc(l.pt)}</div>
    <div class="note">${esc(l.note)}</div>
    ${l.areas.length > 1 ? `<h5>Sub-áreas</h5><div style="display:flex;flex-wrap:wrap;gap:5px">${l.areas.map(a => `<span class="er">${esc(a.label)}</span>`).join("")}</div>` : ""}
    <h5>${rows.length ? rows.length + " Pokémon neste local" : "Nenhum Pokémon selvagem aqui"}</h5>
    <div class="plist">${rows.map(({ p, es, best }) => {
      const meth = [...new Set(es.map(e => MP[e.method] ? MP[e.method][0] : e.method))].join(", ");
      const lv = best ? lvl(best) : "";
      const nAreas = new Set(es.map(e => e.area)).size;
      const r = best && WILD.has(best.method) ? rarity(best.chance) : null;
      return `<button class="prow" data-open="${p.id}">
        <img src="${sprite(p.id)}" alt="" loading="lazy">
        <span><span class="pn">${esc(p.name)}</span><br><span class="pm">${esc(meth)} · ${lv}${r ? " · " + r[1] : ""}${nAreas > 1 ? " · " + nAreas + " sub-áreas" : ""}</span></span>
        ${best && WILD.has(best.method) ? `<span class="pc">${best.chance}%</span>` : `<span class="pc" style="color:var(--gold)">🎁</span>`}</button>`;
    }).join("")}</div>
    ${S.hl && byId[S.hl].locs.includes(l.id) ? `<div class="note" style="margin-top:12px;border-color:#6b5210">Encontros de <b>${esc(byId[S.hl].name)}</b> aqui:<br>${agg(byId[S.hl]).filter(e => e.loc === l.id).map(e => `${methodLabel(e.method)} — ${lvl(e)} — <b>${e.chance}%</b> (${esc(e.area)})`).join("<br>")}</div>` : ""}`;
}

/* -------------------------------------------------------------- mapa 3D */
let map3dReady = false, map3dRegion = null;
function render3D() {
  const box = $("#box3d");
  const locs = LOCS.filter(l => l.region === S.region);
  if (!map3dReady) {
    map3dReady = window.Map3D.mount(box, id => { S.selLoc = id; syncMapUI(); renderLocPanel(); window.Map3D.focus(id, LOCS.filter(l => l.region === S.region)); });
    if (!map3dReady) { S.mode = "2d"; renderMap(); return; }
  }
  if (map3dRegion !== S.region) { window.Map3D.setRegion(S.region, locs); map3dRegion = S.region; }
  window.Map3D.setSelection(S.selLoc);
  window.Map3D.setHighlight(S.hl ? byId[S.hl].locs : null);
  window.Map3D.resize(); window.Map3D.resume();
  const rb = $("#zrot"); if (rb) rb.classList.toggle("on", window.Map3D.isRotating());
}
function syncMapUI() {
  document.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("on", b.dataset.mode === S.mode));
  const j = $("#locjump"); if (j) j.value = S.selLoc || "";
}
function setMode(m) {
  if (m === S.mode) return;
  if (m === "3d" && (!window.Map3D || !window.Map3D.supported())) {
    $("#box3d").innerHTML = `<div class="nowebgl">Seu navegador não tem WebGL disponível.<br>Use o mapa 2D — ele tem os mesmos locais e encontros.</div>`;
    return;
  }
  S.mode = m;
  if (m === "2d" && window.Map3D) window.Map3D.pause();
  renderMap();
}

/* -------------------------------------------------------------- detonado */
function teamHTML(team, cls) {
  return `<div class="team">` + team.map(([id, lv]) => {
    const known = !!byId[id];
    return `<div class="tmon ${known ? "click" : ""}" ${known ? `data-open="${id}" title="Abrir a ficha de ${esc(monName(id))}"` : `title="${esc(monName(id))} — não capturável no FireRed"`}>
      <img src="${sprite(id)}" alt="${esc(monName(id))}" loading="lazy">
      <div class="tn">${esc(monName(id))}</div><div class="tl">nv. ${lv}</div></div>`;
  }).join("") + `</div>`;
}
function battleCard(kind, title, meta, team, note, extra) {
  return `<div class="wt-card ${kind}"><h5>${title}${extra || ""}</h5>${meta ? `<div class="meta">${meta}</div>` : ""}
    ${teamHTML(team)}${note ? `<div class="note">${note}</div>` : ""}</div>`;
}
function gymCard(g) {
  return battleCard("gym", `🏟️ ${esc(g.leader)} — ${TP[g.type] || g.type}`,
    `Insígnia: <b>${esc(g.badge)}</b> · Prêmio: <b>${esc(g.tm)}</b><br>${esc(g.unlocks)}`,
    g.team, `<b>Puzzle:</b> ${esc(g.puzzle)}<br><b>Como vencer:</b> ${esc(g.counters)}`,
    `<span class="badge-pill">${esc(g.badge)}</span>`);
}
function stepHTML(st, n) {
  const done = wDone.has(st.id);
  const goals = st.goals || [];
  const gdone = goals.filter((_, i) => wDone.has(st.id + ":" + i)).length;
  let h = `<div class="wt-step ${done ? "done" : ""}" id="w-${st.id}">
    <div class="wt-head">
      <button class="wt-n" data-wstep="${st.id}" title="Marcar a etapa inteira como concluída">${done ? "✓" : n}</button>
      <div style="flex:1">
        <h3>${esc(st.title)}</h3>
        <div class="wt-where">📍 ${esc(st.where)}${goals.length ? ` · ${gdone}/${goals.length} objetivos` : ""}</div>
        ${st.locs && st.locs.length ? `<div class="wt-locs">${st.locs.filter(id => locById[id]).map(id =>
          `<button class="lchip" data-loc3d="${id}">🗺️ ${esc(locById[id].name)}</button>`).join("")}</div>` : ""}
      </div>
    </div>
    <p class="wt-intro">${esc(st.intro)}</p>`;
  if (goals.length) h += `<div class="wt-sec"><h4>Objetivos</h4><ul class="wt-goals">${goals.map((g, i) => {
    const k = st.id + ":" + i, on = wDone.has(k);
    return `<li class="${on ? "ck" : ""}" data-wgoal="${k}"><span class="bx">✓</span><span>${esc(g)}</span></li>`;
  }).join("")}</ul></div>`;
  if (st.gym) h += `<div class="wt-sec"><h4>Ginásio</h4>${gymCard(st.gym)}</div>`;
  if (st.boss) h += `<div class="wt-sec"><h4>Chefe</h4>${battleCard("boss", "⚔️ " + esc(st.boss.name), "", st.boss.team, esc(st.boss.note))}</div>`;
  if (st.league) h += `<div class="wt-sec"><h4>Elite Four</h4><div class="wt-league">${WT.league.map(m =>
    battleCard("boss", esc(m.name), `Tipo principal: <b>${TP[m.type] || m.type}</b>`, m.team, esc(m.tip))).join("")}</div></div>`;
  if (st.league2) h += `<div class="wt-sec"><h4>Elite Four — revanche</h4><div class="wt-league">${WT.league2.map(m =>
    battleCard("boss", esc(m.name), `Tipo principal: <b>${TP[m.type] || m.type}</b>`, m.team, esc(m.tip))).join("")}</div></div>`;
  if (st.rival && WT.rival[st.rival]) {
    const r = WT.rival[st.rival];
    h += `<div class="wt-sec"><h4>${st.rival.startsWith("champion") ? "Campeão" : "Rival"}</h4>
      ${battleCard("rival", "🔥 " + esc(r.label), `Time dele com o seu inicial = <b>${monName(STARTER_ID[wStarter])}</b> (ele usa ${RIVAL_STARTER[wStarter]})`,
        r.teams[wStarter], esc(r.tip))}</div>`;
  }
  if (st.items && st.items.length) h += `<div class="wt-sec"><h4>Itens importantes</h4><div class="wt-items">${st.items.map(i =>
    `<div class="wt-item"><b>${esc(i.name)}</b> — ${esc(i.how)}</div>`).join("")}</div></div>`;
  if (st.catch && st.catch.length) h += `<div class="wt-sec"><h4>Pokémon para capturar aqui</h4><div class="wt-catch">${st.catch.filter(id => byId[id]).map(id =>
    `<button class="cmon" data-open="${id}"><img src="${sprite(id)}" alt="" loading="lazy">${esc(byId[id].name)}</button>`).join("")}</div></div>`;
  if (st.tips && st.tips.length) h += `<div class="wt-sec"><h4>Dicas</h4><ul class="wt-tips">${st.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  return h + `</div>`;
}
function renderWalk() {
  if (!WT) { $("#walk").innerHTML = `<div class="sec">Detonado indisponível.</div>`; return; }
  let n = 0, shown = 0, html = "";
  WT.chapters.forEach(c => {
    const post = c.id === "c6";
    if (wFilter === "story" && post) return;
    if (wFilter === "post" && !post) return;
    const steps = c.steps.filter(st => { n++; return wFilter !== "todo" || !wDone.has(st.id); });
    if (!steps.length) return;
    const dn = c.steps.filter(st => wDone.has(st.id)).length;
    html += `<div class="wt-chapter" id="wc-${c.id}"><h2>${esc(c.title)}</h2><span>${esc(c.sub)}</span><span class="cp">${dn}/${c.steps.length} etapas</span></div>`;
    steps.forEach(st => { shown++; html += stepHTML(st, WT.chapters.flatMap(x => x.steps).findIndex(y => y.id === st.id) + 1); });
  });
  const total = WT.chapters.reduce((a, c) => a + c.steps.length, 0);
  const dn = WT.chapters.flatMap(c => c.steps).filter(st => wDone.has(st.id)).length;
  $("#wbar").style.width = (100 * dn / total) + "%";
  $("#wcount").textContent = dn + "/" + total;
  $("#whint").textContent = shown ? shown + (shown === 1 ? " etapa" : " etapas") : "nada para mostrar";
  const nav = `<div class="wt-nav">${WT.chapters.map((c, i) =>
    `<button class="chip" data-wjump="${c.id}">${i + 1}. ${esc(c.title.replace(/^Capítulo \d+ — /, ""))}</button>`).join("")}</div>`;
  $("#walk").innerHTML = html ? nav + html : `<div class="sec"><h3>Tudo concluído! 🏆</h3><p>Você marcou todas as etapas deste filtro. Troque o filtro ou zere o progresso para recomeçar.</p></div>`;
  document.querySelectorAll("[data-starter]").forEach(b => b.classList.toggle("on", b.dataset.starter === wStarter));
  document.querySelectorAll("[data-wfilter]").forEach(b => b.classList.toggle("on", b.dataset.wfilter === wFilter));
  fitSprites($("#walk"));
}
function toggleGoal(k) {
  wDone.has(k) ? wDone.delete(k) : wDone.add(k);
  const sid = k.split(":")[0];
  const st = WT.chapters.flatMap(c => c.steps).find(x => x.id === sid);
  if (st) {
    const all = (st.goals || []).every((_, i) => wDone.has(sid + ":" + i));
    if (all && st.goals && st.goals.length) wDone.add(sid); else wDone.delete(sid);
  }
  wSave(); renderWalk();
}
function toggleStep(sid) {
  const st = WT.chapters.flatMap(c => c.steps).find(x => x.id === sid); if (!st) return;
  const on = !wDone.has(sid);
  if (on) { wDone.add(sid); (st.goals || []).forEach((_, i) => wDone.add(sid + ":" + i)); }
  else { wDone.delete(sid); (st.goals || []).forEach((_, i) => wDone.delete(sid + ":" + i)); }
  wSave(); renderWalk();
}

function setRegion(r) {
  S.region = r; vb = Object.assign({}, VB0[r]);
  document.querySelectorAll("[data-region]").forEach(b => b.classList.toggle("on", b.dataset.region === r));
  if (S.selLoc && locById[S.selLoc].region !== r) S.selLoc = null;
  renderMap();
}
function gotoMap(locId, pokeId) {
  S.hl = pokeId || null; S.selLoc = locId || null;
  const l = locById[locId];
  if (l) { S.region = l.region; vb = Object.assign({}, VB0[l.region]); }
  setTab("map");
  document.querySelectorAll("[data-region]").forEach(b => b.classList.toggle("on", b.dataset.region === S.region));
  renderMap();
  if (S.mode === "3d" && map3dReady && locId) window.Map3D.focus(locId, LOCS.filter(l => l.region === S.region));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* -------------------------------------------------------------- pan/zoom */
function applyVB() { const s = $("#mapsvg"); if (s) s.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); }
function zoomAt(f, cx, cy) {
  const base = VB0[S.region];
  const nw = Math.max(base.w / 4, Math.min(base.w * 1.15, vb.w * f));
  const k = nw / vb.w;
  vb.x = cx - (cx - vb.x) * k; vb.y = cy - (cy - vb.y) * k;
  vb.w = nw; vb.h = vb.h * k; applyVB();
}
function svgPoint(ev) {
  const box = $("#svgbox").getBoundingClientRect();
  return { x: vb.x + (ev.clientX - box.left) / box.width * vb.w, y: vb.y + (ev.clientY - box.top) / box.height * vb.h };
}
function initMapEvents() {
  const box = $("#svgbox");
  let drag = null;
  box.addEventListener("wheel", ev => { ev.preventDefault(); const p = svgPoint(ev); zoomAt(ev.deltaY > 0 ? 1.12 : 0.89, p.x, p.y); }, { passive: false });
  box.addEventListener("pointerdown", ev => {
    if (ev.target.closest(".node")) return;
    drag = { x: ev.clientX, y: ev.clientY, vx: vb.x, vy: vb.y };
    box.classList.add("drag"); box.setPointerCapture(ev.pointerId);
  });
  box.addEventListener("pointermove", ev => {
    if (!drag) return;
    const r = box.getBoundingClientRect();
    vb.x = drag.vx - (ev.clientX - drag.x) / r.width * vb.w;
    vb.y = drag.vy - (ev.clientY - drag.y) / r.height * vb.h;
    applyVB();
  });
  const end = () => { drag = null; box.classList.remove("drag"); };
  box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end); box.addEventListener("pointerleave", end);
  $("#zin").onclick = () => { if (S.mode === "3d" && map3dReady) window.Map3D.zoom(.82); else zoomAt(.82, vb.x + vb.w / 2, vb.y + vb.h / 2); };
  $("#zout").onclick = () => { if (S.mode === "3d" && map3dReady) window.Map3D.zoom(1.22); else zoomAt(1.22, vb.x + vb.w / 2, vb.y + vb.h / 2); };
  $("#zreset").onclick = () => { if (S.mode === "3d" && map3dReady) window.Map3D.reset(); else { vb = Object.assign({}, VB0[S.region]); applyVB(); } };
  $("#ztop").onclick = () => { if (map3dReady) window.Map3D.topView(); };
  $("#zrot").onclick = () => { if (map3dReady) { window.Map3D.rotate(!window.Map3D.isRotating()); $("#zrot").classList.toggle("on", window.Map3D.isRotating()); } };
}

/* -------------------------------------------------------------- guia */
function guideHTML() {
  const fr = D.frExcl.map(i => NAMES[i]).join(", ");
  const lg = D.lgExcl.map(i => NAMES[i]).join(", ");
  const trades = [["Route 5 (portão do Underground Path)", "Nidoran♂", "Nidoran♀"],
    ["Route 11 (portão)", "Nidorino", "Nidorina"], ["Route 2 (casa ao norte)", "Abra", "Mr. Mime"],
    ["Vermilion City", "Spearow", "Farfetch'd"], ["Cerulean City", "Poliwhirl", "Jynx"],
    ["Route 18 (portão)", "Golduck", "Lickitung"], ["Cinnabar Lab", "Ponyta", "Seel"],
    ["Cinnabar Lab", "Raichu", "Electrode"], ["Cinnabar Lab", "Venonat", "Tangela"]];
  const gifts = [["Bulbasaur / Charmander / Squirtle", "Laboratório do Prof. Oak, Pallet Town (nv. 5) — escolha 1"],
    ["Magikarp", "Vendedor no Centro Pokémon da Route 3 ou Route 4 — 500"],
    ["Eevee", "Celadon Mansion, entrada pelos fundos, último andar (nv. 25)"],
    ["Hitmonlee ou Hitmonchan", "Fighting Dojo de Saffron, depois de vencer (nv. 25) — escolha 1"],
    ["Lapras", "Silph Co. 7F, Saffron City (nv. 25)"],
    ["Omanyte / Kabuto", "Helix ou Dome Fossil do Mt. Moon → reviver no Cinnabar Lab — escolha 1"],
    ["Aerodactyl", "Old Amber do Museu de Pewter (precisa de Cut) → Cinnabar Lab"],
    ["Abra (180) · Clefairy (500) · Dratini (2.800) · Scyther (5.500) · Porygon (9.999)", "Game Corner de Celadon, troca por moedas"],
    ["Togepi (ovo)", "Water Labyrinth, norte da Five Island — Pokémon da frente com felicidade máxima"]];
  const stones = [["Fire Stone", "Celadon Dept. Store 4F (2.100) · Mt. Ember", "Vulpix→Ninetales, Growlithe→Arcanine, Eevee→Flareon"],
    ["Water Stone", "Celadon Dept. Store 4F · Seafoam Islands", "Poliwhirl→Poliwrath, Shellder→Cloyster, Staryu→Starmie, Eevee→Vaporeon"],
    ["Thunderstone", "Celadon Dept. Store 4F · Power Plant", "Pikachu→Raichu, Eevee→Jolteon"],
    ["Leaf Stone", "Celadon Dept. Store 4F · Safari Zone", "Gloom→Vileplume, Weepinbell→Victreebel, Exeggcute→Exeggutor"],
    ["Moon Stone", "Mt. Moon · Rocket Hideout · Pokémon Mansion · Two Island", "Nidorina→Nidoqueen, Nidorino→Nidoking, Clefairy→Clefable, Jigglypuff→Wigglytuff"],
    ["Sun Stone", "Ruin Valley (Six Island)", "Gloom→Bellossom"],
    ["Metal Coat", "Memorial Pillar (Five Island)", "Onix→Steelix, Scyther→Scizor (trocar segurando)"],
    ["King's Rock", "Sevault Canyon (Seven Island)", "Poliwhirl→Politoed, Slowpoke→Slowking (trocar segurando)"],
    ["Dragon Scale", "Water Path (Six Island)", "Seadra→Kingdra (trocar segurando)"],
    ["Up-Grade", "Rocket Warehouse (Five Island)", "Porygon→Porygon2 (trocar segurando)"]];
  const legends = [["Articuno", "Seafoam Islands B4F", "nv. 50 — Strength para parar a correnteza"],
    ["Zapdos", "Power Plant (Surf pela Route 10)", "nv. 50"],
    ["Moltres", "Mt. Ember, cume (Ilhas Sevii)", "nv. 50 — precisa do Tri-Pass"],
    ["Mewtwo", "Cerulean Cave B1F", "nv. 70 — pós-Liga + National Dex"],
    ["Entei / Suicune / Raikou", "Andarilho pela grama de Kanto", "nv. 50 — depende do seu inicial; veja o quadro abaixo"],
    ["Mew", "—", "só por evento de distribuição: não existe no cartucho normal"],
    ["Lugia / Ho-Oh", "Navel Rock (ilha de evento)", "nv. 70 — MysticTicket"],
    ["Deoxys", "Birth Island (ilha de evento)", "nv. 30 — AuroraTicket; no FireRed vem na forma Attack"]];
  return `
  <div class="sec"><h3>Como usar esta Pokédex</h3>
    <ul>
      <li><b>Buscar</b>: digite nome, número (<span class="kbd">025</span>), tipo ou até o nome de um local.</li>
      <li><b>Filtros</b>: tipo, local, lendários, exclusivos de versão, presentes/trocas e pós-jogo.</li>
      <li><b>Clique no card</b> para abrir a ficha: descrição, status base, fraquezas, linha evolutiva e todos os encontros do FireRed com nível e chance.</li>
      <li><b>Bolinha no card</b> marca o Pokémon como capturado — o progresso fica salvo neste navegador.</li>
      <li><b>📍 ver no mapa</b> destaca no mapa todos os pontos onde aquele Pokémon aparece.</li>
      <li><b>🔊</b> na ficha toca o grito do Pokémon.</li>
    </ul>
    <p style="color:var(--dim)">São <b>${P.length}</b> entradas: os <b>151</b> de Kanto + <b>${P.length - 151}</b> extras de Johto/Hoenn que aparecem no pós-jogo (Ilhas Sevii, Cerulean Cave, andarilhos) ou só por evento. Use o filtro <b>“Só os 151 de Kanto”</b> para ver apenas a Pokédex regional.</p>
  </div>
  <div class="sec"><h3>Ordem do jogo: quando cada área abre</h3>
    <table>
      <tr><td>Início</td><td>Pallet → Route 1 → Viridian → Route 2 → Viridian Forest → Pewter (Brock)</td></tr>
      <tr><td>1ª insígnia</td><td>Route 3 → Mt. Moon (fósseis) → Route 4 → Cerulean (Misty)</td></tr>
      <tr><td>2ª–3ª</td><td>Route 24/25 (Bill) → SS Anne (Cut) → Vermilion (Lt. Surge)</td></tr>
      <tr><td>4ª–5ª</td><td>Route 9/10 → Rock Tunnel (Flash) → Lavender → Celadon (Erika) → Game Corner/Silph Scope → Pokémon Tower → Saffron (Sabrina) → Fuchsia (Koga)</td></tr>
      <tr><td>Surf</td><td>Safari Zone → Routes 19/20 → Seafoam (Articuno) → Cinnabar (Blaine)</td></tr>
      <tr><td>Tri-Pass</td><td>Depois do Blaine, Bill te leva às ilhas 1–3 (Moltres no Mt. Ember)</td></tr>
      <tr><td>8ª insígnia</td><td>Viridian (Giovanni) → Route 22/23 → Victory Road → Indigo Plateau</td></tr>
      <tr><td>Pós-jogo</td><td>60+ Pokémon capturados + Campeão → National Dex com o Oak → Cerulean Cave abre (Mewtwo) → Ruby no Mt. Ember → Rainbow Pass → ilhas 4–7 → Sapphire no Dotted Hole → entregue ao Celio: abre troca com Hoenn e o lendário andarilho</td></tr>
    </table>
  </div>
  <div class="sec"><h3>Exclusivos de versão</h3>
    <p><b>Só no FireRed:</b> ${esc(fr)}.</p>
    <p><b>Só no LeafGreen:</b> ${esc(lg)}.</p>
    <p style="color:var(--dim)">Para completar a Pokédex no FireRed, os exclusivos do LeafGreen precisam vir por troca (cabo link / adaptador wireless ou trocas com outro jogo da Geração 3).</p>
  </div>
  <div class="sec"><h3>Trocas com NPC (9 no total)</h3>
    <table><tr><td style="color:var(--dim)">Local</td><td style="color:var(--dim)">Você entrega</td><td style="color:var(--dim)">Você recebe</td></tr>
    ${trades.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join("")}</table>
    <p style="color:var(--dim)">O Pokémon recebido vem no mesmo nível do que você entregou.</p>
  </div>
  <div class="sec"><h3>Presentes, prêmios e fósseis</h3>
    <table>${gifts.map(g => `<tr><td>${g[0]}</td><td>${g[1]}</td></tr>`).join("")}</table>
  </div>
  <div class="sec"><h3>Pedras e itens de evolução</h3>
    <table>${stones.map(s => `<tr><td>${s[0]}</td><td>${s[1]}<br><span style="color:var(--dim)">${s[2]}</span></td></tr>`).join("")}</table>
    <p style="color:var(--dim)">Eevee só vira Vaporeon, Jolteon ou Flareon no FireRed: Espeon e Umbreon exigem relógio, que o jogo não tem.</p>
  </div>
  <div class="sec"><h3>Lendários e míticos</h3>
    <table>${legends.map(l => `<tr><td>${l[0]}</td><td>${l[1]}<br><span style="color:var(--dim)">${l[2]}</span></td></tr>`).join("")}</table>
    <p style="color:var(--dim)">Salve o jogo antes de falar com um lendário. A Master Ball da Silph Co. é melhor guardada para o Mewtwo.</p>
  </div>
  <div class="sec"><h3>🐾 O lendário andarilho (pós-jogo)</h3>
    <p>Depois de virar Campeão, pegar a <b>National Dex</b> e entregar a <b>Sapphire</b> ao Celio (fim da missão das Ilhas Sevii), <b>um</b> dos cães lendários passa a andar pela grama das rotas de Kanto no <b>nível 50</b>. Qual deles depende do inicial que você escolheu:</p>
    <table>
      <tr><td>Bulbasaur</td><td>Entei (Fogo)</td></tr>
      <tr><td>Charmander</td><td>Suicune (Água)</td></tr>
      <tr><td>Squirtle</td><td>Raikou (Elétrico)</td></tr>
    </table>
    <ul>
      <li>Ele muda de rota a cada troca de área e <b>foge no primeiro turno</b>.</li>
      <li>Truque do Repel: deixe um Pokémon de <b>nível 49</b> na frente com um Max Repel ativo e corra na grama perto de uma entrada (Route 2, ao sul de Pewter, é ótima) — entrando e saindo da cidade você reposiciona o andarilho.</li>
      <li><b>Cuidado com o bug do Roar</b> nas versões ocidentais de GBA: se Raikou ou Entei usarem Roar, eles somem do save para sempre. Suicune não sabe Roar, então é seguro. A Master Ball é a opção mais garantida.</li>
      <li>Só um dos três por save — os outros dois só vêm por troca.</li>
    </ul>
  </div>
  <div class="sec"><h3>🎟️ Conteúdo de evento</h3>
    <table>
      <tr><td>Navel Rock</td><td>Lugia e Ho-Oh (nv. 70) — precisa do <b>MysticTicket</b></td></tr>
      <tr><td>Birth Island</td><td>Deoxys (nv. 30) — precisa do <b>AuroraTicket</b></td></tr>
      <tr><td>Altering Cave</td><td>Mareep, Pineco, Houndour, Teddiursa, Aipom, Shuckle, Stantler e Smeargle — só com cartões e-Reader / Mystery Gift. Num cartucho comum a caverna só tem <b>Zubat</b>.</td></tr>
      <tr><td>Mew</td><td>Não existe no FireRed: só por evento de outro jogo (ex.: Old Sea Map de Emerald) e troca.</td></tr>
    </table>
    <p style="color:var(--dim)">No GBA esses tickets vinham só de distribuições. Na versão de <b>Nintendo Switch</b>, MysticTicket e AuroraTicket entram na bolsa depois que você vira Campeão — aí Lugia, Ho-Oh e Deoxys ficam realmente capturáveis.</p>
  </div>
  <div class="sec"><h3>Dicas de captura</h3>
    <ul>
      <li><b>Status ajuda muito</b>: dormir ou paralisar aumenta a chance de captura; deixe o HP no vermelho.</li>
      <li><b>Repel + líder no nível certo</b>: com um Repel ativo e o Pokémon da frente no nível do alvo, só aparecem os que você quer.</li>
      <li><b>Safari Zone</b>: Bait deixa o Pokémon mais propenso a ficar, Rock o deixa mais fácil de capturar mas mais bravo. Chansey e Tauros fogem muito — use Bait com cuidado.</li>
      <li><b>Pesca</b>: Old Rod só pega Magikarp; Good Rod pega intermediários; Super Rod pega os fortes (Dratini, Gyarados, Shellder).</li>
      <li><b>Ovos</b>: o Day Care da Four Island aceita dois Pokémon — é assim que se consegue Pichu, Cleffa, Igglybuff, Tyrogue, Smoochum, Elekid e Magby.</li>
      <li><b>Crobat e Blissey</b> só evoluem depois de pegar a National Dex, mesmo com amizade alta.</li>
      <li><b>Lendários não voltam</b>: se você nocautear Articuno, Zapdos, Moltres ou Mewtwo, eles somem do save. Salve antes. Lugia, Ho-Oh e Deoxys reaparecem depois de vencer a Elite Four de novo.</li>
      <li><b>Unown</b>: resolva o puzzle da Tanoby Key (empurrar as pedras no Sevault Canyon) para que as 7 Tanoby Chambers passem a ter Unown — todas as 28 formas.</li>
    </ul>
  </div>
  <div class="sec"><h3>Mapa 3D e Detonado</h3>
    <p>O <b>mapa 3D</b> mostra Kanto e as Ilhas Sevii como um diorama: arraste para girar, use a roda do mouse (ou pinça) para zoom e <b>shift+arraste</b> para deslocar. Os botões no topo dão vista de cima (⬒), rotação automática (↻) e recentralizar (⤾). Clique em qualquer marcador para ver os Pokémon daquele local. Se o navegador não tiver WebGL, use o botão <b>2D</b> — os dados são os mesmos.</p>
    <p>O <b>Detonado</b> cobre a campanha inteira em 30 etapas: objetivos marcáveis, os 8 ginásios com times e níveis, os 7 confrontos do rival, a Elite Four, o Campeão e o pós-jogo das Sevii (Ruby, Sapphire, National Dex, andarilho e revanche). Escolhendo o seu inicial, os times do rival e do Campeão mudam sozinhos.</p>
  </div>
  <div class="sec"><h3>Sobre os dados</h3>
    <p>Encontros, níveis e chances vêm da <b>PokeAPI</b>, filtrados pela versão <b>FireRed</b> (incluindo presentes, trocas, prêmios do Game Corner e encontros fixos). As habilidades mostradas são as da <b>Geração 3</b> — sem habilidades escondidas, que não existiam no FireRed.</p>
    <p>Sprites animados: geração 5 (preto/branco), os mais próximos do estilo pixel art do GBA. Nomes de locais, itens e movimentos aparecem em inglês, iguais aos do jogo.</p>
    <p style="color:var(--dim)">Foram varridas <b>todas</b> as áreas de Kanto e das Ilhas Sevii com encontros da versão FireRed, incluindo as Tanoby Chambers (Unown), o Three Isle Port (Dunsparce), o Mt. Ember B3F (Magcargo), os andarilhos e as ilhas de evento.</p>
    <button class="btn" id="resetcaught">Zerar marcações de capturado</button>
  </div>`;
}

/* -------------------------------------------------------------- tabs / eventos */
function setTab(t) {
  S.tab = t;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === t));
  ["dex", "map", "walk", "guide"].forEach(v => $("#view-" + v).classList.toggle("hide", v !== t));
  if (t === "map") renderMap(); else if (map3dReady) window.Map3D.pause();
  if (t === "walk") renderWalk();
  if (t === "guide" && !$("#guide").innerHTML) {
    $("#guide").innerHTML = guideHTML();
    $("#resetcaught").onclick = () => { caught.clear(); saveCaught(); renderGrid(); };
  }
}
function init() {
  // tipos
  const types = [...new Set(P.flatMap(p => p.types))].sort((a, b) => (TP[a] || a).localeCompare(TP[b] || b));
  $("#ftype").innerHTML = `<option value="">Todos os tipos</option>` + types.map(t => `<option value="${t}">${TP[t]}</option>`).join("");
  $("#floc").innerHTML = `<option value="">Todos os locais</option>` + ["kanto", "sevii"].map(r =>
    `<optgroup label="${r === "kanto" ? "Kanto" : "Ilhas Sevii"}">` +
    LOCS.filter(l => l.region === r && l.pokemon.length).map(l => `<option value="${l.id}">${esc(l.name)} (${l.pokemon.length})</option>`).join("") + "</optgroup>").join("");
  renderChips(); renderGrid(); saveCaught(); initMapEvents();

  $("#q").addEventListener("input", e => { S.q = e.target.value.trim(); renderGrid(); });
  $("#ftype").addEventListener("change", e => { S.type = e.target.value; renderGrid(); });
  $("#floc").addEventListener("change", e => { S.loc = e.target.value; renderGrid(); });
  $("#fsort").addEventListener("change", e => { S.sort = e.target.value; renderGrid(); });
  $("#locjump").addEventListener("change", e => { S.selLoc = e.target.value; const l = locById[S.selLoc]; if (l && l.region !== S.region) { setRegion(l.region); } else { renderMap(); } });

  document.addEventListener("click", ev => {
    const t = ev.target;
    const tab = t.closest("[data-tab]"); if (tab) { setTab(tab.dataset.tab); return; }
    const reg = t.closest("[data-region]"); if (reg) { setRegion(reg.dataset.region); return; }
    const md = t.closest("[data-mode]"); if (md) { setMode(md.dataset.mode); return; }
    const stb = t.closest("[data-starter]"); if (stb) { wStarter = stb.dataset.starter; wSave(); renderWalk(); return; }
    const wf = t.closest("[data-wfilter]"); if (wf) { wFilter = wf.dataset.wfilter; renderWalk(); return; }
    const wg = t.closest("[data-wgoal]"); if (wg) { toggleGoal(wg.dataset.wgoal); return; }
    const ws = t.closest("[data-wstep]"); if (ws) { toggleStep(ws.dataset.wstep); return; }
    const wj = t.closest("[data-wjump]");
    if (wj) { const el = document.getElementById("wc-" + wj.dataset.wjump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.id === "wreset") { wDone.clear(); wSave(); renderWalk(); return; }
    const l3 = t.closest("[data-loc3d]");
    if (l3) { gotoMap(l3.dataset.loc3d, null); return; }
    const fl = t.closest("[data-flag]");
    if (fl) { const f = fl.dataset.flag; S.flags.has(f) ? S.flags.delete(f) : S.flags.add(f); renderChips(); renderGrid(); return; }
    const ct = t.closest("[data-catch]");
    if (ct) {
      ev.stopPropagation(); const id = +ct.dataset.catch;
      caught.has(id) ? caught.delete(id) : caught.add(id);
      saveCaught(); renderGrid();
      if ($("#overlay").classList.contains("on")) openDetail(id);
      return;
    }
    const mp = t.closest("[data-map]");
    if (mp) { closeDetail(); gotoMap(mp.dataset.map, mp.dataset.all ? +mp.dataset.poke : null); if (!mp.dataset.all) { S.hl = +mp.dataset.poke; renderMap(); } return; }
    const op = t.closest("[data-open]"); if (op) { openDetail(+op.dataset.open); return; }
    const ln = t.closest("[data-loc]"); if (ln) { S.selLoc = ln.dataset.loc; renderMap(); return; }
    const card = t.closest(".card"); if (card) { openDetail(+card.dataset.id); return; }
    if (t.id === "overlay") closeDetail();
  });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape") closeDetail();
    if (ev.key === "Enter") {
      const c = document.activeElement;
      if (c && c.classList && c.classList.contains("card")) openDetail(+c.dataset.id);
      if (c && c.classList && c.classList.contains("node")) { S.selLoc = c.dataset.loc; renderMap(); }
    }
    if ($("#overlay").classList.contains("on") && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      const cur = $("#modal").querySelector("[data-catch]");
      if (!cur) return;
      const id = +cur.dataset.catch, i = S.list.findIndex(x => x.id === id);
      const n = ev.key === "ArrowRight" ? S.list[i + 1] : S.list[i - 1];
      if (n) openDetail(n.id);
    }
  });
  setTab("dex");
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
