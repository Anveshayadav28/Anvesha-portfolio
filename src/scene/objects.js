// Everything on the desk, modelled in code. One unit is about ten centimetres.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const C = { cream: "#eadfc8", green: "#1f5a49", deep: "#12352c", wood: "#7a4a2a", brass: "#c59a4a", black: "#161a19", tea: "#94530f", steel: "#b9bfbc" };

const mats = {};
export const mat = (color, rough = 0.6, metal = 0) => (mats[`${color}${rough}${metal}`] ??= new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
const mesh = (geo, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
};
const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const cyl = (a, b, h, s = 40) => new THREE.CylinderGeometry(a, b, h, s);
const lathe = (pts, s = 56) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), s);
// same, but the profile is rounded off into a curve
const turned = (pts, s = 72) => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), s);
const tube = (pts, r, s = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), s, r, 12);
const group = (...kids) => { const g = new THREE.Group(); g.add(...kids); return g; };
export const paint = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const wood = (base, dark, w = 1024, h = 512) => paint(w, h, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = Math.random() * h, a = Math.random() * 6;
    g.strokeStyle = dark; g.globalAlpha = 0.04 + Math.random() * 0.13; g.lineWidth = 0.6 + Math.random() * 2.4;
    g.beginPath();
    for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + a) * 7 + Math.sin(x * 0.019 + a * 2) * 2);
    g.stroke();
  }
});

export function room() {
  const g = new THREE.Group();
  const top = wood("#7d4c2b", "#2c1508", 2048, 512);
  const deskMat = new THREE.MeshStandardMaterial({ map: top, roughness: 0.42 });
  g.add(mesh(box(44, 0.5, 6.4, 0.1), deskMat, 0, -0.25, 0.4));
  g.add(mesh(box(43, 5, 0.3), mat("#3b2113", 0.8), 0, -3, 3));
  // a wall in two coats of green oil paint, the way old labs and hostels have it
  const wall = paint(2048, 1024, (c, w, h) => {
    c.fillStyle = "#2b6b57"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#153f34"; c.fillRect(0, h * 0.72, w, h * 0.28);
    c.fillStyle = "#e0d2b4"; c.fillRect(0, h * 0.715, w, 5);
    for (let i = 0; i < 2600; i++) { c.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.012)" : "rgba(0,0,0,.02)"; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 20 + Math.random() * 60, 4 + Math.random() * 10, 0, 0, 7); c.fill(); }
  });
  const back = mesh(new THREE.PlaneGeometry(52, 16), new THREE.MeshStandardMaterial({ map: wall, roughness: 0.55 }), 0, 6.2, -2.9);
  back.castShadow = false;
  g.add(back);
  return g;
}

// the name, painted straight on the wall so the lamp lights it
export function wallName(lines) {
  const t = paint(2048, 1130, (c, w) => {
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.font = '520px "Yatra One"';
    const k = Math.min(1, (w * 0.95) / Math.max(...lines.map((l) => c.measureText(l).width)));
    c.font = `${520 * k}px "Yatra One"`;
    lines.forEach((l, i) => {
      const y = 445 + i * 500;
      c.fillStyle = "#0e2b23"; c.fillText(l, w / 2 + 11, y + 11); // sign painter's drop shade
      c.fillStyle = "#f1e6cd"; c.fillText(l, w / 2, y);
    });
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 4.08), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6 }));
  m.position.set(-0.95, 4.85, -2.88);
  m.receiveShadow = true;
  return m;
}

