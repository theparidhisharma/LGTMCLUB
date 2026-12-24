import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildLgtmCharacter3D, CharacterTheme, CHARACTER_THEMES } from './buildLgtmCharacter3D';
import { playCuteChirp, playPopSound, playTwirlSound } from './soundEffects';

export interface HeroCharacterStage3DProps {
  theme: CharacterTheme;
  twirlSignal: number;
  boopSignal: number;
  autoSpin: boolean;
  onUserInteract?: (message: string) => void;
  className?: string;
}

// Reusable module-scope math objects (zero GC in render loop)
const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();

interface BurstParticle {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotVel: THREE.Vector3;
  age: number;
  life: number;
  scale: number;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroCharacterStage3D({
  theme,
  twirlSignal,
  boopSignal,
  autoSpin,
  onUserInteract,
  className = '',
}: HeroCharacterStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Refs so state changes never tear down the WebGL context
  const themeRef = useRef<CharacterTheme>(theme);
  const autoSpinRef = useRef<boolean>(autoSpin);
  const onInteractRef = useRef(onUserInteract);
  const triggerTwirlRef = useRef<() => void>(() => {});
  const triggerBoopRef = useRef<() => void>(() => {});
  const applyThemeFnRef = useRef<(t: CharacterTheme) => void>(() => {});

  const prevTwirlRef = useRef(twirlSignal);
  const prevBoopRef = useRef(boopSignal);

  useEffect(() => {
    onInteractRef.current = onUserInteract;
  }, [onUserInteract]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeFnRef.current(theme);
  }, [theme]);

  useEffect(() => {
    if (twirlSignal !== prevTwirlRef.current) {
      prevTwirlRef.current = twirlSignal;
      triggerTwirlRef.current();
    }
  }, [twirlSignal]);

