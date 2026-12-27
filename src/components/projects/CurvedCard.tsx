"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader, useThree, type ThreeEvent } from "@react-three/fiber";
import { CardTextureLoader } from "./CardTextureLoader";
import { textureUrl } from "./projectsData";

// Per-layout numbers the card needs (see CONFIG in HelixScene.tsx)
export interface HelixLayout {
  R: number; // cylinder radius
  angleStep: number; // radians between neighbouring cards
  pitch: number; // helix rise per radian
  cardWidth: number; // measured along the curve
  cardHeight: number;
}

// Mutable per-frame state written by the scene and read by every card
export interface HelixState {
  p: number; // damped scroll position in cards: 0 = card 1 centred, 4 = card 5 centred
  velocity: number; // cards per second, smoothed
  hovered: number; // hovered card index, -1 for none
  dt: number; // seconds this frame advances
  moving: boolean; // something has not come to rest yet, so another frame is needed
}

export interface CardTuning {
  hoverLift: number;
  velocityTilt: number;
  maxTilt: number;
  minScale: number;
}

const { damp, clamp, smoothstep } = THREE.MathUtils;

/** Like damp, but lands exactly on the target once closer than `within`, so motion can end. */
export function dampTo(value: number, target: number, lambda: number, dt: number, within: number) {
  const next = damp(value, target, lambda, dt);
  return Math.abs(next - target) <= within ? target : next;
}

/**
 * Bends a flat plane onto the outside of a vertical cylinder of radius R.
 * A vertex at x lies x units along the arc, so at angle φ = x / R it moves to
 * x' = R·sin φ, z' = R·cos φ − R. The centre stays at z = 0 and the edges fall back
 * toward the axis: the card hugs the cylinder instead of being a rotated flat plane.
 */
function createCurvedPlane(width: number, height: number, R: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 48, 1);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const phi = position.getX(i) / R;
    position.setX(i, R * Math.sin(phi));
    position.setZ(i, R * Math.cos(phi) - R);
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uImageAspect;
  uniform float uCardAspect;
  uniform float uCorner;
  uniform float uBorder;
  uniform float uFocus;      // 1 = centred card, 0 = 1.5 cards or more away
  uniform float uVisibility; // fades the far ends of the helix
  uniform float uHaze;       // 0 = clear, 1 = fully faded into the background
  uniform vec3 uHazeColor;
  varying vec2 vUv;

  float roundedBox(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  // Cheap blur for out-of-focus cards: a softer mip level plus a ring of 8 taps
  vec3 sampleBlurred(vec2 uv, float amount) {
    if (amount < 0.002) return texture2D(uMap, uv).rgb; // in focus: the ring would be 1/80 of a texel wide
    float bias = amount * 2.5;
    vec3 color = texture2D(uMap, uv, bias).rgb * 0.2;
    float radius = amount * 0.008;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398;
      vec2 offset = vec2(cos(a) / uCardAspect, sin(a)) * radius;
      color += texture2D(uMap, uv + offset, bias).rgb * 0.1;
    }
    return color;
  }

  void main() {
    // "object-fit: cover", anchored to the top so site screenshots keep their header
    vec2 uv = vUv;
    float ratio = uCardAspect / uImageAspect;
    if (ratio < 1.0) uv.x = (uv.x - 0.5) * ratio + 0.5;
    else uv.y = 1.0 - (1.0 - uv.y) / ratio;

    vec3 color = sampleBlurred(uv, 1.0 - uFocus);

    // Saturation 0.15 → 1 as the card comes into focus
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(vec3(luma), color, mix(0.15, 1.0, uFocus));

    // Rounded corners and a thin white frame, in card space (height = 1)
    vec2 p = (vUv - 0.5) * vec2(uCardAspect, 1.0);
    float d = roundedBox(p, vec2(uCardAspect * 0.5, 0.5), uCorner);
    float frame = smoothstep(-uBorder - 0.002, -uBorder, d);
    color = mix(color, vec3(1.0), frame * 0.95);
    // Fade into the background colour rather than going see-through, so the headline
    // behind never shows through a card
    color = mix(color, uHazeColor, uHaze);
    float alpha = 1.0 - smoothstep(-0.002, 0.002, d);

    gl_FragColor = vec4(color, alpha * uVisibility);
    #include <colorspace_fragment>
  }