export function lamp() {
  const g = new THREE.Group(), m = mat(C.green, 0.35, 0.2), b = mat(C.brass, 0.3, 0.9);
  g.add(mesh(lathe([[0, 0], [0.85, 0], [0.85, 0.1], [0.7, 0.2], [0.12, 0.26], [0, 0.26]]), m));
  g.add(mesh(tube([[0, 0.2, 0], [0.3, 1.5, -0.1], [0.35, 2.9, -0.1], [-0.1, 3.75, 0.1], [-0.75, 3.85, 0.3]], 0.06), b));
  const head = group(
    mesh(lathe([[0.16, 0.5], [0.24, 0.42], [0.36, 0.2], [0.95, -0.36], [0.98, -0.42], [0.92, -0.38], [0.3, 0.18], [0.14, 0.42]]), new THREE.MeshStandardMaterial({ color: C.green, roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide })),
    mesh(cyl(0.13, 0.13, 0.2), b, 0, 0.55, 0),
  );
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16), new THREE.MeshBasicMaterial({ color: "#ffe2ad" }));
  bulb.position.y = -0.12;
  head.add(bulb);
  head.position.set(-0.95, 3.75, 0.36);
  head.rotation.set(0.12, 0, -0.42);
  g.add(head);
  g.userData = { bulb, head };
  return g;
}

export function chai() {
  const g = new THREE.Group();
  const kettle = new THREE.Group(), al = mat(C.steel, 0.32, 0.85);
  kettle.add(mesh(turned([[0, 0], [0.5, 0], [0.8, 0.06], [0.91, 0.36], [0.8, 0.74], [0.54, 1.0], [0.45, 1.1]]), al));
  kettle.add(mesh(turned([[0.48, 1.09], [0.44, 1.14], [0.28, 1.23], [0.07, 1.28], [0.07, 1.36], [0.13, 1.44], [0, 1.53]]), al));
  kettle.add(mesh(tube([[-0.72, 0.32, 0], [-1.08, 0.5, 0], [-1.2, 0.86, 0], [-1.42, 1.06, 0]], 0.1), al));
  kettle.add(mesh(tube([[-0.5, 0.96, 0], [-0.52, 1.62, 0], [0, 1.95, 0], [0.52, 1.62, 0], [0.5, 0.96, 0]], 0.045), mat(C.black, 0.5)));
  const tip = new THREE.Object3D();
  tip.position.set(-1.46, 1.1, 0);
  kettle.add(tip);
  const glass = mesh(lathe([[0, 0.02], [0.3, 0.02], [0.33, 0], [0.35, 0.05], [0.33, 0.12], [0.46, 1.1], [0.43, 1.1], [0.31, 0.16], [0, 0.14]], 12), new THREE.MeshPhysicalMaterial({ color: "#eafff7", transparent: true, opacity: 0.17, roughness: 0.05, metalness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
  glass.castShadow = false;
  glass.renderOrder = 3;
  const tea = mesh(lathe([[0, 0], [0.3, 0], [0.4, 0.82], [0, 0.82]], 40), mat(C.tea, 0.3), 0, 0.15, 0);
  const rings = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: "#f3cf9d", transparent: true, depthWrite: false }));
    r.rotation.x = -Math.PI / 2;
    g.add(r);
    return r;
  });
  const stream = mesh(new THREE.BufferGeometry(), mat(C.tea, 0.25));
  stream.frustumCulled = false;
  const puff = paint(128, 128, (c) => { const s = c.createRadialGradient(64, 64, 0, 64, 64, 64); s.addColorStop(0, "rgba(255,255,255,.55)"); s.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = s; c.fillRect(0, 0, 128, 128); });
  const steam = Array.from({ length: 7 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); g.add(s); return s; });
  g.add(kettle, glass, tea, stream);
  const v = new THREE.Vector3();
  g.userData.update = (t, fill, pouring, light, still) => {
    // kettle rests on the desk, rises, tips, then goes back down
    kettle.position.set(1.95 - pouring * 0.42, pouring * 1.38, -0.1 + pouring * 0.1);
    kettle.rotation.z = pouring * 0.62;
    kettle.updateWorldMatrix(true, true);
    tea.visible = fill > 0.01;
    tea.scale.set(0.76 + fill * 0.24, Math.max(0.01, fill), 0.76 + fill * 0.24);
    const level = 0.15 + 0.82 * fill, flow = pouring > 0.93 && fill < 0.995;
    stream.visible = flow;
    if (flow) {
      tip.getWorldPosition(v); g.worldToLocal(v);
      const pts = [];
      for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector3(v.x * (1 - Math.sqrt(k)) + Math.sin(t * 9 + i) * 0.008 * k, v.y + 0.02 + (level - v.y) * k * (0.35 + 0.65 * k), v.z * (1 - k))); }
      stream.geometry.dispose();
      stream.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.05, 10);
    }
    rings.forEach((r, i) => { const k = (t * 1.1 + i / 3) % 1; r.visible = flow; r.position.y = level + 0.012; r.scale.setScalar(0.08 + k * 0.28 * (0.76 + fill * 0.24)); r.material.opacity = 0.7 * (1 - k); });
    steam.forEach((s, i) => { const k = still ? (i + 1) / 8 : (t * 0.16 + i / 7) % 1; s.position.set(Math.sin(k * 5 + i * 2) * 0.13, level + 0.1 + k * 1.7, 0); s.scale.setScalar(0.3 + k * 0.75); s.material.opacity = Math.sin(k * Math.PI) * 0.2 * fill * light; });
  };
  return g;
}

