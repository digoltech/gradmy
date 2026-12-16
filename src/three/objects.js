import * as THREE from "three";
import { createParticleSpriteTexture } from "./textures.js";

const PALETTE = {
  primaryBlue: 0x0786c9,
  secondaryBlue: 0x36a9e8,
  deepNavy: 0x10243b,
  white: 0xffffff,
  iceTint: 0xe6f5ff,
};

/**
 * Central Hero Object: Premium 3D Graduation Cap
 */
export function createGraduationCap() {
  const capGroup = new THREE.Group();

  // Satin Deep Navy material with subtle clearcoat
  const navySatinMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.deepNavy,
    roughness: 0.36,
    metalness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.28,
  });

  // Brushed Blue Metallic accent
  const blueMetalMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.primaryBlue,
    roughness: 0.22,
    metalness: 0.65,
    clearcoat: 0.8,
  });

  const brightBlueMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.secondaryBlue,
    roughness: 0.18,
    metalness: 0.45,
    emissive: 0x0786c9,
    emissiveIntensity: 0.22,
  });

  // 1. Mortarboard (beveled square diamond)
  const boardSize = 1.95;
  const half = boardSize / 2;
  const boardShape = new THREE.Shape();
  const cornerR = 0.12;
  boardShape.moveTo(-half + cornerR, -half);
  boardShape.lineTo(half - cornerR, -half);
  boardShape.quadraticCurveTo(half, -half, half, -half + cornerR);
  boardShape.lineTo(half, half - cornerR);
  boardShape.quadraticCurveTo(half, half, half - cornerR, half);
  boardShape.lineTo(-half + cornerR, half);
  boardShape.quadraticCurveTo(-half, half, -half, half - cornerR);
  boardShape.lineTo(-half, -half + cornerR);
  boardShape.quadraticCurveTo(-half, -half, -half + cornerR, -half);

  const boardGeo = new THREE.ExtrudeGeometry(boardShape, {
    depth: 0.085,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.032,
    bevelSegments: 4,
  });
  boardGeo.center();

  const boardMesh = new THREE.Mesh(boardGeo, navySatinMat);
  boardMesh.rotation.x = Math.PI / 2;
  boardMesh.rotation.z = Math.PI / 4;
  boardMesh.position.y = 0.32;
  boardMesh.castShadow = true;
  boardMesh.receiveShadow = true;
  capGroup.add(boardMesh);

  // Subtle glowing blue trim frame underneath the mortarboard
  const trimGeo = new THREE.BoxGeometry(boardSize * 0.94, 0.018, boardSize * 0.94);
  const trimMesh = new THREE.Mesh(trimGeo, blueMetalMat);
  trimMesh.rotation.y = Math.PI / 4;
  trimMesh.position.y = 0.255;
  capGroup.add(trimMesh);

  // 2. Skullcap Crown
  const crownGeo = new THREE.CylinderGeometry(0.66, 0.78, 0.52, 48, 1, false);
  const crownMesh = new THREE.Mesh(crownGeo, navySatinMat);
  crownMesh.position.y = -0.02;
  crownMesh.castShadow = true;
  capGroup.add(crownMesh);

  // Crown base band
  const bandGeo = new THREE.TorusGeometry(0.77, 0.032, 16, 64);
  const bandMesh = new THREE.Mesh(bandGeo, blueMetalMat);
  bandMesh.rotation.x = Math.PI / 2;
  bandMesh.position.y = -0.27;
  capGroup.add(bandMesh);

  // 3. Top Button
  const buttonGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.055, 24);
  const buttonMesh = new THREE.Mesh(buttonGeo, brightBlueMat);
  buttonMesh.position.y = 0.405;
  capGroup.add(buttonMesh);

  // 4. Articulated Tassel Group
  const tasselGroup = new THREE.Group();
  tasselGroup.position.set(0, 0.41, 0);

  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.45, 0.01, 0.14),
    new THREE.Vector3(0.95, -0.02, 0.26),
    new THREE.Vector3(1.12, -0.22, 0.3),
    new THREE.Vector3(1.14, -0.52, 0.32),
  ]);
  const cordGeo = new THREE.TubeGeometry(cordCurve, 28, 0.018, 10, false);
  const cordMesh = new THREE.Mesh(cordGeo, brightBlueMat);
  tasselGroup.add(cordMesh);

  // Tassel knot + fringe cone
  const knotGeo = new THREE.SphereGeometry(0.048, 16, 16);
  const knotMesh = new THREE.Mesh(knotGeo, blueMetalMat);
  knotMesh.position.set(1.14, -0.53, 0.32);
  tasselGroup.add(knotMesh);

  const fringeGeo = new THREE.ConeGeometry(0.085, 0.28, 20);
  const fringeMesh = new THREE.Mesh(fringeGeo, brightBlueMat);
  fringeMesh.position.set(1.14, -0.68, 0.32);
  tasselGroup.add(fringeMesh);

  capGroup.add(tasselGroup);
  capGroup.userData.tassel = tasselGroup;

  // Initial art-directed tilt
  capGroup.rotation.set(0.24, -0.42, -0.14);

  return capGroup;
}

