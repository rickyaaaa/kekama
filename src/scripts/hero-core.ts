/**
 * KEKAMA hero: the optical intelligence core in a scanned landscape.
 * Rolling blue terrain rendered as solid hills plus a point-cloud scan,
 * fading into atmospheric haze; a glass core rests in a valley while two
 * large optical lenses sit in the hills either side. Data motes rise from
 * the land and signals arc into the core. One still frame under reduced motion.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type Opts = { reducedMotion: boolean };

const FOG = 0xc8d8f5;

// Terrain height field (world units). Valley at the origin cradles the core;
// hills rise toward the sides and the foreground.
function terrainY(x: number, z: number) {
  const n =
    0.5 * Math.sin(x * 0.33 + z * 0.21) +
    0.32 * Math.cos(x * 0.78 - z * 0.43) +
    0.17 * Math.sin(x * 1.7 + z * 1.25) +
    0.08 * Math.sin(x * 3.6 - z * 2.7);
  const ax = Math.abs(x);
  const sides = smooth(2.6, 9, ax) * 1.5;
  const fore = Math.max(0, z + 1.5) * 0.12 * (0.4 + smooth(1.5, 7, ax));
  const cradle = -1.05 * Math.exp(-(x * x + (z - 0.2) * (z - 0.2)) / 5.5);
  return -1.15 + n * (0.55 + smooth(1, 8, ax) * 0.6) + sides + fore + cradle;
}
function smooth(a: number, b: number, v: number) {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function mountHeroCore(container: HTMLElement, { reducedMotion }: Opts) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  container.appendChild(canvas);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const rnd = mulberry32(11);

  // Sky
  const sky = document.createElement('canvas');
  sky.width = 4;
  sky.height = 512;
  const sctx = sky.getContext('2d')!;
  const sg = sctx.createLinearGradient(0, 0, 0, 512);
  sg.addColorStop(0, '#f3f6fd');
  sg.addColorStop(0.32, '#e4ecfa');
  sg.addColorStop(0.5, '#cadaf6');
  sg.addColorStop(0.62, '#b4caf1');
  sg.addColorStop(1, '#9fb9ec');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 4, 512);
  const skyTex = new THREE.CanvasTexture(sky);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = skyTex;
  scene.fog = new THREE.Fog(FOG, 15, 50);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
  const camBase = new THREE.Vector3(0, 2.4, 13);
  const lookAt = new THREE.Vector3(0, 1.6, 0);

  scene.add(new THREE.HemisphereLight(0xf4f7ff, 0x1b3c96, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-6, 9, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xa9c4f7, 1.6);
  rim.position.set(7, 3, -6);
  scene.add(rim);

  const root = new THREE.Group();
  scene.add(root);

  // ── Terrain: solid hills ───────────────────────────────────
  const tGeo = new THREE.PlaneGeometry(64, 44, 256, 176);
  tGeo.rotateX(-Math.PI / 2);
  tGeo.translate(0, 0, -15);
  const tPos = tGeo.attributes.position as THREE.BufferAttribute;
  const tCol = new Float32Array(tPos.count * 3);
  const cLow = new THREE.Color(0x12338c);
  const cHigh = new THREE.Color(0x3d6dd6);
  const cNear = new THREE.Color(0x0b246b);
  const tmp = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    const y = terrainY(x, z);
    tPos.setY(i, y);
    const hT = Math.min(1, Math.max(0, (y + 1.6) / 2.6));
    tmp.copy(cLow).lerp(cHigh, hT);
    tmp.lerp(cNear, smooth(-2, 4, z) * 0.45);
    tCol[i * 3] = tmp.r;
    tCol[i * 3 + 1] = tmp.g;
    tCol[i * 3 + 2] = tmp.b;
  }
  tGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3));
  tGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(
    tGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05, envMapIntensity: 0.4 }),
  );
  root.add(terrain);

  // ── Terrain: point-cloud scan ──────────────────────────────
  const dotTex = makeDot();
  const CORE = new THREE.Vector3(0, -0.05, 0.2);
  const scanCount = 70000;
  const sPos = new Float32Array(scanCount * 3);
  const sCol = new Float32Array(scanCount * 3);
  const pale = new THREE.Color(0xdbe7ff);
  const mid = new THREE.Color(0x8fb0f2);
  const glow = new THREE.Color(0xffffff);
  for (let i = 0; i < scanCount; i++) {
    const x = (rnd() - 0.5) * 60;
    const z = 4.5 - 40 * Math.pow(rnd(), 1.35);
    const y = terrainY(x, z) + 0.025;
    sPos[i * 3] = x;
    sPos[i * 3 + 1] = y;
    sPos[i * 3 + 2] = z;
    const hT = Math.min(1, Math.max(0, (y + 1.2) / 2.2));
    tmp.copy(mid).lerp(pale, hT * 0.8 + rnd() * 0.2);
    const d = Math.hypot(x - CORE.x, z - CORE.z);
    tmp.lerp(glow, Math.max(0, 1 - d / 4.2) * 0.9);
    sCol[i * 3] = tmp.r;
    sCol[i * 3 + 1] = tmp.g;
    sCol[i * 3 + 2] = tmp.b;
  }
  const scanGeo = new THREE.BufferGeometry();
  scanGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  scanGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  const scan = new THREE.Points(
    scanGeo,
    new THREE.PointsMaterial({ size: 0.04, map: dotTex, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  root.add(scan);

  // Sparse bright nodes on ridges
  const nodeCount = 900;
  const nPos = new Float32Array(nodeCount * 3);
  for (let i = 0; i < nodeCount; i++) {
    const x = (rnd() - 0.5) * 50;
    const z = 4 - 34 * Math.pow(rnd(), 1.2);
    nPos[i * 3] = x;
    nPos[i * 3 + 1] = terrainY(x, z) + 0.05;
    nPos[i * 3 + 2] = z;
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nPos, 3));
  root.add(
    new THREE.Points(
      nodeGeo,
      new THREE.PointsMaterial({ size: 0.11, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false }),
    ),
  );

  // ── Glass material family ──────────────────────────────────
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.035,
    transmission: 1,
    thickness: 2.2,
    ior: 1.47,
    attenuationColor: new THREE.Color(0xb7cdf7),
    attenuationDistance: 8,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    iridescence: 0.4,
    iridescenceIOR: 1.3,
    envMapIntensity: 1.25,
  });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xf2f5fb, metalness: 1, roughness: 0.16 });

  // ── The core ───────────────────────────────────────────────
  const coreGroup = new THREE.Group();
  coreGroup.position.copy(CORE);
  root.add(coreGroup);
  const CORE_R = 1.2;
  coreGroup.add(new THREE.Mesh(new THREE.SphereGeometry(CORE_R, 128, 128), glass));

  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 64, 64),
    new THREE.MeshStandardMaterial({ color: 0x2459cf, emissive: new THREE.Color(0x3a74f5), emissiveIntensity: 1.25, roughness: 0.3 }),
  );
  coreGroup.add(nucleus);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 32), new THREE.MeshBasicMaterial({ color: 0xeef4ff }));
  pupil.position.set(0.16, 0.13, 0.36);
  coreGroup.add(pupil);
  const coreLight = new THREE.PointLight(0x6d98f7, 9, 9, 1.5);
  coreGroup.add(coreLight);

  const irisMat = new THREE.MeshStandardMaterial({ color: 0xe4edff, emissive: new THREE.Color(0x7aa3f4), emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.25 });
  const iris: THREE.Mesh[] = [];
  [
    [0.74, 0.009, 0.3, 0.2],
    [0.92, 0.007, -0.6, 0.9],
    [1.1, 0.006, 1.2, -0.4],
  ].forEach(([r, t, rx, ry]) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 12, 200), irisMat);
    m.rotation.set(rx, ry, 0);
    coreGroup.add(m);
    iris.push(m);
  });

  // Orbit trace around the core
  const trace = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.005, 8, 300),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }),
  );
  trace.rotation.set(Math.PI / 2 - 0.16, 0.06, 0);
  coreGroup.add(trace);

  // ── Lenses set into the landscape ──────────────────────────
  type Lens = { group: THREE.Group; base: THREE.Vector3; rot: THREE.Euler; phase: number; x0: number; z: number; r: number };
  const lenses: Lens[] = [];
  const makeLens = (r: number) => {
    const g = new THREE.Group();
    const lensGlass = glass.clone();
    lensGlass.thickness = 1.1;
    lensGlass.attenuationColor = new THREE.Color(0x9dbaf3);
    lensGlass.attenuationDistance = 1.6;
    lensGlass.iridescence = 0.8;
    lensGlass.iridescenceThicknessRange = [180, 520];
    const disc = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 48), lensGlass);
    disc.scale.set(1, 1, 0.17);
    g.add(disc);
    const rimRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.015, r * 1.015, r * 0.26, 128, 1, true), chrome);
    rimRing.rotation.x = Math.PI / 2;
    g.add(rimRing);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(r * 1.015, r * 0.022, 16, 160), chrome);
    lip.position.z = r * 0.13;
    g.add(lip);
    const lip2 = lip.clone();
    lip2.position.z = -r * 0.13;
    g.add(lip2);
    const tick = new THREE.Mesh(new THREE.TorusGeometry(r * 0.82, 0.006, 8, 160, Math.PI * 0.6), chrome);
    tick.rotation.z = 0.5;
    g.add(tick);
    return g;
  };
  [
    { r: 0.95, p: [-4.6, 0, -0.8], rot: [0.06, 0.62, 0.1] },
    { r: 1.1, p: [4.9, 0, -1.6], rot: [0.04, -0.66, -0.08] },
  ].forEach((s, i) => {
    const g = makeLens(s.r);
    const y = terrainY(s.p[0], s.p[2]) + s.r * 0.62;
    const base = new THREE.Vector3(s.p[0], y, s.p[2]);
    g.position.copy(base);
    const rot = new THREE.Euler(s.rot[0], s.rot[1], s.rot[2]);
    g.rotation.copy(rot);
    root.add(g);
    lenses.push({ group: g, base, rot, phase: i * 2.1, x0: s.p[0], z: s.p[2], r: s.r });
  });

  // A small lens orbiting the core
  const orbiter = makeLens(0.34);
  root.add(orbiter);

  // ── Signals arcing into the core ───────────────────────────
  const glowTex = makeGlow();
  type Signal = { curve: THREE.QuadraticBezierCurve3; pulse: THREE.Sprite; t: number; speed: number };
  const signals: Signal[] = [];
  const arcMat = new THREE.LineBasicMaterial({ color: 0xe3edff, transparent: true, opacity: 0.55 });
  const anchors = [
    [-7.5, -3], [-3.6, 1.8], [-9.5, -8], [-2.2, -6], [3.2, 2.2], [8.2, -3.5],
    [2.6, -7.5], [10.5, -9], [-12, -12], [5, -14],
  ];
  anchors.forEach(([x, z], idx) => {
    const start = new THREE.Vector3(x, terrainY(x, z) + 0.05, z);
    const dir = new THREE.Vector3(x - CORE.x, 0, z - CORE.z).normalize();
    const end = CORE.clone().add(dir.multiplyScalar(CORE_R * 0.98)).add(new THREE.Vector3(0, 0.2, 0));
    const midP = start.clone().lerp(end, 0.5);
    midP.y += 1.8 + (idx % 3) * 0.45;
    const curve = new THREE.QuadraticBezierCurve3(start, midP, end);
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), arcMat));
    const pulse = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pulse.scale.setScalar(0.38);
    root.add(pulse);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xcfe0ff, transparent: true, depthWrite: false }));
    marker.position.copy(start);
    marker.scale.setScalar(0.42);
    root.add(marker);
    signals.push({ curve, pulse, t: rnd(), speed: 0.1 + rnd() * 0.1 });
  });

  // Light pooling beneath the core
  const pool = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xb8d0ff, transparent: true, depthWrite: false, opacity: 0.9, blending: THREE.AdditiveBlending }));
  pool.position.set(CORE.x, terrainY(0, 0.2) + 0.25, CORE.z + 0.4);
  pool.scale.set(7, 1.6, 1);
  root.add(pool);

  // ── Data motes rising from the land ────────────────────────
  const moteCount = 600;
  const mPos = new Float32Array(moteCount * 3);
  const mSeed = new Float32Array(moteCount * 4);
  for (let i = 0; i < moteCount; i++) {
    const x = (rnd() - 0.5) * 26;
    const z = 3 - rnd() * 16;
    mSeed[i * 4] = x;
    mSeed[i * 4 + 1] = z;
    mSeed[i * 4 + 2] = rnd();
    mSeed[i * 4 + 3] = 0.08 + rnd() * 0.18;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
  root.add(new THREE.Points(moteGeo, new THREE.PointsMaterial({ size: 0.05, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false })));
  const updateMotes = (t: number) => {
    for (let i = 0; i < moteCount; i++) {
      const x = mSeed[i * 4];
      const z = mSeed[i * 4 + 1];
      const life = (mSeed[i * 4 + 2] + t * mSeed[i * 4 + 3] * 0.25) % 1;
      mPos[i * 3] = x + Math.sin(t * 0.4 + i) * 0.15;
      mPos[i * 3 + 1] = terrainY(x, z) + life * 4.2;
      mPos[i * 3 + 2] = z;
    }
    moteGeo.attributes.position.needsUpdate = true;
  };

  // ── Interaction ────────────────────────────────────────────
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollP = 0;
  if (!reducedMotion) {
    container.addEventListener('pointermove', (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    window.addEventListener(
      'scroll',
      () => {
        const r = container.getBoundingClientRect();
        scrollP = Math.min(1, Math.max(0, -r.top / r.height));
      },
      { passive: true },
    );
  }

  // ── Sizing ─────────────────────────────────────────────────
  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Narrow screens: widen the lens and pull the view down so the core
    // stays below the copy and both lenses remain partly in frame.
    const narrow = Math.max(0, 1.5 - camera.aspect);
    camera.fov = 30 + narrow * 26;
    camBase.set(0, 2.4 + narrow * 1.2, 13 + narrow * 1.5);
    // Frame the core just below wherever the copy ends (layout box, so the
    // scroll parallax transform does not move it): top of core ≈ copy + gap.
    const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = camBase.z - CORE.z;
    const rFrac = CORE_R / dist / (2 * halfTan);
    const copyEl = container.parentElement?.querySelector<HTMLElement>('[data-hero-copy]');
    const copyEnd = copyEl && h ? (copyEl.offsetTop + copyEl.offsetHeight) / h : 0.55;
    const c = Math.min(0.86, Math.max(0.66, copyEnd + 0.045 + rFrac));
    const aCore = Math.atan((CORE.y - camBase.y) / dist);
    const v = aCore + Math.atan((2 * c - 1) * halfTan);
    lookAt.set(0, camBase.y + camBase.z * Math.tan(v), 0);
    camera.updateProjectionMatrix();
    // Wide screens: spread the lenses with the frame so they keep their
    // place in the composition instead of drifting toward the centre.
    const spread = Math.min(1.55, Math.max(1, camera.aspect / 1.72));
    lenses.forEach((l) => {
      const x = l.x0 * spread;
      l.base.set(x, terrainY(x, l.z) + l.r * 0.62, l.z);
      l.group.position.copy(l.base);
    });
  };
  resize();

  // ── Loop ───────────────────────────────────────────────────
  const timer = new THREE.Timer();
  let lastT = 3;
  let running = false;
  let raf = 0;

  const render = (t: number) => {
    lastT = t;
    pointer.x += (pointer.tx - pointer.x) * 0.035;
    pointer.y += (pointer.ty - pointer.y) * 0.035;
    camera.position.set(camBase.x + pointer.x * 0.6, camBase.y - pointer.y * 0.25 + scrollP * 1.4, camBase.z - scrollP * 1.5);
    camera.lookAt(lookAt.x + pointer.x * 0.15, lookAt.y + scrollP * 0.3, lookAt.z);

    coreGroup.position.y = CORE.y + Math.sin(t * 0.7) * 0.07;
    nucleus.scale.setScalar(1 + Math.sin(t * 1.5) * 0.035);
    coreLight.intensity = 8.5 + Math.sin(t * 1.5) * 1.5;
    iris[0].rotation.z = t * 0.32;
    iris[1].rotation.x = -0.6 + t * 0.2;
    iris[2].rotation.y = -0.4 - t * 0.26;
    trace.rotation.z = t * 0.04;

    lenses.forEach((l) => {
      l.group.position.y = l.base.y + Math.sin(t * 0.55 + l.phase) * 0.06;
      l.group.rotation.set(l.rot.x, l.rot.y + Math.sin(t * 0.3 + l.phase) * 0.06, l.rot.z);
    });
    const a = t * 0.22 + 1.2;
    orbiter.position.set(CORE.x + Math.cos(a) * 2.35, coreGroup.position.y + Math.sin(a) * 0.4, CORE.z + Math.sin(a) * 2.35 * 0.55);
    orbiter.quaternion.copy(camera.quaternion);
    orbiter.rotateY(0.5 + Math.sin(t * 0.4) * 0.2);

    signals.forEach((s) => {
      const tt = reducedMotion ? s.t : (s.t + t * s.speed) % 1;
      s.curve.getPoint(tt, s.pulse.position);
      (s.pulse.material as THREE.SpriteMaterial).opacity = 0.2 + Math.sin(tt * Math.PI) * 0.8;
    });
    updateMotes(t);
    renderer.render(scene, camera);
  };

  const loop = (ts: number) => {
    raf = requestAnimationFrame(loop);
    timer.update(ts);
    render(3 + timer.getElapsed());
  };
  const start = () => {
    if (running || reducedMotion) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const ro = new ResizeObserver(() => {
    resize();
    if (!running) render(lastT);
  });
  ro.observe(container);
  const copyNode = container.parentElement?.querySelector('[data-hero-copy]');
  if (copyNode) ro.observe(copyNode);
  const vis = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0 });
  vis.observe(container);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  render(lastT);
  container.classList.add('is-rendered');

  return {
    destroy() {
      stop();
      vis.disconnect();
      ro.disconnect();
      renderer.dispose();
    },
  };
}

function makeDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
function makeGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(200,220,255,0.9)');
  g.addColorStop(0.5, 'rgba(110,150,235,0.28)');
  g.addColorStop(1, 'rgba(110,150,235,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
