/**
 * Toon shading adapted from PenguinDevs/PortfolioSite, MIT.
 * Copyright (c) 2026 Jason Yi. See assets/reference/LICENSE.txt.
 */
/* eslint-disable react-refresh/only-export-components -- R3F materials intentionally export their imperative construction helpers. */
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, DoubleSide, Frustum, Matrix4, ShaderMaterial, Vector3 } from "three";

const vertexShader = /* glsl */ `
  #include <skinning_pars_vertex>
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    #include <skinbase_vertex>
    vec3 transformedPos = position;
    vec3 transformedNorm = normal;
    #ifdef USE_SKINNING
      mat4 skinMatrix = boneMatX * skinWeight.x + boneMatY * skinWeight.y
                     + boneMatZ * skinWeight.z + boneMatW * skinWeight.w;
      transformedPos = (bindMatrixInverse * skinMatrix * bindMatrix * vec4(position, 1.0)).xyz;
      transformedNorm = (bindMatrixInverse * skinMatrix * bindMatrix * vec4(normal, 0.0)).xyz;
    #endif
    vNormal = normalize(normalMatrix * transformedNorm);
    vPosition = (modelMatrix * vec4(transformedPos, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformedPos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uShadowColor;
  uniform vec3 uLightDir;
  uniform float uLitThreshold;
  uniform float uMidThreshold;
  uniform bool uUseMap;
  uniform sampler2D uMap;
  uniform float uMapTint;
  uniform float uClipY;
  uniform float uOpacity;
  uniform float uRevealProgress;
  uniform vec3 uRevealColour;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  void main() {
    if (vPosition.y < uClipY) discard;
    float NdotL = dot(normalize(vNormal), uLightDir);
    vec3 baseColor = uUseMap ? texture2D(uMap, vUv).rgb * uMapTint : uColor;
    vec3 shadowColor = uUseMap ? baseColor * 0.55 : uShadowColor;
    vec3 color = NdotL > uLitThreshold ? baseColor
      : NdotL > uMidThreshold ? mix(baseColor, shadowColor, 0.5) : shadowColor;
    gl_FragColor = vec4(mix(uRevealColour, color, uRevealProgress), uOpacity);
  }
`;

export function createSketchMaterial({
  color = "#d4cfc8",
  shadowColor = "#8a8078",
  lightDir = [0.4, 0.7, 0.5],
  litThreshold = 0.3,
  midThreshold = -0.2,
  map = null,
  side = DoubleSide,
} = {}) {
  const material = new ShaderMaterial({
    uniforms: {
      uColor: { value: new Color(color) },
      uShadowColor: { value: new Color(shadowColor) },
      uLightDir: { value: new Vector3(...lightDir).normalize() },
      uLitThreshold: { value: litThreshold },
      uMidThreshold: { value: midThreshold },
      uUseMap: { value: Boolean(map) },
      uMap: { value: map },
      uMapTint: { value: 1 },
      uClipY: { value: -10000 },
      uOpacity: { value: 1 },
      uRevealProgress: { value: 1 },
      uRevealColour: { value: new Color("#ffffff") },
    },
    vertexShader,
    fragmentShader,
    side,
    toneMapped: false,
  });
  material.userData.sketchMaterial = true;
  return material;
}

/** Smooth theme updates for a material made with createSketchMaterial. */
export function useSketchTheme(material, {
  activeNight = false,
  color = "#d4cfc8",
  shadowColor = "#8a8078",
  darkColor = "#77756f",
  darkShadowColor = "#34343f",
  reducedMotion = false,
} = {}) {
  const targets = useMemo(() => ({
    color: new Color(activeNight ? darkColor : color),
    shadow: new Color(activeNight ? darkShadowColor : shadowColor),
    // The reference shader intentionally writes its final palette directly.
    background: new Color(activeNight ? 0.238 : 1, activeNight ? 0.238 : 1, activeNight ? 0.238 : 1),
  }), [activeNight, color, darkColor, darkShadowColor, shadowColor]);
  useFrame((_, delta) => {
    if (!material?.uniforms) return;
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-8 * Math.min(delta, 0.05));
    material.uniforms.uColor.value.lerp(targets.color, alpha);
    material.uniforms.uShadowColor.value.lerp(targets.shadow, alpha);
    material.uniforms.uRevealColour.value.lerp(targets.background, alpha);
    const tint = activeNight ? 0.75 : 1;
    // Shader uniforms are imperative Three.js resources, not React data.
    // eslint-disable-next-line react-hooks/immutability
    material.uniforms.uMapTint.value += (tint - material.uniforms.uMapTint.value) * alpha;
  });
}

