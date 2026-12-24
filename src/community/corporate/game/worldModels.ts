import * as THREE from 'three';

export interface ZoneDef {
  id: 'stage' | 'events' | 'formats' | 'partner';
  label: string;
  action: string;
  targetSection: string;
  pos: THREE.Vector3;
  radius: number;
  accent: number;
}

export const WORLD_ZONES: ZoneDef[] = [
  {
    id: 'stage',
    label: 'Adobe Stage',
    action: 'View cleared stages',
    targetSection: 'stages',
    pos: new THREE.Vector3(0, 0, -6.2),
    radius: 3.1,
    accent: 0xf5c478,
  },
  {
    id: 'events',
    label: 'Events',
    action: 'Open upcoming events',
    targetSection: 'upcoming',
    pos: new THREE.Vector3(-6.4, 0, 0.2),
    radius: 2.8,
    accent: 0xa78bfa,
  },
  {
    id: 'formats',
    label: 'Campus Hall',
    action: 'Explore 8 formats',
    targetSection: 'offerings',
    pos: new THREE.Vector3(6.4, 0, 0.2),
    radius: 2.8,
    accent: 0x7dd3fc,
  },
  {
    id: 'partner',
    label: 'Partner Lounge',
    action: 'Book a meet or brief',
    targetSection: 'contact',
    pos: new THREE.Vector3(0, 0, 5.8),
    radius: 2.8,
    accent: 0xddd6fe,
  },
];

// Soft radial shadow canvas texture so every character, tree, and building feels grounded
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(0,0,0,0.68)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGroundGridTexture(bgColor = '#0f0e16', lineColor = 'rgba(255,255,255,0.035)'): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    const step = 64;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

function roundedBoxShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

export interface PlayerCatRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  footL: THREE.Mesh;
  footR: THREE.Mesh;
  shadow: THREE.Mesh;
}

/**
 * Playable LGTM cat builder avatar — crisp, expressive, grounded silhouette.
 */
export function buildPlayerCat(shadowTex: THREE.CanvasTexture): PlayerCatRig {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c3aed,
    roughness: 0.28,
    metalness: 0.18,
    clearcoat: 0.65,
  });
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x2e1065,
    roughness: 0.55,
    metalness: 0.4,
  });
  const faceMat = new THREE.MeshStandardMaterial({
    color: 0x090710,
    roughness: 0.15,
    metalness: 0.25,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0xf5f3ff,
    emissive: 0xddd6fe,
    emissiveIntensity: 1.2,
    roughness: 0.1,
  });

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.72 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  // Cute articulated little feet
  const footGeo = new THREE.CapsuleGeometry(0.11, 0.12, 4, 8);
  const footL = new THREE.Mesh(footGeo, baseMat);
  footL.rotation.x = Math.PI / 2;
  footL.position.set(-0.22, 0.12, 0.06);
  bodyGroup.add(footL);

  const footR = new THREE.Mesh(footGeo, baseMat);
  footR.rotation.x = Math.PI / 2;
  footR.position.set(0.22, 0.12, 0.06);
  bodyGroup.add(footR);

  // Rounded-cube head/torso shell
  const headGeo = new THREE.ExtrudeGeometry(roundedBoxShape(0.84, 0.74, 0.19), {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.07,
    bevelSegments: 4,
  });
  headGeo.center();
  const head = new THREE.Mesh(headGeo, primaryMat);
  head.position.y = 0.62;
  head.castShadow = true;
  bodyGroup.add(head);

  // Cat ears
  const earShape = new THREE.Shape();
  earShape.moveTo(-0.15, 0);
  earShape.quadraticCurveTo(0, 0.4, 0.15, 0);
  earShape.closePath();
  const earGeo = new THREE.ExtrudeGeometry(earShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  earGeo.center();

  const earL = new THREE.Mesh(earGeo, primaryMat);
  earL.position.set(-0.26, 1.13, 0);
  earL.rotation.z = 0.22;
  earL.castShadow = true;
  bodyGroup.add(earL);

  const earR = new THREE.Mesh(earGeo, primaryMat);
  earR.position.set(0.26, 1.13, 0);
  earR.rotation.z = -0.22;
  earR.castShadow = true;
  bodyGroup.add(earR);

  // Recessed face screen + bright eyes pointing toward +Z (forward)
  const visor = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedBoxShape(0.66, 0.5, 0.12), {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    }),
    faceMat
  );
  visor.geometry.center();
  visor.position.set(0, 0.62, 0.39);
  bodyGroup.add(visor);

  const eyeGeo = new THREE.CapsuleGeometry(0.055, 0.075, 4, 8);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.15, 0.66, 0.435);
  bodyGroup.add(eyeL);

  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.15, 0.66, 0.435);
  bodyGroup.add(eyeR);

  // Tiny scarf/collar for warm focal contrast
  const scarf = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.1, 0.52),
    new THREE.MeshStandardMaterial({ color: 0xf5c478, roughness: 0.55, metalness: 0.15 })
  );
  scarf.position.set(0, 0.23, 0);
  bodyGroup.add(scarf);

  return { root, bodyGroup, footL, footR, shadow };
}

