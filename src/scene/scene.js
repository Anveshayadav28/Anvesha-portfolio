// The desk at night. Scroll moves the camera and the torch; everything else holds still.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import * as make from "./objects";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);

// where each object stands: x, z, turn, scale
const SPOTS = {
  promoai: [-6.7, -1.3, 0.3, 1], asha: [-4.35, 0.75, 0.35, 0.92], mandi: [-3.35, -1.55, 0.12, 0.95],
  chai: [-1.45, 1.2, 0, 0.82], about: [-0.75, -1.5, 0.1, 0.92], retina: [1.5, 0.55, 0, 0.95],
  vibeforge: [3.75, 0.95, -0.22, 0.88], lamp: [5.0, -1.85, 0, 1.05], sickle: [6.5, -0.5, -0.2, 1], bp: [5.95, 2.0, -0.3, 0.72],
};
// camera per stop: point to look at (offset from the object), then where to stand
const VIEWS = {
  chai: { look: [0.62, 1.05, 0], from: [0.4, 1.5, 6.4] }, promoai: { look: [0, 1.45, 0], from: [1.3, 0.7, 6.6] },
  asha: { look: [0, 0.62, 0], from: [0.9, 1.7, 4.6] }, mandi: { look: [0, 1.1, 0], from: [0.7, 1.1, 5.6] },
  retina: { look: [0, 0.95, 0], from: [0.3, 0.5, 4.4] }, vibeforge: { look: [0, 0.4, 0], from: [0.3, 2.9, 4.6] },
  sickle: { look: [0, 1.5, 0], from: [1.9, 0.6, 6.4] }, bp: { look: [0, 0.8, 0], from: [-0.5, 0.7, 3.5] },
  experience: { look: [0.15, 0, 0], from: [-0.6, -0.3, 8.6] }, about: { look: [0, 1.05, 0], from: [0.2, 0.5, 4.6] },
  contact: { look: [0.6, 0.75, 0], from: [-0.5, 1.6, 5.2] },
};
const PAPERS = new THREE.Vector3(8.3, 4.35, -2.8);

