import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Lock, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import * as THREE from 'three';
import { STAGE_IMAGES } from '../data/communityData';
import {
  createStudioEnvironment,
  createStudioRenderer,
  disposeObject3D,
  scheduleAfterDraw,
  soundFx,
} from './three/glUtils';
import {
  COMMUNITY_LANDMARK_ZONES,
  GAME_LEVELS,
  GameLevelConfig,
} from './game/levelData';
import {
  buildAdobeStageLandmark,
  buildBarrier,
  buildCampusHallLandmark,
  buildCollectibleOrb,
  buildEventsKioskLandmark,
  buildFloatingPlatform,
  buildJumpPad,
  buildPartnerPavilionLandmark,
  buildPathLamp,
  buildPlayerCat,
  buildPortalArch,
  buildStylizedTree,
  buildSweeperBar,
  buildTrophyMonument,
  createContactShadowTexture,
  createGroundGridTexture,
  PortalArchRig,
} from './game/worldModels';

const STORE_UNLOCKED = 'lgtm_game_unlocked_v1';
const STORE_BEST_TIMES = 'lgtm_game_best_times_v1';

interface ZoneDef {
  id: 'stage' | 'events' | 'formats' | 'partner';
  label: string;
  action: string;
  targetSection: string;
  pos: THREE.Vector3;
  radius: number;
  accent: number;
}

interface LgtmWorld3DProps {
  onNavigateSection: (sectionId: string) => void;
}

function loadNumber(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(key);
    const n = raw ? Number(JSON.parse(raw)) : fallback;
    return Number.isFinite(n) && n >= 1 ? Math.min(3, Math.floor(n)) : fallback;
  } catch {
    return fallback;
  }
}

function loadBestTimes(): Record<number, number> {
  try {
    const raw = localStorage.getItem(STORE_BEST_TIMES);
    return raw ? (JSON.parse(raw) as Record<number, number>) : {};
  } catch {
    return {};
  }
}

function formatTime(sec: number): string {
  const s = Math.max(0, sec);
  return `${s.toFixed(1)}s`;
}

/**
 * Playable 3-level twilight architectural 3D adventure game for the LGTM Community page.
 * Single WebGL renderer across level switches (clean disposal per level, zero context flash).
 */
