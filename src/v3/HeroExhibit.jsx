import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { profile as defaultProfile } from "./content";
import { SketchMaterial } from "./SceneMaterials";
import { SketchEdges } from "./InkEdges";
import { WorldHtml } from "./WorldPrimitives";

// Custom block lettering for "JIANG YU"
const GLYPHS = {
  J: [[0, 0.3], [0.27, 0.3], [0.27, 0.24], [0.63, 0.24], [0.63, 1], [0.9, 1], [0.9, 0.14], [0.76, 0], [0.14, 0], [0, 0.14]],
  I: [[0, 0], [0.32, 0], [0.32, 1], [0, 1]],
  A: [[0, 0], [0.27, 0], [0.33, 0.24], [0.57, 0.24], [0.63, 0], [0.9, 0], [0.62, 1], [0.28, 1]],
  N: [[0, 0], [0.27, 0], [0.27, 0.56], [0.63, 0], [0.9, 0], [0.9, 1], [0.63, 1], [0.63, 0.44], [0.27, 1], [0, 1]],
  G: [[0, 0.14], [0.14, 0], [0.76, 0], [0.9, 0.14], [0.9, 0.58], [0.46, 0.58], [0.46, 0.36], [0.63, 0.36], [0.63, 0.24], [0.27, 0.24], [0.27, 0.76], [0.88, 0.76], [0.88, 1], [0.14, 1], [0, 0.86]],
  Y: [[0.31, 0], [0.59, 0], [0.59, 0.44], [0.92, 1], [0.62, 1], [0.45, 0.68], [0.28, 1], [-0.02, 1], [0.31, 0.44]],
  U: [[0, 1], [0.27, 1], [0.27, 0.26], [0.63, 0.26], [0.63, 1], [0.9, 1], [0.9, 0.14], [0.76, 0], [0.14, 0], [0, 0.14]],
};

function Letter({
  character,
  x,
  index,
  activeNight,
  reducedMotion,
}) {
  const ref = useRef(null);
  const elapsed = useRef(0);
  const geometry = useMemo(() => {
    const shape = new THREE.Shape(GLYPHS[character].map(([a, b]) => new THREE.Vector2(a, b)));
    if (character === "A") {
      shape.holes.push(
        new THREE.Path(
          [[0.37, 0.46], [0.53, 0.46], [0.45, 0.76]].map(([a, b]) => new THREE.Vector2(a, b)),
        ),
      );
    }
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.012,
      bevelThickness: 0.012,
    });
  }, [character]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsed.current += Math.min(delta, 0.05);
    const t = reducedMotion ? 1 : THREE.MathUtils.clamp((elapsed.current - index * 0.09) / 1.05, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    ref.current.position.set(x, (1 - eased) * 1.5, 0);
    ref.current.rotation.set((1 - eased) * Math.PI, (1 - eased) * -Math.PI * 0.4, (1 - eased) * 0.35);
    ref.current.scale.setScalar(Math.max(0.001, eased));
  });

  return (
    <mesh ref={ref} geometry={geometry} position={[x, 0, 0]}>
      <SketchMaterial activeNight={activeNight} color="#d4cfc8" shadowColor="#8a8078" />
      <SketchEdges activeNight={activeNight} />
    </mesh>
  );
}

export default function HeroExhibit({
  activeNight,
  profile = defaultProfile,
  reducedMotion,
}) {
  const { size } = useThree();
  const scale = Math.min(1, size.width / 650);
  const letters = useMemo(() => {
    let cursor = 0;
    const result = [];
    for (const [index, character] of [..."JIANG YU"].entries()) {
      if (character !== " ") {
        result.push({
          character,
          index,
          x: cursor,
        });
      }
      cursor += character === " " ? 0.52 : character === "I" ? 0.49 : 1.07;
    }
    return result;
  }, []);

  return (
    <group position={[0, 8.2, -11.8]} scale={scale}>
      <group position={[-4.95, 0, 0]} scale={[1.4, 1.4, 1.4]}>
        {letters.map(({ character, index, x }) => (
          <Letter
            key={index}
            character={character}
            x={x}
            index={index}
            activeNight={activeNight}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>
      <WorldHtml
        activeNight={activeNight}
        className="v3-world-hero v3-world-hero-greeting"
        distanceFactor={10}
        position={[0, 2.22, 0.15]}
      >
        <p>Hi, I&apos;m</p>
        <h1 className="v3-sr-only">{profile.name}</h1>
      </WorldHtml>
      <WorldHtml
        activeNight={activeNight}
        className="v3-world-hero v3-world-hero-copy"
        distanceFactor={10}
        position={[0, -2.5, 0.15]}
      >
        <p className="v3-hero-alias">{profile.alias ?? "or Starry · 蒋昱"}</p>
        <p className="v3-hero-headline">{profile.headline}</p>
        <p className="v3-hero-intro">Computer Science @ UNSW · Sydney (2024 – 2027)</p>
        <nav className="v3-world-contact" aria-label="Yu Jiang contact links">
          {profile.links.map((link) => (
            <a
              className={`v3-social v3-social--${link.id}`}
              key={link.id}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              data-block-game-touch
            >
              <span aria-hidden="true">
                {link.id === "github" ? "◉" : link.id === "linkedin" ? "in" : "✉"}
              </span>
              {link.label}
            </a>
          ))}
        </nav>
      </WorldHtml>
    </group>
  );
}
