import * as THREE from 'three';

export type ArtifactKind = 'reindeer' | 'snowflake' | 'crystal' | 'rocket' | 'minicat' | 'star';

/**
 * Procedural 3D Ice / Origami Reindeer (multi-part composite group).
 * Pops straight out of the frozen typing portal when winter / ice / reindeer words are typed!
 */
export function createIceReindeer3D(): THREE.Group {
  const g = new THREE.Group();

  const iceBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.14,
    metalness: 0.15,
    clearcoat: 1.0,
    flatShading: true,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
  });

  const antlerMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    roughness: 0.22,
    metalness: 0.68,
    emissive: 0x0284c7,
    emissiveIntensity: 0.28,
  });

  const noseMat = new THREE.MeshBasicMaterial({
    color: 0xf472b6, // Cute glowing rosy frost nose!
  });

  // Torso (sleek faceted prism)
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.72), iceBodyMat);
  g.add(body);

  // Chest tuft
  const chest = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), iceBodyMat);
  chest.position.set(0, 0.06, 0.26);
  g.add(chest);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.42, 6), iceBodyMat);
  neck.position.set(0, 0.32, 0.34);
  neck.rotation.x = 0.32;
  g.add(neck);

  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.36), iceBodyMat);
  head.position.set(0, 0.54, 0.48);
  head.rotation.x = 0.08;
  g.add(head);

  // Cute glowing nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), noseMat);
  nose.position.set(0, 0.53, 0.68);
  g.add(nose);

  // Ears
  const earGeo = new THREE.ConeGeometry(0.055, 0.16, 4);
  const earL = new THREE.Mesh(earGeo, iceBodyMat);
  earL.position.set(-0.14, 0.64, 0.38);
  earL.rotation.z = 0.55;
  const earR = new THREE.Mesh(earGeo, iceBodyMat);
  earR.position.set(0.14, 0.64, 0.38);
  earR.rotation.z = -0.55;
  g.add(earL, earR);

  // Branching crystal antlers
  const branchGeo = new THREE.CylinderGeometry(0.022, 0.032, 0.44, 5);
  const tineGeo = new THREE.CylinderGeometry(0.014, 0.02, 0.22, 5);

  const antlerL = new THREE.Group();
  antlerL.position.set(-0.1, 0.66, 0.44);
  antlerL.rotation.set(-0.18, 0, 0.46);
  const aLMain = new THREE.Mesh(branchGeo, antlerMat);
  aLMain.position.y = 0.2;
  const aLTine1 = new THREE.Mesh(tineGeo, antlerMat);
  aLTine1.position.set(-0.08, 0.24, 0.04);
  aLTine1.rotation.z = 0.65;
  const aLTine2 = new THREE.Mesh(tineGeo, antlerMat);
  aLTine2.position.set(0.07, 0.32, 0.02);
  aLTine2.rotation.z = -0.55;
  antlerL.add(aLMain, aLTine1, aLTine2);

  const antlerR = antlerL.clone();
  antlerR.position.x = 0.1;
  antlerR.rotation.z = -0.46;
  antlerR.scale.x = -1;
  g.add(antlerL, antlerR);

  // 4 Prancing legs
  const legGeo = new THREE.CylinderGeometry(0.052, 0.032, 0.42, 5);
  const legs: [number, number, number, number][] = [
    [-0.14, -0.32, 0.24, -0.32],
    [0.14, -0.32, 0.24, -0.18],
    [-0.14, -0.32, -0.24, 0.32],
    [0.14, -0.32, -0.24, 0.18],
  ];
  legs.forEach(([x, y, z, rx]) => {
    const leg = new THREE.Mesh(legGeo, iceBodyMat);
    leg.position.set(x, y, z);
    leg.rotation.x = rx;
    g.add(leg);
  });

  // Fluffy tiny tail
  const tail = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), iceBodyMat);
  tail.position.set(0, 0.12, -0.4);
  g.add(tail);

  g.scale.setScalar(0.85);
  return g;
}

