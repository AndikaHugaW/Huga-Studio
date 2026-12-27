"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import CurvedCard, { type HelixLayout, type HelixState } from "./CurvedCard";
import { HELIX_PROJECTS, textureUrl } from "./projectsData";

const { damp, degToRad, lerp, clamp } = THREE.MathUtils;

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
  damping: 5, // how fast the helix follows the scroll (higher = snappier, lower = floatier)
  snapStrength: 0.35, // 0 = free, 1 = hard snap; in between, cards "berth" briefly at the centre
  hoverLift: 0.3, // active card moves this far toward the camera on hover
  velocityTilt: 0.02, // lean per card/second of scroll speed
  maxTilt: 0.06, // radians
  minScale: 0.97, // card scale at full speed
};

// Start fetching the screenshots. See prefetchHelix.ts for when this runs.
export function preloadHelixTextures() {
  HELIX_PROJECTS.forEach((p) => useTexture.preload(textureUrl(p.image)));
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
  const state = useRef<HelixState>({ p: 0, velocity: 0, hovered: -1 });
  const placed = useRef(false);
  const active = useRef(-1);
  const { camera, size } = useThree();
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

  useFrame((frame, delta) => {
    // The clock's first delta is 0, which would turn the velocity below into NaN and hide every card for good
    const dt = clamp(delta, 1e-4, 1 / 20);
    const s = state.current;

    // Scroll → card position. A soft snap pulls the target toward the nearest whole card,
    // so each card lingers at the centre without the scroll ever being locked.
    const raw = progress.get() * last;
    const target = lerp(raw, Math.round(raw), CONFIG.snapStrength);

    // Never jump to the target: ease toward it every frame (frame-rate independent damping)
    if (!placed.current) {
      s.p = target;
      placed.current = true;
    }
    const previous = s.p;
    s.p = damp(s.p, target, CONFIG.damping, dt);
    s.velocity = damp(s.velocity, (s.p - previous) / dt, 8, dt);

    const nearest = clamp(Math.round(s.p), 0, last);
    if (nearest !== active.current) {
      active.current = nearest;
      onActiveChange(nearest);
    }

    if (group.current) group.current.position.set(framing.offsetX, framing.offsetY, 0);

    // Camera straight in front of the active card, drifting slightly with the mouse
    const px = frame.pointer.x * settings.parallax;
    const py = frame.pointer.y * settings.parallax;
    camera.position.x = damp(camera.position.x, px, 3, dt);
    camera.position.y = damp(camera.position.y, py, 3, dt);
    camera.position.z = framing.distance;
    camera.lookAt(0, 0, -settings.R);
  });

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

export default function HelixScene({
  progress,
  hazeColor,
  isMobile,
  running,
  onActiveChange,
  onSelect,
}: {
  progress: MotionValue<number>;
  hazeColor: string;
  isMobile: boolean;
  running: boolean;
  onActiveChange: (index: number) => void;
  onSelect: (index: number) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      // Paused entirely while the section is off screen
      frameloop={running ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: CONFIG.fov, position: [0, 0, 12], near: 0.1, far: 100 }}
      // Measure on resize only. By default every scroll event postpones the first measurement,
      // so a scene mounted while the page is scrolling stays blank until the scroll stops.
      resize={{ scroll: false, debounce: 0 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Rig progress={progress} hazeColor={hazeColor} isMobile={isMobile} onActiveChange={onActiveChange} onSelect={onSelect} />
      </Suspense>
    </Canvas>
  );
}
