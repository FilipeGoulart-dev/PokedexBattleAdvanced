/* ==========================================================================
   Mapa 3D de Kanto / Ilhas Sevii  (Three.js r128, sem dependências extras)
   ========================================================================== */
(function () {
"use strict";
const T = window.THREE;
const GEO = () => window.__MAPGEO;

let renderer, scene, camera, raycaster, pointer, clock;
let root, water, clouds = [], markers = [], hitList = [];
const CACHE = {};  /* cena pronta por região: evita reconstruir ao alternar */
let raf = null, container = null, ro = null;
let qScale = 1, qAcc = 0, qN = 0, qCool = 0;  /* resolução adaptativa */
let region = "kanto", sel = null, hl = null, onSelect = null;
let autoRotate = true, idleTimer = 0;
const cam = { az: -0.40, pol: 0.95, rad: 96, tx: 0, tz: 5 };
const cur = { az: -0.40, pol: 0.95, rad: 96, tx: 0, tz: 5 };
const CY = { kanto: 400, sevii: 370 };
const GY = 3.4;  /* altura do topo do terreno */
const COL = { city: 0xffcb05, route: 0x78c850, cave: 0xb8a038, water: 0x6890f0, special: 0xf85888 };

const supported = () => {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl"))); }
  catch (e) { return false; }
};
const wx = x => (x - 500) / 10;
const wz = y => (y - CY[region]) / 10;
const rnd = (s) => { let t = s * 9301 + 49297; return ((t % 233280) / 233280); };

/* ---------------------------------------------------------------- materiais */
let MAT = {};
function materials() {
  MAT = {
    land: new THREE.MeshStandardMaterial({ color: 0x5b8a4a, roughness: .95, flatShading: true }),
    cliff: new THREE.MeshStandardMaterial({ color: 0xd9c48a, roughness: 1, flatShading: true }),
    rock: new THREE.MeshStandardMaterial({ color: 0x8b7a5e, roughness: 1, flatShading: true }),
    snow: new THREE.MeshStandardMaterial({ color: 0xeef6fb, roughness: .8, flatShading: true }),
    tree: new THREE.MeshStandardMaterial({ color: 0x2f5c2c, roughness: 1, flatShading: true }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x5a4130, roughness: 1 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xefe3cd, roughness: .9 }),
    wall2: new THREE.MeshStandardMaterial({ color: 0xdccbb2, roughness: .9 }),
    roofRed: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: .8, flatShading: true }),
    roofBlue: new THREE.MeshStandardMaterial({ color: 0x3b6fd4, roughness: .8, flatShading: true }),
    roofBrown: new THREE.MeshStandardMaterial({ color: 0x8e6f4e, roughness: .9, flatShading: true }),
    roofGrey: new THREE.MeshStandardMaterial({ color: 0x7d8794, roughness: .8, flatShading: true }),
    tower: new THREE.MeshStandardMaterial({ color: 0x6b5b8a, roughness: .9, flatShading: true }),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fd8e8, roughness: .3, metalness: .2 }),
    plaza: new THREE.MeshStandardMaterial({ color: 0xcfc3a8, roughness: 1 }),
    road: new THREE.MeshStandardMaterial({ color: 0xd8c290, roughness: 1 }),
    seaPath: new THREE.MeshBasicMaterial({ color: 0x8fe3ff, transparent: true, opacity: .75 }),
    tunnel: new THREE.MeshBasicMaterial({ color: 0xb39c92, transparent: true, opacity: .6 }),
    ship: new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: .7 }),
    burnt: new THREE.MeshStandardMaterial({ color: 0x6d4b41, roughness: 1, flatShading: true }),
    cloud: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .22, depthWrite: false }),
    foam: new THREE.MeshBasicMaterial({ color: 0xa9e8f5, transparent: true, opacity: .3, depthWrite: false }),
    lava: new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: 0xd63b12, emissiveIntensity: .8, roughness: .6 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x241a16, roughness: 1 }),
    sand: new THREE.MeshStandardMaterial({ color: 0xe4d3a4, roughness: 1, flatShading: true }),
    ice: new THREE.MeshStandardMaterial({ color: 0xcfeaf7, roughness: .35, metalness: .1, flatShading: true }),
    fence: new THREE.MeshStandardMaterial({ color: 0xb99a6b, roughness: 1 }),
    stone: new THREE.MeshStandardMaterial({ color: 0xa89a86, roughness: 1, flatShading: true }),
    metal: new THREE.MeshStandardMaterial({ color: 0x9aa6b2, roughness: .5, metalness: .4 })
  };
}