/**
 * Python-Inspired 3D Symbol (Interlocking Smooth S-Curves)
 */
export function createPythonSymbol() {
  const group = new THREE.Group();

  const matA = new THREE.MeshPhysicalMaterial({
    color: PALETTE.primaryBlue,
    roughness: 0.2,
    metalness: 0.35,
    clearcoat: 0.9,
  });

  const matB = new THREE.MeshPhysicalMaterial({
    color: PALETTE.secondaryBlue,
    roughness: 0.18,
    metalness: 0.25,
    clearcoat: 0.9,
  });

  const curveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 0.38, 0),
    new THREE.Vector3(0.02, 0.44, 0.04),
    new THREE.Vector3(0.18, 0.24, 0.06),
    new THREE.Vector3(-0.08, 0.04, 0.02),
    new THREE.Vector3(-0.26, -0.06, -0.02),
  ]);

  const curveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, -0.38, 0),
    new THREE.Vector3(-0.02, -0.44, -0.04),
    new THREE.Vector3(-0.18, -0.24, -0.06),
    new THREE.Vector3(0.08, -0.04, -0.02),
    new THREE.Vector3(0.26, 0.06, 0.02),
  ]);

  const tubeA = new THREE.Mesh(new THREE.TubeGeometry(curveA, 28, 0.095, 16, false), matA);
  const tubeB = new THREE.Mesh(new THREE.TubeGeometry(curveB, 28, 0.095, 16, false), matB);

  // Rounded end-caps
  const capGeo = new THREE.SphereGeometry(0.095, 16, 16);
  const capPoints = [
    { pos: [-0.22, 0.38, 0], mat: matA },
    { pos: [-0.26, -0.06, -0.02], mat: matA },
    { pos: [0.22, -0.38, 0], mat: matB },
    { pos: [0.26, 0.06, 0.02], mat: matB },
  ];
  capPoints.forEach(({ pos, mat }) => {
    const cap = new THREE.Mesh(capGeo, mat);
    cap.position.set(...pos);
    group.add(cap);
  });

  // Subtle white eye dots
  const eyeMat = new THREE.MeshBasicMaterial({ color: PALETTE.white });
  const eyeGeo = new THREE.SphereGeometry(0.026, 12, 12);
  const eye1 = new THREE.Mesh(eyeGeo, eyeMat);
  eye1.position.set(-0.08, 0.36, 0.1);
  const eye2 = new THREE.Mesh(eyeGeo, eyeMat);
  eye2.position.set(0.08, -0.36, 0.1);

  group.add(tubeA, tubeB, eye1, eye2);
  return group;
}

/**
 * AI Neural Network Visual (3D Nodes + Luminous Synapses)
 */
export function createNeuralNetwork() {
  const group = new THREE.Group();

  const nodePositions = [
    // Layer 1
    new THREE.Vector3(-0.42, 0.28, 0.1),
    new THREE.Vector3(-0.42, -0.28, -0.08),
    // Layer 2 (hidden)
    new THREE.Vector3(0, 0.42, -0.14),
    new THREE.Vector3(0, 0, 0.22),
    new THREE.Vector3(0, -0.42, 0.04),
    // Layer 3
    new THREE.Vector3(0.42, 0.22, -0.06),
    new THREE.Vector3(0.42, -0.22, 0.12),
  ];

  const nodeMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.secondaryBlue,
    emissive: PALETTE.primaryBlue,
    emissiveIntensity: 0.55,
    roughness: 0.15,
    metalness: 0.2,
  });

  const nodeGeo = new THREE.SphereGeometry(0.068, 20, 20);
  nodePositions.forEach((pos, idx) => {
    const mesh = new THREE.Mesh(nodeGeo, nodeMat);
    mesh.position.copy(pos);
    if (idx === 3) mesh.scale.setScalar(1.3);
    group.add(mesh);
  });

  // Connect layers
  const connections = [
    [0, 2], [0, 3], [0, 4],
    [1, 2], [1, 3], [1, 4],
    [2, 5], [2, 6],
    [3, 5], [3, 6],
    [4, 5], [4, 6],
  ];

  const linePositions = [];
  connections.forEach(([a, b]) => {
    linePositions.push(
      nodePositions[a].x, nodePositions[a].y, nodePositions[a].z,
      nodePositions[b].x, nodePositions[b].y, nodePositions[b].z
    );
  });

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3)
  );
  const lineMat = new THREE.LineBasicMaterial({
    color: PALETTE.primaryBlue,
    transparent: true,
    opacity: 0.55,
  });

  const lines = new THREE.LineSegments(lineGeo, lineMat);
  group.add(lines);

  return group;
}