  useEffect(() => {
    if (boopSignal !== prevBoopRef.current) {
      prevBoopRef.current = boopSignal;
      triggerBoopRef.current();
    }
  }, [boopSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();

    // Procedural Studio Environment reflections (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 0.35, 7.6);
    camera.lookAt(0, -0.05, 0);

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xe0e7ff, 0x1e1b4b, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.3);
    keyLight.position.set(4.5, 6, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(CHARACTER_THEMES[themeRef.current].rimLight, 2.1);
    rimLight.position.set(-4.5, 2.5, -4);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(0x7c3aed, 1.8, 12);
    fillPoint.position.set(0, -2.6, 2.5);
    scene.add(fillPoint);

    // Soft radial contact shadow beneath the hovering character
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
      grad.addColorStop(0, 'rgba(124, 58, 237, 0.42)');
      grad.addColorStop(0.5, 'rgba(15, 10, 32, 0.25)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.72 }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.05;
    scene.add(shadowPlane);

    // Build Hero 3D Character Rig
    const rig = buildLgtmCharacter3D(isSoftwareGl);
    rig.root.position.y = 0.08;
    scene.add(rig.root);
    rig.applyTheme(themeRef.current, isSoftwareGl);

    applyThemeFnRef.current = (next: CharacterTheme) => {
      rig.applyTheme(next, isSoftwareGl);
      rimLight.color.setHex(CHARACTER_THEMES[next].rimLight);
      fillPoint.color.setHex(next === 'ice' ? 0x38bdf8 : next === 'sunset' ? 0xec4899 : 0x7c3aed);
      spawnBurst(14, next === 'ice' ? 0xbae6fd : CHARACTER_THEMES[next].crystalC);
    };

    // Distant ambient starfield dust
    const STAR_COUNT = 72;
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      starPos[i * 3 + 2] = -2 - Math.random() * 6;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe9d5ff,
      size: 0.075,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Instanced Sparkle Burst Particles (hearts/diamonds shooting out on twirl/boop!)
    const BURST_MAX = 36;
    const burstGeo = new THREE.OctahedronGeometry(0.11, 0);
    const burstMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const burstInstanced = new THREE.InstancedMesh(burstGeo, burstMat, BURST_MAX);
    burstInstanced.frustumCulled = false;
    scene.add(burstInstanced);

    const particles: BurstParticle[] = Array.from({ length: BURST_MAX }, () => ({
      active: false,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rotVel: new THREE.Vector3(),
      age: 0,
      life: 1,
      scale: 0,
    }));

    const burstColor = new THREE.Color();
    let burstCursor = 0;
    const spawnBurst = (count: number, hexColor = 0xe9d5ff) => {
      const palette =
        themeRef.current === 'ice'
          ? [0xffffff, 0xbae6fd, 0x38bdf8, 0xa5f3fc]
          : themeRef.current === 'sunset'
          ? [0xfde68a, 0xf9a8d4, 0xfb7185, 0xc084fc]
          : [0xffffff, 0xe9d5ff, 0xa78bfa, 0xf472b6, 0x93c5fd];

      for (let i = 0; i < count; i++) {
        const p = particles[burstCursor % BURST_MAX];
        const idx = burstCursor % BURST_MAX;
        burstCursor++;
        p.active = true;
        p.age = 0;
        p.life = 0.75 + Math.random() * 0.65;
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.3) * Math.PI * 0.7;
        const speed = 2.0 + Math.random() * 3.0;
        p.pos.set(Math.cos(theta) * 0.6, 0.2 + Math.random() * 0.4, Math.sin(theta) * 0.4);
        p.vel.set(
          Math.cos(theta) * Math.cos(phi) * speed,
          1.4 + Math.random() * 2.4,
          Math.sin(theta) * Math.cos(phi) * speed,
        );
        p.rot.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
        p.rotVel.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        p.scale = 0.7 + Math.random() * 0.9;
        burstColor.setHex(i % 3 === 0 ? hexColor : palette[i % palette.length]);
        burstInstanced.setColorAt(idx, burstColor);
      }
      if (burstInstanced.instanceColor) burstInstanced.instanceColor.needsUpdate = true;
    };

    // Hide inactive burst instances initially
    _dummy.scale.setScalar(0);
    _dummy.updateMatrix();
    for (let i = 0; i < BURST_MAX; i++) burstInstanced.setMatrixAt(i, _dummy.matrix);
    burstInstanced.instanceMatrix.needsUpdate = true;

    // Interactive animation states
    let rotY = -0.18;
    let rotX = 0.05;
    let velY = 0;
    let velX = 0;
    let isDragging = false;
    let dragDist = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerNdcX = 0;
    let pointerNdcY = 0;

    let twirlTimer = 0;
    const TWIRL_DURATION = 1.15;
    let twirlStartY = 0;
    let happyTimer = 0;
    let boopBounce = 0;
    let boopCount = 0;
    let blinkTimer = 2.6;
    let blinkActive = 0;

    const triggerTwirl = () => {
      twirlTimer = TWIRL_DURATION;
      twirlStartY = rotY;
      happyTimer = 1.4;
      boopBounce = 1.0;
      for (let i = 0; i < rig.crystalData.length; i++) {
        rig.crystalData[i].burstOffset = 1.35;
      }
      spawnBurst(26);
      playTwirlSound();
      const quips = ['Wheee! ✨', 'Twirl mode!', 'Ship it! 🌀', 'LGTM spin!'];
      onInteractRef.current?.(quips[boopCount++ % quips.length]);
    };

    const triggerBoop = () => {
      happyTimer = 1.25;
      boopBounce = 1.15;
      velY += (Math.random() > 0.5 ? 1 : -1) * 5.2;
      for (let i = 0; i < rig.crystalData.length; i++) {
        rig.crystalData[i].burstOffset = Math.max(rig.crystalData[i].burstOffset, 0.72);
      }
      spawnBurst(18);
      playCuteChirp((boopCount % 5) - 2);
      const quips = ['Meow! LGTM', 'Boop! ✓', 'PR approved!', 'So icy cool', 'Shipped!'];
      onInteractRef.current?.(quips[boopCount++ % quips.length]);
    };

    triggerTwirlRef.current = triggerTwirl;
    triggerBoopRef.current = triggerBoop;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragDist += Math.hypot(dx, dy);

      rotY += dx * 0.011;
      rotX = THREE.MathUtils.clamp(rotX + dy * 0.008, -0.58, 0.58);
      velY = dx * 0.12;
      velX = dy * 0.08;

      if (Math.abs(dx) > 26) {
        playPopSound();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {}
      renderer.domElement.style.cursor = 'grab';
      if (dragDist < 7) {
        triggerBoop();
      }
    };

    const onDoubleClick = () => {
      triggerTwirl();
    };

    const onGlobalPointerMove = (e: PointerEvent) => {
      if (isDragging) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdcX = THREE.MathUtils.clamp(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1, -1.6, 1.6);
      pointerNdcY = THREE.MathUtils.clamp(-((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1, -1.4, 1.4);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('dblclick', onDoubleClick);
    window.addEventListener('pointermove', onGlobalPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 200);
      const h = Math.max(entry.contentRect.height, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Twirly corkscrew spin animation
      let twirlProgress = 0;
      if (twirlTimer > 0) {
        twirlTimer = Math.max(0, twirlTimer - dt);
        twirlProgress = 1 - twirlTimer / TWIRL_DURATION;
        const easeOut = 1 - Math.pow(1 - twirlProgress, 3);
        rotY = twirlStartY + easeOut * Math.PI * 4; // Double full 360° twirl!
        rig.materials.ribbonMat.opacity = Math.sin(twirlProgress * Math.PI) * 0.85;
        rig.ribbonGroup.rotation.y += dt * 7.5;
        rig.ribbonGroup.rotation.z = Math.sin(elapsed * 8) * 0.25;
      } else {
        rig.materials.ribbonMat.opacity = THREE.MathUtils.damp(rig.materials.ribbonMat.opacity, 0, 6, dt);
        if (!isDragging) {
          // Inertial rotaty damping + gentle continuous sway/auto-spin
          rotY += velY * dt;
          rotX = THREE.MathUtils.clamp(rotX + velX * dt, -0.55, 0.55);
          velY = THREE.MathUtils.damp(velY, 0, 3.8, dt);
          velX = THREE.MathUtils.damp(velX, 0, 4.2, dt);

          if (autoSpinRef.current) {
            rotY += dt * 0.48;
          } else {
            const targetX = THREE.MathUtils.clamp(-pointerNdcY * 0.22, -0.32, 0.32);
            const targetY = Math.sin(elapsed * 0.65) * 0.22 + THREE.MathUtils.clamp(pointerNdcX * 0.28, -0.42, 0.42);
            rotX = THREE.MathUtils.damp(rotX, targetX, 3.2, dt);
            if (Math.abs(velY) < 0.08) {
              rotY = THREE.MathUtils.damp(rotY, targetY, 1.4, dt);
            }
          }
        }
      }

      // Squash-and-stretch bounce kinematics
      boopBounce = THREE.MathUtils.damp(boopBounce, 0, 6.5, dt);
      const squash = Math.sin(elapsed * 18) * boopBounce * 0.14;
      const hoverY = Math.sin(elapsed * 2.1) * 0.16 + (twirlTimer > 0 ? Math.sin(twirlProgress * Math.PI) * 0.55 : 0);

      rig.root.position.y = 0.08 + hoverY;
      rig.bodyGroup.rotation.y = rotY;
      rig.bodyGroup.rotation.x = rotX;
      rig.bodyGroup.rotation.z = Math.sin(elapsed * 1.4) * 0.055 + (twirlTimer > 0 ? Math.sin(twirlProgress * Math.PI * 2) * 0.2 : 0);
      rig.bodyGroup.scale.set(1 + squash * 0.85, 1 - squash * 0.9, 1 + squash * 0.5);

      // Dynamic shadow breathing beneath mascot
      const shadowScale = 1 - hoverY * 0.35;
      shadowPlane.scale.setScalar(THREE.MathUtils.clamp(shadowScale, 0.72, 1.25));

      // Subtle cursor tracking on face features
      rig.faceGroup.position.x = THREE.MathUtils.damp(rig.faceGroup.position.x, THREE.MathUtils.clamp(pointerNdcX * 0.085, -0.1, 0.1), 8, dt);
      rig.faceGroup.position.y = THREE.MathUtils.damp(rig.faceGroup.position.y, THREE.MathUtils.clamp(pointerNdcY * 0.065, -0.075, 0.075), 8, dt);

      // Blinking & happy mood expressions
      if (happyTimer > 0) {
        happyTimer -= dt;
        rig.normalEyes.visible = false;
        rig.happyEyes.visible = true;
        rig.materials.blushMat.opacity = THREE.MathUtils.damp(rig.materials.blushMat.opacity, 0.85, 10, dt);
      } else {
        rig.normalEyes.visible = true;
        rig.happyEyes.visible = false;
        rig.materials.blushMat.opacity = THREE.MathUtils.damp(rig.materials.blushMat.opacity, 0.18, 6, dt);

        blinkTimer -= dt;
        if (blinkTimer <= 0) {
          blinkActive = 0.14;
          blinkTimer = 2.8 + Math.random() * 2.2;
        }
        if (blinkActive > 0) {
          blinkActive -= dt;
          rig.normalEyes.scale.y = 0.12;
        } else {
          rig.normalEyes.scale.y = THREE.MathUtils.damp(rig.normalEyes.scale.y, 1, 22, dt);
        }
      }

      // Cute twitching cat ears
      const earWiggle = Math.sin(elapsed * 2.6) * 0.04 + boopBounce * Math.sin(elapsed * 24) * 0.18;
      rig.leftEar.rotation.z = 0.22 + earWiggle;
      rig.rightEar.rotation.z = -0.22 - earWiggle;

      // Cute waving paws
      const waveSpeed = happyTimer > 0 || twirlTimer > 0 ? 15 : 2.5;
      const waveAmp = happyTimer > 0 || twirlTimer > 0 ? 0.48 : 0.12;
      rig.rightPaw.rotation.z = Math.sin(elapsed * waveSpeed) * waveAmp;
      rig.leftPaw.rotation.z = -Math.sin(elapsed * waveSpeed + 0.8) * waveAmp * 0.7;

      // Orbiting silver ring & diamond satellite
      const orbitBoost = twirlTimer > 0 ? 5.2 : 1.0;
      rig.orbitGroup.rotation.y += dt * 0.85 * orbitBoost;
      rig.orbitGroup.rotation.x = 0.32 + Math.sin(elapsed * 1.1) * 0.08;
      rig.orbitDiamond.rotation.y += dt * 2.6;
      rig.orbitDiamond.rotation.x += dt * 1.2;

      // Floating frost shell shimmer when in ice mode
      if (themeRef.current === 'ice') {
        rig.frostShell.rotation.y += dt * 0.4;
        rig.frostShell.scale.setScalar(1.03 + Math.sin(elapsed * 3) * 0.025);
      }

      // Animate instanced amethyst/ice floating crystals
      const data = rig.crystalData;
      for (let i = 0; i < data.length; i++) {
        const d = data[i];
        d.angle += d.speed * dt * (twirlTimer > 0 ? 3.2 : 1.0);
        d.burstOffset = THREE.MathUtils.damp(d.burstOffset, 0, 3.2, dt);
        const r = d.radius + d.burstOffset;
        _vec3.set(
          Math.cos(d.angle) * r,
          d.yBase + Math.sin(elapsed * 1.6 + d.phase) * 0.24 + d.burstOffset * 0.35,
          Math.sin(d.angle) * r * 0.68,
        );
        _dummy.position.copy(_vec3);
        _dummy.rotation.set(
          d.rotSpeed.x * elapsed + d.phase,
          d.rotSpeed.y * elapsed + d.angle,
          d.rotSpeed.z * elapsed,
        );
        _dummy.scale.setScalar(d.scale * (1 + d.burstOffset * 0.25));
        _dummy.updateMatrix();
        rig.crystalInstanced.setMatrixAt(i, _dummy.matrix);
      }
      rig.crystalInstanced.instanceMatrix.needsUpdate = true;

      // Update sparkle burst particles
      let dirtyBurst = false;
      for (let i = 0; i < BURST_MAX; i++) {
        const p = particles[i];
        if (!p.active) continue;
        dirtyBurst = true;
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          _dummy.scale.setScalar(0);
          _dummy.updateMatrix();
          burstInstanced.setMatrixAt(i, _dummy.matrix);
          continue;
        }
        p.vel.y -= 3.8 * dt;
        p.pos.addScaledVector(p.vel, dt);
        p.rot.x += p.rotVel.x * dt;
        p.rot.y += p.rotVel.y * dt;
        p.rot.z += p.rotVel.z * dt;
        const lifeT = 1 - p.age / p.life;
        _dummy.position.copy(p.pos);
        _dummy.rotation.copy(p.rot);
        _dummy.scale.setScalar(p.scale * lifeT);
        _dummy.updateMatrix();
        burstInstanced.setMatrixAt(i, _dummy.matrix);
      }
      if (dirtyBurst) burstInstanced.instanceMatrix.needsUpdate = true;

      stars.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('dblclick', onDoubleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      window.removeEventListener('pointermove', onGlobalPointerMove);

      rig.dispose();
      starGeo.dispose();
      starMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      shadowTex.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      scene.environment?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="text-center p-6 rounded-2xl border border-white/15 bg-[#0D0916]/80">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-[#7C3AED] border-2 border-[#C4B5FD] flex items-center justify-center text-white font-display text-2xl font-bold">
            LGTM
          </div>
          <p className="mt-3 text-xs text-white/60">3D preview unavailable in this browser</p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className={`w-full h-full select-none ${className}`} aria-label="Interactive 3D LGTM Keycap-Cat character. Drag to rotate, click to boop, double-click to twirl." />;
}