/* ---------------------------------------------------------------- céu e mar */
function sky() {
  const g = new THREE.SphereGeometry(320, 24, 16);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color(0x1d4f7a) }, bot: { value: new THREE.Color(0xa9d8e8) } },
    vertexShader: "varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 bot; varying float h; void main(){ float t=clamp(h*1.25+0.28,0.0,1.0); gl_FragColor=vec4(mix(bot,top,pow(t,0.8)),1.0); }"
  });
  scene.add(new THREE.Mesh(g, m));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
  sun.position.set(-120, 110, -150); scene.add(sun);
}
function sea() {
  const g = new THREE.PlaneGeometry(700, 700, 84, 84); g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, deep: { value: new THREE.Color(0x0e3550) }, shal: { value: new THREE.Color(0x2e86ab) } },
    vertexShader: `uniform float t; varying float w; varying vec2 vp;
      void main(){ vec3 p=position;
        float a=sin(p.x*0.20+t*1.1)*0.22 + sin(p.z*0.27-t*0.9)*0.18 + sin((p.x+p.z)*0.11+t*0.5)*0.14;
        p.y+=a; w=a; vp=p.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
    fragmentShader: `uniform vec3 deep; uniform vec3 shal; uniform float t; varying float w; varying vec2 vp;
      void main(){ float f=smoothstep(-0.35,0.45,w);
        float rip=sin(vp.x*0.9+t*1.1)*0.5+sin(vp.y*1.0-t*0.8)*0.5;
        vec3 c=mix(deep,shal,f*0.8+0.16);
        c+=vec3(0.02,0.035,0.045)*smoothstep(0.3,1.0,rip);
        gl_FragColor=vec4(c,1.0); }`
  });
  water = new THREE.Mesh(g, m); water.position.y = 0.3; scene.add(water);
}
function makeClouds() {
  clouds = [];
  for (let i = 0; i < 7; i++) {
    const grp = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(2 + rnd(i * 7 + j) * 2, 8, 6), MAT.cloud);
      s.position.set(j * 3.4 - 5, rnd(i + j) * 1.2, rnd(i * 3 + j) * 3);
      s.scale.y = .5; grp.add(s);
    }
    grp.position.set(-140 + rnd(i) * 280, 46 + rnd(i * 5) * 16, -130 + rnd(i * 11) * 260);
    grp.userData.sp = .35 + rnd(i * 13) * .5;
    scene.add(grp); clouds.push(grp);
  }
}

/* ---------------------------------------------------------------- terreno */
function shapeFromPath(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const s = new THREE.Shape();
  s.moveTo(wx(n[0]), -wz(n[1]));
  for (let i = 2; i + 5 < n.length; i += 6)
    s.bezierCurveTo(wx(n[i]), -wz(n[i + 1]), wx(n[i + 2]), -wz(n[i + 3]), wx(n[i + 4]), -wz(n[i + 5]));
  s.closePath(); return s;
}
function extrude(shape, depth, bevel) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 1.5, bevelSegments: 1, curveSegments: 14 });
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, [MAT.land, MAT.cliff]);
  return m;
}
function ellipseShape(cx, cy, rx, ry) {
  const s = new THREE.Shape();
  s.absellipse(wx(cx), -wz(cy), rx / 10, ry / 10, 0, Math.PI * 2, false, 0);
  return s;
}
function terrain(locs) {
  const G = GEO();
  if (region === "kanto") {
    root.add(extrude(shapeFromPath(G.LAND.kanto), 3.4, .9));
    G.KANTO_ISLES.forEach(i => { const m = extrude(ellipseShape(i.cx, i.cy, i.rx, i.ry), 3.0, .8); root.add(m); });
  } else {
    G.SEVII_BLOBS.forEach(b => {
      const m = extrude(ellipseShape(b.cx, b.cy, b.rx, b.ry), b.ev ? 2.4 : 3.2, .8);
      root.add(m);
    });
  }
}

/* ---------------------------------------------------------------- decoração */
function mountain(x, y, h, r, snow) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6, 1), MAT.rock);
  m.position.y = h / 2; g.add(m);
  if (snow) { const s = new THREE.Mesh(new THREE.ConeGeometry(r * .42, h * .34, 6, 1), MAT.snow); s.position.y = h * .84; g.add(s); }
  g.position.set(wx(x), GY, wz(y)); root.add(g);
}
function forest(x, y, n, spread, seed) {
  const coneG = new THREE.ConeGeometry(.85, 2.6, 6);
  const trunkG = new THREE.CylinderGeometry(.15, .18, .75, 5);
  const cones = new THREE.InstancedMesh(coneG, MAT.tree, n);
  const trunks = new THREE.InstancedMesh(trunkG, MAT.trunk, n);
  const d = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const a = rnd(seed + i) * Math.PI * 2, r = Math.sqrt(rnd(seed + i * 3)) * spread;
    const px = wx(x) + Math.cos(a) * r, pz = wz(y) + Math.sin(a) * r;
    const s = .75 + rnd(seed + i * 7) * .6;
    d.position.set(px, GY + .75 * s + 1.3 * s, pz); d.scale.set(s, s, s); d.rotation.y = rnd(i) * 3; d.updateMatrix();
    cones.setMatrixAt(i, d.matrix);
    d.position.set(px, GY + .37 * s, pz); d.updateMatrix(); trunks.setMatrixAt(i, d.matrix);
  }
  root.add(cones); root.add(trunks);
}
function house(x, z, w, h, d, roof, rot) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), Math.random() > .5 ? MAT.wall : MAT.wall2);
  b.position.y = h / 2; g.add(b);
  const r = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, h * .55, 4), roof);
  r.position.y = h + h * .27; r.rotation.y = Math.PI / 4; g.add(r);
  g.position.set(x, GY, z); g.rotation.y = rot || 0; root.add(g);
  return g;
}
function city(l, i) {
  const x = wx(l.x), z = wz(l.y);
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.3, .2, 22), MAT.plaza);
  plaza.position.set(x, GY + .06, z); root.add(plaza);
  const spots = [[-2.5, -2.1], [2.5, -2.2], [-2.6, 2.1], [2.6, 2.0], [0, -3.1]];
  spots.forEach((s, k) => {
    const roof = k === 0 ? MAT.roofRed : k === 1 ? MAT.roofBlue : MAT.roofBrown;
    house(x + s[0], z + s[1], 1.55 + rnd(i + k) * .45, 1.3 + rnd(i * 3 + k) * .7, 1.55, roof, rnd(i + k * 5) * .6 - .3);
  });
  // ginásio: prédio maior com domo
  const gym = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.0, 2.4), MAT.wall);
  gym.position.set(x, GY + .75, z + .2); root.add(gym);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.35, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: COL[l.kind] || 0xffcb05, roughness: .6, flatShading: true }));
  dome.position.set(x, GY + 1.5, z + .2); root.add(dome);
  // marcos por cidade
  const tall = (w, h, d, mat, dx, dz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x + dx, GY + h / 2, z + dz); root.add(m); return m; };
  if (l.id === "saffron-city") { const t = tall(1.7, 7.5, 1.7, MAT.glass, 3.2, -2.6); const a = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2), MAT.roofGrey); a.position.set(x + 3.2, GY + 8.5, z - 2.6); root.add(a); }
  if (l.id === "celadon-city") tall(3.6, 2.6, 2.2, MAT.roofBlue, -3.4, 2.4);
  if (l.id === "lavender-town") { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 6, 10), MAT.tower); t.position.set(x + 3.4, GY + 3, z - 2.2); root.add(t); const c = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.2, 10), MAT.roofGrey); c.position.set(x + 3.4, GY + 6.6, z - 2.2); root.add(c); }
  if (l.id === "cinnabar-island") tall(2.8, 2.1, 2.2, MAT.burnt, -3.2, -2.2);
  if (l.id === "indigo-plateau") { const s = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 1.7, 18), MAT.wall); s.position.set(x, GY + .85, z - 3); root.add(s); const r = new THREE.Mesh(new THREE.TorusGeometry(2.5, .28, 8, 20), MAT.roofRed); r.rotation.x = Math.PI / 2; r.position.set(x, GY + 1.8, z - 3); root.add(r); }
  if (l.id === "pallet-town") tall(2.6, 1.3, 1.9, MAT.roofGrey, 3.1, 1.9);
  if (l.id === "vermilion-city") { const hull = new THREE.Mesh(new THREE.BoxGeometry(4.6, .9, 1.7), MAT.ship); hull.position.set(x + 5.2, 1.2, z + 3.6); root.add(hull); const cab = new THREE.Mesh(new THREE.BoxGeometry(2, .8, 1.2), MAT.wall); cab.position.set(x + 5.2, 2.05, z + 3.6); root.add(cab); const fun = new THREE.Mesh(new THREE.CylinderGeometry(.28, .32, 1.1, 8), MAT.roofRed); fun.position.set(x + 4.8, 2.9, z + 3.6); root.add(fun); }
}
function roads(locs) {
  const G = GEO(), byId = {}; locs.forEach(l => byId[l.id] = l);
  const mk = (pairs, kind) => {
    (pairs || []).forEach(([a, b]) => {
      const A = byId[a], B = byId[b]; if (!A || !B) return;
      const y = kind === "land" ? GY + .12 : kind === "sea" ? .62 : GY + .14;
      const p1 = new THREE.Vector3(wx(A.x), y, wz(A.y)), p2 = new THREE.Vector3(wx(B.x), y, wz(B.y));
      if (kind === "land") {
        const mid = p1.clone().add(p2).multiplyScalar(.5); mid.y = y + .04;
        const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
        const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, .42, 6, false), MAT.road);
        root.add(m);
      } else {
        const n = Math.max(4, Math.round(p1.distanceTo(p2) / 1.6));
        const g = new THREE.BoxGeometry(.5, .06, .5);
        const inst = new THREE.InstancedMesh(g, kind === "sea" ? MAT.seaPath : MAT.tunnel, n);
        const d = new THREE.Object3D();
        for (let i = 0; i < n; i++) { const t = (i + .5) / n; d.position.lerpVectors(p1, p2, t); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }
        root.add(inst);
      }
    });
  };
  if (region === "kanto") { mk(G.ROADS.kanto, "land"); mk(G.ROADS.kantoWater, "sea"); mk(G.ROADS.kantoTunnel, "tunnel"); }
  else { mk(G.ROADS.sevii, "land"); mk(G.ROADS.seviiWater, "sea"); mk(G.ROADS.ferry, "sea"); }
}


function shoreline() {
  const G = GEO();
  const add = (cx, cy, rx, ry) => {
    const g = new THREE.ShapeGeometry(ellipseShape(cx, cy, rx * 1.14, ry * 1.16), 20);
    g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, MAT.foam); m.position.y = .5; root.add(m);
  };
  if (region === "kanto") G.KANTO_ISLES.forEach(i => add(i.cx, i.cy, i.rx, i.ry));
  else G.SEVII_BLOBS.forEach(b => add(b.cx, b.cy, b.rx, b.ry));
}
function hills() {
  const spots = region === "kanto"
    ? [[330, 300, 5, 1.5], [640, 320, 6, 1.8], [540, 540, 5, 1.4], [760, 430, 5, 1.6], [320, 470, 4, 1.1]]
    : [[470, 280, 4, 1.2], [690, 400, 4.5, 1.3], [250, 400, 4, 1.1], [860, 600, 5, 1.5]];
  spots.forEach(([x, y, r, h], i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.land);
    m.scale.set(1, h / r, .8); m.position.set(wx(x), GY - .25, wz(y)); root.add(m);
  });
  const patches = region === "kanto"
    ? [[250, 250, 6], [580, 530, 6], [350, 460, 5], [720, 130, 5], [450, 610, 5]]
    : [[820, 380, 6], [560, 630, 4], [240, 430, 5], [690, 570, 4]];
  patches.forEach(([x, y, r]) => {
    const g = new THREE.CircleGeometry(r, 18); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x4c7a3f, roughness: 1 }));
    m.position.set(wx(x), GY + .04, wz(y)); root.add(m);
  });
}
function caveMouth(l) {
  const x = wx(l.x), z = wz(l.y);
  const hill = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2), MAT.rock);
  hill.position.set(x, GY - .1, z); hill.scale.set(1, .8, 1); root.add(hill);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(.85, 12, 0, Math.PI), MAT.dark);
  mouth.position.set(x, GY + .05, z + 1.85); root.add(mouth);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(.88, .13, 6, 14, Math.PI), MAT.stone);
  lip.position.set(x, GY + .05, z + 1.85); root.add(lip);
}
function volcano(x, y) {
  const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(4.4, 7.2, 9, 1, true), MAT.burnt);
  cone.position.y = 3.6; g.add(cone);
  const crater = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, .6, 9), MAT.lava);
  crater.position.y = 7.0; g.add(crater);
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(.9 + i * .35, 8, 6), MAT.cloud);
    s.position.set(Math.sin(i) * .8, 8 + i * 1.5, Math.cos(i) * .6); g.add(s);
  }
  g.position.set(wx(x), GY - .3, wz(y)); root.add(g);
}
function landmarks(l) {
  const x = wx(l.x), z = wz(l.y);
  const box = (w, h, d, mat, dx, dz, ry) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x + dx, GY + h / 2, z + dz); if (ry) m.rotation.y = ry; root.add(m); return m; };
  const cyl = (rt, rb, h, mat, dx, dz, seg) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 12), mat); m.position.set(x + dx, GY + h / 2, z + dz); root.add(m); return m; };
  switch (l.id) {
    case "power-plant":
      box(3.4, 1.9, 2.4, MAT.metal, 0, 0);
      cyl(.42, .55, 3.6, MAT.stone, -1.1, -1.6); cyl(.42, .55, 3.6, MAT.stone, 1.1, -1.6);
      break;
    case "safari-zone": {
      box(4.6, 1.3, 2.2, MAT.roofBrown, 0, 2.6);
      const r = 4.6, n = 22;
      const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .9, .16), MAT.fence, n);
      const d = new THREE.Object3D();
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; d.position.set(x + Math.cos(a) * r, GY + .45, z + Math.sin(a) * r * .8); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }
      root.add(inst); break; }
    case "trainer-tower": {
      cyl(1.0, 1.5, 9.5, MAT.wall, 0, 0, 10);
      for (let i = 0; i < 4; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15 - i * .04, .12, 6, 14), MAT.roofRed); ring.rotation.x = Math.PI / 2; ring.position.set(x, GY + 2.4 + i * 2.1, z); root.add(ring); }
      const top = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.6, 10), MAT.roofRed); top.position.set(x, GY + 10.3, z); root.add(top); break; }
    case "tanoby-ruins": case "ruin-valley": case "dotted-hole": {
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; cyl(.34, .4, 1.4 + (i % 3) * .8, MAT.stone, Math.cos(a) * 2.6, Math.sin(a) * 2.2, 7); }
      break; }
    case "icefall-cave":
      caveMouth(l);
      for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.5, 2 + i * .5, 5), MAT.ice); s.position.set(x - 2 + i * 1.3, GY + 1 + i * .25, z - 2.2); root.add(s); }
      break;
    case "seafoam-islands":
      caveMouth(l);
      for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.6, 1.8 + i * .4, 5), MAT.ice); s.position.set(x - 1.6 + i * 1.6, GY + .9, z - 1.8); root.add(s); }
      break;
    case "mt-ember": volcano(l.x, l.y); break;
    case "pokemon-mansion":
      box(3.6, 2.4, 2.6, MAT.burnt, 0, 0);
      box(1.2, 1.1, 1.2, MAT.dark, -1.0, -.6);
      cyl(.3, .35, 1.6, MAT.stone, 1.3, 1.0);
      break;
    case "pokemon-tower": break;
    case "victory-road": case "rock-tunnel": case "mt-moon": case "digletts-cave": case "cerulean-cave":
    case "lost-cave": case "altering-cave": case "tanoby-key":
      caveMouth(l); break;
    case "ss-anne": {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.1, 2.0), MAT.ship); hull.position.set(x, 1.25, z); root.add(hull);
      const bow = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), MAT.ship); bow.rotation.z = -Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.position.set(x + 3.3, 1.25, z); root.add(bow);
      box(2.4, .9, 1.4, MAT.wall, -.4, 0).position.y = 2.25;
      cyl(.3, .36, 1.3, MAT.roofRed, -.9, 0).position.y = 3.3;
      break; }
    case "route-17": case "route-16": case "route-18": {
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.1, .3, 7.5), MAT.road);
      bridge.position.set(x, GY + .5, z); root.add(bridge);
      for (let i = -1; i <= 1; i++) { const pil = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.2, .5), MAT.stone); pil.position.set(x, GY - .1, z + i * 3); root.add(pil); }
      break; }
    case "indigo-plateau": break;
    default: break;
  }
}

/* ---------------------------------------------------------------- marcadores */
const LBL_OFF = {
  "cerulean-cave": [-2.2, 1.6], "route-24": [1.4, 1.0], "route-25": [1.6, .6],
  "rock-tunnel": [-2.6, .8], "pokemon-tower": [2.8, -.4], "lavender-town": [1.2, -1.0],
  "pokemon-mansion": [-2.4, 1.4], "cinnabar-island": [1.6, -.8],
  "digletts-cave": [2.6, -.6], "viridian-forest": [-2.4, .8], "route-16": [-1.2, -1.2],
  "seafoam-islands": [-1.4, 1.4], "route-20": [2.4, -.6], "route-19": [1.6, .4],
  "mt-ember": [0, 2.4], "icefall-cave": [-1.6, 1.6], "four-island": [1.4, -.8],
  "cape-brink": [1.8, 1.0], "resort-gorgeous": [-1.6, 1.2], "water-labyrinth": [-1.4, -1.0],
  "trainer-tower": [2.6, 2.0], "kindle-road": [2.4, -.6], "tanoby-ruins": [2.4, .6],
  "sevault-canyon": [-2.4, -.6], "canyon-entrance": [2.2, -.8], "power-plant": [1.6, 1.2],
  "route-10": [-1.8, -.8], "safari-zone": [-2.2, .8], "fuchsia-city": [1.6, -.8],
  "route-17": [0, -1.2], "route-12": [1.8, .6], "ss-anne": [2.2, -.8],
  "vermilion-city": [-1.6, .8], "memorial-pillar": [-2.0, 1.0], "five-isle-meadow": [2.0, -.8],
  "altering-cave": [2.2, .8], "outcast-island": [-2.0, -.8], "green-path": [1.8, 1.0],
  "water-path": [-2.0, 1.0], "pattern-bush": [1.6, -1.0], "ruin-valley": [-2.2, .8],
  "dotted-hole": [2.2, -.8], "navel-rock": [-1.6, 1.0], "birth-island": [1.6, 1.0],
  "bond-bridge": [-2.0, 1.2], "berry-forest": [2.2, -.6], "three-island": [-1.6, -.8],
  "five-isle-meadow": [2.4, 1.2], "memorial-pillar": [-1.2, -1.4], "five-island": [-1.8, .6],
  "outcast-island": [-2.4, -1.2], "altering-cave": [1.8, 1.2], "six-island": [-2.2, .8],
  "water-path": [1.6, 1.4], "ruin-valley": [2.2, -.6], "seven-island": [-1.8, 1.0],
  "canyon-entrance": [2.4, .4], "sevault-canyon": [1.8, -.8], "tanoby-ruins": [2.6, -.6],
  "one-island": [-1.6, .8], "two-island": [1.6, -.8], "kindle-road": [-1.8, -1.0],
  "lost-cave": [1.8, -.8], "green-path": [-1.8, -.8], "dotted-hole": [1.6, -1.0],
  "roaming-kanto": [0, 1.2], "victory-road": [-2.0, .8], "indigo-plateau": [-1.6, 1.4],
  "route-23": [-1.8, -.8], "mt-moon": [-1.4, 1.4], "route-3": [1.6, -.6]
};
const LBL_K = 0.00040;
let lblFactor = 1;
function labelSprite(text, color) {
  const pad = 13, fs = 40;
  const c = document.createElement("canvas"), ctx = c.getContext("2d");
  const font = "600 " + fs + "px Segoe UI, Roboto, Arial, sans-serif";
  ctx.font = font;
  const tw = Math.ceil(ctx.measureText(text).width);
  const w = tw + pad * 2, h = fs + pad * 2;
  c.width = w; c.height = h;
  ctx.font = font; ctx.textBaseline = "middle"; ctx.textAlign = "center";
  const r = h / 2;
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.lineTo(w - r, 0); ctx.arcTo(w, 0, w, r, r);
  ctx.lineTo(w, h - r); ctx.arcTo(w, h, w - r, h, r);
  ctx.lineTo(r, h); ctx.arcTo(0, h, 0, h - r, r);
  ctx.lineTo(0, r); ctx.arcTo(0, 0, r, 0, r); ctx.closePath();
  ctx.fillStyle = "rgba(9,16,22,.72)"; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = color || "#f6ece6"; ctx.fillText(text, w / 2, h / 2 + 1);
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, sizeAttenuation: false }));
  sp.userData.ar = { w: w, h: h };
  sp.scale.set(w * LBL_K * lblFactor, h * LBL_K * lblFactor, 1);
  return sp;
}
function rescaleLabels() {
  markers.forEach(g => {
    const l = g.userData.lab, a = l.userData.ar;
    l.scale.set(a.w * LBL_K * lblFactor, a.h * LBL_K * lblFactor, 1);
  });
}
function marker(l) {
  const g = new THREE.Group();
  const col = COL[l.kind] || 0xcccccc;
  const isWater = l.kind === "water";
  const baseY = isWater ? .7 : GY + .08;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.1, 6),
    new THREE.MeshBasicMaterial({ color: 0xf6ece6, transparent: true, opacity: .55 }));
  pole.position.y = baseY + 1.05; g.add(pole);
  let headG;
  if (l.kind === "city") headG = new THREE.BoxGeometry(.62, .62, .62);
  else if (l.kind === "cave") headG = new THREE.ConeGeometry(.42, .72, 5);
  else if (l.kind === "special") headG = new THREE.OctahedronGeometry(.45);
  else headG = new THREE.SphereGeometry(.36, 10, 8);
  const head = new THREE.Mesh(headG, new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col).multiplyScalar(.35), roughness: .5, flatShading: true }));
  head.position.y = baseY + 2.4; g.add(head);
  const lab = labelSprite(l.name);
  const off = LBL_OFF[l.id] || [0, 0];
  lab.position.set(off[0], baseY + 3.6 + off[1], 0); g.add(lab);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.95, .09, 6, 22),
    new THREE.MeshBasicMaterial({ color: 0xffcb05, transparent: true, opacity: 0 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = baseY + .08; g.add(ring);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(1.9, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = baseY + 2.0; hit.userData.loc = l.id; g.add(hit);
  g.position.set(wx(l.x), 0, wz(l.y));
  g.userData = { id: l.id, head, lab, ring, baseY, phase: Math.random() * 6.28, col };
  root.add(g); markers.push(g); hitList.push(hit);
}

/* ---------------------------------------------------------------- construção */
function disposeTree(o) {
  o.traverse(n => {
    if (n.geometry) n.geometry.dispose();
    if (n.material) { const ms = Array.isArray(n.material) ? n.material : [n.material]; ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }
  });
}
function build(locs) {
  Object.keys(CACHE).forEach(k => { CACHE[k].root.visible = false; });
  if (CACHE[region]) {
    const c = CACHE[region];
    root = c.root; markers = c.markers; hitList = c.hitList;
    root.visible = true;
    applyState();
    lblFactor = Math.max(.85, Math.min(2.2, 700 / (container ? container.clientHeight || 600 : 600)));
    rescaleLabels();
    return;
  }
  markers = []; hitList = [];
  root = new THREE.Group(); scene.add(root);
  materials();
  terrain(locs);
  hills();
  shoreline();
  roads(locs);
  if (region === "kanto") {
    mountain(452, 128, 7.4, 4.4); mountain(478, 142, 5.0, 3.0);
    mountain(884, 240, 6.0, 3.6); mountain(92, 132, 6.6, 3.8);
    mountain(352, 712, 3.6, 2.6, true); mountain(212, 696, 3.0, 2.2);
    mountain(148, 176, 4.2, 2.6); mountain(700, 96, 4.6, 2.8);
    forest(237, 246, 30, 4.0, 11); forest(340, 455, 18, 3.0, 31);
    forest(585, 545, 22, 3.6, 57); forest(735, 62, 14, 2.4, 71);
    forest(560, 630, 12, 2.2, 91);
  } else {
    mountain(430, 216, 5.0, 3.0); mountain(345, 74, 5.6, 3.2, true);
    mountain(916, 618, 5.0, 3.0); mountain(660, 508, 4.0, 2.4);
    forest(822, 380, 24, 3.2, 13); forest(560, 632, 18, 2.6, 37);
    forest(238, 432, 16, 2.8, 61); forest(690, 570, 14, 2.6, 83);
  }
  locs.forEach((l, i) => {
    if (l.kind === "city") city(l, i * 17 + 3);
    landmarks(l);
    marker(l);
  });
  CACHE[region] = { root: root, markers: markers, hitList: hitList };
  applyState();
  lblFactor = Math.max(.85, Math.min(2.2, 700 / (container ? container.clientHeight || 600 : 600)));
  rescaleLabels();
}
function applyState() {
  markers.forEach(g => {
    const on = !hl || hl.has(g.userData.id);
    const isSel = sel === g.userData.id, isHl = hl && hl.has(g.userData.id);
    g.userData.head.material.opacity = on ? 1 : .25;
    g.userData.head.material.transparent = !on;
    g.userData.lab.material.opacity = on ? 1 : .18;
    g.userData.ring.material.opacity = (isSel || isHl) ? .95 : 0;
    g.userData.ring.material.color.set(isHl ? 0xffcb05 : 0xff6b35);
    g.userData.active = isSel || isHl;
  });
}

/* ---------------------------------------------------------------- câmera */
function updateCamera(dt) {
  const k = Math.min(1, dt * 7);
  cur.az += (cam.az - cur.az) * k; cur.pol += (cam.pol - cur.pol) * k;
  cur.rad += (cam.rad - cur.rad) * k; cur.tx += (cam.tx - cur.tx) * k; cur.tz += (cam.tz - cur.tz) * k;
  const sp = Math.sin(cur.pol), cp = Math.cos(cur.pol);
  camera.position.set(cur.tx + cur.rad * sp * Math.sin(cur.az), cur.rad * cp, cur.tz + cur.rad * sp * Math.cos(cur.az));
  camera.lookAt(cur.tx, 2.5, cur.tz);
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  const raw = clock.getDelta(), dt = Math.min(.05, raw), t = clock.elapsedTime;
  /* qualidade adaptativa: mantém a cena fluida em GPUs fracas / renderização por software */
  qAcc += raw; qN++;
  if (qAcc >= 1.2) {
    const avg = qAcc / qN; qAcc = 0; qN = 0;
    if (qCool > 0) qCool--;
    else if (avg > .06 && qScale > .8) { qScale = Math.max(.8, qScale - .1); renderer.setPixelRatio(qScale); qCool = 2; }
    else if (avg < .018 && qScale < Math.min(window.devicePixelRatio || 1, 1.6)) { qScale = Math.min(1.6, qScale + .15); renderer.setPixelRatio(qScale); qCool = 4; }
  }
  if (water) water.material.uniforms.t.value = t;
  clouds.forEach(c => { c.position.x += c.userData.sp * dt; if (c.position.x > 150) c.position.x = -150; });
  if (autoRotate && idleTimer > 4) cam.az += dt * .045;
  idleTimer += dt;
  if (root && !root.visible) { updateCamera(dt); renderer.render(scene, camera); return; }
  markers.forEach(g => {
    const u = g.userData;
    u.head.position.y = u.baseY + 2.4 + Math.sin(t * 1.6 + u.phase) * .14;
    u.head.rotation.y += dt * .6;
    if (u.active) { const s = 1 + Math.sin(t * 3) * .18; u.ring.scale.set(s, s, s); u.ring.material.opacity = .55 + Math.sin(t * 3) * .35; }
  });
  updateCamera(dt);
  renderer.render(scene, camera);
}

/* ---------------------------------------------------------------- interação */
function events() {
  const el = renderer.domElement;
  let drag = null, moved = 0;
  el.style.touchAction = "none"; el.style.cursor = "grab";
  el.addEventListener("pointerdown", e => {
    drag = { x: e.clientX, y: e.clientY, pan: e.shiftKey || e.button === 2 }; moved = 0; idleTimer = 0;
    el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing";
  });
  el.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; idleTimer = 0;
    if (drag.pan) {
      const s = cur.rad * .0016;
      cam.tx -= (Math.cos(cur.az) * dx - Math.sin(cur.az) * dy) * s;
      cam.tz -= (-Math.sin(cur.az) * dx - Math.cos(cur.az) * dy) * s;
    } else {
      cam.az -= dx * .006; cam.pol = Math.max(.16, Math.min(1.42, cam.pol - dy * .005));
    }
  });
  const up = e => {
    if (drag && moved < 6) pick(e);
    drag = null; el.style.cursor = "grab";
  };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", () => { drag = null; el.style.cursor = "grab"; });
  el.addEventListener("contextmenu", e => e.preventDefault());
  el.addEventListener("wheel", e => { e.preventDefault(); idleTimer = 0; zoom(e.deltaY > 0 ? 1.12 : .89); }, { passive: false });
  let pinch = null;
  el.addEventListener("touchstart", e => { if (e.touches.length === 2) pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); }, { passive: true });
  el.addEventListener("touchmove", e => {
    if (e.touches.length === 2 && pinch) {
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      zoom(pinch / d); pinch = d; drag = null;
    }
  }, { passive: true });
  el.addEventListener("touchend", () => { pinch = null; });
}
function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(hitList, false);
  if (hits.length && onSelect) onSelect(hits[0].object.userData.loc);
}
function zoom(f) { cam.rad = Math.max(26, Math.min(190, cam.rad * f)); }

/* ---------------------------------------------------------------- API */
window.Map3D = {
  supported,
  mount(el, cb) {
    if (!T || !supported()) return false;
    container = el; onSelect = cb;
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    qScale = Math.min(window.devicePixelRatio || 1, 1.6);
    try {
      const gl = renderer.getContext(), dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const rn = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
      if (/swiftshader|llvmpipe|software|basic render/i.test(rn)) qScale = .85;
    } catch (e) {}
    renderer.setPixelRatio(qScale);
    renderer.setSize(el.clientWidth || 800, el.clientHeight || 600, false);
    renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
    el.innerHTML = ""; el.appendChild(renderer.domElement);
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x9fc9dd, 150, 330);
    camera = new THREE.PerspectiveCamera(48, (el.clientWidth || 800) / (el.clientHeight || 600), .5, 800);
    raycaster = new THREE.Raycaster(); pointer = new THREE.Vector2(); clock = new THREE.Clock();
    scene.add(new THREE.HemisphereLight(0xcfe9ff, 0x4a6b3c, .85));
    const sun = new THREE.DirectionalLight(0xfff2d0, 1.05); sun.position.set(-60, 90, -40); scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9fc4ff, .35); fill.position.set(70, 40, 60); scene.add(fill);
    sky(); sea(); makeClouds();
    events();
    ro = new ResizeObserver(() => this.resize()); ro.observe(el);
    if (!raf) frame();
    return true;
  },
  setRegion(r, locs) {
    region = r; cam.tx = 0; cam.tz = 0;
    cam.rad = r === "kanto" ? 96 : 114; cam.pol = .95; cam.az = -.40; cam.tz = 5;
    if (scene) build(locs);
  },
  setSelection(id) { sel = id; applyState(); },
  setHighlight(ids) { hl = ids ? new Set(ids) : null; applyState(); },
  focus(id, locs) {
    const l = (locs || []).find(x => x.id === id); if (!l) return;
    cam.tx = wx(l.x); cam.tz = wz(l.y); cam.rad = Math.min(cam.rad, 46); cam.pol = .82; idleTimer = 0;
  },
  zoom, reset() { cam.tx = 0; cam.tz = 5; cam.rad = region === "kanto" ? 96 : 114; cam.pol = .95; cam.az = -.40; idleTimer = 0; },
  topView() { cam.pol = .22; cam.rad = region === "kanto" ? 104 : 118; cam.tx = 0; cam.tz = 0; idleTimer = 0; },
  rotate(on) { autoRotate = on; idleTimer = on ? 5 : 0; },
  isRotating() { return autoRotate; },
  resize() {
    if (!renderer || !container) return;
    const w = container.clientWidth || 800, h = container.clientHeight || 600;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    lblFactor = Math.max(.85, Math.min(2.2, 700 / h)); rescaleLabels();
  },
  pause() { if (raf) { cancelAnimationFrame(raf); raf = null; } },
  resume() { if (!raf && renderer) { clock.getDelta(); frame(); } },
  unmount() {
    this.pause(); if (ro) ro.disconnect();
    Object.keys(CACHE).forEach(k => disposeTree(CACHE[k].root));
    Object.keys(CACHE).forEach(k => delete CACHE[k]);
    if (renderer) { renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
    renderer = null; scene = null; root = null; markers = []; hitList = [];
  }
};
})();