/**
 * Architectural miniature main stage displaying the REAL uncropped Adobe Hall panorama.
 */
export function buildAdobeStageLandmark(
  adobeTex: THREE.Texture | null,
  shadowTex: THREE.CanvasTexture
): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x1d1a26, roughness: 0.65, metalness: 0.25 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x2f2a3e, roughness: 0.35, metalness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5c478,
    emissive: 0xd99b43,
    emissiveIntensity: 0.7,
    roughness: 0.28,
    metalness: 0.6,
  });

  // Shadow plane
  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(8.8, 3.6),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.025;
  g.add(sh);

  // Wide stepped amphitheater deck
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.28, 2.4), stoneMat);
  base1.position.y = 0.14;
  base1.receiveShadow = true;
  g.add(base1);

  const base2 = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.22, 1.85), trimMat);
  base2.position.y = 0.39;
  base2.receiveShadow = true;
  g.add(base2);

  // Twin side stage pylons
  for (const sx of [-3.35, 3.35]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.4, 0.6), trimMat);
    pylon.position.set(sx, 1.6, -0.35);
    pylon.castShadow = true;
    g.add(pylon);

    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.08), goldMat);
    lamp.position.set(sx + (sx > 0 ? -0.22 : 0.22), 1.6, -0.08);
    g.add(lamp);
  }

  // Top canopy beam
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.26, 0.9), trimMat);
  canopy.position.set(0, 2.86, -0.28);
  canopy.castShadow = true;
  g.add(canopy);

  // Real uncropped Adobe Hall billboard (exact 1766 / 437 aspect ratio -> 6.16 x 1.52)
  const screenBack = new THREE.Mesh(new THREE.BoxGeometry(6.3, 1.72, 0.16), new THREE.MeshStandardMaterial({ color: 0x09080f, roughness: 0.4, metalness: 0.6 }));
  screenBack.position.set(0, 1.62, -0.36);
  g.add(screenBack);

  const screenMat = adobeTex
    ? new THREE.MeshBasicMaterial({ map: adobeTex })
    : new THREE.MeshStandardMaterial({ color: 0x3b2f66, emissive: 0x6d28d9, emissiveIntensity: 0.3 });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 1.51), screenMat);
  screen.position.set(0, 1.62, -0.265);
  g.add(screen);

  return g;
}

/**
 * Sleek modern Events Pavilion landmark (left flank).
 */
export function buildEventsKioskLandmark(shadowTex: THREE.CanvasTexture): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e1930, roughness: 0.52, metalness: 0.38 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x342a54, roughness: 0.35, metalness: 0.7 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.95,
    roughness: 0.22,
  });

  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.025;
  g.add(sh);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.26, 2.8), bodyMat);
  plinth.position.y = 0.13;
  plinth.receiveShadow = true;
  g.add(plinth);

  const kiosk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.65, 1.4), bodyMat);
  kiosk.position.set(0, 1.08, -0.25);
  kiosk.castShadow = true;
  g.add(kiosk);

  // Overhanging angled roof canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 2.3), trimMat);
  roof.position.set(0, 2.02, 0);
  roof.rotation.x = 0.06;
  roof.castShadow = true;
  g.add(roof);

  // Glowing event marquee strip
  const marquee = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.12, 0.12), accentMat);
  marquee.position.set(0, 1.98, 1.12);
  g.add(marquee);

  // Three crisp vertical poster boards representing upcoming stops
  [-0.78, 0, 0.78].forEach((x, idx) => {
    const poster = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.78, 0.08),
      new THREE.MeshStandardMaterial({
        color: idx === 1 ? 0x7c3aed : 0x2e2352,
        emissive: idx === 1 ? 0x5b21b6 : 0x1e133b,
        emissiveIntensity: 0.55,
        roughness: 0.3,
      })
    );
    poster.position.set(x, 1.16, 0.48);
    g.add(poster);
  });

  // Two slim front pillars
  for (const px of [-1.2, 1.2]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.85, 10), trimMat);
    col.position.set(px, 1.08, 0.85);
    col.castShadow = true;
    g.add(col);
  }

  return g;
}

/**
 * Architectural Campus Hall landmark (right flank) showing the REAL Orientation photo.
 */