export function tv(screenshot) {
  const g = new THREE.Group();
  g.add(mesh(box(2.9, 2.05, 1.5, 0.2), mat(C.wood, 0.45), 0, 1.4, 0));
  g.add(mesh(box(2.66, 1.8, 0.12, 0.16), mat(C.cream, 0.5), 0, 1.4, 0.74));
  g.add(mesh(box(2.02, 1.42, 0.1, 0.16), mat(C.black, 0.3), -0.24, 1.4, 0.79));
  const geo = new THREE.PlaneGeometry(1.84, 1.24, 24, 16), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.09 * (1 - (p.getX(i) / 0.92) ** 2 * 0.5 - (p.getY(i) / 0.62) ** 2 * 0.5));
  const screen = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: screenshot, color: "#d8d8d8" }));
  screen.position.set(-0.24, 1.4, 0.845);
  screenshot.repeat.set(0.69, 1);
  g.add(screen);
  [1.88, 1.42].forEach((y) => { const k = mesh(cyl(0.13, 0.14, 0.14), mat(C.brass, 0.3, 0.9), 1.05, y, 0.84); k.rotation.x = Math.PI / 2; g.add(k); });
  for (let i = 0; i < 5; i++) g.add(mesh(box(0.34, 0.03, 0.03, 0.01), mat(C.black), 1.05, 1.08 - i * 0.09, 0.81));
  [[-1, 0.4], [1, 0.4], [-1, -0.4], [1, -0.4]].forEach(([x, z]) => g.add(mesh(cyl(0.07, 0.04, 0.4), mat(C.black), x, 0.2, z)));
  [-1, 1].forEach((d) => { const a = mesh(cyl(0.015, 0.02, 1.5, 8), mat(C.steel, 0.3, 0.9), d * 0.42, 3.1, 0); a.rotation.z = -d * 0.5; g.add(a); });
  return g;
}

