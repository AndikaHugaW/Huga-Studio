"use client";

import { memo, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { CardTextureLoader } from "./CardTextureLoader";
import CurvedCard, { dampTo, type HelixLayout, type HelixState } from "./CurvedCard";
import { HELIX_PROJECTS, textureUrl } from "./projectsData";

const { degToRad, clamp } = THREE.MathUtils;

// ═══════════════════════════════════════════════════════════════════════════════
// CONFIG: every number that shapes the helix. Tune here to match the reference.
// ═══════════════════════════════════════════════════════════════════════════════
export const CONFIG = {
  desktop: {
    R: 7, // cylinder radius: smaller = stronger curve on cards and path
    angleStep: degToRad(32), // angle between cards: bigger = side cards further from centre
    pitch: 2.5, // rise per radian: bigger = left card lower, right card higher
    cardWidth: 3.4, // world units, 16:10 (cardHeight = width / 1.6)
    cardScreenShare: 0.34, // active card width as a share of the viewport width
    activeX: 0.56, // where the active card's centre sits on screen (0 = left, 1 = right)
    activeY: 0.45, // (0 = top, 1 = bottom)
    parallax: 0.25, // camera drift with the mouse, world units
  },
  mobile: {
    R: 4.5,
    angleStep: degToRad(38), // must stay above cardWidth / R or cards overlap
    pitch: 1.0,
    cardWidth: 2.6,
    cardScreenShare: 0.78,
    activeX: 0.5,
    activeY: 0.45,
    parallax: 0,
  },
  fov: 35,
  damping: 8, // how fast the helix follows the scroll (higher = snappier, lower = floatier)
  snapStrength: 0.35, // 0 = free, below 1; higher = cards slow down more at the centre
  hoverLift: 0.3, // active card moves this far toward the camera on hover
  velocityTilt: 0.02, // lean per card/second of scroll speed
  maxTilt: 0.06, // radians
  minScale: 0.97, // card scale at full speed
};

// Start fetching the screenshots. See prefetchHelix.ts for when this runs.
export function preloadHelixTextures() {
  HELIX_PROJECTS.forEach((p) => useLoader.preload(CardTextureLoader, textureUrl(p.image)));
}

/**
 * Compiles the shaders and uploads every texture before the first frame is drawn, one step
 * per idle moment, so none of it lands in the middle of a scroll. Rendered after the cards,
 * inside their Suspense boundary: when its effect runs, all textures are loaded.
 */
function WarmUp({ onReady }: { onReady: () => void }) {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    let left = false;
    const context = gl.getContext() as WebGL2RenderingContext;
    // Resolves once the GPU has finished the previous step and the browser is idle. Asking a
    // busy GPU anything blocks the page until it answers, so poll a fence instead.
    // Not worth waiting for when the section is about to be reached.
    const idle = async () => {
      const close = () => {
        const { top, bottom } = gl.domElement.getBoundingClientRect();
        return top < window.innerHeight * 2 && bottom > -window.innerHeight;
      };
      const fence = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
      context.flush();
      while (fence && !left && !close() && context.getSyncParameter(fence, context.SYNC_STATUS) !== context.SIGNALED) {
        if (context.isContextLost()) break;
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
      context.deleteSync(fence);
      if (!close() && window.requestIdleCallback) {
        await new Promise((resolve) => window.requestIdleCallback(resolve, { timeout: 200 }));
      }
    };

    (async () => {
      await gl.compileAsync(scene, camera);
      const textures = new Set<THREE.Texture>();
      scene.traverse((object) => {
        const material = (object as THREE.Mesh).material as THREE.MeshBasicMaterial & THREE.ShaderMaterial;
        const texture = material?.map ?? material?.uniforms?.uMap.value;
        if (texture) textures.add(texture);
      });
      for (const texture of Array.from(textures)) {
        await idle();
        if (left) return;
        gl.initTexture(texture);
      }
      await idle();
      if (left) return;
      // Drivers finish a shader on its first draw, so draw everything once, into a single pixel
      const hidden: THREE.Object3D[] = [];
      scene.traverse((object) => {
        object.frustumCulled = false;
        if (!object.visible) hidden.push(object);
        object.visible = true;
      });
      gl.setScissor(0, 0, 1, 1);
      gl.setScissorTest(true);
      gl.render(scene, camera);
      gl.setScissorTest(false);
      hidden.forEach((object) => (object.visible = false));
      scene.traverse((object) => (object.frustumCulled = true));
      onReady();
    })();
    return () => {
      left = true;
    };
  }, [gl, scene, camera, onReady]);

  return null;
}