export function LgtmWorld3D({ onNavigateSection }: LgtmWorld3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [levelId, setLevelId] = useState<1 | 2 | 3>(1);
  const [runSeed, setRunSeed] = useState(0);
  const [unlockedLevel, setUnlockedLevel] = useState<number>(() => loadNumber(STORE_UNLOCKED, 1));
  const [bestTimes, setBestTimes] = useState<Record<number, number>>(loadBestTimes);

  const [collectedCount, setCollectedCount] = useState(0);
  const [portalOpen, setPortalOpen] = useState(false);
  const [levelCleared, setLevelCleared] = useState(false);
  const [championCleared, setChampionCleared] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeZone, setActiveZone] = useState<ZoneDef | null>(null);
  const [soundOn, setSoundOn] = useState(true);

  const levelConfig: GameLevelConfig =
    GAME_LEVELS.find((l) => l.id === levelId) ?? GAME_LEVELS[0];

  const walkTargetRef = useRef<THREE.Vector3 | null>(null);
  const soundRef = useRef(true);
  const jumpRef = useRef<(() => void) | null>(null);
  const loadLevelRef = useRef<((cfg: GameLevelConfig) => void) | null>(null);
  const levelConfigRef = useRef<GameLevelConfig>(levelConfig);
  const unlockedRef = useRef(unlockedLevel);

  useEffect(() => {
    soundRef.current = soundOn;
    soundFx.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    unlockedRef.current = unlockedLevel;
    try {
      localStorage.setItem(STORE_UNLOCKED, JSON.stringify(unlockedLevel));
    } catch {}
  }, [unlockedLevel]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_BEST_TIMES, JSON.stringify(bestTimes));
    } catch {}
  }, [bestTimes]);

  const handleFinishLevel = useCallback((cfg: GameLevelConfig, finishSec: number) => {
    setLevelCleared(true);
    setBestTimes((prev) => {
      const existing = prev[cfg.id];
      if (existing === undefined || finishSec < existing) {
        return { ...prev, [cfg.id]: Number(finishSec.toFixed(1)) };
      }
      return prev;
    });
    if (cfg.id < 3) {
      setUnlockedLevel((prev) => Math.max(prev, cfg.id + 1));
    } else {
      setChampionCleared(true);
    }
    if (soundRef.current) soundFx.playLevelUp();
    confetti({
      particleCount: cfg.id === 3 ? 110 : 72,
      spread: 86,
      origin: { x: 0.5, y: 0.45 },
      colors: ['#F5C478', '#A78BFA', '#7DD3FC', '#FFFFFF'],
    });
  }, []);

  const finishCbRef = useRef(handleFinishLevel);
  finishCbRef.current = handleFinishLevel;

  // Mount persistent WebGL world once
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const { renderer, isSoftwareGl } = createStudioRenderer(mount, {
      alpha: false,
      clearColor: 0x09080f,
      clearAlpha: 1,
      shadows: true,
      exposure: 1.14,
    });

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09080f);
    const fog = new THREE.FogExp2(0x09080f, 0.028);
    scene.fog = fog;
    const envTex = createStudioEnvironment(renderer, scene);

    const w = Math.max(1, mount.clientWidth);
    const h = Math.max(1, mount.clientHeight);
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 80);
    camera.position.set(0, 10.6, 13.8);
    camera.lookAt(0, 0, 0);

    // Balanced twilight architectural lights updated gently per level mood
    const hemi = new THREE.HemisphereLight(0xd8d0f2, 0x161224, 1.38);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xffe8c2, 2.15);
    sunKey.position.set(9, 14, 10);
    if (!isSoftwareGl) {
      sunKey.castShadow = true;
      sunKey.shadow.mapSize.set(1024, 1024);
      sunKey.shadow.camera.left = -14;
      sunKey.shadow.camera.right = 14;
      sunKey.shadow.camera.top = 14;
      sunKey.shadow.camera.bottom = -14;
      sunKey.shadow.bias = -0.0005;
      sunKey.shadow.normalBias = 0.02;
    }
    scene.add(sunKey);

    const coolRim = new THREE.DirectionalLight(0x93c5fd, 1.18);
    coolRim.position.set(-10, 6, -8);
    scene.add(coolRim);

    const shadowTex = createContactShadowTexture();

    // Shared real photo textures for Level 1 landmarks (disposed on unmount)
    const texLoader = new THREE.TextureLoader();
    const adobeTex = texLoader.load(STAGE_IMAGES.adobeHall, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    });
    adobeTex.colorSpace = THREE.SRGBColorSpace;

    const orientTex = texLoader.load(STAGE_IMAGES.orientation, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    });
    orientTex.colorSpace = THREE.SRGBColorSpace;

    // Persistent player character
    const player = buildPlayerCat(shadowTex);
    scene.add(player.root);

    // Click destination ring marker
    const markerMat = new THREE.MeshBasicMaterial({
      color: 0xf5c478,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const moveMarker = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.45, 24), markerMat);
    moveMarker.rotation.x = -Math.PI / 2;
    moveMarker.position.y = 0.07;
    scene.add(moveMarker);

    // Reusable spark burst pool
    const sparkCount = 26;
    const sparkGeo = new THREE.OctahedronGeometry(0.11, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
    const sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
    sparks.frustumCulled = false;
    scene.add(sparks);
    const sparkState = Array.from({ length: sparkCount }, () => ({
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      life: 0,
    }));
    const _dummy = new THREE.Object3D();

    const triggerSparks = (origin: THREE.Vector3, colorHex = 0xfde68a) => {
      sparkMat.color.setHex(colorHex);
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkState[i];
        sp.pos.copy(origin).add(new THREE.Vector3(0, 0.55, 0));
        const a = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 3.1;
        sp.vel.set(Math.cos(a) * spd, 2.2 + Math.random() * 2.5, Math.sin(a) * spd);
        sp.life = 0.65 + Math.random() * 0.25;
      }
    };

    // Active dynamic level containers
    const levelGroup = new THREE.Group();
    scene.add(levelGroup);

    let levelTexToDispose: THREE.Texture[] = [];
    let zoneRings: Array<{ zone: ZoneDef; mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }> = [];
    let orbs: Array<{
      group: THREE.Group;
      collected: boolean;
      idx: number;
      basePos: THREE.Vector3;
      boundPlatformIdx: number;
    }> = [];
    let platforms: Array<{
      group: THREE.Group;
      w: number;
      d: number;
      y: number;
      baseX: number;
      baseZ: number;
      moveAxis?: 'x' | 'z';
      moveAmp: number;
      moveSpeed: number;
      movePhase: number;
      prevX: number;
      prevZ: number;
    }> = [];
    let jumpPads: Array<{
      group: THREE.Group;
      pad: THREE.Mesh;
      x: number;
      y: number;
      z: number;
      boost: number;
      pulse: number;
    }> = [];
    let barriers: Array<{ x: number; z: number; w: number; d: number; h: number }> = [];
    let sweepers: Array<{
      group: THREE.Group;
      arm: THREE.Group;
      x: number;
      y: number;
      z: number;
      armLength: number;
      speed: number;
      phase: number;
      angle: number;
    }> = [];
    let portalRig: PortalArchRig | null = null;
    let trophyMesh: THREE.Group | null = null;

    // Player simulation state
    let px = 0;
    let py = 0;
    let pz = 0.6;
    let velY = 0;
    let knockX = 0;
    let knockZ = 0;
    let bumpCooldown = 0;
    let padCooldown = 0;
    let walkCycle = 0;
    let collected = 0;
    let isPortalOpen = false;
    let isLevelCleared = false;
    let levelClock = 0;
    let lastTimerPush = 0;
    let currentZoneId: string | null = null;
    let markerLife = 0;

    const clearLevelGroup = () => {
      for (const tex of levelTexToDispose) tex.dispose();
      levelTexToDispose = [];
      // Remove textures that are shared (adobeTex/orientTex/shadowTex) before disposing level meshes
      levelGroup.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const m of mats) {
            const std = m as THREE.MeshStandardMaterial;
            if (std.map === adobeTex || std.map === orientTex || std.map === shadowTex) {
              std.map = null;
            }
          }
        }
      });
      disposeObject3D(levelGroup);
      while (levelGroup.children.length > 0) {
        levelGroup.remove(levelGroup.children[0]);
      }
      zoneRings = [];
      orbs = [];
      platforms = [];
      jumpPads = [];
      barriers = [];
      sweepers = [];
      portalRig = null;
      trophyMesh = null;
    };

    const buildLevel = (cfg: GameLevelConfig) => {
      clearLevelGroup();
      levelConfigRef.current = cfg;

      scene.background = new THREE.Color(cfg.bgColor);
      fog.color.setHex(cfg.fogColor);
      fog.density = cfg.fogDensity;
      sunKey.color.setHex(cfg.keyLightColor);
      coolRim.color.setHex(cfg.rimLightColor);
      markerMat.color.setHex(cfg.accentNum);

      const gridTex = createGroundGridTexture(cfg.gridBg, cfg.gridLine);
      gridTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      levelTexToDispose.push(gridTex);

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(58, 58),
        new THREE.MeshStandardMaterial({ map: gridTex, roughness: 0.92, metalness: 0.08 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = !isSoftwareGl;
      levelGroup.add(floor);

      const pathMat = new THREE.MeshStandardMaterial({
        color: cfg.pathColor,
        roughness: 0.78,
        metalness: 0.14,
      });

      if (cfg.hasLandmarks) {
        const pathNS = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.04, 12.2), pathMat);
        pathNS.position.y = 0.02;
        pathNS.receiveShadow = !isSoftwareGl;
        levelGroup.add(pathNS);

        const pathEW = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.04, 2.3), pathMat);
        pathEW.position.y = 0.02;
        pathEW.receiveShadow = !isSoftwareGl;
        levelGroup.add(pathEW);

        const centerPlaza = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.25, 0.05, 32), pathMat);
        centerPlaza.position.y = 0.025;
        centerPlaza.receiveShadow = !isSoftwareGl;
        levelGroup.add(centerPlaza);

        // Zone rings pointing to Community sections
        for (const z of COMMUNITY_LANDMARK_ZONES) {
          const rMat = new THREE.MeshBasicMaterial({
            color: z.accent,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.25,
          });
          const rMesh = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.66, 36), rMat);
          rMesh.rotation.x = -Math.PI / 2;
          rMesh.position.set(
            z.pos.x,
            0.06,
            z.pos.z + (z.id === 'stage' ? 2.2 : z.id === 'partner' ? -2.0 : 0)
          );
          levelGroup.add(rMesh);
          zoneRings.push({ zone: z, mesh: rMesh, mat: rMat });
        }

        const adobeStage = buildAdobeStageLandmark(adobeTex, shadowTex);
        adobeStage.position.set(0, 0, -6.9);
        levelGroup.add(adobeStage);

        const eventsKiosk = buildEventsKioskLandmark(shadowTex);
        eventsKiosk.position.set(-7.2, 0, 0.2);
        eventsKiosk.rotation.y = Math.PI / 2;
        levelGroup.add(eventsKiosk);

        const campusHall = buildCampusHallLandmark(orientTex, shadowTex);
        campusHall.position.set(7.2, 0, 0.2);
        campusHall.rotation.y = -Math.PI / 2;
        levelGroup.add(campusHall);

        const partnerPavilion = buildPartnerPavilionLandmark(shadowTex);
        partnerPavilion.position.set(0, 0, 6.8);
        levelGroup.add(partnerPavilion);
      } else {
        // Sleek framed perimeter arena curb for Levels 2 & 3
        const curbMat = new THREE.MeshStandardMaterial({
          color: cfg.pathColor,
          roughness: 0.55,
          metalness: 0.35,
        });
        const baseArena = new THREE.Mesh(
          new THREE.BoxGeometry(cfg.boundsX * 2 + 1.2, 0.05, (cfg.boundsZMax - cfg.boundsZMin) + 1.4),
          curbMat
        );
        baseArena.position.set(0, 0.025, (cfg.boundsZMax + cfg.boundsZMin) / 2);
        baseArena.receiveShadow = !isSoftwareGl;
        levelGroup.add(baseArena);
      }

      // Perimeter stylized trees & twilight bollard lamps framing every level
      const treeCoords = cfg.hasLandmarks
        ? [
            [-6.8, -5.8, 1.15],
            [-8.4, -4.4, 0.9],
            [6.8, -5.8, 1.2],
            [8.6, -4.2, 0.88],
            [-6.6, 6.2, 1.05],
            [-8.5, 4.4, 0.86],
            [6.8, 6.2, 1.1],
            [8.6, 4.5, 0.92],
            [-4.2, -7.8, 0.95],
            [4.2, -7.8, 1.0],
          ]
        : [
            [-10.6, -5.8, 1.18],
            [10.6, -5.8, 1.18],
            [-10.8, 0.4, 0.96],
            [10.8, 0.4, 0.96],
            [-10.4, 5.8, 1.05],
            [10.4, 5.8, 1.05],
            [-5.4, -7.6, 1.0],
            [5.4, -7.6, 1.0],
          ];
      for (const [tx, tz, sc] of treeCoords) {
        const tr = buildStylizedTree(shadowTex, sc);
        tr.position.set(tx, 0, tz);
        levelGroup.add(tr);
      }

      const lampCoords = cfg.hasLandmarks
        ? [
            [-1.5, -2.0],
            [1.5, -2.0],
            [-1.5, 2.0],
            [1.5, 2.0],
            [-4.8, -1.5],
            [4.8, -1.5],
          ]
        : [
            [-4.6, 5.4],
            [4.6, 5.4],
            [-9.2, -2.8],
            [9.2, -2.8],
          ];
      for (const [lx, lz] of lampCoords) {
        const lp = buildPathLamp();
        lp.position.set(lx, 0, lz);
        levelGroup.add(lp);
      }

      // Elevated platforms & moving skybridges
      platforms = cfg.platforms.map((p) => {
        const group = buildFloatingPlatform(p.w, p.d, p.y, Boolean(p.moveAxis), cfg.accentNum);
        group.position.set(p.x, p.y, p.z);
        levelGroup.add(group);
        return {
          group,
          w: p.w,
          d: p.d,
          y: p.y,
          baseX: p.x,
          baseZ: p.z,
          moveAxis: p.moveAxis,
          moveAmp: p.moveAmp ?? 0,
          moveSpeed: p.moveSpeed ?? 1,
          movePhase: p.movePhase ?? 0,
          prevX: p.x,
          prevZ: p.z,
        };
      });

      // Golden jump pads
      jumpPads = cfg.jumpPads.map((jp) => {
        const rig = buildJumpPad(0xf5c478);
        rig.group.position.set(jp.x, jp.y, jp.z);
        levelGroup.add(rig.group);
        return { ...rig, ...jp, pulse: 0 };
      });

      // Low jumpable hurdles
      barriers = cfg.barriers.map((b) => {
        const mesh = buildBarrier(b.w, b.d, b.h);
        mesh.position.set(b.x, b.y, b.z);
        levelGroup.add(mesh);
        return { x: b.x, z: b.z, w: b.w, d: b.d, h: b.h };
      });

      // Rotating arena sweepers (Level 3)
      sweepers = cfg.sweepers.map((sw) => {
        const rig = buildSweeperBar(sw.armLength, 0xf5c478);
        rig.group.position.set(sw.x, sw.y, sw.z);
        levelGroup.add(rig.group);
        return { ...rig, ...sw, angle: sw.phase };
      });

      // Collectible orbs (automatically bind orbs placed over moving platforms so players ride to them)
      orbs = cfg.orbs.map((o, idx) => {
        const group = buildCollectibleOrb(cfg.accentNum);
        group.position.set(o.x, o.y, o.z);
        levelGroup.add(group);
        const boundPlatformIdx = platforms.findIndex(
          (pl) =>
            Boolean(pl.moveAxis) &&
            Math.abs(pl.baseX - o.x) < 0.25 &&
            Math.abs(pl.baseZ - o.z) < 0.25
        );
        return {
          group,
          collected: false,
          idx,
          basePos: new THREE.Vector3(o.x, o.y, o.z),
          boundPlatformIdx,
        };
      });

      // Exit portal arch
      portalRig = buildPortalArch(cfg.accentNum);
      portalRig.group.position.set(cfg.portalPos.x, cfg.portalPos.y, cfg.portalPos.z);
      levelGroup.add(portalRig.group);

      // Summit trophy monument for Level 3
      if (cfg.hasTrophy) {
        trophyMesh = buildTrophyMonument();
        trophyMesh.position.set(cfg.portalPos.x + 2.0, cfg.portalPos.y + 0.15, cfg.portalPos.z);
        levelGroup.add(trophyMesh);
      }

      // Reset player & level counters
      px = cfg.spawn.x;
      py = cfg.spawn.y;
      pz = cfg.spawn.z;
      velY = 0;
      knockX = 0;
      knockZ = 0;
      bumpCooldown = 0;
      padCooldown = 0;
      walkCycle = 0;
      collected = 0;
      isPortalOpen = false;
      isLevelCleared = false;
      levelClock = 0;
      lastTimerPush = 0;
      currentZoneId = null;
      walkTargetRef.current = null;
      player.root.position.set(px, py, pz);
      player.root.rotation.y = Math.PI;
      setCollectedCount(0);
      setPortalOpen(false);
      setLevelCleared(false);
      setElapsedSec(0);
      setActiveZone(null);

      if (!isSoftwareGl) renderer.compile(scene, camera);
    };

    loadLevelRef.current = buildLevel;
    buildLevel(levelConfigRef.current);

    // Input controls
    const keysHeld = new Set<string>();

    const getSupportHeight = (x: number, z: number, curY: number): { height: number; platIdx: number } => {
      let best = 0;
      let bestIdx = -1;
      for (let i = 0; i < platforms.length; i++) {
        const pl = platforms[i];
        const pxNow = pl.group.position.x;
        const pzNow = pl.group.position.z;
        if (
          Math.abs(x - pxNow) <= pl.w / 2 + 0.32 &&
          Math.abs(z - pzNow) <= pl.d / 2 + 0.32 &&
          curY >= pl.y - 0.52 &&
          pl.y > best
        ) {
          best = pl.y;
          bestIdx = i;
        }
      }
      return { height: best, platIdx: bestIdx };
    };

    const doJump = () => {
      const { height } = getSupportHeight(px, pz, py);
      if (py <= height + 0.08 && velY <= 0.4) {
        velY = 6.2;
        if (soundRef.current) soundFx.playKeyThock(2, false);
      }
    };
    jumpRef.current = doJump;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k) && window.scrollY < 160) {
          e.preventDefault();
        }
        keysHeld.add(k);
        walkTargetRef.current = null;
      } else if (k === ' ' && !e.repeat && window.scrollY < 160) {
        e.preventDefault();
        doJump();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysHeld.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    const onPointerDown = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const pt = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, pt)) {
        const cfg = levelConfigRef.current;
        pt.x = THREE.MathUtils.clamp(pt.x, -cfg.boundsX, cfg.boundsX);
        pt.z = THREE.MathUtils.clamp(pt.z, cfg.boundsZMin, cfg.boundsZMax);
        walkTargetRef.current = pt;
        moveMarker.position.set(pt.x, 0.08, pt.z);
        markerLife = 0.85;
        if (soundRef.current) soundFx.playTick(540);
      }
    };
    mount.addEventListener('pointerdown', onPointerDown);

    const ro = new ResizeObserver(() => {
      const nw = Math.max(1, mount.clientWidth);
      const nh = Math.max(1, mount.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(mount);

    const loopHandle: { id: number; timer: number | null; disposed: boolean } = {
      id: 0,
      timer: null,
      disposed: false,
    };

    let last = performance.now();
    let elapsed = 0;

    const tick = () => {
      if (loopHandle.disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      elapsed += dt;

      const cfg = levelConfigRef.current;
      if (!isLevelCleared) {
        levelClock += dt;
        if (levelClock - lastTimerPush >= 0.1) {
          lastTimerPush = levelClock;
          setElapsedSec(levelClock);
        }
      }

      // Move oscillating skybridge platforms & record delta
      for (const pl of platforms) {
        pl.prevX = pl.group.position.x;
        pl.prevZ = pl.group.position.z;
        if (pl.moveAxis === 'x') {
          pl.group.position.x = pl.baseX + Math.sin(elapsed * pl.moveSpeed + pl.movePhase) * pl.moveAmp;
        } else if (pl.moveAxis === 'z') {
          pl.group.position.z = pl.baseZ + Math.sin(elapsed * pl.moveSpeed + pl.movePhase) * pl.moveAmp;
        }
      }

      // Find current support surface before horizontal movement
      const preSupport = getSupportHeight(px, pz, py);
      if (preSupport.platIdx >= 0 && py <= preSupport.height + 0.14) {
        const pl = platforms[preSupport.platIdx];
        px += pl.group.position.x - pl.prevX;
        pz += pl.group.position.z - pl.prevZ;
      }

      // Gather directional input
      let mx = 0;
      let mz = 0;
      if (keysHeld.has('w') || keysHeld.has('arrowup')) mz -= 1;
      if (keysHeld.has('s') || keysHeld.has('arrowdown')) mz += 1;
      if (keysHeld.has('a') || keysHeld.has('arrowleft')) mx -= 1;
      if (keysHeld.has('d') || keysHeld.has('arrowright')) mx += 1;

      if (mx === 0 && mz === 0 && walkTargetRef.current) {
        const dx = walkTargetRef.current.x - px;
        const dz = walkTargetRef.current.z - pz;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.22) {
          mx = dx / dist;
          mz = dz / dist;
        } else {
          walkTargetRef.current = null;
        }
      }

      const moving = mx !== 0 || mz !== 0;
      if (moving) {
        const len = Math.hypot(mx, mz) || 1;
        const nx = mx / len;
        const nz = mz / len;
        const speed = 5.6;
        px += nx * speed * dt;
        pz += nz * speed * dt;

        const targetAngle = Math.atan2(nx, nz);
        let diff = targetAngle - player.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.root.rotation.y += diff * Math.min(1, dt * 11);
        walkCycle += dt * 12;
      }

      // Apply soft sweeper knockback decay
      if (Math.hypot(knockX, knockZ) > 0.05) {
        px += knockX * dt;
        pz += knockZ * dt;
        knockX = THREE.MathUtils.damp(knockX, 0, 6.5, dt);
        knockZ = THREE.MathUtils.damp(knockZ, 0, 6.5, dt);
      }

      // Clamp to arena bounds
      px = THREE.MathUtils.clamp(px, -cfg.boundsX, cfg.boundsX);
      pz = THREE.MathUtils.clamp(pz, cfg.boundsZMin, cfg.boundsZMax);

      // Gentle barrier collision (hop cleanly over hurdles)
      for (const b of barriers) {
        if (py < b.h - 0.08) {
          const halfW = b.w / 2 + 0.34;
          const halfD = b.d / 2 + 0.34;
          const dx = px - b.x;
          const dz = pz - b.z;
          if (Math.abs(dx) < halfW && Math.abs(dz) < halfD) {
            const penX = halfW - Math.abs(dx);
            const penZ = halfD - Math.abs(dz);
            if (penX < penZ) {
              px += dx >= 0 ? penX : -penX;
            } else {
              pz += dz >= 0 ? penZ : -penZ;
            }
          }
        }
      }

      // Vertical gravity + platform landing
      const postSupport = getSupportHeight(px, pz, py);
      velY -= 16.8 * dt;
      py += velY * dt;
      if (py <= postSupport.height && velY <= 0) {
        py = postSupport.height;
        velY = 0;
      }

      // Jump pad check
      if (padCooldown > 0) padCooldown -= dt;
      for (const jp of jumpPads) {
        if (jp.pulse > 0) {
          jp.pulse = Math.max(0, jp.pulse - dt * 4);
          jp.pad.position.y = 0.16 + Math.sin(jp.pulse * Math.PI) * 0.16;
        } else {
          jp.pad.position.y = 0.16;
        }
        const dist = Math.hypot(px - jp.x, pz - jp.z);
        if (padCooldown <= 0 && dist < 0.78 && Math.abs(py - jp.y) < 0.36) {
          velY = jp.boost;
          padCooldown = 0.35;
          jp.pulse = 1;
          triggerSparks(new THREE.Vector3(jp.x, jp.y, jp.z), 0xf5c478);
          if (soundRef.current) soundFx.playJumpBoost();
        }
      }

      // Rotating sweepers check (hop over them — playful soft knockback, zero death)
      if (bumpCooldown > 0) bumpCooldown -= dt;
      for (const sw of sweepers) {
        sw.angle += sw.speed * dt;
        sw.arm.rotation.y = sw.angle;
        if (bumpCooldown <= 0 && Math.abs(py - sw.y) < 0.56) {
          // Bar segment in XZ from (sw.x, sw.z) to tip
          const dirX = Math.cos(-sw.angle);
          const dirZ = Math.sin(-sw.angle);
          const relX = px - sw.x;
          const relZ = pz - sw.z;
          const proj = THREE.MathUtils.clamp(relX * dirX + relZ * dirZ, 0, sw.armLength);
          const nearX = sw.x + dirX * proj;
          const nearZ = sw.z + dirZ * proj;
          const dist = Math.hypot(px - nearX, pz - nearZ);
          if (dist < 0.48) {
            const awayX = px - nearX;
            const awayZ = pz - nearZ;
            const aLen = Math.hypot(awayX, awayZ) || 1;
            knockX = (awayX / aLen) * 6.5;
            knockZ = (awayZ / aLen) * 6.5;
            velY = Math.max(velY, 3.4);
            bumpCooldown = 0.55;
            triggerSparks(new THREE.Vector3(px, py, pz), 0x7dd3fc);
            if (soundRef.current) soundFx.playBoop();
          }
        }
      }

      // Update player visuals
      player.root.position.set(px, postSupport.height, pz);
      const airOffset = Math.max(0, py - postSupport.height);
      const bob =
        airOffset <= 0.04
          ? moving
            ? Math.abs(Math.sin(walkCycle)) * 0.16
            : Math.sin(elapsed * 2.5) * 0.04
          : 0;
      player.bodyGroup.position.y = airOffset + bob;
      player.footL.position.z = moving ? Math.sin(walkCycle) * 0.16 : 0.06;
      player.footR.position.z = moving ? -Math.sin(walkCycle) * 0.16 : 0.06;
      const shScale = Math.max(0.45, 1 - airOffset * 0.22);
      player.shadow.scale.setScalar(shScale);

      // Gentle click marker ring fade
      if (markerLife > 0) {
        markerLife = Math.max(0, markerLife - dt);
        markerMat.opacity = markerLife * 0.8;
        moveMarker.scale.setScalar(1 + (0.85 - markerLife) * 0.65);
      } else {
        markerMat.opacity = 0;
      }

      // Rotate & collect orbs (moving orbs ride their bound skybridge)
      for (const orb of orbs) {
        if (orb.collected) continue;
        if (orb.boundPlatformIdx >= 0) {
          const pl = platforms[orb.boundPlatformIdx];
          orb.group.position.set(pl.group.position.x, pl.y, pl.group.position.z);
        }
        orb.group.rotation.y += dt * 1.45;
        orb.group.children[0].position.y = 0.72 + Math.sin(elapsed * 2.6 + orb.idx) * 0.12;

        const dXZ = Math.hypot(px - orb.group.position.x, pz - orb.group.position.z);
        const dY = Math.abs(py - orb.group.position.y);
        if (dXZ < 1.05 && dY < 1.15) {
          orb.collected = true;
          orb.group.visible = false;
          collected++;
          setCollectedCount(collected);
          triggerSparks(orb.group.position, cfg.accentNum);
          if (soundRef.current) soundFx.playKeyThock(collected, collected === orbs.length);
          if (collected === orbs.length && !isPortalOpen) {
            isPortalOpen = true;
            setPortalOpen(true);
            if (soundRef.current) soundFx.playPortalOpen();
            triggerSparks(
              new THREE.Vector3(cfg.portalPos.x, cfg.portalPos.y + 0.6, cfg.portalPos.z),
              0xf5c478
            );
          }
        }
      }

      // Animate finish portal arch & check entry
      if (portalRig) {
        const ringMat = portalRig.ring.material as THREE.MeshStandardMaterial;
        ringMat.emissiveIntensity = THREE.MathUtils.damp(
          ringMat.emissiveIntensity,
          isPortalOpen ? 1.55 + Math.sin(elapsed * 4.5) * 0.35 : 0.14,
          6,
          dt
        );
        portalRig.coreMat.opacity = THREE.MathUtils.damp(
          portalRig.coreMat.opacity,
          isPortalOpen ? 0.42 + Math.sin(elapsed * 5) * 0.12 : 0.06,
          6,
          dt
        );
        portalRig.beaconMat.opacity = THREE.MathUtils.damp(
          portalRig.beaconMat.opacity,
          isPortalOpen ? 0.22 + Math.sin(elapsed * 3) * 0.06 : 0,
          5,
          dt
        );
        if (isPortalOpen) {
          portalRig.ring.rotation.y += dt * 1.1;
          const pDistXZ = Math.hypot(px - cfg.portalPos.x, pz - cfg.portalPos.z);
          const pDistY = Math.abs(py - cfg.portalPos.y);
          if (!isLevelCleared && pDistXZ < 1.1 && pDistY < 1.25) {
            isLevelCleared = true;
            finishCbRef.current(cfg, levelClock);
          }
        }
      }

      // Rotate Summit trophy monument
      if (trophyMesh) {
        trophyMesh.rotation.y += dt * 1.1;
        trophyMesh.position.y = cfg.portalPos.y + 0.2 + Math.sin(elapsed * 2.2) * 0.1;
      }

      // Update spark burst pool
      let anySpark = false;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkState[i];
        if (sp.life <= 0) {
          _dummy.scale.setScalar(0);
          _dummy.updateMatrix();
          sparks.setMatrixAt(i, _dummy.matrix);
          continue;
        }
        anySpark = true;
        sp.life -= dt;
        sp.vel.y -= 9.5 * dt;
        sp.pos.addScaledVector(sp.vel, dt);
        _dummy.position.copy(sp.pos);
        _dummy.rotation.set(sp.life * 6, sp.life * 8, 0);
        _dummy.scale.setScalar(Math.max(0.01, sp.life * 1.3));
        _dummy.updateMatrix();
        sparks.setMatrixAt(i, _dummy.matrix);
      }
      if (anySpark) sparks.instanceMatrix.needsUpdate = true;

      // Zone proximity highlight on Level 1
      if (zoneRings.length > 0) {
        let nearest: ZoneDef | null = null;
        for (const zr of zoneRings) {
          const d = Math.hypot(px - zr.zone.pos.x, pz - zr.zone.pos.z);
          const inside = d < zr.zone.radius;
          zr.mat.opacity = THREE.MathUtils.damp(zr.mat.opacity, inside ? 0.85 : 0.24, 8, dt);
          const sc = THREE.MathUtils.damp(zr.mesh.scale.x, inside ? 1.12 : 1.0, 8, dt);
          zr.mesh.scale.setScalar(sc);
          if (inside) nearest = zr.zone;
        }
        if ((nearest?.id ?? null) !== currentZoneId) {
          currentZoneId = nearest?.id ?? null;
          setActiveZone(nearest);
          if (nearest && soundRef.current) soundFx.playTick(720);
        }
      }

      // Smooth damped camera tracking player across courtyard & elevated arenas
      const targetCamX = px * 0.36;
      const targetCamZ = 13.0 + pz * 0.26;
      const targetCamY = cfg.hasLandmarks ? 9.6 : 10.6 + py * 0.45;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.8, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.8, dt);
      camera.lookAt(px * 0.28, 0.4 + py * 0.28, pz * 0.22 - 0.6);

      renderer.render(scene, camera);

      if (isSoftwareGl) scheduleAfterDraw(renderer, tick, loopHandle);
      else loopHandle.id = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      loopHandle.disposed = true;
      cancelAnimationFrame(loopHandle.id);
      if (loopHandle.timer !== null) window.clearTimeout(loopHandle.timer);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      mount.removeEventListener('pointerdown', onPointerDown);
      clearLevelGroup();
      adobeTex.dispose();
      orientTex.dispose();
      shadowTex.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild level cleanly inside persistent WebGL renderer when levelId or runSeed changes
  useEffect(() => {
    const cfg = GAME_LEVELS.find((l) => l.id === levelId) ?? GAME_LEVELS[0];
    loadLevelRef.current?.(cfg);
  }, [levelId, runSeed]);

  const selectLevel = (id: 1 | 2 | 3) => {
    if (id > unlockedLevel) return;
    soundFx.playKeyThock(id, true);
    setChampionCleared(false);
    setLevelId(id);
    setRunSeed((s) => s + 1);
  };

  const restartLevel = () => {
    soundFx.playTick(560);
    setChampionCleared(false);
    setRunSeed((s) => s + 1);
  };

  const goNextLevel = () => {
    soundFx.playKeyThock(3, true);
    if (levelId < 3) {
      const nextId = (levelId + 1) as 1 | 2 | 3;
      setLevelId(nextId);
      setRunSeed((s) => s + 1);
    } else {
      setChampionCleared(false);
      setLevelId(1);
      setRunSeed((s) => s + 1);
    }
  };

  const walkToZone = (z: ZoneDef) => {
    const dest = new THREE.Vector3(
      z.pos.x,
      0,
      z.id === 'stage' ? -3.4 : z.id === 'partner' ? 3.8 : z.pos.z
    );
    dest.x = THREE.MathUtils.clamp(dest.x, -4.8, 4.8);
    walkTargetRef.current = dest;
    if (soundRef.current) soundFx.playKeyThock(1, false);
  };

  return (
    <section
      id="top"
      aria-label="Playable 3-Level 3D LGTM Community World"
      className="relative w-full h-[calc(100vh-4rem)] min-h-[560px] bg-[#09080F] overflow-hidden"
    >
      {/* Dedicated WebGL Mount (never apply CSS backdrop-blur over WebGL) */}
      <div ref={mountRef} className="w-full h-full cursor-pointer" />

      {/* Top-Left Level Heading */}
      <div className="pointer-events-none absolute top-6 left-6 sm:top-8 sm:left-8 z-20 max-w-sm">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.98] text-white">
          {levelConfig.title}
        </h1>
        <p className="text-xs sm:text-sm text-white/70 mt-2">
          {portalOpen ? 'Portal unlocked — step inside!' : levelConfig.subtitle}
        </p>
      </div>

      {/* Top-Right Compact Score, Timer, Reset & Audio */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 flex items-center gap-2">
        <div
          className="px-3 py-2 rounded-lg bg-[#0B0914]/92 border border-white/15 font-mono text-xs tabular-nums"
          style={{ color: levelConfig.accentHex }}
        >
          {collectedCount} / {levelConfig.orbs.length}
        </div>
        <div className="hidden sm:block px-3 py-2 rounded-lg bg-[#0B0914]/92 border border-white/15 font-mono text-xs text-white/80 tabular-nums">
          {formatTime(elapsedSec)}
        </div>
        <button
          type="button"
          onClick={restartLevel}
          aria-label="Restart level"
          className="w-9 h-9 rounded-lg bg-[#0B0914]/92 border border-white/15 hover:border-white/50 text-white/80 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
          className="w-9 h-9 rounded-lg bg-[#0B0914]/92 border border-white/15 hover:border-white/50 text-white/80 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Contextual Action / Level Clear Banner */}
      <AnimatePresence>
        {(levelCleared || activeZone) && (
          <motion.div
            key={levelCleared ? `clear-${levelId}` : activeZone?.id}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30"
          >
            {levelCleared ? (
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#0B0914]/95 border border-[#F5C478]/60 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)]">
                {championCleared ? (
                  <Trophy className="w-4 h-4 text-[#F5C478] shrink-0" aria-hidden="true" />
                ) : null}
                <span className="font-mono text-xs text-white/90 whitespace-nowrap tabular-nums">
                  {championCleared
                    ? `All 3 cleared · ${formatTime(elapsedSec)}`
                    : `Level ${levelId} cleared · ${formatTime(elapsedSec)}`}
                </span>
                <button
                  type="button"
                  onClick={goNextLevel}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F5C478] hover:bg-white text-[#09080F] font-semibold text-xs transition-colors whitespace-nowrap cursor-pointer"
                >
                  {levelId < 3 ? `Play Level ${levelId + 1}` : 'Replay from Lvl 1'}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : activeZone ? (
              <button
                type="button"
                onClick={() => {
                  soundFx.playKeyThock(3, true);
                  onNavigateSection(activeZone.targetSection);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C478] hover:bg-white text-[#09080F] font-semibold text-sm shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {activeZone.action}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unified Bottom Dock: Level Selector + Landmark Quick-Jump (Lvl 1) + Jump */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1.5 rounded-xl bg-[#0B0914]/92 border border-white/15 max-w-[95vw] overflow-x-auto">
        {GAME_LEVELS.map((lvl) => {
          const locked = lvl.id > unlockedLevel;
          const active = lvl.id === levelId;
          const best = bestTimes[lvl.id];
          return (
            <button
              key={lvl.id}
              type="button"
              disabled={locked}
              onClick={() => selectLevel(lvl.id)}
              title={best !== undefined ? `Best: ${formatTime(best)}` : lvl.title}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#F5C478] text-[#09080F] cursor-pointer'
                  : locked
                  ? 'text-white/30 cursor-not-allowed'
                  : 'text-white/75 hover:text-white hover:bg-white/[0.06] cursor-pointer'
              }`}
            >
              {locked && <Lock className="w-3 h-3" aria-hidden="true" />}
              {lvl.shortLabel}
              {best !== undefined && !active && (
                <span className="font-mono text-[10px] text-[#F5C478]/80 tabular-nums">
                  {formatTime(best)}
                </span>
              )}
            </button>
          );
        })}

        {levelConfig.hasLandmarks && (
          <div className="hidden md:flex items-center gap-1 border-l border-white/12 pl-1.5 ml-1">
            {COMMUNITY_LANDMARK_ZONES.map((z) => {
              const active = activeZone?.id === z.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => walkToZone(z)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white/15 text-white'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {z.label}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => jumpRef.current?.()}
          className="px-3 py-1.5 rounded-lg text-xs font-mono text-white/65 hover:text-white border-l border-white/12 ml-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Jump
        </button>
      </div>
    </section>
  );
}
