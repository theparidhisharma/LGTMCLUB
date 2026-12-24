import * as THREE from 'three';

export type CharacterTheme = 'amethyst' | 'ice' | 'sunset' | 'obsidian';

export interface ThemePalette {
  body: number;
  bezel: number;
  backShell: number;
  earOuter: number;
  earInner: number;
  trim: number;
  screen: number;
  face: number;
  blush: number;
  ring: number;
  crystalA: number;
  crystalB: number;
  crystalC: number;
  rimLight: number;
  roughness: number;
  metalness: number;
  transmission: number;
}

export const CHARACTER_THEMES: Record<CharacterTheme, ThemePalette> = {
  amethyst: {
    body: 0x9333ea,
    bezel: 0xa855f7,
    backShell: 0x2e1065,
    earOuter: 0x9333ea,
    earInner: 0xe9d5ff,
    trim: 0xcbd5e1,
    screen: 0x0b0a14,
    face: 0xf8fafc,
    blush: 0xf472b6,
    ring: 0xe2e8f0,
    crystalA: 0x7c3aed,
    crystalB: 0x93c5fd,
    crystalC: 0xe9d5ff,
    rimLight: 0xc084fc,
    roughness: 0.24,
    metalness: 0.12,
    transmission: 0.0,
  },
  ice: {
    body: 0x38bdf8,
    bezel: 0xbae6fd,
    backShell: 0x0c4a6e,
    earOuter: 0x7dd3fc,
    earInner: 0xf0f9ff,
    trim: 0xe0f2fe,
    screen: 0x061b29,
    face: 0xffffff,
    blush: 0xa5f3fc,
    ring: 0xe0f2fe,
    crystalA: 0x38bdf8,
    crystalB: 0xbae6fd,
    crystalC: 0xffffff,
    rimLight: 0x7dd3fc,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.55,
  },
  sunset: {
    body: 0xec4899,
    bezel: 0xf9a8d4,
    backShell: 0x4c1d95,
    earOuter: 0xf472b6,
    earInner: 0xfef08a,
    trim: 0xfde68a,
    screen: 0x160b24,
    face: 0xfffbeb,
    blush: 0xfb7185,
    ring: 0xfde68a,
    crystalA: 0xf472b6,
    crystalB: 0xfb923c,
    crystalC: 0xc084fc,
    rimLight: 0xf9a8d4,
    roughness: 0.2,
    metalness: 0.25,
    transmission: 0.0,
  },
  obsidian: {
    body: 0x27272a,
    bezel: 0x52525b,
    backShell: 0x09090b,
    earOuter: 0x3f3f46,
    earInner: 0xa78bfa,
    trim: 0xe4e4e7,
    screen: 0x020205,
    face: 0xc4b5fd,
    blush: 0xa78bfa,
    ring: 0xc4b5fd,
    crystalA: 0x7c3aed,
    crystalB: 0x52525b,
    crystalC: 0xe4e4e7,
    rimLight: 0xa78bfa,
    roughness: 0.16,
    metalness: 0.88,
    transmission: 0.0,
  },
};

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createRoundedEarShape(width: number, height: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  s.moveTo(-hw, 0);
  s.quadraticCurveTo(-hw * 0.9, height * 0.82, 0, height);
  s.quadraticCurveTo(hw * 0.9, height * 0.82, hw, 0);
  s.quadraticCurveTo(0, -height * 0.06, -hw, 0);
  return s;
}

export interface LgtmCharacterRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  leftEar: THREE.Group;
  rightEar: THREE.Group;
  faceGroup: THREE.Group;
  normalEyes: THREE.Group;
  happyEyes: THREE.Group;
  leftBlush: THREE.Mesh;
  rightBlush: THREE.Mesh;
  orbitGroup: THREE.Group;
  orbitDiamond: THREE.Mesh;
  leftPaw: THREE.Group;
  rightPaw: THREE.Group;
  crystalInstanced: THREE.InstancedMesh;
  crystalData: Array<{
    angle: number;
    radius: number;
    yBase: number;
    speed: number;
    phase: number;
    scale: number;
    rotSpeed: THREE.Vector3;
    burstOffset: number;
  }>;
  frostShell: THREE.Mesh;
  ribbonGroup: THREE.Group;
  materials: {
    bodyMat: THREE.MeshPhysicalMaterial;
    bezelMat: THREE.MeshPhysicalMaterial;
    backMat: THREE.MeshStandardMaterial;
    trimMat: THREE.MeshStandardMaterial;
    screenMat: THREE.MeshPhysicalMaterial;
    earInnerMat: THREE.MeshStandardMaterial;
    faceMat: THREE.MeshStandardMaterial;
    blushMat: THREE.MeshBasicMaterial;
    ringMat: THREE.MeshStandardMaterial;
    crystalMat: THREE.MeshPhysicalMaterial;
    frostMat: THREE.MeshPhysicalMaterial;
    ribbonMat: THREE.MeshBasicMaterial;
  };
  applyTheme: (theme: CharacterTheme, isSoftwareGl: boolean) => void;
  dispose: () => void;
}

