/* The hero as one scene: a dark rocky ground in fog, a low light behind the haze, and a neural
   network of glass floating over it, with pulses of light running through its connections.
   Everything shares one camera and one light, so the network and the land move together.
   Opening: the camera comes in low over the ground while the network's layers appear left to right,
   its connections draw, and one forward pass crosses it. Then it turns slowly, pulses keep running,
   and the node under the pointer fires.
   Reduced motion gets one finished frame. Missing WebGL or a failed module keeps the photograph. */
import * as THREE from './vendor/three/three.module.min.js';
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';

const hero = document.querySelector('.hero--ai');
const canvas = hero && hero.querySelector('.hero__gl');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hero && canvas) {
  try { start(); } catch (e) { console.warn('hero3d: kept the photograph', e); }
}

function start() {
  const HAZE = new THREE.Color(0x909093);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(HAZE, 0.072);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  const rnd = mulberry(23);

  // light: a low sun lost in the haze behind the network, almost nothing from the front
  const sun = new THREE.DirectionalLight(0xffffff, 2.0); sun.position.set(0.6, 0.55, -4); scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xa9a9ad, 0x000000, 0.1));

  /* ---------- the ground: ridges far off, a dark plain under the network */
  const noise = makeNoise(5);
  const fbm = (x, z) => { let a = 0.5, f = 1, s = 0; for (let o = 0; o < 5; o++) { s += a * noise(x * f, z * f); a *= 0.5; f *= 2.03; } return s; };
  const ridged = (x, z) => { let a = 0.5, f = 1, s = 0; for (let o = 0; o < 4; o++) { const n = 1 - Math.abs(noise(x * f, z * f) * 2 - 1); s += a * n * n; a *= 0.5; f *= 2.1; } return s; };
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const ground = new THREE.PlaneGeometry(26, 26, 230, 230); ground.rotateX(-Math.PI / 2);
  const gp = ground.attributes.position;
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), z = gp.getZ(i), d = Math.hypot(x, z + 0.2);
    let mask = smooth(1.4, 5.2, d);
    if (z > 0.5) mask *= 0.32;                       // low rocks toward the viewer, so nothing blocks the view
    const far = z < -3 ? 1 + smooth(3, 9, -z) * 0.7 : 1;
    gp.setY(i, ridged(x * 0.34 + 3, z * 0.34 + 7) * 2.3 * mask * far + fbm(x * 1.9, z * 1.9) * 0.12 + fbm(x * 6.5, z * 6.5) * 0.035 - 0.07);
  }
  ground.computeVertexNormals();
  scene.add(new THREE.Mesh(ground, new THREE.MeshStandardMaterial({ color: 0x060607, roughness: 0.92, metalness: 0 })));

  const soft = softTexture();
  // the sun's glow in the haze, and the network's shadow on the plain
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  glow.position.set(0.4, 1.0, -9); glow.scale.set(13, 6.5, 1); scene.add(glow);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), new THREE.MeshBasicMaterial({ map: soft, color: 0x000000, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.03, 0.2); scene.add(shadow);
  // mist lying on the plain, in front of and behind the network
  const mist = [];
  for (const [x, y, z, w, hh, o, tone] of [[-1.6, 0.28, -2.6, 9, 1.2, 0.42, 0xa2a2a5], [1.8, 0.2, -1.2, 7, 0.9, 0.3, 0x98989b], [0.4, 0.12, 1.3, 7, 0.55, 0.3, 0x55555a], [-1.8, 0.1, 2.2, 6, 0.5, 0.26, 0x3c3c40]]) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: tone, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    s.position.set(x, y, z); s.scale.set(w, hh, 1); s.userData = { x, o, ph: x * 1.7 }; scene.add(s); mist.push(s);
  }

  /* ---------- the network: four layers of glass nodes, every node joined to the next layer */
  const net = new THREE.Group(); net.position.y = 1.02; scene.add(net);
  const LAYERS = [3, 4, 4, 2], GAP = 0.27, LX = [-0.96, -0.32, 0.32, 0.96];
  const nodes = [], layerOf = [], first = [];
  LAYERS.forEach((n, l) => { first.push(nodes.length); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { nodes.push(new THREE.Vector3(LX[l], (i - (n - 1) / 2) * GAP, (j - (n - 1) / 2) * GAP)); layerOf.push(l); } });
  const NN = nodes.length;
  const nodeMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1, envMapIntensity: 1.1, clearcoat: 1, clearcoatRoughness: 0.04 });
  const nodeMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.066, 32, 24), nodeMat, NN);
  nodeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); nodeMesh.frustumCulled = false; net.add(nodeMesh);
  const act = new Float32Array(NN), born = new Float32Array(NN);
  for (let i = 0; i < NN; i++) born[i] = 0.5 + layerOf[i] * 0.5 + rnd() * 0.25;

  const edges = [], out = Array.from({ length: NN }, () => []);
  for (let l = 0; l < LAYERS.length - 1; l++) {
    const a0 = first[l], a1 = first[l + 1], b1 = l + 2 < LAYERS.length ? first[l + 2] : NN;
    for (let a = a0; a < a1; a++) for (let b = a1; b < b1; b++) { out[a].push(edges.length); edges.push([a, b]); }
  }
  const lp = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], i) => { nodes[a].toArray(lp, i * 6); nodes[b].toArray(lp, i * 6 + 3); });
  const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0xe6e9ed, transparent: true, opacity: 0.3, depthWrite: false }));
  lines.frustumCulled = false; net.add(lines);

  // pulses: points of light travelling along the connections
  const MAXP = 90, pulses = [];
  const pp = new Float32Array(MAXP * 3).fill(999);
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3).setUsage(THREE.DynamicDrawUsage));
  const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ map: soft, color: 0xffffff, size: 0.15, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  points.frustumCulled = false; net.add(points);
  const fire = (from, chain = 1) => { if (pulses.length >= MAXP || !out[from].length) return; const e = out[from][Math.floor(rnd() * out[from].length)]; pulses.push({ e, u: 0, v: 1.1 + rnd() * 0.9, chain }); };
  const pass = () => { for (let a = first[0]; a < first[1]; a++) { act[a] = 1; fire(a); fire(a); } };

  // pointer: the scene leans to it, and the node under it fires
  const ndc = new THREE.Vector2(9, 9), pointer = { x: 0, y: 0, on: false };
  if (!still && matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const b = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -(((e.clientY - b.top) / b.height) * 2 - 1));
      pointer.x = ndc.x; pointer.y = ndc.y; pointer.on = true;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.on = false; }, { passive: true });
  }

  let aspect = 1, portrait = false, dist = 5;
  const resize = () => {
    const w = canvas.clientWidth, hh = canvas.clientHeight; if (!w || !hh) return;
    aspect = w / hh; portrait = aspect < 0.8;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, portrait ? 1.5 : 1.75));
    renderer.setSize(w, hh, false);
    camera.aspect = aspect; camera.updateProjectionMatrix();
    const span = portrait ? 1.75 : 2.5, share = portrait ? 0.9 : Math.min(0.56, 0.9 / aspect);
    dist = span / (share * 2 * aspect * Math.tan(THREE.MathUtils.degToRad(16)));
    if (still) draw(9, 0);
  };

  let visible = true, paused = false, raf = 0, last = 0, t = 0, passed = false, nextPass = 0, shown = false, hoverGap = 0;
  const m = new THREE.Matrix4(), v3 = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), col = new THREE.Color();
  const DARK = new THREE.Color(0x101114), LIT = new THREE.Color(0xffffff), MID = new THREE.Color(0x8a8e96);
  const easeOut = (x) => 1 - Math.pow(1 - x, 3), clamp01 = (x) => Math.min(1, Math.max(0, x));
  const easeOutBack = (x) => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lean = { x: 0, y: 0 };

  function draw(time, dt) {
    // camera: comes in low over the ground for the first 3.2 s, then drifts
    const k = easeOut(clamp01(time / 3.2));
    const scroll = clamp01(scrollY / (hero.offsetHeight || 1));
    lean.x += ((pointer.on ? pointer.x : 0) - lean.x) * Math.min(1, dt * 2.5);
    lean.y += ((pointer.on ? pointer.y : 0) - lean.y) * Math.min(1, dt * 2.5);
    const d = dist * (1.75 - 0.75 * k);
    const az = Math.sin(time * 0.17) * 0.11 + lean.x * 0.14 + (1 - k) * 0.3;
    const eye = 0.34 + 0.34 * k + scroll * 0.9 - lean.y * 0.06;
    camera.position.set(Math.sin(az) * d, eye, Math.cos(az) * d);
    camera.lookAt(0, (portrait ? 0.52 : 0.78) + scroll * 0.5, 0);
    if (!portrait) camera.rotateY(-0.035);        // the network a little left of centre, clear of the words at the right

    // the network turns slowly; on a tall screen it stands end-on so its depth carries it
    net.rotation.y = (portrait ? -1.02 : -0.5) + Math.sin(time * 0.21) * 0.2 + lean.x * 0.18;
    net.rotation.x = Math.sin(time * 0.16) * 0.04 - lean.y * 0.06;
    net.position.y = (portrait ? 1.22 : 1.02) + Math.sin(time * 0.6) * 0.02;

    // one forward pass when the layers stand, then again every few seconds
    if (!passed && time > 2.7) { passed = true; pass(); nextPass = time + 3.4; }
    if (passed && time > nextPass) { pass(); nextPass = time + 3.2 + rnd() * 1.6; }
    if (passed && rnd() < dt * 5) fire(first[0] + Math.floor(rnd() * (first[1] - first[0])));

    // the node under the pointer fires
    hoverGap -= dt;
    if (pointer.on && hoverGap <= 0) {
      let best = -1, bd = 0.012; net.updateMatrixWorld();
      for (let i = 0; i < NN; i++) { v3.copy(nodes[i]).applyMatrix4(net.matrixWorld).project(camera); const dx = v3.x - ndc.x, dy = (v3.y - ndc.y) / aspect; const dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = i; } }
      if (best >= 0) { act[best] = 1; fire(best); fire(best); fire(best); hoverGap = 0.16; }
    }

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i]; p.u += p.v * dt;
      if (p.u >= 1) { const to = edges[p.e][1]; act[to] = 1; if (p.chain && out[to].length) { p.e = out[to][Math.floor(rnd() * out[to].length)]; p.u = 0; } else pulses.splice(i, 1); }
    }
    for (let i = 0; i < MAXP; i++) {
      const p = pulses[i];
      if (p) { const [a, b] = edges[p.e]; v3.lerpVectors(nodes[a], nodes[b], p.u); v3.toArray(pp, i * 3); } else { pp[i * 3] = pp[i * 3 + 1] = pp[i * 3 + 2] = 999; }
    }
    pGeo.attributes.position.needsUpdate = true;

    for (let i = 0; i < NN; i++) {
      act[i] = Math.max(0, act[i] - dt * 1.5);
      const grow = easeOutBack(clamp01((time - born[i]) / 0.55));
      sc.setScalar(Math.max(0.0001, grow * (1 + act[i] * 0.4)));
      m.compose(nodes[i], q, sc); nodeMesh.setMatrixAt(i, m);
      col.copy(layerOf[i] % 2 ? DARK : MID).lerp(LIT, Math.min(1, act[i] * 1.2)); nodeMesh.setColorAt(i, col);
    }
    nodeMesh.instanceMatrix.needsUpdate = true; nodeMesh.instanceColor.needsUpdate = true;
    lineGeo.setDrawRange(0, Math.floor(edges.length * clamp01((time - 0.9) / 1.9)) * 2);  // the connections draw, layer by layer

    const air = clamp01(time / 2);
    for (const s of mist) { s.material.opacity = s.userData.o * air; s.position.x = s.userData.x + Math.sin(time * 0.09 + s.userData.ph) * 0.9; }
    glow.material.opacity = 0.62 * air; shadow.material.opacity = 0.6 * clamp01((time - 0.6) / 2);

    renderer.render(scene, camera);
    if (!shown && (still || time > 0.12)) { shown = true; hero.classList.add('is-gl'); }   // the photograph leaves only once frames are flowing
  }

  function frame(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; t += dt;
    draw(t, dt);
    if (visible && !paused && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!still && !raf && visible && !paused && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }

  new ResizeObserver(resize).observe(canvas); resize();
  if (still) {                                    // one finished frame: the layers standing, a pass half way across
    passed = true; pass(); for (let i = 0; i < 12; i++) draw(9, 0.04); draw(9, 0);
  } else {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { threshold: 0.02 }).observe(hero);
    document.addEventListener('visibilitychange', kick);
    const btn = hero.querySelector('.hero__pause');
    if (btn) btn.addEventListener('click', () => {
      paused = !paused; btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play the animation' : 'Pause the animation'); kick();
    });
    kick();
  }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); hero.classList.remove('is-gl'); cancelAnimationFrame(raf); raf = 0; paused = true; });
}

// one soft round texture for the glow, the shadow, the mist and the pulses
function softTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.4, 'rgba(255,255,255,0.5)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// value noise on a hashed lattice, 0..1
function makeNoise(seed) {
  const r = mulberry(seed), P = new Uint8Array(512), G = new Float32Array(256);
  for (let i = 0; i < 256; i++) { P[i] = i; G[i] = r(); }
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const s = P[i]; P[i] = P[j]; P[j] = s; }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  const f = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255;
    const a = G[P[P[X] + Y]], b = G[P[P[X + 1] + Y]], c = G[P[P[X] + Y + 1]], d = G[P[P[X + 1] + Y + 1]];
    const u = f(xf), v = f(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