/** A regular R3F material child. Additional material props are passed through. */
export function SketchMaterial({
  activeNight = false,
  color = "#d4cfc8",
  shadowColor = "#8a8078",
  darkColor = "#77756f",
  darkShadowColor = "#34343f",
  reducedMotion = false,
  lightDir,
  map,
  side = DoubleSide,
  ...props
}) {
  const lightX = lightDir?.[0] ?? 0.4;
  const lightY = lightDir?.[1] ?? 0.7;
  const lightZ = lightDir?.[2] ?? 0.5;
  const material = useMemo(() => createSketchMaterial({ map, side, lightDir: [lightX, lightY, lightZ] }), [map, side, lightX, lightY, lightZ]);
  useSketchTheme(material, { activeNight, color, shadowColor, darkColor, darkShadowColor, reducedMotion });
  useEffect(() => () => material.dispose(), [material]);
  return <primitive attach="material" object={material} {...props} />;
}

const RevealContext = createContext(null);
export const useSketchReveal = () => useContext(RevealContext);

/**
 * Reveals each mesh once on entering the camera view: ink first, then colour.
 * SketchEdges can receive drawProgress={useSketchReveal()?.drawProgress}.
 * No timers, subscriptions, geometry mutation, or browser-global state.
 */
export function EntityReveal({ children, enabled = true, reducedMotion = false, delay = 0, duration = 1.1, ...props }) {
  const groupRef = useRef(null);
  const state = useRef({ started: false, done: false, elapsed: 0, materials: [] });
  const tools = useMemo(() => ({ frustum: new Frustum(), matrix: new Matrix4(), position: new Vector3() }), []);
  const reveal = useMemo(() => ({ drawProgress: { value: enabled && !reducedMotion ? -1 : 1.1, segmentCount: 0 } }), [enabled, reducedMotion]);
  useEffect(() => {
    const current = state.current;
    current.started = false;
    current.done = !enabled || reducedMotion;
    current.elapsed = 0;
    current.materials = [];
    groupRef.current?.traverse((node) => {
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      materials.forEach((material) => {
        if (!material?.userData.sketchMaterial || current.materials.includes(material)) return;
        current.materials.push(material);
        material.uniforms.uOpacity.value = current.done ? 1 : 0;
        material.uniforms.uRevealProgress.value = current.done ? 1 : 0;
        material.transparent = !current.done;
      });
    });
  }, [enabled, reducedMotion]);
  useFrame(({ camera }, rawDelta) => {
    const current = state.current;
    if (current.done || !groupRef.current) return;
    if (!current.started) {
      groupRef.current.getWorldPosition(tools.position);
      tools.matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      tools.frustum.setFromProjectionMatrix(tools.matrix);
      if (!tools.frustum.containsPoint(tools.position)) return;
      current.started = true;
    }
    current.elapsed += Math.min(rawDelta, 0.05);
    const elapsed = current.elapsed - delay;
    if (elapsed < 0) return;
    const edgeProgress = Math.min(1, elapsed / duration);
    // Shared shader uniform, intentionally written on the render loop.
    // eslint-disable-next-line react-hooks/immutability
    reveal.drawProgress.value = edgeProgress * 1.1;
    const colorProgress = Math.max(0, Math.min(1, (elapsed - duration * 0.6) / 0.5));
    current.materials.forEach((material) => {
      material.uniforms.uOpacity.value = Math.min(1, elapsed / 0.15);
      material.uniforms.uRevealProgress.value = colorProgress;
    });
    if (edgeProgress === 1 && colorProgress === 1) {
      current.done = true;
      current.materials.forEach((material) => { material.transparent = false; });
    }
  });
  return <RevealContext.Provider value={reveal}><group ref={groupRef} {...props}>{children}</group></RevealContext.Provider>;
}