export function telephone() {
  const g = new THREE.Group(), m = mat(C.cream, 0.28), k = mat(C.black, 0.35), b = mat(C.brass, 0.3, 0.9);
  const s = new THREE.Shape();
  s.moveTo(-0.75, 0); s.lineTo(0.8, 0); s.quadraticCurveTo(0.86, 0.12, 0.72, 0.2); s.quadraticCurveTo(0.1, 0.42, -0.12, 0.86); s.lineTo(-0.56, 0.86); s.quadraticCurveTo(-0.78, 0.5, -0.75, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.34, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 24 });
  geo.rotateY(-Math.PI / 2); geo.translate(0.67, 0.08, 0);
  g.add(mesh(geo, m));
  const dial = new THREE.Group();
  dial.add(mesh(cyl(0.5, 0.52, 0.07), k)); dial.add(mesh(cyl(0.2, 0.2, 0.1), b, 0, 0.01, 0));
  for (let i = 0; i < 10; i++) { const a = 0.5 + (i / 10) * 5.2; dial.add(mesh(cyl(0.068, 0.068, 0.05, 20), m, Math.cos(a) * 0.36, 0.025, Math.sin(a) * 0.36)); }
  dial.position.set(0, 0.55, 0.42); dial.rotation.x = 0.62;
  g.add(dial);
  const hand = new THREE.Group();
  hand.add(mesh(tube([[-0.78, 0, 0], [-0.4, 0.2, 0], [0.4, 0.2, 0], [0.78, 0, 0]], 0.11), m));
  [-0.8, 0.8].forEach((x) => { hand.add(mesh(turned([[0, -0.19], [0.25, -0.19], [0.29, -0.13], [0.25, 0], [0.13, 0.14], [0, 0.17]]), m, x, 0, 0)); });
  hand.position.set(0, 1.16, -0.34);
  g.add(hand);
  g.add(mesh(tube([[-0.8, 1.0, -0.36], [-1.12, 0.5, -0.2], [-1.2, 0.06, 0.1], [-0.95, 0.05, 0.4], [-0.7, 0.12, 0.2]], 0.03), k));
  g.userData.update = (t, on) => {
    const ring = on * (t % 3.2 < 1.1 ? 1 : 0);
    hand.rotation.z = Math.sin(t * 46) * 0.035 * ring; hand.position.y = 1.16 + Math.abs(Math.sin(t * 23)) * 0.05 * ring;
  };
  return g;
}

export function stall() {
  const g = new THREE.Group(), w = mat(C.wood, 0.6), fruit = [mat("#d98a2b", 0.55), mat("#a9b553", 0.55), mat(C.cream, 0.6)];
  g.add(mesh(box(2.2, 0.14, 1.1, 0.03), w, 0, 0.72, 0));
  [[-0.98, 0.45], [0.98, 0.45], [-0.98, -0.45], [0.98, -0.45]].forEach(([x, z]) => g.add(mesh(cyl(0.035, 0.035, 1.75, 10), mat(C.cream), x, 1.1, z)));
  [-0.62, 0, 0.62].forEach((x, c) => {
    const crate = group(mesh(box(0.56, 0.2, 0.8, 0.02), w)); crate.position.set(x, 0.88, 0.08); crate.rotation.x = 0.16; g.add(crate);
    for (let i = 0; i < 11; i++) crate.add(mesh(new THREE.SphereGeometry(0.098, 18, 12), fruit[c], ((i % 3) - 1) * 0.165, 0.13 + (i > 8 ? 0.12 : 0), (Math.floor(i / 3) - 1) * 0.2));
  });
  const flaps = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.MeshStandardMaterial({ color: i % 2 ? C.cream : C.green, roughness: 0.75, side: THREE.DoubleSide });
    const x = -1.12 + 0.32 * i;
    const top = mesh(new THREE.BoxGeometry(0.32, 0.03, 1.4), m, x, 2.02, 0.05); top.rotation.x = 0.22; g.add(top);
    const s = new THREE.Shape(); s.moveTo(-0.16, 0); s.lineTo(0.16, 0); s.lineTo(0.16, -0.14); s.absarc(0, -0.14, 0.16, 0, Math.PI, true);
    const f = mesh(new THREE.ShapeGeometry(s, 16), m, x, 1.88, 0.735); g.add(f); flaps.push(f);
  }
  [-0.75, 0.75].forEach((x) => {
    const wh = group(mesh(new THREE.TorusGeometry(0.33, 0.04, 10, 40), mat(C.black)), mesh(cyl(0.07, 0.07, 0.1).rotateX(Math.PI / 2), mat(C.brass, 0.3, 0.9)));
    for (let i = 0; i < 4; i++) { const sp = mesh(cyl(0.015, 0.015, 0.64, 6), w); sp.rotation.z = (i * Math.PI) / 4; wh.add(sp); }
    wh.position.set(x, 0.37, 0.5); g.add(wh);
  });
  g.userData.update = (t) => flaps.forEach((f, i) => { f.rotation.x = Math.sin(t * 1.7 - i * 0.6) * 0.16; });
  return g;
}