/**
 * Floating UI Panel Card (Code Editor, Browser, Mobile Screen)
 */
export function createPanelCard(texture, width, height, depth = 0.045) {
  const group = new THREE.Group();

  // Glass backing
  const frameGeo = new THREE.BoxGeometry(width, height, depth);
  const frameMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.white,
    roughness: 0.18,
    metalness: 0.05,
    transmission: 0.35,
    transparent: true,
    opacity: 0.92,
    clearcoat: 0.85,
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  group.add(frameMesh);

  // Front UI face
  const faceGeo = new THREE.PlaneGeometry(width * 0.97, height * 0.96);
  const faceMat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
  });
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.position.z = depth / 2 + 0.002;
  group.add(faceMesh);

  return group;
}

/**
 * Abstract Refractive Glass Sphere
 */
export function createGlassSphere(radius = 0.24) {
  const group = new THREE.Group();

  const outerGeo = new THREE.SphereGeometry(radius, 36, 36);
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: 0x9bd9ff,
    roughness: 0.06,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.65,
    depthWrite: false,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);

  // Subtle inner luminous core for layered glass depth
  const innerGeo = new THREE.SphereGeometry(radius * 0.46, 24, 24);
  const innerMat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.secondaryBlue,
    emissive: PALETTE.primaryBlue,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    transparent: true,
    opacity: 0.55,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);

  group.add(innerMesh, outerMesh);
  return group;
}

/**
 * Geometric Accent Shape
 */
export function createGeometricAccent(variant = "octahedron") {
  const mat = new THREE.MeshPhysicalMaterial({
    color: variant === "torus" ? PALETTE.secondaryBlue : PALETTE.primaryBlue,
    roughness: 0.22,
    metalness: 0.35,
    clearcoat: 0.7,
  });

  let geo;
  if (variant === "torus") {
    geo = new THREE.TorusGeometry(0.18, 0.052, 20, 48);
  } else if (variant === "icosahedron") {
    geo = new THREE.IcosahedronGeometry(0.17, 0);
  } else {
    geo = new THREE.OctahedronGeometry(0.18, 0);
  }

  return new THREE.Mesh(geo, mat);
}

/**
 * Blue Glowing Orbital Rings & Light Trails
 */
export function createOrbitalRings() {
  const group = new THREE.Group();

  const ringConfigs = [
    { radius: 2.35, tube: 0.012, rotX: 1.18, rotY: 0.28, color: PALETTE.primaryBlue, opacity: 0.42 },
    { radius: 2.78, tube: 0.009, rotX: -0.92, rotY: 0.55, color: PALETTE.secondaryBlue, opacity: 0.34 },
    { radius: 1.85, tube: 0.01, rotX: 0.42, rotY: -0.65, color: PALETTE.secondaryBlue, opacity: 0.28 },
  ];

  ringConfigs.forEach((cfg, idx) => {
    const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 140);
    const mat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: cfg.opacity,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.set(cfg.rotX, cfg.rotY, 0);
    ring.userData.speed = 0.08 + idx * 0.045;
    ring.userData.axis = idx % 2 === 0 ? 1 : -1;
    group.add(ring);
  });

  return group;
}

/**
 * Floating Micro-Particles
 */
export function createParticleField(count = 95) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const radius = 1.6 + Math.random() * 2.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
    positions[i * 3 + 2] = radius * Math.cos(phi) * 0.75;
    scales[i] = 0.5 + Math.random();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.14,
    map: createParticleSpriteTexture(),
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });

  return new THREE.Points(geo, mat);
}