function Rig({
  progress,
  hazeColor,
  isMobile,
  onActiveChange,
  onSelect,
}: {
  progress: MotionValue<number>;
  hazeColor: string;
  isMobile: boolean;
  onActiveChange: (index: number) => void;
  onSelect: (index: number) => void;
}) {
  const settings = isMobile ? CONFIG.mobile : CONFIG.desktop;
  const layout: HelixLayout = useMemo(
    () => ({
      R: settings.R,
      angleStep: settings.angleStep,
      pitch: settings.pitch,
      cardWidth: settings.cardWidth,
      cardHeight: settings.cardWidth / 1.6,
    }),
    [settings]
  );
  const tuning = {
    hoverLift: CONFIG.hoverLift,
    velocityTilt: CONFIG.velocityTilt,
    maxTilt: CONFIG.maxTilt,
    minScale: CONFIG.minScale,
  };

  const group = useRef<THREE.Group>(null);
  const state = useRef<HelixState>({ p: 0, velocity: 0, hovered: -1, dt: 0, moving: false });
  const placed = useRef(false);
  const active = useRef(-1);
  const { camera, size, gl, invalidate } = useThree();
  const last = HELIX_PROJECTS.length - 1;

  // Camera distance so the active card spans cardScreenShare of the width (but never > 60% of the height),
  // and the world offset that puts the active card at (activeX, activeY) on screen
  const framing = useMemo(() => {
    const perUnit = 2 * Math.tan(degToRad(CONFIG.fov / 2)); // visible height per unit of distance
    const aspect = size.width / size.height;
    const byWidth = layout.cardWidth / (settings.cardScreenShare * perUnit * aspect);
    const byHeight = layout.cardHeight / (0.6 * perUnit);
    const distance = Math.max(byWidth, byHeight);
    const viewHeight = distance * perUnit;
    return {
      distance,
      offsetX: (settings.activeX - 0.5) * viewHeight * aspect,
      offsetY: (0.5 - settings.activeY) * viewHeight,
    };
  }, [size.width, size.height, layout, settings]);

  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);

  // Frames are drawn on demand: these start the motion, and useFrame asks for the next
  // frame until everything has come to rest
  useEffect(() => {
    invalidate();
    const draw = () => invalidate();
    const canvas = gl.domElement;
    canvas.addEventListener("pointermove", draw, { passive: true });
    const unsubscribe = progress.on("change", draw);
    return () => {
      canvas.removeEventListener("pointermove", draw);
      unsubscribe();
    };
  }, [gl, invalidate, progress, framing]);

  // Priority -1: runs before the cards, which read the position and dt from the shared state
  useFrame((frame, delta) => {
    const s = state.current;
    // After a rest the clock's delta covers the whole pause, so start with one short step.
    // Never 0: that would turn the velocity below into NaN and hide every card for good.
    const dt = s.moving ? clamp(delta, 1e-4, 1 / 20) : 1 / 120;
    s.dt = dt;

    // Scroll → card position. A soft snap pulls the target toward the nearest whole card,
    // so each card lingers at the centre without the scroll ever being locked. A sine, not
    // rounding: rounding jumps to the next card halfway between two.
    const raw = progress.get() * last;
    const target = raw - (CONFIG.snapStrength * Math.sin(2 * Math.PI * raw)) / (2 * Math.PI);

    // Never jump to the target: ease toward it every frame (frame-rate independent damping)
    if (!placed.current) {
      s.p = target;
      placed.current = true;
    }
    const previous = s.p;
    s.p = dampTo(s.p, target, CONFIG.damping, dt, 1e-4);
    s.velocity = dampTo(s.velocity, (s.p - previous) / dt, 8, dt, 1e-3);

    const nearest = clamp(Math.round(s.p), 0, last);
    if (nearest !== active.current) {
      active.current = nearest;
      onActiveChange(nearest);
    }

    if (group.current) group.current.position.set(framing.offsetX, framing.offsetY, 0);

    // Camera straight in front of the active card, drifting slightly with the mouse
    const px = frame.pointer.x * settings.parallax;
    const py = frame.pointer.y * settings.parallax;
    camera.position.x = dampTo(camera.position.x, px, 3, dt, 5e-4);
    camera.position.y = dampTo(camera.position.y, py, 3, dt, 5e-4);
    camera.position.z = framing.distance;
    camera.lookAt(0, 0, -settings.R);

    s.moving = s.p !== target || s.velocity !== 0 || camera.position.x !== px || camera.position.y !== py;
    if (s.moving) invalidate();
  }, -1);

  return (
    <group ref={group}>
      {HELIX_PROJECTS.map((project, i) => (
        <CurvedCard
          key={project.id}
          image={project.image}
          index={i}
          layout={layout}
          tuning={tuning}
          hazeColor={hazeColor}
          state={state}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

// memo: nothing that changes while scrolling may re-render the canvas
export default memo(function HelixScene({
  progress,
  hazeColor,
  isMobile,
  onActiveChange,
  onSelect,
}: {
  progress: MotionValue<number>;
  hazeColor: string;
  isMobile: boolean;
  onActiveChange: (index: number) => void;
  onSelect: (index: number) => void;
}) {
  const [warm, setWarm] = useState(false);
  const onReady = useCallback(() => setWarm(true), []);
  return (
    <Canvas
      dpr={[1, 1.75]}
      // Nothing is drawn until the GPU has everything, and then only while something moves
      frameloop={warm ? "demand" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: CONFIG.fov, position: [0, 0, 12], near: 0.1, far: 100 }}
      // Measure on resize only. By default every scroll event postpones the first measurement,
      // so a scene mounted while the page is scrolling stays blank until the scroll stops.
      resize={{ scroll: false, debounce: 0 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Rig progress={progress} hazeColor={hazeColor} isMobile={isMobile} onActiveChange={onActiveChange} onSelect={onSelect} />
        <WarmUp onReady={onReady} />
      </Suspense>
    </Canvas>
  );
});
