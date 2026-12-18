/**
 * Generic exhibition models from PenguinDevs/PortfolioSite (MIT).
 * Copyright (c) 2026 Jason Yi. See assets/reference/LICENSE.txt.
 * Source models retain their native dimensions; callers choose placement/scale.
 */
/* eslint-disable react-refresh/only-export-components -- Asset URLs are part of the model component API. */
import { forwardRef, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import { MathUtils } from "three";
import { InkEdgesGroup } from "./InkEdges";
import { createSketchMaterial, EntityReveal, useSketchReveal, useSketchTheme } from "./SceneMaterials";

export const REFERENCE_MODELS = {
  alley: new URL("./assets/reference/alley.glb", import.meta.url).href,
  pedestal: new URL("./assets/reference/pedestal.glb", import.meta.url).href,
  sign: new URL("./assets/reference/sign.glb", import.meta.url).href,
  lever: new URL("./assets/reference/lever.glb", import.meta.url).href,
  keycap: new URL("./assets/reference/keycap.glb", import.meta.url).href,
};

export const REFERENCE_FONTS = {
  handwritten: new URL("./assets/fonts/justanotherhand_regular.ttf", import.meta.url).href,
  justAnotherHand: new URL("./assets/fonts/justanotherhand_regular.ttf", import.meta.url).href,
};

const PALETTE_URL = new URL("./assets/reference/colour_palette.webp", import.meta.url).href;

function ModelContents({ kind, activeNight, reducedMotion, castShadow, color, shadowColor }) {
  const { scene } = useGLTF(REFERENCE_MODELS[kind]);
  const cachedTexture = useTexture(PALETTE_URL);
  const modelRef = useRef(null);
  const leverRef = useRef(null);
  const reveal = useSketchReveal();
  const textured = kind === "sign" || kind === "lever";
  const texture = useMemo(() => {
    if (!textured) return null;
    const clone = cachedTexture.clone();
    clone.flipY = false;
    clone.needsUpdate = true;
    return clone;
  }, [cachedTexture, textured]);
  const material = useMemo(() => createSketchMaterial({ map: texture }), [texture]);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((node) => {
      if (!node.isMesh) return;
      node.material = material;
      node.castShadow = castShadow && kind !== "alley";
      node.receiveShadow = false;
    });
    return clone;
  }, [scene, material, castShadow, kind]);
  const leverParts = useMemo(() => {
    if (kind !== "lever") return null;
    const meshes = [];
    model.traverse((node) => { if (node.isMesh) meshes.push(node); });
    return { base: meshes[0], stick: meshes[1] };
  }, [kind, model]);
  useSketchTheme(material, {
    activeNight,
    reducedMotion,
    color: color ?? (kind === "alley" ? "#ffffff" : "#d4cfc8"),
    shadowColor: shadowColor ?? (kind === "alley" ? "#ffffff" : "#8a8078"),
    darkColor: kind === "alley" ? "#848484" : "#aaa69e",
    darkShadowColor: kind === "alley" ? "#5a5a6e" : "#646271",
  });
  useEffect(() => () => {
    material.dispose();
    texture?.dispose();
    // GLTF geometry and the loader's cached source materials remain shared.
  }, [material, texture]);
  useFrame((_, rawDelta) => {
    if (!leverRef.current) return;
    const angle = activeNight ? Math.PI / 3 : -Math.PI / 3;
    leverRef.current.rotation.x = reducedMotion ? angle : MathUtils.damp(leverRef.current.rotation.x, angle, 10, Math.min(rawDelta, 0.05));
  });
  return (
    <group ref={modelRef} dispose={null}>
      {leverParts ? <>
        <primitive object={leverParts.base} />
        <group ref={leverRef} position={[0, 0.22, 0]} rotation={[-Math.PI / 3, 0, 0]}>
          <primitive object={leverParts.stick} position={[0, -0.22, 0]} />
        </group>
      </> : <primitive object={model} />}
      <InkEdgesGroup
        target={modelRef}
        activeNight={activeNight}
        thresholdAngle={kind === "alley" ? 89 : 30}
        creaseOffset={kind === "alley" ? 0.005 : 0}
        seed={kind === "alley" ? 77 : 42}
        gapFreq={kind === "alley" ? 20 : 10}
        gapThreshold={kind === "alley" ? 0.6 : 0.38}
        drawProgress={reveal?.drawProgress}
      />
    </group>
  );
}

/**
 * Native size: alley 1 unit wide (use scale=12, rotation y=PI);
 * pedestal top y≈1.59; sign label center y≈1.24, z≈0.06.
 * `reveal` draws the outline once on entering view. Theme does not reset it.
 */
export const ReferenceModel = forwardRef(function ReferenceModel({
  kind,
  activeNight = false,
  reducedMotion = false,
  reveal = false,
  revealDelay = 0,
  castShadow = true,
  color,
  shadowColor,
  children,
  ...groupProps
}, ref) {
  if (!REFERENCE_MODELS[kind]) throw new Error(`Unknown reference model: ${kind}`);
  return (
    <group ref={ref} {...groupProps}>
      <EntityReveal enabled={reveal} reducedMotion={reducedMotion} delay={revealDelay}>
        <ModelContents kind={kind} activeNight={activeNight} reducedMotion={reducedMotion} castShadow={castShadow} color={color} shadowColor={shadowColor} />
      </EntityReveal>
      {children}
    </group>
  );
});