export function createScene(canvas, { photo, screenshot, experience, onHover }) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0a1714");
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);

  const load = (url) => { const t = new THREE.TextureLoader().load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const things = {
    promoai: make.tv(load(screenshot)), asha: make.telephone(), mandi: make.stall(), chai: make.chai(), about: make.frame(load(photo)),
    retina: make.eye(), vibeforge: make.record(), lamp: make.lamp(), sickle: make.microscope(), bp: make.phone(),
  };
  const name = make.wallName(["Anvesha", "Yadav"]);
  scene.add(make.room(), name);
  for (const [id, o] of Object.entries(things)) {
    const [x, z, turn, s] = SPOTS[id];
    o.position.set(x, 0, z); o.rotation.y = turn; o.scale.setScalar(s);
    o.traverse((c) => { c.userData.id = id; });
    scene.add(o);
  }
  const notes = make.papers(experience);
  notes.position.copy(PAPERS); notes.scale.setScalar(0.95);
  notes.traverse((c) => { c.userData.id = "experience"; });
  scene.add(notes);

  // ---- light: a desk lamp, a little night, and the torch ----
  const night = new THREE.HemisphereLight("#9fc9ba", "#20130a", 0.5);
  const lampLight = new THREE.SpotLight("#ffcf8e", 210, 34, 1.12, 0.75, 1.75);
  lampLight.position.set(3.7, 5.9, 1.4);
  lampLight.target.position.set(-0.2, 2.0, -2.2);
  const glow = new THREE.PointLight("#ffbe72", 9, 9, 1.8);
  glow.position.set(3.9, 3.5, -1.2);
  const torch = new THREE.SpotLight("#ffe7c4", 0, 30, 0.3, 0.6, 1.6);
  const torchAt = new THREE.Vector3(0, 1, 0);
  for (const l of [lampLight, torch]) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; l.shadow.radius = 5; l.shadow.camera.near = 1; }
  scene.add(night, lampLight, lampLight.target, glow, torch, torch.target);

  // ---- stops come from the page's own sections ----
  let stops = [], wide = true, W = 1, H = 1;
  const heroView = () => {
    const a = W / H;
    return a > 1 ? { look: [0, 3.2, -1.5], pos: [0, 3.6, clamp(25.5 / a, 14, 19)] } : { look: [-0.95, 3.0, -1.5], pos: [-0.95, 3.6, clamp(12.4 / a - 3, 14, 27)] };
  };
  const measure = () => {
    W = innerWidth; H = innerHeight; wide = W >= 800;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, wide ? 1.6 : 1.8));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    stops = [...document.querySelectorAll("[data-stop]")].map((el) => {
      const r = el.getBoundingClientRect(), id = el.dataset.stop, top = r.top + scrollY;
      const a = top + Math.min(H, r.height) / 2, b = Math.max(a, top + r.height - H / 2);
      if (id === "hero") { const v = heroView(); return { id, a, b, look: new THREE.Vector3(...v.look), pos: new THREE.Vector3(...v.pos), side: 0, up: wide ? 0.07 : 0.1, dark: 0 }; }
      const v = VIEWS[id], spot = id === "contact" ? "chai" : id;
      const at = id === "experience" ? PAPERS.clone() : new THREE.Vector3(SPOTS[spot][0], 0, SPOTS[spot][1]);
      const look = at.clone().add(new THREE.Vector3(...v.look));
      const back = wide ? 1.12 : { experience: 1.75, promoai: 1.75, mandi: 1.75, chai: 1.6, contact: 1.6, vibeforge: 1.75, asha: 1.65 }[id] ?? 1.45;
      return { id, a, b, look, pos: look.clone().add(new THREE.Vector3(...v.from).multiplyScalar(back)), side: !wide ? 0 : id === "experience" ? 0.23 : 0.2, up: wide ? 0 : 0.2, dark: 1 };
    });
  };

  // ---- pointer ----
  const mouse = new THREE.Vector2(0, 0), raw = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lift = Object.fromEntries(Object.keys(things).map((k) => [k, { y: 0, v: 0 }]));
  let hover = null, blocked = false;
  const pick = () => {
    if (blocked || raw.x > 2) return null;
    ray.setFromCamera(raw, camera);
    const hit = ray.intersectObjects(scene.children, true).find((h) => h.object.visible && !h.object.isSprite);
    return hit?.object.userData.id ?? null;
  };
  const move = (e) => { raw.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2); mouse.copy(raw); blocked = !!e.target.closest?.("a,button,input,textarea,form"); onHover.xy?.(e.clientX, e.clientY); };
  const click = (e) => {
    if (e.target.closest?.("a,button,input,textarea,form,label")) return;
    move(e);
    const id = pick();
    if (id === "lamp") api.toggleLamp();
    else if (id && scrollY < H * 0.7) document.querySelector(`[data-stop="${id}"]`)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  };

  // ---- loop ----
  let lampOn = true, lampLevel = 1, raf = 0, last = performance.now(), first = true, n = 0, time = 0;
  const cur = { look: new THREE.Vector3(), pos: new THREE.Vector3(), side: 0, up: 0, dark: 0 };
  const want = { look: new THREE.Vector3(), pos: new THREE.Vector3(), side: 0, up: 0, dark: 0 };
  const sway = new THREE.Vector2(), v = new THREE.Vector3(), aim = new THREE.Vector3();
  const api = {
    toggleLamp() { lampOn = !lampOn; api.onLamp?.(lampOn); },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect();
      removeEventListener("resize", measure); removeEventListener("pointermove", move); removeEventListener("click", click);
      renderer.dispose();
    },
  };

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (document.hidden || !stops.length) { last = now; return; }
    const dt = Math.min(0.1, (now - last) / 1000); last = now; n++;
    if (!still) time += dt;
    const mid = scrollY + H / 2;
    let i = 0;
    while (i < stops.length - 1 && mid > stops[i + 1].a) i++;
    const s = stops[i], e = stops[Math.min(i + 1, stops.length - 1)];
    const f = e === s ? 0 : smooth(clamp(((mid - s.b) / Math.max(1, e.a - s.b) - 0.22) / 0.56));
    want.look.lerpVectors(s.look, e.look, f);
    want.pos.lerpVectors(s.pos, e.pos, f);
    want.pos.z += Math.sin(f * Math.PI) * 1.6 * (s.id === "hero" ? 0 : 1); // step back between objects
    for (const k of ["side", "up", "dark"]) want[k] = s[k] + (e[k] - s[k]) * f;
    const k = first || still ? 1 : 1 - Math.exp(-dt * 7);
    first = false;
    cur.look.lerp(want.look, k); cur.pos.lerp(want.pos, k);
    for (const p of ["side", "up", "dark"]) cur[p] += (want[p] - cur[p]) * k;
    if (fine && !still) sway.lerp(mouse, 1 - Math.exp(-dt * 3));
    camera.position.copy(cur.pos).add(v.set(sway.x * 0.4, sway.y * 0.2, 0));
    camera.lookAt(cur.look);
    camera.setViewOffset(W, H, -cur.side * W, -cur.up * H * -1, W, H);
    camera.updateMatrixWorld();
    const active = f < 0.5 ? s.id : e.id;

    name.material.opacity = 1 - clamp(cur.dark * 1.3);
    name.visible = name.material.opacity > 0.01;

    // lamp and torch share the work
    lampLevel += ((lampOn ? 1 : 0) - lampLevel) * (1 - Math.exp(-dt * 9));
    const room = lampLevel * (1 - cur.dark * 0.8);
    lampLight.intensity = 210 * room; glow.intensity = 9 * lampLevel * (1 - cur.dark * 0.55);
    night.intensity = 0.12 + 0.38 * room;
    scene.environmentIntensity = 0.05 + 0.2 * room + 0.1 * cur.dark;
    things.lamp.userData.bulb.material.color.set("#ffe2ad").multiplyScalar(0.12 + 0.88 * lampLevel);
    if (!lampOn && fine && raw.x < 2) { v.set(raw.x, raw.y, 0.5).unproject(camera).sub(camera.position).normalize(); const d = (-1.2 - camera.position.z) / v.z; aim.copy(camera.position).addScaledVector(v, d); }
    else aim.copy(want.look);
    torchAt.lerp(aim, 1 - Math.exp(-dt * 8));
    torch.position.copy(camera.position).add(v.set(1.6, 2.6, 0.4));
    torch.target.position.copy(torchAt);
    const reach = torch.position.distanceTo(torchAt);
    torch.angle = clamp(2.15 / reach, 0.17, 0.4);
    torch.intensity = Math.max(cur.dark, 1 - lampLevel) * 7.5 * Math.pow(reach, 1.6);

    // the desk parts around whichever object has the floor
    for (const id in things) {
      const gap = (st) => {
        if (!st.dark || id === (st.id === "contact" ? "chai" : st.id)) return 0;
        const from = st.id === "experience" ? PAPERS.x : SPOTS[st.id === "contact" ? "chai" : st.id][0];
        return SPOTS[id][0] < from ? (wide ? -10 : -5.5) : (wide ? 3.4 : 4.6);
      };
      const to = SPOTS[id][0] + gap(s) + (gap(e) - gap(s)) * f, o = things[id].position;
      o.x += (to - o.x) * k;
    }

    // objects come alive only when it is their turn
    const on = (id) => (active === id || hover === id ? 1 : 0);
    const tea = stops.find((x) => x.id === "chai");
    const p = still ? 1 : clamp((mid - tea.a + H * 0.1) / (tea.b - tea.a));
    const pour = still ? 0 : smooth(clamp(p / 0.22)) * (1 - smooth(clamp((p - 0.86) / 0.14)));
    things.chai.userData.update(time, clamp((p - 0.2) / 0.64), pour, active === "chai" || active === "contact" ? 1 : 0.5, still);
    things.asha.userData.update(time, still ? 0 : on("asha"));
    things.mandi.userData.update(time);
    things.vibeforge.userData.update(time, on("vibeforge"), still ? 0 : dt);
    things.bp.userData.update(time);
    const ball = things.retina.userData.ball;
    if (fine) { v.set(raw.x > 2 ? 0 : raw.x, raw.x > 2 ? 0 : raw.y, 0.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(cur.pos.distanceTo(cur.look) * 0.62).add(camera.position); }
    else v.set(1.5 + Math.sin(time * 0.6) * 2, 1.6 + Math.sin(time * 0.43), 5);
    aim.copy(ball.rotation); ball.lookAt(v);
    const tx = ball.rotation.x, ty = ball.rotation.y;
    ball.rotation.set(aim.x + (tx - aim.x) * 0.14, aim.y + (ty - aim.y) * 0.14, 0);

    if (fine && n % 4 === 0) {
      const id = pick();
      const next = id && (scrollY < H * 0.7 || id === "lamp") ? id : null;
      if (next !== hover) { hover = next; onHover.label?.(hover); document.body.style.cursor = hover ? "pointer" : ""; }
    }
    for (const id in lift) { // hovered objects hop off the desk on a spring
      const l = lift[id], to = hover === id && id !== "lamp" && !still ? 0.16 : 0;
      l.v += ((to - l.y) * 190 - l.v * 14) * Math.min(dt, 0.03); l.y += l.v * Math.min(dt, 0.03);
      things[id].position.y = Math.max(0, l.y);
    }
    renderer.render(scene, camera);
  };

  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  addEventListener("resize", measure);
  addEventListener("pointermove", move);
  addEventListener("click", click);
  raf = requestAnimationFrame(frame);
  return api;
}
