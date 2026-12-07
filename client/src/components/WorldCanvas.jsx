import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePrefs, scrollStore, eventBus, showToast } from '../context/PrefsContext';

const PALETTE = {
  void: '#05080e',
  signal300: '#7df0b5',
  signal400: '#34e58c',
  signal600: '#12b06a',
  signal800: '#0a5c3a',
  ion400: '#5cc8ff',
  ion600: '#2a8fd6',
  node400: '#a8e05f',
  express300: '#c5cfda',
  dusk300: '#ffd9a8',
  coral400: '#ff7a66',
};

const STATION_ENV = {
  core: { fog: '#05080e', density: 0.032, glow: 1.0 },
  identity: { fog: '#060a12', density: 0.036, glow: 0.9 },
  stack: { fog: '#050910', density: 0.034, glow: 1.05 },
  deploys: { fog: '#060911', density: 0.038, glow: 0.85 },
  commits: { fog: '#050a0f', density: 0.035, glow: 0.95 },
  honors: { fog: '#070a11', density: 0.034, glow: 1.0 },
  foundation: { fog: '#05090e', density: 0.035, glow: 0.9 },
  response: { fog: '#060b12', density: 0.033, glow: 1.0 },
  finale: { fog: '#05080e', density: 0.025, glow: 1.2 },
};

const STATION_Z_SPACING = 16;

function buildOrbitRing(radius, tube, colorHex, tiltX, tiltZ, speed, segments = 128) {
  const group = new THREE.Group();
  const geo = new THREE.TorusGeometry(radius, tube, 8, segments);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  const packetGeo = new THREE.SphereGeometry(tube * 3.4, 12, 12);
  const packetMat = new THREE.MeshBasicMaterial({
    color: '#f5f8fb',
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
  });
  const packet = new THREE.Mesh(packetGeo, packetMat);
  packet.position.set(radius, 0, 0);
  group.add(packet);

  const glowGeo = new THREE.SphereGeometry(tube * 7.5, 12, 12);
  const glowMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const packetGlow = new THREE.Mesh(glowGeo, glowMat);
  packet.add(packetGlow);

  const wrapper = new THREE.Group();
  wrapper.rotation.set(tiltX, 0, tiltZ);
  wrapper.add(group);
  wrapper.userData = { group, mat, packet, speed, angle: Math.random() * Math.PI * 2 };
  return wrapper;
}

function createExitSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '600 44px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';

  const parts = [
    { text: '$ ', color: '#34e58c', glow: true },
    { text: 'exit 0', color: '#e4ecf3', glow: true },
    { text: ' — thanks for scrolling', color: '#9dadbe', glow: false },
  ];

  const widths = parts.map((p) => ctx.measureText(p.text).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + 28;
  let x = Math.max(12, (canvas.width - totalW) / 2);
  const y = canvas.height / 2;

  parts.forEach((p, idx) => {
    ctx.save();
    if (p.glow) {
      ctx.shadowColor = 'rgba(52, 229, 140, 0.55)';
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, x, y);
    ctx.restore();
    x += widths[idx];
  });

  ctx.fillStyle = 'rgba(52, 229, 140, 0.9)';
  ctx.fillRect(x + 12, y - 20, 14, 40);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function WorldCanvas() {
  const { tier, reducedMotion, finePointer, worldOn } = usePrefs();
  const containerRef = useRef(null);

  useEffect(() => {
    if (!worldOn || !containerRef.current) return;

    const container = containerRef.current;
    let disposed = false;
    let rafId = 0;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: tier === 'high',
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
      });
    } catch (err) {
      eventBus.emit('world:fallback', 'init-failed');
      return;
    }

    const maxDpr = tier === 'high' ? 1.75 : 1.25;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(PALETTE.void, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fogColor = new THREE.Color(PALETTE.void);
    scene.fog = new THREE.FogExp2(fogColor, 0.032);
    scene.background = fogColor;

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 180);
    camera.position.set(0, 0, 10);

    // Lighting
    const hemi = new THREE.HemisphereLight('#5cc8ff', '#05080e', 0.8);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight('#7df0b5', 2.0);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight('#5cc8ff', 2.2, 40);
    rimLight.position.set(-6, -2, 6);
    scene.add(rimLight);

    // Atmospheric backdrop sphere shader
    const backdropGeo = new THREE.SphereGeometry(95, 24, 16);
    const backdropMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uFog: { value: new THREE.Color(PALETTE.void) },
        uGlowA: { value: new THREE.Color('#0a5c3a') },
        uGlowB: { value: new THREE.Color('#2a8fd6') },
        uGlow: { value: 1.0 },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uFog;
        uniform vec3 uGlowA;
        uniform vec3 uGlowB;
        uniform float uGlow;
        varying vec3 vDir;
        void main() {
          float g1 = pow(max(0.0, dot(vDir, normalize(vec3(0.45, 0.4, -0.7)))), 3.0);
          float g2 = pow(max(0.0, dot(vDir, normalize(vec3(-0.6, -0.3, -0.6)))), 3.0);
          vec3 col = uFog + (uGlowA * g1 * 0.42 + uGlowB * g2 * 0.25) * uGlow;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    scene.add(backdropMesh);

    // GPU Packet Starfield
    const packetCount = tier === 'high' ? 950 : 420;
    const packetPositions = new Float32Array(packetCount * 3);
    const packetColors = new Float32Array(packetCount * 3);
    const packetSizes = new Float32Array(packetCount);
    const cPalette = [new THREE.Color(PALETTE.signal300), new THREE.Color(PALETTE.signal400), new THREE.Color(PALETTE.ion400)];

    for (let i = 0; i < packetCount; i++) {
      packetPositions[i * 3] = (Math.random() - 0.5) * 42;
      packetPositions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      packetPositions[i * 3 + 2] = -Math.random() * 190 + 15;
      const c = cPalette[i % cPalette.length];
      packetColors[i * 3] = c.r;
      packetColors[i * 3 + 1] = c.g;
      packetColors[i * 3 + 2] = c.b;
      packetSizes[i] = 1.8 + Math.random() * 3.8;
    }

    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    fieldGeo.setAttribute('aColor', new THREE.BufferAttribute(packetColors, 3));
    fieldGeo.setAttribute('aSize', new THREE.BufferAttribute(packetSizes, 1));

    const fieldMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.z += mod(uTime * 1.4 + position.z * 0.2, 16.0) - 8.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mv.z, 1.0));
          vColor = aColor;
          vAlpha = smoothstep(70.0, 4.0, -mv.z) * (0.45 + 0.35 * sin(uTime * 1.8 + position.x));
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d);
          if (r > 0.5) discard;
          float glow = pow(1.0 - r * 2.0, 2.2);
          gl_FragColor = vec4(vColor, glow * vAlpha);
        }
      `,
    });
    const packetField = new THREE.Points(fieldGeo, fieldMat);
    scene.add(packetField);

    // ─── STATION 0: CORE (Hero Draggable Core) ────────────────────────
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.5, 0.05, 0);
    scene.add(coreGroup);

    const coreInnerGroup = new THREE.Group();
    coreGroup.add(coreInnerGroup);

    // Faceted dark obsidian crystal
    const crystalGeo = new THREE.IcosahedronGeometry(1.12, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: '#0c1624',
      metalness: 0.82,
      roughness: 0.22,
      flatShading: true,
      emissive: PALETTE.signal600,
      emissiveIntensity: 0.28,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    coreInnerGroup.add(crystalMesh);

    const crystalEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(crystalGeo),
      new THREE.LineBasicMaterial({ color: PALETTE.signal300, transparent: true, opacity: 0.85 })
    );
    coreInnerGroup.add(crystalEdges);

    // Inner glowing octahedron nucleus
    const nucleusGeo = new THREE.OctahedronGeometry(0.55, 0);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: PALETTE.signal400,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    coreInnerGroup.add(nucleusMesh);

    // Vertical laser beam through core
    const beamGeo = new THREE.CylinderGeometry(0.015, 0.015, 6.2, 8);
    const beamMat = new THREE.MeshBasicMaterial({
      color: PALETTE.signal300,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    coreGroup.add(beamMesh);

    // Radar floor disc
    const floorRingGeo = new THREE.RingGeometry(1.4, 2.35, 64);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: PALETTE.signal400,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -2.2;
    coreGroup.add(floorRing);

    // 4 Orbiting Stack Rings on Core
    const coreRings = [
      buildOrbitRing(1.75, 0.016, PALETTE.ion400, 1.15, 0.22, 0.85),
      buildOrbitRing(2.05, 0.014, PALETTE.express300, 1.28, -0.35, -0.62),
      buildOrbitRing(2.35, 0.015, PALETTE.node400, 1.05, 0.42, 0.52),
      buildOrbitRing(2.65, 0.016, PALETTE.signal400, 1.38, -0.18, -0.44),
    ];
    coreRings.forEach((r) => coreInnerGroup.add(r));

    // Drag interaction on hero [data-world-grab]
    const dragState = {
      active: false,
      lastX: 0,
      lastY: 0,
      velX: 0,
      velY: 0,
      rotX: 0.12,
      rotY: -0.35,
      pulse: 0,
    };

    const onGrabDown = (e) => {
      dragState.active = true;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
    };
    const onGrabMove = (e) => {
      if (!dragState.active) return;
      const dx = e.clientX - dragState.lastX;
      const dy = e.clientY - dragState.lastY;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
      dragState.velY = dx * 0.008;
      dragState.velX = dy * 0.008;
      dragState.rotY += dragState.velY;
      dragState.rotX += dragState.velX;
    };
    const onGrabUp = () => {
      dragState.active = false;
    };

    const grabEl = document.querySelector('[data-world-grab]');
    if (grabEl) {
      grabEl.classList.add('is-live');
      grabEl.addEventListener('pointerdown', onGrabDown);
      window.addEventListener('pointermove', onGrabMove, { passive: true });
      window.addEventListener('pointerup', onGrabUp);
    }

    const unsubCoreReq = eventBus.on('core:request', () => {
      dragState.pulse = 1.0;
    });

    // ─── STATION 1: IDENTITY (About Halo) ────────────────────────────
    const identityGroup = new THREE.Group();
    identityGroup.position.set(-2.3, 0, -STATION_Z_SPACING * 1);
    scene.add(identityGroup);
    const idRings = [
      buildOrbitRing(2.1, 0.012, PALETTE.signal400, 1.2, 0.3, 0.5),
      buildOrbitRing(2.55, 0.01, PALETTE.ion400, 1.0, -0.45, -0.38),
    ];
    idRings.forEach((r) => identityGroup.add(r));

    // ─── STATION 2: STACK (Skills Polyhedron & Category Rings) ────────
    const stackGroup = new THREE.Group();
    stackGroup.position.set(2.6, 0, -STATION_Z_SPACING * 2);
    scene.add(stackGroup);

    const stackCoreGeo = new THREE.DodecahedronGeometry(0.95, 0);
    const stackCoreMesh = new THREE.Mesh(
      stackCoreGeo,
      new THREE.MeshStandardMaterial({
        color: '#0e1b29',
        metalness: 0.78,
        roughness: 0.28,
        flatShading: true,
        emissive: PALETTE.signal400,
        emissiveIntensity: 0.2,
      })
    );
    const stackEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(stackCoreGeo),
      new THREE.LineBasicMaterial({ color: PALETTE.signal300, transparent: true, opacity: 0.9 })
    );
    stackCoreMesh.add(stackEdges);
    stackGroup.add(stackCoreMesh);

    const stackRings = [
      buildOrbitRing(1.55, 0.015, PALETTE.ion400, 1.1, 0.2, 0.6),     // frontend
      buildOrbitRing(1.88, 0.015, PALETTE.node400, 1.25, -0.25, -0.5), // backend
      buildOrbitRing(2.2, 0.015, PALETTE.signal400, 1.0, 0.4, 0.45),   // database
      buildOrbitRing(2.52, 0.014, PALETTE.express300, 1.35, -0.15, -0.38), // cloud
      buildOrbitRing(2.85, 0.014, PALETTE.dusk300, 1.15, 0.32, 0.32),  // ai / languages
    ];
    stackRings.forEach((r) => stackGroup.add(r));

    // ─── STATION 3: DEPLOYS (Projects Floating Wireframe Monoliths) ───
    const deploysGroup = new THREE.Group();
    deploysGroup.position.set(0, 0, -STATION_Z_SPACING * 3);
    scene.add(deploysGroup);

    const deployColors = ['#5CC8FF', '#34E58C', '#AA00FF'];
    const deployMonoliths = deployColors.map((col, idx) => {
      const mGroup = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(1.75, 1.1, 0.14);
      const boxMat = new THREE.MeshStandardMaterial({
        color: '#0b131f',
        metalness: 0.7,
        roughness: 0.3,
        emissive: col,
        emissiveIntensity: 0.15,
      });
      const box = new THREE.Mesh(boxGeo, boxMat);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.85 })
      );
      box.add(edges);
      mGroup.add(box);
      const side = idx % 2 === 0 ? 2.8 : -2.8;
      mGroup.position.set(side, (1 - idx) * 0.4, -idx * 4.5);
      mGroup.rotation.y = side > 0 ? -0.35 : 0.35;
      deploysGroup.add(mGroup);
      return mGroup;
    });

    // ─── STATION 4: COMMITS (Git Log Helix Nodes) ────────────────────
    const commitsGroup = new THREE.Group();
    commitsGroup.position.set(0, 0, -STATION_Z_SPACING * 4);
    scene.add(commitsGroup);

    const commitNodes = [0, 1].map((idx) => {
      const nodeGeo = new THREE.SphereGeometry(0.32, 20, 20);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? PALETTE.signal400 : PALETTE.ion400,
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const halo = buildOrbitRing(0.75, 0.015, idx === 0 ? PALETTE.signal400 : PALETTE.ion400, 1.1, 0.2, 0.9);
      node.add(halo);
      node.position.set(idx === 0 ? -1.8 : 1.8, (0.5 - idx) * 0.8, -idx * 4);
      commitsGroup.add(node);
      return node;
    });

    // ─── STATION 5: HONORS (Hackathons Crystal Crown) ────────────────
    const honorsGroup = new THREE.Group();
    honorsGroup.position.set(2.4, 0, -STATION_Z_SPACING * 5);
    scene.add(honorsGroup);
    const honorGeo = new THREE.OctahedronGeometry(1.05, 0);
    const honorMesh = new THREE.Mesh(
      honorGeo,
      new THREE.MeshStandardMaterial({
        color: '#171410',
        metalness: 0.85,
        roughness: 0.2,
        flatShading: true,
        emissive: '#f59e0b',
        emissiveIntensity: 0.25,
      })
    );
    honorMesh.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(honorGeo),
        new THREE.LineBasicMaterial({ color: PALETTE.dusk300, transparent: true, opacity: 0.85 })
      )
    );
    honorsGroup.add(honorMesh);
    const honorRing = buildOrbitRing(1.75, 0.014, PALETTE.dusk300, 1.2, -0.3, 0.7);
    honorsGroup.add(honorRing);

    // ─── STATION 6: FOUNDATION (Education Stacked Slabs) ────────────
    const foundationGroup = new THREE.Group();
    foundationGroup.position.set(-2.6, 0, -STATION_Z_SPACING * 6);
    scene.add(foundationGroup);

    const slabs = [2.2, 1.75, 1.3].map((w, idx) => {
      const slabGeo = new THREE.BoxGeometry(w, 0.24, w * 0.72);
      const slabMat = new THREE.MeshStandardMaterial({
        color: '#0c1522',
        metalness: 0.72,
        roughness: 0.3,
        emissive: idx === 0 ? PALETTE.signal400 : PALETTE.ion400,
        emissiveIntensity: 0.18,
      });
      const slab = new THREE.Mesh(slabGeo, slabMat);
      slab.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(slabGeo),
          new THREE.LineBasicMaterial({ color: idx === 0 ? PALETTE.signal300 : PALETTE.ion400, transparent: true, opacity: 0.8 })
        )
      );
      slab.position.y = (idx - 1) * 0.78;
      foundationGroup.add(slab);
      return slab;
    });

    // ─── STATION 7: RESPONSE (Contact Signal Dish & Burst) ───────────
    const responseGroup = new THREE.Group();
    responseGroup.position.set(2.5, 0, -STATION_Z_SPACING * 7);
    scene.add(responseGroup);

    const signalState = { burst: 0, color: new THREE.Color(PALETTE.signal400) };
    const responseRings = [1.0, 1.5, 2.0].map((r, idx) =>
      buildOrbitRing(r, 0.014, idx % 2 === 0 ? PALETTE.signal400 : PALETTE.ion400, 1.0 + idx * 0.15, idx * 0.2, 0.65 - idx * 0.15)
    );
    responseRings.forEach((r) => responseGroup.add(r));

    const unsubSent = eventBus.on('contact:sent', () => {
      signalState.burst = 1.0;
      signalState.color.set(PALETTE.signal400);
    });
    const unsubErr = eventBus.on('contact:error', () => {
      signalState.burst = 1.0;
      signalState.color.set(PALETTE.coral400);
    });

    // ─── STATION 8: FINALE ($ exit 0 Hologram + Route Wire) ──────────
    const finaleGroup = new THREE.Group();
    finaleGroup.position.set(0, 0.6, -STATION_Z_SPACING * 8 - 8);
    scene.add(finaleGroup);

    const signTex = createExitSignTexture();
    const signGeo = new THREE.PlaneGeometry(8.6, 1.21);
    const signMat = new THREE.MeshBasicMaterial({
      map: signTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    });
    const signMesh = new THREE.Mesh(signGeo, signMat);
    finaleGroup.add(signMesh);

    // Glowing Spine / Route Wire connecting all stations
    const spinePoints = [
      new THREE.Vector3(2.2, 0, 0),
      new THREE.Vector3(-1.8, 0.2, -STATION_Z_SPACING * 1),
      new THREE.Vector3(2.0, -0.1, -STATION_Z_SPACING * 2),
      new THREE.Vector3(0, 0.2, -STATION_Z_SPACING * 3),
      new THREE.Vector3(0, -0.1, -STATION_Z_SPACING * 4),
      new THREE.Vector3(1.8, 0.15, -STATION_Z_SPACING * 5),
      new THREE.Vector3(-2.0, -0.15, -STATION_Z_SPACING * 6),
      new THREE.Vector3(2.0, 0.1, -STATION_Z_SPACING * 7),
      new THREE.Vector3(0, 0, -STATION_Z_SPACING * 8),
    ];
    const routeCurve = new THREE.CatmullRomCurve3(spinePoints);
    const routeGeo = new THREE.TubeGeometry(routeCurve, 220, 0.025, 6, false);
    const routeMat = new THREE.MeshBasicMaterial({
      color: PALETTE.signal400,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const routeMesh = new THREE.Mesh(routeGeo, routeMat);
    scene.add(routeMesh);

    // Traveling route packets
    const routePacketCount = 12;
    const routePackets = Array.from({ length: routePacketCount }, (_, i) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? PALETTE.signal300 : PALETTE.ion400,
          blending: THREE.AdditiveBlending,
        })
      );
      scene.add(m);
      return { mesh: m, offset: i / routePacketCount };
    });

    // Resize listener
    const updateCameraFov = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = aspect < 0.85 ? 58 : 46;
      camera.updateProjectionMatrix();
    };
    updateCameraFov();

    const onResize = () => {
      if (disposed) return;
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      updateCameraFov();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(w, h);
      fieldMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };
    window.addEventListener('resize', onResize, { passive: true });

    // WebGL Context Loss
    const onContextLost = (e) => {
      e.preventDefault();
      eventBus.emit('world:fallback', 'context-lost');
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // Animation state
    const envKeys = ['core', 'identity', 'stack', 'deploys', 'commits', 'honors', 'foundation', 'response', 'finale'];
    let camZ = 8.5;
    let camX = 0;
    let camY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    const targetFog = new THREE.Color();

    const updateRing = (wrapper, dt, speedMul = 1) => {
      const ud = wrapper.userData;
      ud.angle += ud.speed * dt * speedMul;
      ud.packet.position.set(
        Math.cos(ud.angle) * wrapper.children[0].children[0].geometry.parameters.radius,
        Math.sin(ud.angle) * wrapper.children[0].children[0].geometry.parameters.radius,
        0
      );
    };

    const animate = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!reducedMotion) elapsed += dt;

      // Scroll progress along 0 .. 8 stations
      const p = Math.max(0, Math.min(1, scrollStore.progress));
      const maxStation = envKeys.length - 1;
      const stationFloat = p * maxStation;
      const idxA = Math.min(maxStation, Math.floor(stationFloat));
      const idxB = Math.min(maxStation, idxA + 1);
      const frac = stationFloat - idxA;

      const envA = STATION_ENV[envKeys[idxA]];
      const envB = STATION_ENV[envKeys[idxB]];
      targetFog.set(envA.fog).lerp(new THREE.Color(envB.fog), frac);
      scene.fog.color.copy(targetFog);
      scene.fog.density = envA.density + (envB.density - envA.density) * frac;
      scene.background.copy(targetFog);
      backdropMat.uniforms.uFog.value.copy(targetFog);
      backdropMat.uniforms.uGlow.value = envA.glow + (envB.glow - envA.glow) * frac;

      // Camera target along Z + subtle lateral sway
      const isDesktop = window.innerWidth >= 1024;
      const targetZ = 8.8 - stationFloat * STATION_Z_SPACING;
      const targetX = isDesktop ? Math.sin(stationFloat * 0.85) * 0.55 : 0;
      const targetY = Math.cos(stationFloat * 0.65) * 0.18;

      const smooth = 1 - Math.exp(-5.5 * dt);
      camZ += (targetZ - camZ) * smooth;
      camX += (targetX - camX) * smooth;
      camY += (targetY - camY) * smooth;

      const mx = finePointer ? scrollStore.pointer.x : 0;
      const my = finePointer ? scrollStore.pointer.y : 0;
      ptrX += (mx - ptrX) * smooth;
      ptrY += (my - ptrY) * smooth;

      camera.position.set(camX + ptrX * 0.45, camY + ptrY * 0.28, camZ);
      camera.lookAt(camX * 0.4, camY * 0.3, camZ - 11);
      camera.rotation.z = -ptrX * 0.025;

      backdropMesh.position.copy(camera.position);
      fieldMat.uniforms.uTime.value = elapsed;

      // Core station animation + drag inertia
      const mobileCoreX = isDesktop ? 2.45 : 0;
      const mobileCoreY = isDesktop ? 0.05 : -0.35;
      const mobileScale = isDesktop ? 1 : 0.78;
      coreGroup.position.set(mobileCoreX, mobileCoreY + Math.sin(elapsed * 1.1) * 0.08, 0);

      identityGroup.position.x = isDesktop ? -2.3 : 0;
      stackGroup.position.x = isDesktop ? 2.6 : 0;
      honorsGroup.position.x = isDesktop ? 2.4 : 0;
      foundationGroup.position.x = isDesktop ? -2.6 : 0;
      responseGroup.position.x = isDesktop ? 2.5 : 0;

      if (!dragState.active) {
        dragState.velX *= 0.94;
        dragState.velY *= 0.94;
        dragState.rotY += dragState.velY + (reducedMotion ? 0 : dt * 0.22);
        dragState.rotX += dragState.velX;
        dragState.rotX += (0.12 - dragState.rotX) * 0.02;
      }
      coreInnerGroup.rotation.set(dragState.rotX, dragState.rotY, 0);
      nucleusMesh.rotation.y = -elapsed * 0.8;
      nucleusMesh.rotation.x = elapsed * 0.5;

      if (dragState.pulse > 0.01) {
        dragState.pulse *= 0.92;
        coreInnerGroup.scale.setScalar(mobileScale * (1 + dragState.pulse * 0.16));
      } else {
        coreInnerGroup.scale.setScalar(mobileScale);
      }

      coreRings.forEach((r) => updateRing(r, dt, 1 + dragState.pulse * 2));
      idRings.forEach((r) => updateRing(r, dt));
      identityGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.2;

      // Skills stack station
      stackCoreMesh.rotation.y = elapsed * 0.35;
      stackCoreMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
      stackRings.forEach((r, idx) => {
        updateRing(r, dt);
        const hovered = scrollStore.hoveredSkillRing === idx;
        r.userData.mat.opacity += ((hovered ? 1.0 : 0.65) - r.userData.mat.opacity) * 0.12;
      });

      // Deploys monoliths
      deployMonoliths.forEach((m, idx) => {
        m.position.y = (1 - idx) * 0.4 + Math.sin(elapsed * 0.9 + idx * 1.5) * 0.14;
        m.rotation.x = Math.sin(elapsed * 0.6 + idx) * 0.06;
      });

      // Commits nodes
      commitNodes.forEach((n, idx) => {
        n.children.forEach((c) => updateRing(c, dt));
        n.position.y = (0.5 - idx) * 0.8 + Math.sin(elapsed + idx) * 0.08;
      });

      // Honors crystal
      honorMesh.rotation.y = elapsed * 0.45;
      honorMesh.position.y = Math.sin(elapsed * 1.1) * 0.12;
      updateRing(honorRing, dt);

      // Foundation slabs
      slabs.forEach((s, idx) => {
        s.rotation.y = elapsed * (0.18 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
      });

      // Response station
      if (signalState.burst > 0.01) signalState.burst *= 0.94;
      responseRings.forEach((r, idx) => {
        updateRing(r, dt, 1 + signalState.burst * 3);
        r.scale.setScalar(1 + signalState.burst * 0.2 * (idx + 1));
      });

      // Route packets
      routePackets.forEach((rp) => {
        const u = (rp.offset + elapsed * 0.035) % 1;
        routeCurve.getPointAt(u, rp.mesh.position);
      });

      // Finale sign gentle float
      finaleGroup.position.y = 0.55 + Math.sin(elapsed * 0.8) * 0.08;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);
    container.style.opacity = '1';
    eventBus.emit('world:ready');

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onGrabMove);
      window.removeEventListener('pointerup', onGrabUp);
      if (grabEl) {
        grabEl.classList.remove('is-live');
        grabEl.removeEventListener('pointerdown', onGrabDown);
      }
      unsubCoreReq();
      unsubSent();
      unsubErr();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      signTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [worldOn, tier, reducedMotion, finePointer]);

  if (!worldOn) return null;

  return (
    <div
      ref={containerRef}
      className="world-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0,
        transition: 'opacity 700ms cubic-bezier(0.65, 0, 0.35, 1)',
        background: PALETTE.void,
      }}
    />
  );
}