/**
 * Builds the composite procedural 3D LGTM Keycap-Cat character matching the reference design:
 * rounded beveled purple chassis, deep indigo back housing, metallic inner screen rim,
 * glossy dark screen with blinking pill eyes & happy ^ ^ expressions, articulated cat ears,
 * tiny side paws, base keycap stem, orbiting silver ring + crystal diamond satellite,
 * translucent frost-ice shell overlay, twirl ribbon trail, and instanced amethyst crystals.
 */
export function buildLgtmCharacter3D(isSoftwareGl: boolean): LgtmCharacterRig {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const pal = CHARACTER_THEMES.amethyst;

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: pal.body,
    roughness: pal.roughness,
    metalness: pal.metalness,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });

  const bezelMat = new THREE.MeshPhysicalMaterial({
    color: pal.bezel,
    roughness: 0.16,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const backMat = new THREE.MeshStandardMaterial({
    color: pal.backShell,
    roughness: 0.48,
    metalness: 0.25,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.trim,
    roughness: 0.2,
    metalness: 0.86,
  });

  const screenMat = new THREE.MeshPhysicalMaterial({
    color: pal.screen,
    roughness: 0.08,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  const earInnerMat = new THREE.MeshStandardMaterial({
    color: pal.earInner,
    roughness: 0.55,
    metalness: 0.08,
    emissive: 0xc4b5fd,
    emissiveIntensity: 0.18,
  });

  const faceMat = new THREE.MeshStandardMaterial({
    color: pal.face,
    roughness: 0.2,
    metalness: 0.0,
    emissive: 0xffffff,
    emissiveIntensity: 0.85,
  });

  const blushMat = new THREE.MeshBasicMaterial({
    color: pal.blush,
    transparent: true,
    opacity: 0.0,
  });

  const ringMat = new THREE.MeshStandardMaterial({
    color: pal.ring,
    roughness: 0.18,
    metalness: 0.9,
    emissive: 0xddd6fe,
    emissiveIntensity: 0.28,
  });

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.1,
    clearcoat: 1.0,
    flatShading: true,
    emissive: 0x3b0764,
    emissiveIntensity: 0.25,
  });

  const frostMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    roughness: 0.08,
    metalness: 0.0,
    transparent: true,
    opacity: 0.0,
    transmission: isSoftwareGl ? 0 : 0.45,
    ior: 1.33,
    thickness: 0.8,
    depthWrite: false,
    flatShading: true,
  });

  const ribbonMat = new THREE.MeshBasicMaterial({
    color: 0xddd6fe,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // 1. Deep indigo back housing (gives chunky 3D keycap profile when rotated!)
  const backShape = createRoundedRectShape(2.12, 2.04, 0.46);
  const backGeo = new THREE.ExtrudeGeometry(backShape, {
    depth: 0.92,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.11,
    bevelThickness: 0.14,
  });
  backGeo.center();
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -0.34;
  backMesh.castShadow = true;
  backMesh.receiveShadow = true;
  bodyGroup.add(backMesh);

  // Cute glossy keycap switch stem underneath (exact nod to the reference image!)
  const stemGeo = new THREE.BoxGeometry(0.32, 0.48, 0.32);
  const stemMesh = new THREE.Mesh(stemGeo, earInnerMat);
  stemMesh.position.set(0, -1.24, 0.02);
  bodyGroup.add(stemMesh);

  // Crosshair recess collar around stem
  const collarGeo = new THREE.CylinderGeometry(0.34, 0.38, 0.16, 16);
  const collarMesh = new THREE.Mesh(collarGeo, backMat);
  collarMesh.position.set(0, -1.04, 0.0);
  bodyGroup.add(collarMesh);

  // 2. Main glossy purple keycap chassis
  const mainShape = createRoundedRectShape(2.04, 1.94, 0.44);
  const mainGeo = new THREE.ExtrudeGeometry(mainShape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 0.12,
    bevelThickness: 0.12,
  });
  mainGeo.center();
  const mainMesh = new THREE.Mesh(mainGeo, bodyMat);
  mainMesh.position.z = 0.24;
  mainMesh.castShadow = true;
  bodyGroup.add(mainMesh);

  // 3. Raised bright-purple front bezel rim
  const outerBezelShape = createRoundedRectShape(1.88, 1.76, 0.38);
  const bezelHole = createRoundedRectShape(1.54, 1.38, 0.26);
  outerBezelShape.holes.push(bezelHole);
  const bezelGeo = new THREE.ExtrudeGeometry(outerBezelShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.05,
  });
  bezelGeo.center();
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.position.z = 0.56;
  bodyGroup.add(bezelMesh);

  // 4. Metallic silver inner trim ring
  const trimOuter = createRoundedRectShape(1.55, 1.39, 0.26);
  const trimHole = createRoundedRectShape(1.42, 1.26, 0.22);
  trimOuter.holes.push(trimHole);
  const trimGeo = new THREE.ExtrudeGeometry(trimOuter, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.02,
  });
  trimGeo.center();
  const trimMesh = new THREE.Mesh(trimGeo, trimMat);
  trimMesh.position.z = 0.56;
  bodyGroup.add(trimMesh);

  // 5. Deep glossy obsidian face screen
  const screenShape = createRoundedRectShape(1.44, 1.28, 0.23);
  const screenGeo = new THREE.ExtrudeGeometry(screenShape, {
    depth: 0.06,
    bevelEnabled: false,
  });
  screenGeo.center();
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.52;
  bodyGroup.add(screenMesh);

  // 6. Sculpted Expressive Face Group (shifts gently toward cursor!)
  const faceGroup = new THREE.Group();
  faceGroup.position.z = 0.6;
  bodyGroup.add(faceGroup);

  // Normal pill eyes
  const normalEyes = new THREE.Group();
  const eyeGeo = new THREE.CapsuleGeometry(0.115, 0.14, 10, 16);
  const leftEye = new THREE.Mesh(eyeGeo, faceMat);
  leftEye.position.set(-0.31, 0.08, 0);
  const rightEye = new THREE.Mesh(eyeGeo, faceMat);
  rightEye.position.set(0.31, 0.08, 0);
  normalEyes.add(leftEye, rightEye);
  faceGroup.add(normalEyes);

  // Happy squinting ^ ^ eyes (shown on twirl/boop!)
  const happyEyes = new THREE.Group();
  happyEyes.visible = false;
  const arcGeo = new THREE.TorusGeometry(0.135, 0.042, 10, 20, Math.PI);
  const leftHappy = new THREE.Mesh(arcGeo, faceMat);
  leftHappy.position.set(-0.31, 0.02, 0);
  const rightHappy = new THREE.Mesh(arcGeo, faceMat);
  rightHappy.position.set(0.31, 0.02, 0);
  happyEyes.add(leftHappy, rightHappy);
  faceGroup.add(happyEyes);

  // Rosy blush ovals
  const blushGeo = new THREE.CircleGeometry(0.11, 18);
  const leftBlush = new THREE.Mesh(blushGeo, blushMat);
  leftBlush.position.set(-0.46, -0.14, 0.01);
  leftBlush.scale.set(1.25, 0.68, 1);
  const rightBlush = new THREE.Mesh(blushGeo, blushMat);
  rightBlush.position.set(0.46, -0.14, 0.01);
  rightBlush.scale.set(1.25, 0.68, 1);
  faceGroup.add(leftBlush, rightBlush);

  // Cute curved smile
  const smileCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.21, -0.18, 0),
    new THREE.Vector3(0, -0.34, 0),
    new THREE.Vector3(0.21, -0.18, 0),
  );
  const smileGeo = new THREE.TubeGeometry(smileCurve, 18, 0.036, 10, false);
  const smileMesh = new THREE.Mesh(smileGeo, faceMat);
  faceGroup.add(smileMesh);

  // 7. Cute Articulated Cat Ears (rounded beveled triangles with lavender inner inset)
  const earOuterGeo = new THREE.ExtrudeGeometry(createRoundedEarShape(0.76, 0.62), {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
  });
  earOuterGeo.center();

  const earInnerGeo = new THREE.ExtrudeGeometry(createRoundedEarShape(0.42, 0.34), {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  earInnerGeo.center();

  const leftEar = new THREE.Group();
  leftEar.position.set(-0.56, 1.18, 0.14);
  leftEar.rotation.z = 0.22;
  const leftEarOuter = new THREE.Mesh(earOuterGeo, bodyMat);
  const leftEarInner = new THREE.Mesh(earInnerGeo, earInnerMat);
  leftEarInner.position.set(0, -0.05, 0.19);
  leftEar.add(leftEarOuter, leftEarInner);
  bodyGroup.add(leftEar);

  const rightEar = new THREE.Group();
  rightEar.position.set(0.56, 1.18, 0.14);
  rightEar.rotation.z = -0.22;
  const rightEarOuter = new THREE.Mesh(earOuterGeo, bodyMat);
  const rightEarInner = new THREE.Mesh(earInnerGeo, earInnerMat);
  rightEarInner.position.set(0, -0.05, 0.19);
  rightEar.add(rightEarOuter, rightEarInner);
  bodyGroup.add(rightEar);

  // 8. Cute Little Side Paws (wave happily during twirls!)
  const pawGeo = new THREE.CapsuleGeometry(0.16, 0.24, 10, 14);
  const leftPaw = new THREE.Group();
  leftPaw.position.set(-1.32, -0.18, 0.22);
  const leftPawMesh = new THREE.Mesh(pawGeo, bezelMat);
  leftPawMesh.rotation.z = 0.55;
  leftPaw.add(leftPawMesh);
  bodyGroup.add(leftPaw);

  const rightPaw = new THREE.Group();
  rightPaw.position.set(1.32, -0.18, 0.22);
  const rightPawMesh = new THREE.Mesh(pawGeo, bezelMat);
  rightPawMesh.rotation.z = -0.55;
  rightPaw.add(rightPawMesh);
  bodyGroup.add(rightPaw);

  // 9. Tilted Silver Orbital Ring + Glowing Faceted Diamond Satellite
  const orbitGroup = new THREE.Group();
  orbitGroup.rotation.set(0.32, -0.2, 0.22);
  root.add(orbitGroup);

  const ringGeo = new THREE.TorusGeometry(1.88, 0.036, 12, 72);
  ringGeo.rotateX(Math.PI / 2);
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  orbitGroup.add(ringMesh);

  const diamondGeo = new THREE.OctahedronGeometry(0.22, 0);
  const diamondMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0f9ff,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1.0,
    emissive: 0xbae6fd,
    emissiveIntensity: 0.55,
    flatShading: true,
  });
  const orbitDiamond = new THREE.Mesh(diamondGeo, diamondMat);
  orbitDiamond.position.set(1.88, 0, 0);
  orbitDiamond.scale.set(0.85, 1.35, 0.85);
  orbitGroup.add(orbitDiamond);

  // 10. Translucent Solid Ice / Frost Crystalline Shell (fades in during Ice Mode!)
  const frostGeo = new THREE.IcosahedronGeometry(1.85, 1);
  const frostShell = new THREE.Mesh(frostGeo, frostMat);
  frostShell.scale.set(1.06, 1.02, 0.88);
  frostShell.renderOrder = 3;
  bodyGroup.add(frostShell);

  // 11. Twirl Spiral Ribbon Halo (flares bright during corkscrew twirl!)
  const ribbonGroup = new THREE.Group();
  const ribbonGeo = new THREE.TorusGeometry(2.15, 0.04, 8, 56, Math.PI * 1.45);
  const ribbon1 = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon1.rotation.set(Math.PI * 0.44, 0, 0);
  const ribbon2 = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon2.rotation.set(Math.PI * 0.56, Math.PI, 0.4);
  ribbon2.scale.setScalar(1.12);
  ribbonGroup.add(ribbon1, ribbon2);
  root.add(ribbonGroup);

  // 12. Instanced Floating Amethyst / Periwinkle / Ice Diamond Crystals (matching reference!)
  const CRYSTAL_COUNT = 52;
  const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
  shardGeo.scale(0.8, 1.65, 0.8);
  const crystalInstanced = new THREE.InstancedMesh(shardGeo, crystalMat, CRYSTAL_COUNT);
  crystalInstanced.frustumCulled = false;

  const crystalData: LgtmCharacterRig['crystalData'] = [];
  const tempColor = new THREE.Color();
  const palColors = [pal.crystalA, pal.crystalB, pal.crystalC];

  for (let i = 0; i < CRYSTAL_COUNT; i++) {
    const angle = (i / CRYSTAL_COUNT) * Math.PI * 2 + Math.random() * 0.4;
    const isHalo = i < 16;
    const radius = isHalo
      ? 2.15 + Math.random() * 0.9
      : 1.55 + Math.random() * 2.25;
    const yBase = isHalo
      ? -0.3 + (Math.random() - 0.5) * 2.1
      : -1.65 + (Math.random() - 0.5) * 0.95;

    crystalData.push({
      angle,
      radius,
      yBase,
      speed: (isHalo ? 0.38 : 0.2) * (i % 2 === 0 ? 1 : -1) * (0.7 + Math.random() * 0.6),
      phase: Math.random() * Math.PI * 2,
      scale: 0.48 + Math.random() * 0.85,
      rotSpeed: new THREE.Vector3(
        (Math.random() - 0.5) * 1.4,
        (Math.random() - 0.5) * 1.8,
        (Math.random() - 0.5) * 1.2,
      ),
      burstOffset: 0,
    });

    tempColor.setHex(palColors[i % palColors.length]);
    crystalInstanced.setColorAt(i, tempColor);
  }
  if (crystalInstanced.instanceColor) crystalInstanced.instanceColor.needsUpdate = true;
  root.add(crystalInstanced);

  const applyTheme = (theme: CharacterTheme, softwareGl: boolean) => {
    const t = CHARACTER_THEMES[theme];
    bodyMat.color.setHex(t.body);
    bodyMat.roughness = t.roughness;
    bodyMat.metalness = t.metalness;
    bezelMat.color.setHex(t.bezel);
    bezelMat.roughness = Math.max(0.08, t.roughness - 0.06);
    bezelMat.metalness = t.metalness;
    backMat.color.setHex(t.backShell);
    trimMat.color.setHex(t.trim);
    screenMat.color.setHex(t.screen);
    earInnerMat.color.setHex(t.earInner);
    faceMat.color.setHex(t.face);
    blushMat.color.setHex(t.blush);
    ringMat.color.setHex(t.ring);

    if (theme === 'ice') {
      bodyMat.transmission = softwareGl ? 0 : 0.4;
      bodyMat.transparent = true;
      bodyMat.opacity = softwareGl ? 0.84 : 1.0;
      frostMat.opacity = 0.28;
      crystalMat.emissive.setHex(0x0284c7);
      crystalMat.emissiveIntensity = 0.35;
    } else {
      bodyMat.transmission = 0;
      bodyMat.transparent = false;
      bodyMat.opacity = 1.0;
      frostMat.opacity = 0.0;
      crystalMat.emissive.setHex(theme === 'sunset' ? 0x831843 : 0x3b0764);
      crystalMat.emissiveIntensity = 0.24;
    }

    const cols = [t.crystalA, t.crystalB, t.crystalC];
    const c = new THREE.Color();
    for (let i = 0; i < CRYSTAL_COUNT; i++) {
      c.setHex(cols[i % cols.length]);
      crystalInstanced.setColorAt(i, c);
    }
    if (crystalInstanced.instanceColor) crystalInstanced.instanceColor.needsUpdate = true;
  };

  const dispose = () => {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry.dispose();
      }
    });
    Object.values(materials).forEach((m) => m.dispose());
    diamondMat.dispose();
  };

  const materials = {
    bodyMat,
    bezelMat,
    backMat,
    trimMat,
    screenMat,
    earInnerMat,
    faceMat,
    blushMat,
    ringMat,
    crystalMat,
    frostMat,
    ribbonMat,
  };

  return {
    root,
    bodyGroup,
    leftEar,
    rightEar,
    faceGroup,
    normalEyes,
    happyEyes,
    leftBlush,
    rightBlush,
    orbitGroup,
    orbitDiamond,
    leftPaw,
    rightPaw,
    crystalInstanced,
    crystalData,
    frostShell,
    ribbonGroup,
    materials,
    applyTheme,
    dispose,
  };
}