`;

// Wide soft shadow, drawn once and shared by every card
let shadowTexture: THREE.CanvasTexture | null = null;
function getShadowTexture() {
  if (shadowTexture) return shadowTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(1, 0, 0, 0.25, 0, 0); // squash a circle into an ellipse
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(0,0,0,0.28)");
  gradient.addColorStop(0.55, "rgba(0,0,0,0.1)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  shadowTexture = new THREE.CanvasTexture(canvas);
  return shadowTexture;
}

export default function CurvedCard({
  image,
  index,
  layout,
  tuning,
  hazeColor,
  state,
  onSelect,
}: {
  image: string;
  index: number;
  layout: HelixLayout;
  tuning: CardTuning;
  hazeColor: string;
  state: React.MutableRefObject<HelixState>;
  onSelect: (index: number) => void;
}) {
  const texture = useLoader(CardTextureLoader, textureUrl(image));
  const invalidate = useThree((s) => s.invalidate);
  const groupRef = useRef<THREE.Group>(null);
  const lift = useRef(0);

  const geometry = useMemo(
    () => createCurvedPlane(layout.cardWidth, layout.cardHeight, layout.R),
    [layout.cardWidth, layout.cardHeight, layout.R]
  );

  const material = useMemo(() => {
    const img = texture.image as { width: number; height: number };
    return new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uImageAspect: { value: img.width / img.height },
        uCardAspect: { value: layout.cardWidth / layout.cardHeight },
        uCorner: { value: 0.045 }, // ≈ 14px at desktop size
        uBorder: { value: 0.012 },
        uFocus: { value: 0 },
        uVisibility: { value: 0 },
        uHaze: { value: 0 },
        uHazeColor: { value: new THREE.Color(hazeColor) },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    });
  }, [texture, layout.cardWidth, layout.cardHeight, hazeColor]);

  const shadowMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ map: getShadowTexture(), transparent: true, depthWrite: false }),
    []
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      shadowMaterial.dispose();
    },
    [geometry, material, shadowMaterial]
  );

  // t = 0 centred · t > 0 still to come (left, lower) · t < 0 already passed (right, higher)
  const offset = () => index - state.current.p;

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;
    const { dt } = state.current;
    const { R, angleStep, pitch } = layout;
    const t = offset();

    // ── Helix placement ──
    // θ = −t·angleStep puts upcoming cards to the left; the card then sits on the cylinder
    // at (R·sin θ, R·cos θ − R) and climbs θ·pitch, so left is lower and right is higher.
    const theta = -t * angleStep;
    const hovered = state.current.hovered === index && Math.abs(t) < 0.5;
    const targetLift = hovered ? tuning.hoverLift : 0;
    lift.current = dampTo(lift.current, targetLift, 6, dt, 5e-4);
    const radial = R + lift.current; // hover pushes the card outward, toward the camera
    group.position.set(radial * Math.sin(theta), theta * pitch, radial * Math.cos(theta) - R);
    group.rotation.y = theta; // always facing out from the axis

    // ── Focus: sharp and full colour at the centre, faded, grey and blurred to the sides ──
    const focus = 1 - clamp(Math.abs(t), 0, 1.5) / 1.5;
    const visibility = 1 - smoothstep(Math.abs(t), 1.4, 2.0);
    material.uniforms.uFocus.value = focus;
    material.uniforms.uVisibility.value = visibility;
    // Equivalent of opacity 1 → 0.55, but only once the card is half a step away from the centre
    material.uniforms.uHaze.value = 0.45 * smoothstep(Math.abs(t), 0.5, 1.5);
    shadowMaterial.opacity = (0.35 + 0.65 * focus) * visibility;
    group.visible = visibility > 0.01;

    // ── Velocity feel: lean and shrink slightly while scrolling fast, settle after ──
    const v = state.current.velocity;
    const targetTilt = clamp(-v * tuning.velocityTilt, -tuning.maxTilt, tuning.maxTilt);
    group.rotation.z = dampTo(group.rotation.z, targetTilt, 6, dt, 1e-4);
    const targetScale = 1 - (1 - tuning.minScale) * Math.min(Math.abs(v) / 2, 1);
    group.scale.setScalar(dampTo(group.scale.x, targetScale, 6, dt, 1e-4));

    if (lift.current !== targetLift || group.rotation.z !== targetTilt || group.scale.x !== targetScale) {
      state.current.moving = true;
      invalidate();
    }
  });

  const clickable = () => Math.abs(offset()) < 0.5;

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!clickable()) return;
    state.current.hovered = index;
    invalidate();
    document.body.style.cursor = "pointer";
  };
  const handleOut = () => {
    if (state.current.hovered === index) state.current.hovered = -1;
    invalidate();
    document.body.style.cursor = "";
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (clickable()) onSelect(index);
  };

  return (
    <group ref={groupRef}>
      <mesh
        geometry={geometry}
        material={material}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      />
      <mesh
        position={[0, -layout.cardHeight / 2 - 0.4, -0.3]}
        material={shadowMaterial}
        raycast={() => null}
      >
        <planeGeometry args={[layout.cardWidth * 1.2, 0.55]} />
      </mesh>
    </group>
  );
}