export function eye() {
  const g = new THREE.Group(), b = mat(C.brass, 0.28, 0.95);
  g.add(mesh(lathe([[0, 0], [0.5, 0], [0.5, 0.07], [0.12, 0.16], [0.07, 0.3], [0.07, 0.5], [0, 0.5]]), b));
  const cup = mesh(new THREE.TorusGeometry(0.42, 0.035, 12, 48), b, 0, 0.75, 0); cup.rotation.x = Math.PI / 2; g.add(cup);
  g.add(mesh(lathe([[0, 0.42], [0.2, 0.47], [0.42, 0.72]]), new THREE.MeshStandardMaterial({ color: C.brass, roughness: 0.28, metalness: 0.95, side: THREE.DoubleSide })));
  const map = paint(1024, 512, (c, w, h) => {
    c.fillStyle = "#f2e9d8"; c.fillRect(0, 0, w, h);
    const grow = (x, y, a, len, wd) => { if (wd < 0.5) return; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 8; i++) { a += (Math.random() - 0.5) * 0.5; x += Math.cos(a) * len; y += Math.sin(a) * len * 0.7; c.lineTo(x, y); } c.stroke(); grow(x, y, a + 0.5, len * 0.8, wd * 0.62); grow(x, y, a - 0.5, len * 0.8, wd * 0.62); };
    c.strokeStyle = "rgba(168,66,48,.62)"; c.lineCap = "round";
    for (let i = 0; i < 9; i++) { grow(6, (i / 9) * h, (Math.random() - 0.5) * 0.7, 17, 3); grow(w - 6, (i / 9) * h, Math.PI + (Math.random() - 0.5) * 0.7, 17, 3); }
  });
  const ball = new THREE.Group();
  const white = mesh(new THREE.SphereGeometry(0.68, 56, 40), new THREE.MeshPhysicalMaterial({ map, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }));
  white.rotation.y = Math.PI; // vessels meet at the back
  ball.add(white);
  const iris = paint(512, 512, (c) => {
    const s = c.createRadialGradient(256, 256, 70, 256, 256, 250); s.addColorStop(0, "#c58a3c"); s.addColorStop(0.45, "#2f7a62"); s.addColorStop(0.9, "#123f33"); s.addColorStop(1, "#0a221b");
    c.fillStyle = s; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill();
    for (let i = 0; i < 170; i++) { const a = Math.random() * 7; c.strokeStyle = `rgba(240,220,170,${Math.random() * 0.3})`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(256 + Math.cos(a) * 95, 256 + Math.sin(a) * 95); c.lineTo(256 + Math.cos(a) * (150 + Math.random() * 85), 256 + Math.sin(a) * (150 + Math.random() * 85)); c.stroke(); }
    c.fillStyle = "#060b09"; c.beginPath(); c.arc(256, 256, 92, 0, 7); c.fill();
  });
  // iris: a cap of a slightly larger sphere, mapped flat
  const cap = new THREE.SphereGeometry(0.688, 48, 24, 0, Math.PI * 2, 0, 0.5); cap.rotateX(Math.PI / 2);
  const p = cap.attributes.position, uv = cap.attributes.uv, R = 0.688 * Math.sin(0.5);
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / R / 2, 0.5 + p.getY(i) / R / 2);
  ball.add(mesh(cap, new THREE.MeshPhysicalMaterial({ map: iris, roughness: 0.12, clearcoat: 1 })));
  ball.position.y = 1.2;
  g.add(ball);
  g.userData.ball = ball;
  return g;
}