export function buildCampusHallLandmark(
  orientTex: THREE.Texture | null,
  shadowTex: THREE.CanvasTexture
): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x1b1d28, roughness: 0.58, metalness: 0.3 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x2f3548, roughness: 0.32, metalness: 0.72 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });

  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 4.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.025;
  g.add(sh);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.26, 2.8), stoneMat);
  plinth.position.y = 0.13;
  plinth.receiveShadow = true;
  g.add(plinth);

  const hall = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.05, 1.8), stoneMat);
  hall.position.set(0, 1.28, -0.2);
  hall.castShadow = true;
  g.add(hall);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.2, 2.2), trimMat);
  roof.position.set(0, 2.4, -0.15);
  roof.castShadow = true;
  g.add(roof);

  const glowBar = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.08, 0.08), accentMat);
  glowBar.position.set(0, 2.38, 0.94);
  g.add(glowBar);

  // Real uncropped Orientation auditorium window panel (1800 / 812 ≈ 2.22 -> 2.45 x 1.1)
  const screenMat = orientTex
    ? new THREE.MeshBasicMaterial({ map: orientTex })
    : new THREE.MeshStandardMaterial({ color: 0x1e293b });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.1), screenMat);
  screen.position.set(0, 1.32, 0.715);
  g.add(screen);

  return g;
}

/**
 * Modern minimalist Partner Studio Pavilion (front landmark).
 */
export function buildPartnerPavilionLandmark(shadowTex: THREE.CanvasTexture): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1b1724, roughness: 0.56, metalness: 0.42 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xddd6fe,
    emissive: 0x4c1d95,
    emissiveIntensity: 0.25,
    roughness: 0.14,
    metalness: 0.15,
    transparent: true,
    opacity: 0.65,
  });
  const warmMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.0,
    roughness: 0.3,
  });

  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 3.6),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.025;
  g.add(sh);

  const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, 0.24, 8), baseMat);
  deck.position.y = 0.12;
  deck.receiveShadow = true;
  g.add(deck);

  // Warm glowing studio core inside glass lounge
  const innerCore = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 12), warmMat);
  innerCore.position.y = 0.72;
  g.add(innerCore);

  const glassRing = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 1.28, 8, 1, true), glassMat);
  glassRing.position.y = 0.88;
  g.add(glassRing);

  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.56, 0.18, 8), baseMat);
  roof.position.y = 1.58;
  roof.castShadow = true;
  g.add(roof);

  return g;
}

/**
 * Refined minimalist stylized architectural tree (gives natural scale & depth).
 */
export function buildStylizedTree(shadowTex: THREE.CanvasTexture, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x262133, roughness: 0.85, metalness: 0.05 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2b2442, roughness: 0.78, metalness: 0.08 });

  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 })
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.025;
  g.add(sh);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 6), trunkMat);
  trunk.position.y = 0.42;
  trunk.castShadow = true;
  g.add(trunk);

  const cone1 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 7), leafMat);
  cone1.position.y = 1.28;
  cone1.castShadow = true;
  g.add(cone1);

  const cone2 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 7), leafMat);
  cone2.position.y = 1.95;
  cone2.castShadow = true;
  g.add(cone2);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Warm twilight bollard lamp illuminating the stone paths.
 */
export function buildPathLamp(): THREE.Group {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.06, 0.92, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e1b29, roughness: 0.4, metalness: 0.8 })
  );
  pole.position.y = 0.46;
  g.add(pole);

  const bulb = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.18, 8),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf5c478, emissiveIntensity: 1.5, roughness: 0.2 })
  );
  bulb.position.y = 0.95;
  g.add(bulb);

  return g;
}

/**
 * Faceted brass/accent collectible coin/orb floating above paths & decks.
 */
export function buildCollectibleOrb(accentNum = 0xf5c478): THREE.Group {
  const g = new THREE.Group();
  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshPhysicalMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.65,
      roughness: 0.14,
      metalness: 0.82,
      clearcoat: 1.0,
      flatShading: true,
    })
  );
  orb.position.y = 0.72;
  g.add(orb);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.4, 24),
    new THREE.MeshBasicMaterial({
      color: accentNum,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.42,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  g.add(ring);

  return g;
}

/**
 * Elevated architectural platform slab (static terrace or moving skybridge).
 */
export function buildFloatingPlatform(
  w: number,
  d: number,
  heightY: number,
  isMoving: boolean,
  accentNum: number
): THREE.Group {
  const g = new THREE.Group();
  const thickness = isMoving ? 0.26 : Math.max(0.32, heightY);
  const deckMat = new THREE.MeshStandardMaterial({
    color: isMoving ? 0x26213d : 0x1a1728,
    roughness: 0.62,
    metalness: 0.34,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentNum,
    emissive: accentNum,
    emissiveIntensity: isMoving ? 0.55 : 0.28,
    roughness: 0.28,
    metalness: 0.65,
  });

  const slab = new THREE.Mesh(new THREE.BoxGeometry(w, thickness, d), deckMat);
  slab.position.y = isMoving ? -thickness / 2 : -thickness / 2;
  slab.receiveShadow = true;
  slab.castShadow = true;
  g.add(slab);

  // Subtle illuminated architectural lip along top perimeter
  const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.055, d + 0.06), trimMat);
  rim.position.y = -0.025;
  g.add(rim);

  return g;
}

