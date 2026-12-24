import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Snowflake, Sparkles, Rocket, Cat } from 'lucide-react';
import { ArtifactKind, createMagicArtifact, disposeObjectGroup } from './buildMagicArtifacts3D';
import { playFrostFreeze, playKeystrokeChime, playPortalBurst } from './soundEffects';

export interface MagicIcePortalProps {
  onCastSpell?: (spell: { theme: 'ice' | 'amethyst' | 'sunset'; text: string }) => void;
}

type SpellMode = 'ice' | 'builder' | 'rocket' | 'cat';

interface FlyingArtifact {
  mesh: THREE.Group;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  age: number;
  life: number;
  baseScale: number;
  wobblePhase: number;
}

function detectSpellMode(text: string): SpellMode {
  const lower = text.toLowerCase();
  if (/rocket|launch|space|ship|moon|delhi|stage/.test(lower)) return 'rocket';
  if (/cat|meow|lgtm|cute|boop|twirl|mascot/.test(lower)) return 'cat';
  if (/hack|code|ai|api|ctf|build|dev|sdk/.test(lower)) return 'builder';
  return 'ice';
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

const QUICK_SPELLS: Array<{ label: string; prompt: string; mode: SpellMode; icon: typeof Snowflake }> = [
  { label: 'Ice Reindeer', prompt: 'Freeze it solid & float reindeer', mode: 'ice', icon: Snowflake },
  { label: 'Cat Swarm', prompt: 'Summon mini LGTM cats', mode: 'cat', icon: Cat },
  { label: 'Rocket Launch', prompt: 'Launch Delhi hackathon', mode: 'rocket', icon: Rocket },
  { label: 'Crystal Storm', prompt: 'AI challenge crystals', mode: 'builder', icon: Sparkles },
];

/**
 * Gemini-inspired interactive "Ice Solid" typing portal.
 * As you type into the bar, it visibly crystallizes into solid frosted ice with
 * crystalline borders and shimmering frost glow while real 3D reindeer, snowflakes,
 * mini LGTM cats, rockets, and diamond crystals physically erupt upward out of it!
 */
export function MagicIcePortal({ onCastSpell }: MagicIcePortalProps) {
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const [frozenPulse, setFrozenPulse] = useState(false);
  const [castBanner, setCastBanner] = useState<string | null>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const spawnRef = useRef<(kind: ArtifactKind, count: number, icy: boolean, burst?: boolean) => void>(() => {});
  const lastModeRef = useRef<SpellMode>('ice');
  const prevFrozenRef = useRef(false);

  const spellMode = useMemo(() => detectSpellMode(text), [text]);
  const isFrozen = text.trim().length > 0 || focused || frozenPulse;
  const freezeIntensity = Math.min(1, text.trim().length / 12 + (frozenPulse ? 1 : focused ? 0.35 : 0));

  useEffect(() => {
    if (isFrozen && !prevFrozenRef.current && text.length === 1) {
      playFrostFreeze();
    }
    prevFrozenRef.current = isFrozen;
  }, [isFrozen, text.length]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const w = Math.max(host.clientWidth, 320);
    const h = Math.max(host.clientHeight, 220);
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 40);
    camera.position.set(0, 1.35, 7.6);
    camera.lookAt(0, 1.1, 0);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x3b0764, 1.5);
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 7, 5);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 1.9);
    rim.position.set(-4, 2, -2);
    scene.add(hemi, key, rim);

    const artifacts: FlyingArtifact[] = [];
    const MAX_ARTIFACTS = 32;

    const spawnArtifacts = (kind: ArtifactKind, count: number, icy: boolean, burst = false) => {
      for (let i = 0; i < count; i++) {
        if (artifacts.length >= MAX_ARTIFACTS) {
          const old = artifacts.shift();
          if (old) {
            scene.remove(old.mesh);
            disposeObjectGroup(old.mesh);
          }
        }
        const mesh = createMagicArtifact(kind, icy);
        const startX = (Math.random() - 0.5) * (burst ? 5.8 : 4.2);
        mesh.position.set(startX, -0.45, (Math.random() - 0.5) * 1.1);
        const baseScale = kind === 'reindeer' ? 0.68 + Math.random() * 0.28 : 0.45 + Math.random() * 0.45;
        mesh.scale.setScalar(0.01);
        scene.add(mesh);

        artifacts.push({
          mesh,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * (burst ? 1.85 : 0.9),
            (burst ? 2.4 : 1.45) + Math.random() * (burst ? 1.7 : 0.9),
            (Math.random() - 0.5) * 0.9,
          ),
          rotVel: new THREE.Vector3(
            (Math.random() - 0.5) * 1.8,
            (Math.random() - 0.5) * (kind === 'reindeer' ? 1.4 : 3.2),
            (Math.random() - 0.5) * 1.4,
          ),
          age: 0,
          life: 2.8 + Math.random() * 1.6,
          baseScale,
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    spawnRef.current = spawnArtifacts;

    // Gentle ambient welcoming frost wisps on mount so the portal already feels alive
    const welcomeTimer = window.setTimeout(() => {
      spawnArtifacts('snowflake', 2, true);
      spawnArtifacts('crystal', 2, true);
    }, 350);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const rw = Math.max(entry.contentRect.width, 200);
      const rh = Math.max(entry.contentRect.height, 180);
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh);
    });
    ro.observe(host);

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

      for (let i = artifacts.length - 1; i >= 0; i--) {
        const a = artifacts[i];
        a.age += dt;
        if (a.age >= a.life) {
          scene.remove(a.mesh);
          disposeObjectGroup(a.mesh);
          artifacts.splice(i, 1);
          continue;
        }
        const t = a.age / a.life;
        // Buoyant airy float deceleration
        a.vel.y = THREE.MathUtils.damp(a.vel.y, 0.35, 0.85, dt);
        a.vel.x = THREE.MathUtils.damp(a.vel.x, Math.sin(elapsed * 2 + a.wobblePhase) * 0.35, 1.5, dt);
        a.mesh.position.addScaledVector(a.vel, dt);

        a.mesh.rotation.x += a.rotVel.x * dt;
        a.mesh.rotation.y += a.rotVel.y * dt;
        a.mesh.rotation.z += a.rotVel.z * dt;

        // Smooth pop-in, hold, and vanish shrink curve
        const s = t < 0.14 ? t / 0.14 : t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;
        a.mesh.scale.setScalar(a.baseScale * Math.max(0.01, s));
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      window.clearTimeout(welcomeTimer);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      artifacts.forEach((a) => {
        scene.remove(a.mesh);
        disposeObjectGroup(a.mesh);
      });
      scene.environment?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const spawnForMode = (mode: SpellMode, burst = false) => {
    lastModeRef.current = mode;
    if (mode === 'ice') {
      spawnRef.current('reindeer', burst ? 3 : 1, true, burst);
      spawnRef.current('snowflake', burst ? 5 : 1, true, burst);
      spawnRef.current('crystal', burst ? 4 : 1, true, burst);
    } else if (mode === 'rocket') {
      spawnRef.current('rocket', burst ? 3 : 1, false, burst);
      spawnRef.current('star', burst ? 5 : 1, false, burst);
      spawnRef.current('crystal', burst ? 3 : 1, false, burst);
    } else if (mode === 'cat') {
      spawnRef.current('minicat', burst ? 4 : 1, false, burst);
      spawnRef.current('star', burst ? 4 : 1, false, burst);
      spawnRef.current('crystal', burst ? 3 : 1, false, burst);
    } else {
      spawnRef.current('crystal', burst ? 5 : 1, false, burst);
      spawnRef.current('minicat', burst ? 2 : 0, false, burst);
      spawnRef.current('star', burst ? 4 : 1, false, burst);
    }
  };

  const handleChange = (val: string) => {
    setText(val);
    const mode = detectSpellMode(val);
    playKeystrokeChime(mode === 'ice');

    // Every single keystroke pops a magical 3D object right out of the frozen box!
    if (val.length > text.length) {
      if (mode === 'ice') {
        const pick: ArtifactKind = val.length % 3 === 0 ? 'reindeer' : val.length % 2 === 0 ? 'snowflake' : 'crystal';
        spawnRef.current(pick, 1, true);
      } else if (mode === 'rocket') {
        spawnRef.current(val.length % 2 === 0 ? 'rocket' : 'star', 1, false);
      } else if (mode === 'cat') {
        spawnRef.current(val.length % 2 === 0 ? 'minicat' : 'star', 1, false);
      } else {
        spawnRef.current(val.length % 2 === 0 ? 'crystal' : 'star', 1, false);
      }
    }
  };

  const triggerFullSpell = (spellText: string, mode: SpellMode) => {
    setFrozenPulse(true);
    playFrostFreeze();
    window.setTimeout(() => playPortalBurst(), 90);
    spawnForMode(mode, true);

    const mascotTheme = mode === 'ice' ? 'ice' : mode === 'rocket' ? 'sunset' : 'amethyst';
    onCastSpell?.({ theme: mascotTheme, text: spellText });

    const label =
      mode === 'ice'
        ? 'Solid ice cast · 3D reindeer floating!'
        : mode === 'rocket'
        ? 'Launch burst · 3D rockets away!'
        : mode === 'cat'
        ? 'LGTM swarm summoned!'
        : 'Crystal burst activated!';
    setCastBanner(label);

    window.setTimeout(() => setFrozenPulse(false), 1800);
    window.setTimeout(() => setCastBanner((cur) => (cur === label ? null : cur)), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim() || 'Freeze solid with reindeer';
    triggerFullSpell(cleaned, detectSpellMode(cleaned));
  };

  const isIceVisual = spellMode === 'ice' && (isFrozen || text.length === 0);

  return (
    <div className="relative w-full max-w-[920px] mx-auto pt-12 sm:pt-16">
      {/* Transparent 3D WebGL Eruption Stage floating directly above & out of the input bar */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 sm:-top-44 left-1/2 -translate-x-1/2 w-[min(100vw,1080px)] h-[280px] sm:h-[320px] z-20"
      />

      {/* Quick Spell Chips */}
      <div className="relative z-30 flex flex-wrap items-center justify-center gap-2 mb-3">
        {QUICK_SPELLS.map((s) => {
          const Icon = s.icon;
          const active = spellMode === s.mode && text.trim().length > 0;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setText(s.prompt);
                triggerFullSpell(s.prompt, s.mode);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? s.mode === 'ice'
                    ? 'bg-sky-200/20 border-sky-200/70 text-sky-100'
                    : 'bg-[#7C3AED]/30 border-[#C4B5FD] text-white'
                  : 'bg-[#090612]/75 border-white/15 text-white/75 hover:text-white hover:border-[#A78BFA]/70'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* The Gemini-Style Solid Ice Crystallizing Input Box */}
      <form onSubmit={handleSubmit} className="relative z-30">
        {/* Crystalline frost sheen & icicle rim when active */}
        <motion.div
          animate={{
            boxShadow: isFrozen
              ? isIceVisual
                ? `0 0 ${24 + freezeIntensity * 30}px rgba(125,211,252,${0.25 + freezeIntensity * 0.35}), inset 0 0 24px rgba(186,230,253,0.4)`
                : `0 0 ${24 + freezeIntensity * 28}px rgba(168,85,247,${0.3 + freezeIntensity * 0.3}), inset 0 0 18px rgba(233,213,255,0.28)`
              : '0 18px 40px -20px rgba(0,0,0,0.85)',
            scale: frozenPulse ? [1, 1.025, 1] : 1,
          }}
          transition={{ duration: 0.35 }}
          className={`relative rounded-2xl p-[1.5px] transition-all duration-300 overflow-hidden ${
            isFrozen
              ? isIceVisual
                ? 'bg-gradient-to-r from-sky-200 via-white to-cyan-300'
                : 'bg-gradient-to-r from-[#C4B5FD] via-white to-[#7C3AED]'
              : 'bg-white/20 hover:bg-white/35'
          }`}
        >
          {/* Decorative Icicle Teeth hanging along top inner edge while frozen */}
          <AnimatePresence>
            {isFrozen && isIceVisual && (
              <motion.svg
                key="icicles"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 0.85, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                viewBox="0 0 800 18"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-4 w-full z-20"
              >
                <path
                  d="M0 0 L800 0 L800 4 L775 11 L755 3 L720 14 L695 4 L660 9 L630 3 L590 15 L565 4 L525 11 L495 3 L455 16 L430 4 L390 12 L365 3 L325 14 L295 4 L255 10 L225 3 L185 16 L160 4 L120 11 L90 3 L50 15 L25 4 L0 9 Z"
                  fill="rgba(224,242,254,0.68)"
                />
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Frosted interior bar */}
          <div
            className={`relative flex items-center gap-3 rounded-[14.5px] px-4 sm:px-5 py-3 sm:py-3.5 transition-all duration-300 ${
              isFrozen
                ? isIceVisual
                  ? 'bg-[#082032]/82'
                  : 'bg-[#120A24]/88'
                : 'bg-[#0A0714]/88'
            }`}
          >
            {/* Frost crystal shimmer sweep */}
            {isFrozen && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/18 to-transparent skew-x-[-18deg]"
              />
            )}

            <Snowflake
              className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                isFrozen
                  ? isIceVisual
                    ? 'text-sky-200 rotate-45'
                    : 'text-[#DDD6FE] rotate-12'
                  : 'text-white/45'
              }`}
              aria-hidden="true"
            />

            <input
              type="text"
              value={text}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => handleChange(e.target.value)}
              placeholder='Type anything — watch the box freeze into solid ice & 3D reindeer float out…'
              aria-label="Magic 3D prompt input"
              className="relative z-10 w-full bg-transparent text-sm sm:text-[15px] text-white placeholder:text-white/45 focus:outline-none"
            />

            <button
              type="submit"
              className={`relative z-10 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isIceVisual && isFrozen
                  ? 'bg-sky-300 hover:bg-sky-200 text-[#051824]'
                  : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white'
              }`}
            >
              <span>Cast 3D</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Quiet feedback line */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-mono">
          <span className="text-white/50">
            Try words like <span className="text-sky-200">ice</span>,{' '}
            <span className="text-sky-200">reindeer</span>,{' '}
            <span className="text-[#C4B5FD]">cat</span>, or{' '}
            <span className="text-[#C4B5FD]">rocket</span>
          </span>
          <AnimatePresence mode="wait">
            {castBanner && (
              <motion.span
                key={castBanner}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className={isIceVisual ? 'text-sky-200' : 'text-[#DDD6FE]'}
              >
                {castBanner}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}
