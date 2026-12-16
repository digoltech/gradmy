import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  createCodeEditorTexture,
  createBrowserTexture,
  createMobileScreenTexture,
} from "./textures.js";
import {
  createGraduationCap,
  createPythonSymbol,
  createNeuralNetwork,
  createPanelCard,
  createGlassSphere,
  createGeometricAccent,
  createOrbitalRings,
  createParticleField,
} from "./objects.js";

export class UniverseScene {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.reducedMotion = reducedMotion;
    this.isDisposed = false;
    this.rafId = null;
    this.clock = new THREE.Clock();

    this.pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.floaters = [];

    this._initRenderer();
    this._initScene();
    this._initLighting();
    this._buildUniverse();
    this._bindEvents();
    this._startLoop();
  }

  _initRenderer() {
    const width = this.canvas.clientWidth || 600;
    const height = this.canvas.clientHeight || 520;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
  }

  _initScene() {
    this.scene = new THREE.Scene();

    // Subtle studio environment reflections for glass & satin materials
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this._envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this._envRT.texture;
    pmremGenerator.dispose();

    const width = this.canvas.clientWidth || 600;
    const height = this.canvas.clientHeight || 520;
    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    this.camera.position.set(0, 0.12, 7.05);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);
  }

  _initLighting() {
    const hemiLight = new THREE.HemisphereLight(0xf5faff, 0x9bd2f5, 1.15);
    this.scene.add(hemiLight);

    // Key light (soft crisp studio white-blue)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(4, 6, 6);
    this.scene.add(keyLight);

    // Secondary blue rim light
    const rimLight = new THREE.DirectionalLight(0x36a9e8, 1.45);
    rimLight.position.set(-5, 2, -4);
    this.scene.add(rimLight);

    // Subtle under-bounce light
    const fillLight = new THREE.PointLight(0x0786c9, 1.2, 14);
    fillLight.position.set(0, -3.5, 3);
    this.scene.add(fillLight);
  }

  _registerFloater(mesh, config) {
    this.floaters.push({
      mesh,
      basePos: mesh.position.clone(),
      baseRot: mesh.rotation.clone(),
      ampY: config.ampY ?? 0.1,
      ampX: config.ampX ?? 0.03,
      speed: config.speed ?? 0.8,
      phase: config.phase ?? Math.random() * Math.PI * 2,
      rotSpeed: config.rotSpeed ?? { x: 0, y: 0.12, z: 0 },
    });
  }

  _buildUniverse() {
    const isCompact = window.innerWidth < 820;

    // 1. Central 3D Graduation Cap
    this.cap = createGraduationCap();
    this.cap.position.set(0, 0.08, 0.15);
    this.cap.scale.setScalar(isCompact ? 0.88 : 1.0);
    this.rootGroup.add(this.cap);
    this._registerFloater(this.cap, {
      ampY: 0.12,
      ampX: 0.02,
      speed: 0.72,
      phase: 0,
      rotSpeed: { x: 0.03, y: 0.16, z: 0.02 },
    });

    // 2. Orbital Blue Rings
    this.rings = createOrbitalRings();
    this.rootGroup.add(this.rings);

    // 3. Python-inspired 3D Symbol
    const python = createPythonSymbol();
    python.position.set(-1.62, 1.02, 0.35);
    python.rotation.set(0.18, 0.35, -0.1);
    python.scale.setScalar(isCompact ? 0.76 : 0.92);
    this.rootGroup.add(python);
    this._registerFloater(python, {
      ampY: 0.13,
      speed: 0.92,
      phase: 1.1,
      rotSpeed: { x: 0.05, y: 0.22, z: 0.04 },
    });

    // 4. AI Neural Network Visual
    const neural = createNeuralNetwork();
    neural.position.set(1.56, 1.08, -0.15);
    neural.scale.setScalar(isCompact ? 0.82 : 0.96);
    this.rootGroup.add(neural);
    this._registerFloater(neural, {
      ampY: 0.11,
      speed: 0.65,
      phase: 2.4,
      rotSpeed: { x: 0.08, y: -0.18, z: 0.05 },
    });

    // 5. Floating Code Editor Panel
    const codePanel = createPanelCard(createCodeEditorTexture(), 1.38, 0.9, 0.045);
    codePanel.position.set(-1.68, -0.78, 0.48);
    codePanel.rotation.set(-0.08, 0.32, 0.05);
    codePanel.scale.setScalar(isCompact ? 0.78 : 0.95);
    this.rootGroup.add(codePanel);
    this._registerFloater(codePanel, {
      ampY: 0.09,
      ampX: 0.04,
      speed: 0.78,
      phase: 3.3,
      rotSpeed: { x: 0.02, y: 0.05, z: 0.015 },
    });

    // 6. Miniature Browser Interface
    const browserPanel = createPanelCard(createBrowserTexture(), 1.32, 0.9, 0.04);
    browserPanel.position.set(1.68, -0.38, -0.22);
    browserPanel.rotation.set(0.06, -0.36, -0.04);
    browserPanel.scale.setScalar(isCompact ? 0.76 : 0.92);
    this.rootGroup.add(browserPanel);
    this._registerFloater(browserPanel, {
      ampY: 0.1,
      ampX: 0.03,
      speed: 0.68,
      phase: 4.5,
      rotSpeed: { x: -0.02, y: -0.06, z: 0.01 },
    });

    // 7. Mobile Application Screen
    const mobilePanel = createPanelCard(createMobileScreenTexture(), 0.64, 1.18, 0.055);
    mobilePanel.position.set(0.95, -1.24, 0.65);
    mobilePanel.rotation.set(-0.12, -0.24, 0.07);
    mobilePanel.scale.setScalar(isCompact ? 0.78 : 0.9);
    this.rootGroup.add(mobilePanel);
    this._registerFloater(mobilePanel, {
      ampY: 0.12,
      speed: 0.85,
      phase: 5.2,
      rotSpeed: { x: 0.03, y: -0.08, z: -0.02 },
    });

    // 8. Abstract Glass Spheres
    const glassConfigs = [
      { pos: [-0.85, 1.52, -0.45], r: 0.24, speed: 0.54, phase: 0.6 },
      { pos: [1.18, 0.34, 0.75], r: 0.18, speed: 0.62, phase: 2.1 },
      { pos: [-1.05, -1.45, -0.3], r: 0.21, speed: 0.49, phase: 3.9 },
    ];
    glassConfigs.forEach((cfg) => {
      const sphere = createGlassSphere(cfg.r);
      sphere.position.set(...cfg.pos);
      this.rootGroup.add(sphere);
      this._registerFloater(sphere, {
        ampY: 0.14,
        ampX: 0.05,
        speed: cfg.speed,
        phase: cfg.phase,
        rotSpeed: { x: 0.04, y: 0.06, z: 0 },
      });
    });

    // 9. Geometric Accents
    const geoConfigs = [
      { type: "octahedron", pos: [0.32, 1.62, 0.25], scale: 0.85, speed: 0.95 },
      { type: "torus", pos: [-2.18, 0.18, -0.35], scale: 0.9, speed: 0.7 },
      { type: "icosahedron", pos: [2.15, 0.42, -0.45], scale: 0.75, speed: 0.82 },
    ];
    geoConfigs.forEach((cfg, idx) => {
      if (isCompact && idx === 2) return;
      const shape = createGeometricAccent(cfg.type);
      shape.position.set(...cfg.pos);
      shape.scale.setScalar(cfg.scale);
      this.rootGroup.add(shape);
      this._registerFloater(shape, {
        ampY: 0.11,
        speed: cfg.speed,
        phase: idx * 1.7,
        rotSpeed: { x: 0.22, y: 0.28, z: 0.12 },
      });
    });

    // 10. Floating Particles (lighter density on mobile/tablet)
    const particleCount = isCompact ? 38 : window.innerWidth < 1024 ? 60 : 95;
    this.particles = createParticleField(particleCount);
    this.rootGroup.add(this.particles);
  }

  _bindEvents() {
    this._onPointerMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.pointer.targetX = Math.max(-1, Math.min(1, nx));
      this.pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    this._onResize = () => {
      if (this.isDisposed) return;
      const width = this.canvas.clientWidth;
      const height = this.canvas.clientHeight;
      if (!width || !height) return;

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height, false);
    };

    window.addEventListener("pointermove", this._onPointerMove, { passive: true });
    this._resizeObserver = new ResizeObserver(this._onResize);
    this._resizeObserver.observe(this.canvas);
  }

  _startLoop() {
    const animate = () => {
      if (this.isDisposed) return;
      this.rafId = requestAnimationFrame(animate);

      const t = this.clock.getElapsedTime();

      if (!this.reducedMotion) {
        // Smooth pointer parallax damping
        this.pointer.x += (this.pointer.targetX - this.pointer.x) * 0.045;
        this.pointer.y += (this.pointer.targetY - this.pointer.y) * 0.045;

        this.rootGroup.rotation.y = this.pointer.x * 0.16;
        this.rootGroup.rotation.x = -this.pointer.y * 0.1;

        // Independent floating & rotation per object
        for (const item of this.floaters) {
          const wave = Math.sin(t * item.speed + item.phase);
          const waveX = Math.cos(t * item.speed * 0.7 + item.phase);

          item.mesh.position.y = item.basePos.y + wave * item.ampY;
          item.mesh.position.x = item.basePos.x + waveX * item.ampX;

          item.mesh.rotation.x =
            item.baseRot.x + Math.sin(t * item.speed * 0.6 + item.phase) * item.rotSpeed.x;
          item.mesh.rotation.y =
            item.baseRot.y + Math.sin(t * 0.45 + item.phase) * item.rotSpeed.y;
          item.mesh.rotation.z =
            item.baseRot.z + Math.cos(t * 0.5 + item.phase) * item.rotSpeed.z;
        }

        // Subtle tassel sway on the central graduation cap
        if (this.cap?.userData?.tassel) {
          this.cap.userData.tassel.rotation.z = Math.sin(t * 1.35) * 0.05;
          this.cap.userData.tassel.rotation.x = Math.cos(t * 1.1) * 0.03;
        }

        // Slowly rotate orbital blue rings
        if (this.rings) {
          this.rings.children.forEach((ring) => {
            ring.rotation.z += 0.0012 * ring.userData.speed * 10 * ring.userData.axis;
          });
        }

        // Drift particles naturally
        if (this.particles) {
          this.particles.rotation.y = t * 0.028;
          this.particles.rotation.x = Math.sin(t * 0.15) * 0.06;
        }
      }

      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  getRootGroup() {
    return this.rootGroup;
  }

  dispose() {
    this.isDisposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }

    window.removeEventListener("pointermove", this._onPointerMove);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
    }

    this.scene.traverse((obj) => {
      if (obj.geometry) {
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          if (mat.map) mat.map.dispose();
          mat.dispose();
        });
      }
    });

    if (this._envRT) {
      this._envRT.dispose();
    }
    this.renderer.dispose();
  }
}