/**
 * Golden/accent architectural spring pad that launches the player high onto elevated decks.
 */
export function buildJumpPad(accentNum = 0xf5c478): { group: THREE.Group; pad: THREE.Mesh } {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.88, 0.14, 16),
    new THREE.MeshStandardMaterial({ color: 0x1f1b2e, roughness: 0.45, metalness: 0.65 })
  );
  base.position.y = 0.07;
  base.receiveShadow = true;
  group.add(base);

  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.62, 0.1, 16),
    new THREE.MeshStandardMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.95,
      roughness: 0.22,
      metalness: 0.55,
    })
  );
  pad.position.y = 0.16;
  group.add(pad);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.84, 0.96, 24),
    new THREE.MeshBasicMaterial({
      color: accentNum,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  return { group, pad };
}

export interface PortalArchRig {
  group: THREE.Group;
  ring: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  beaconMat: THREE.MeshBasicMaterial;
}

/**
 * Minimalist architectural finish portal that stays muted until all level orbs are collected.
 */
export function buildPortalArch(accentNum = 0xf5c478): PortalArchRig {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x1d1a2a,
    roughness: 0.48,
    metalness: 0.55,
  });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.24, 0.16, 20), stoneMat);
  plinth.position.y = 0.08;
  plinth.receiveShadow = true;
  group.add(plinth);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.92, 0.1, 14, 36),
    new THREE.MeshStandardMaterial({
      color: 0x3f3a54,
      emissive: accentNum,
      emissiveIntensity: 0.18,
      roughness: 0.28,
      metalness: 0.72,
    })
  );
  ring.position.y = 1.1;
  ring.castShadow = true;
  group.add(ring);

  const coreMat = new THREE.MeshBasicMaterial({
    color: accentNum,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
  });
  const core = new THREE.Mesh(new THREE.CircleGeometry(0.84, 32), coreMat);
  core.position.y = 1.1;
  group.add(core);

  const beaconMat = new THREE.MeshBasicMaterial({
    color: accentNum,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.9, 3.8, 16, 1, true), beaconMat);
  beacon.position.y = 2.0;
  group.add(beacon);

  return { group, ring, coreMat, beaconMat };
}

/**
 * Low architectural hurdle barrier to hop cleanly over.
 */
export function buildBarrier(w: number, d: number, h: number): THREE.Group {
  const g = new THREE.Group();
  const block = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: 0x262138, roughness: 0.55, metalness: 0.35 })
  );
  block.position.y = h / 2;
  block.castShadow = true;
  block.receiveShadow = true;
  g.add(block);

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.04, 0.06, d + 0.04),
    new THREE.MeshStandardMaterial({
      color: 0xf5c478,
      emissive: 0xd99b43,
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.6,
    })
  );
  cap.position.y = h + 0.01;
  g.add(cap);

  return g;
}

/**
 * Gentle rotating arena sweeper arm that players can hop cleanly over.
 */
export function buildSweeperBar(
  armLength: number,
  accentNum = 0xf5c478
): { group: THREE.Group; arm: THREE.Group } {
  const group = new THREE.Group();
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.52, 12),
    new THREE.MeshStandardMaterial({ color: 0x201c30, roughness: 0.4, metalness: 0.72 })
  );
  hub.position.y = 0.26;
  hub.castShadow = true;
  group.add(hub);

  const arm = new THREE.Group();
  arm.position.y = 0.28;
  group.add(arm);

  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(armLength, 0.16, 0.18),
    new THREE.MeshStandardMaterial({
      color: accentNum,
      emissive: accentNum,
      emissiveIntensity: 0.68,
      roughness: 0.26,
      metalness: 0.5,
    })
  );
  bar.position.x = armLength / 2;
  bar.castShadow = true;
  arm.add(bar);

  const tip = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: accentNum,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  tip.position.x = armLength;
  arm.add(tip);

  return { group, arm };
}

/**
 * Faceted golden champion trophy floating beside the Summit Arena portal.
 */
export function buildTrophyMonument(): THREE.Group {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5c478,
    emissive: 0xd99b43,
    emissiveIntensity: 0.48,
    roughness: 0.18,
    metalness: 0.88,
    clearcoat: 0.9,
  });

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.45, 8), goldMat);
  stem.position.y = 0.22;
  g.add(stem);

  const cup = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), goldMat);
  cup.position.y = 0.82;
  cup.scale.set(1, 1.25, 1);
  g.add(cup);

  return g;
}