export function record() {
  const g = new THREE.Group(), b = mat(C.steel, 0.25, 0.95);
  g.add(mesh(box(2.5, 0.42, 2, 0.08), mat(C.wood, 0.42), 0, 0.3, 0));
  g.add(mesh(box(2.38, 0.04, 1.88, 0.02), mat(C.deep, 0.5), 0, 0.52, 0));
  [[-1, 0.8], [1, 0.8], [-1, -0.8], [1, -0.8]].forEach(([x, z]) => g.add(mesh(cyl(0.1, 0.1, 0.1), mat(C.black), x, 0.05, z)));
  const map = paint(1024, 1024, (c) => {
    c.fillStyle = "#101312"; c.fillRect(0, 0, 1024, 1024);
    for (let r = 190; r < 505; r += 3.2) { c.strokeStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.07})`; c.lineWidth = 1.2; c.beginPath(); c.arc(512, 512, r, 0, 7); c.stroke(); }
    c.fillStyle = "#e6d8b8"; c.beginPath(); c.arc(512, 512, 175, 0, 7); c.fill();
    c.fillStyle = "#1f5a49"; c.font = '62px "Yatra One"'; c.textAlign = "center"; c.fillText("VibeForge", 512, 455); c.fillRect(420, 575, 184, 6); c.fillRect(450, 600, 124, 6);
    c.fillStyle = "#101312"; c.beginPath(); c.arc(512, 512, 14, 0, 7); c.fill();
  });
  const disc = mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 80), [mat(C.black, 0.3), new THREE.MeshStandardMaterial({ map, roughness: 0.32 }), mat(C.black)], -0.24, 0.6, 0);
  g.add(disc);
  g.add(mesh(cyl(0.13, 0.15, 0.2), b, 0.94, 0.62, -0.62));
  const arm = group(mesh(tube([[0, 0, 0], [0.02, 0.02, 0.5], [-0.12, 0, 1.0], [-0.34, -0.05, 1.22]], 0.026), b), mesh(box(0.13, 0.07, 0.22, 0.02), mat(C.cream), -0.38, -0.06, 1.27));
  arm.position.set(0.94, 0.76, -0.62);
  g.add(arm);
  g.add(mesh(cyl(0.1, 0.1, 0.1), mat(C.brass, 0.3, 0.9), 0.98, 0.58, 0.74));
  g.userData.update = (t, on, dt) => { disc.rotation.y -= dt * (0.25 + on * 2.6); arm.rotation.y = 0.05 + Math.sin(t * 0.9) * 0.008; };
  return g;
}

export function microscope() {
  const g = new THREE.Group(), m = mat(C.cream, 0.32), k = mat(C.black, 0.35), b = mat(C.brass, 0.28, 0.9);
  g.add(mesh(box(1.2, 0.2, 1.5, 0.08), k, 0, 0.1, 0));
  g.add(mesh(tube([[0, 0.25, -0.42], [0, 0.6, -0.72], [0, 1.15, -0.86], [0, 1.65, -0.66], [0, 1.88, -0.2]], 0.15), m));
  g.add(mesh(box(0.5, 0.34, 0.45, 0.08), m, 0, 0.32, -0.36));
  g.add(mesh(box(0.98, 0.07, 0.86, 0.03), k, 0, 0.86, 0.2));
  g.add(mesh(box(0.6, 0.02, 0.2, 0.005), new THREE.MeshStandardMaterial({ color: "#dff5ee", roughness: 0.1, emissive: "#8fd9c0", emissiveIntensity: 0.25 }), 0, 0.91, 0.24));
  const t = group(mesh(cyl(0.19, 0.19, 1.05), m, 0, 0.3, 0), mesh(cyl(0.13, 0.15, 0.55), k, 0, 1.05, 0), mesh(cyl(0.18, 0.15, 0.12), k, 0, 1.36, 0), mesh(cyl(0.24, 0.22, 0.16), b, 0, -0.27, 0), mesh(cyl(0.1, 0.07, 0.34), b, 0, -0.5, 0));
  t.position.set(0, 1.62, 0.24); g.add(t);
  g.add(mesh(box(0.28, 0.3, 0.62, 0.06), m, 0, 1.86, -0.02));
  [-1, 1].forEach((d) => { const n = mesh(cyl(0.17, 0.17, 0.12), b, d * 0.22, 0.72, -0.72); n.rotation.z = Math.PI / 2; g.add(n); });
  g.add(mesh(cyl(0.15, 0.17, 0.12), new THREE.MeshStandardMaterial({ color: "#fff4d8", emissive: "#ffdf9c", emissiveIntensity: 0.8 }), 0, 0.27, 0.24));
  return g;
}

export function phone() {
  const g = new THREE.Group();
  const c = document.createElement("canvas"); c.width = 300; c.height = 620;
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const body = group(mesh(box(1, 2.05, 0.11, 0.05), mat(C.black, 0.25, 0.3)));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.92), new THREE.MeshBasicMaterial({ map })); face.position.z = 0.058; body.add(face);
  body.position.set(0, 1.08, 0); body.rotation.x = -0.24; g.add(body);
  g.add(mesh(box(0.8, 0.09, 0.8, 0.03), mat(C.wood, 0.5), 0, 0.045, 0.02));
  const prop = mesh(box(0.5, 1.2, 0.07, 0.03), mat(C.wood, 0.5), 0, 0.6, -0.36); prop.rotation.x = 0.22; g.add(prop);
  const beat = (x) => { const p = ((x % 1) + 1) % 1; return Math.exp(-(((p - 0.25) / 0.08) ** 2)) + 0.4 * Math.exp(-(((p - 0.52) / 0.1) ** 2)); };
  let last = -1;
  g.userData.update = (t) => {
    if (t - last < 0.04 && last >= 0) return;
    last = t;
    const x = c.getContext("2d");
    x.fillStyle = "#0b1d18"; x.fillRect(0, 0, 300, 620);
    x.fillStyle = "#eadfc8"; x.font = '40px "Yatra One"'; x.fillText("Pulse", 28, 84);
    x.strokeStyle = "#eadfc8"; x.lineWidth = 6; x.lineJoin = "round"; x.beginPath();
    for (let i = 0; i <= 300; i += 4) x.lineTo(i, 370 - beat(i / 170 + t * 0.55) * 150);
    x.stroke();
    const r = 26 + beat(t * 0.55 + 1.2) * 9;
    x.fillStyle = "#eadfc8"; x.beginPath(); x.arc(150, 505, r, 0, 7); x.fill();
    map.needsUpdate = true;
  };
  return g;
}

export function frame(photo) {
  const g = new THREE.Group();
  const f = group(mesh(box(1.76, 2.16, 0.12, 0.04), mat(C.brass, 0.32, 0.85)), mesh(box(1.6, 2, 0.13, 0.01), mat(C.cream, 0.8), 0, 0, 0.004));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.75), new THREE.MeshStandardMaterial({ map: photo, roughness: 0.75, color: "#a9a49c", envMapIntensity: 0.3 })); p.position.z = 0.072; p.receiveShadow = true;
  f.add(p); f.position.y = 1.1; f.rotation.x = -0.13; g.add(f);
  const leg = mesh(box(0.3, 1.5, 0.05), mat(C.black), 0, 0.72, -0.42); leg.rotation.x = 0.3; g.add(leg);
  return g;
}

export function papers(items) {
  const g = new THREE.Group();
  items.forEach((it, i) => {
    const map = paint(560, 720, (c, w, h) => {
      c.fillStyle = "#efe5cf"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#1a4a3c"; c.font = '56px "Yatra One"';
      let y = 150, line = "";
      it.title.split(" ").forEach((word) => { if (c.measureText(`${line} ${word}`).width > w - 90) { c.fillText(line, 45, y); y += 64; line = word; } else line = line ? `${line} ${word}` : word; });
      c.fillText(line, 45, y);
      c.fillStyle = "rgba(26,60,50,.28)";
      for (let l = y + 60; l < h - 70; l += 34) c.fillRect(45, l, (w - 90) * (0.62 + ((l * 7) % 10) / 27), 7);
    });
    const p = mesh(new THREE.PlaneGeometry(1.5, 1.93), new THREE.MeshStandardMaterial({ map, roughness: 0.9, side: THREE.DoubleSide }), (i - 1) * 1.72, [0.1, -0.14, 0.06][i % 3], 0.05);
    p.rotation.z = [0.05, -0.03, 0.04][i % 3];
    g.add(p, mesh(new THREE.SphereGeometry(0.07, 16, 12), mat(C.brass, 0.3, 0.9), (i - 1) * 1.72, 0.86, 0.1));
  });
  return g;
}