/** Procedural 6-point faceted crystalline snowflake */
export function createSnowflake3D(): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.25,
    clearcoat: 1.0,
    emissive: 0xbae6fd,
    emissiveIntensity: 0.52,
    flatShading: true,
  });

  const armGeo = new THREE.BoxGeometry(0.06, 0.72, 0.045);
  const tipGeo = new THREE.BoxGeometry(0.04, 0.22, 0.04);

  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Mesh(armGeo, mat);
    arm.rotation.z = (i * Math.PI) / 3;
    g.add(arm);
  }
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const tL = new THREE.Mesh(tipGeo, mat);
    tL.position.set(Math.sin(ang) * 0.24, Math.cos(ang) * 0.24, 0);
    tL.rotation.z = -ang + 0.68;
    const tR = new THREE.Mesh(tipGeo, mat);
    tR.position.set(Math.sin(ang) * 0.24, Math.cos(ang) * 0.24, 0);
    tR.rotation.z = -ang - 0.68;
    g.add(tL, tR);
  }
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), mat);
  g.add(core);
  return g;
}

/** Procedural glacial diamond crystal shard */
export function createCrystalShard3D(hueColor = 0x7dd3fc): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color: hueColor,
    roughness: 0.08,
    metalness: 0.12,
    clearcoat: 1.0,
    flatShading: true,
    emissive: hueColor,
    emissiveIntensity: 0.3,
  });
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), mat);
  mesh.scale.set(0.75, 1.48, 0.75);
  g.add(mesh);
  return g;
}

/** Procedural mini LGTM Rocket */
export function createRocket3D(): THREE.Group {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.18,
    metalness: 0.35,
    clearcoat: 1.0,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x7c3aed,
    roughness: 0.28,
    metalness: 0.4,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.35,
  });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.56, 12), hullMat);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 12), accentMat);
  nose.position.y = 0.44;
  const windowMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
  );
  windowMesh.position.set(0, 0.08, 0.15);

  const finGeo = new THREE.BoxGeometry(0.045, 0.26, 0.22);
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(finGeo, accentMat);
    const a = (i * Math.PI * 2) / 3;
    fin.position.set(Math.sin(a) * 0.21, -0.22, Math.cos(a) * 0.21);
    fin.rotation.y = a;
    g.add(fin);
  }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 8), flameMat);
  flame.rotation.x = Math.PI;
  flame.position.y = -0.42;

  g.add(hull, nose, windowMesh, flame);
  g.rotation.z = -0.35;
  return g;
}

/** Procedural mini purple LGTM Keycap-Cat buddy */
export function createMiniCat3D(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xa855f7,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 0.9,
  });
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x090614, roughness: 0.1 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.28), bodyMat);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.04), screenMat);
  screen.position.z = 0.14;
  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
  eL.position.set(-0.075, 0.02, 0.17);
  const eR = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
  eR.position.set(0.075, 0.02, 0.17);

  const earGeo = new THREE.ConeGeometry(0.1, 0.18, 4);
  const earL = new THREE.Mesh(earGeo, bodyMat);
  earL.position.set(-0.14, 0.27, 0);
  earL.rotation.z = 0.25;
  const earR = new THREE.Mesh(earGeo, bodyMat);
  earR.position.set(0.14, 0.27, 0);
  earR.rotation.z = -0.25;

  g.add(body, screen, eL, eR, earL, earR);
  return g;
}

/** Procedural 4-point glowing star */
export function createMagicStar3D(hex = 0xe9d5ff): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color: hex,
    roughness: 0.12,
    metalness: 0.3,
    emissive: hex,
    emissiveIntensity: 0.48,
    flatShading: true,
  });
  const a = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), mat);
  a.scale.set(0.5, 1.5, 0.5);
  const b = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), mat);
  b.scale.set(1.5, 0.5, 0.5);
  g.add(a, b);
  return g;
}

export function createMagicArtifact(kind: ArtifactKind, icyMode: boolean): THREE.Group {
  switch (kind) {
    case 'reindeer':
      return createIceReindeer3D();
    case 'snowflake':
      return createSnowflake3D();
    case 'rocket':
      return createRocket3D();
    case 'minicat':
      return createMiniCat3D();
    case 'star':
      return createMagicStar3D(icyMode ? 0xbae6fd : 0xe9d5ff);
    case 'crystal':
    default:
      return createCrystalShard3D(icyMode ? 0x7dd3fc : 0xa855f7);
  }
}

export function disposeObjectGroup(group: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.isMesh) {
      if (mesh.geometry) geometries.add(mesh.geometry);
      if (Array.isArray(mesh.material)) mesh.material.forEach((m) => materials.add(m));
      else if (mesh.material) materials.add(mesh.material);
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}
