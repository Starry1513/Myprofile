import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { SketchMaterial } from "./SceneMaterials";
import { SketchEdges } from "./InkEdges";
export function StoneBox({
  activeNight,
  color,
  shadowColor,
  preserveColor = false,
  ...props
}) {
  return <mesh castShadow receiveShadow {...props}><boxGeometry /><SketchMaterial activeNight={activeNight} color={color} shadowColor={shadowColor} darkColor={preserveColor ? color : undefined} /><SketchEdges activeNight={activeNight} /></mesh>;
}
function Tube({
  points,
  activeNight,
  color
}) {
  return <line><bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array(points.flat()), 3]} /></bufferGeometry><lineBasicMaterial color={color ?? (activeNight ? "#eee" : "#262626")} /></line>;
}
export function AwardObject({
  kind,
  activeNight,
  reducedMotion
}) {
  const group = useRef(null);
  useFrame(({
    clock
  }) => {
    if (!group.current) return;
    group.current.position.y = 1.92 + (reducedMotion ? 0 : Math.sin(clock.elapsedTime * 1.5) * 0.055);
    group.current.rotation.y = reducedMotion ? -0.16 : -0.16 + Math.sin(clock.elapsedTime * 0.55) * 0.12;
  });
  const accent = {
    "route-map": "#659989",
    "trading-board": "#49748d",
    "signal-stack": "#b57666",
    laurel: "#c7a65c",
    "code-grid": "#776ca1"
  }[kind];
  return <group ref={group} position={[0, 1.92, 0]}>
    {kind === "route-map" ? <group rotation={[0.08, 0, 0]}>
      {[-1, 0, 1].map(i => <StoneBox preserveColor activeNight={activeNight} color="#f2ebd8" key={i} position={[i * 0.36, 0.38, 0]} rotation={[0, i === 0 ? -0.18 : 0.18, 0]} scale={[0.38, 0.82, 0.05]} />)}
      <Tube activeNight={activeNight} color={accent} points={[[-0.42, 0.15, 0.1], [-0.15, 0.52, 0.1], [0.1, 0.3, 0.1], [0.4, 0.66, 0.1]]} />
      {[[-0.42, 0.15], [-0.15, 0.52], [0.1, 0.3], [0.4, 0.66]].map(([x, y]) => <mesh key={x} position={[x, y, 0.12]}><sphereGeometry args={[0.065, 12, 8]} /><meshBasicMaterial color={accent} /></mesh>)}
    </group> : null}
    {kind === "trading-board" || kind === "code-grid" ? <group>
      <StoneBox preserveColor activeNight={activeNight} color={accent} scale={[1.18, 0.82, 0.16]} position={[0, 0.46, 0]} />
      <StoneBox preserveColor activeNight={activeNight} color="#17252d" scale={[1.02, 0.65, 0.025]} position={[0, 0.47, 0.1]} />
      <StoneBox preserveColor activeNight={activeNight} scale={[0.18, 0.2, 0.2]} position={[0, -0.02, 0]} />
      <StoneBox preserveColor activeNight={activeNight} scale={[0.65, 0.08, 0.4]} position={[0, -0.13, 0]} />
      {kind === "trading-board" ? [0.2, 0.37, 0.27, 0.46, 0.55].map((h, i) => <StoneBox preserveColor key={i} activeNight={activeNight} color={i % 2 ? "#d9997e" : "#a6d3be"} scale={[0.085, h, 0.01]} position={[-0.35 + i * 0.18, 0.2 + h / 2, 0.13]} />) : <>
        <Tube color="#d9c9fa" points={[[-0.22, 0.62, 0.13], [-0.4, 0.47, 0.13], [-0.22, 0.32, 0.13]]} />
        <Tube color="#d9c9fa" points={[[0.22, 0.62, 0.13], [0.4, 0.47, 0.13], [0.22, 0.32, 0.13]]} />
        <Tube color="#d9c9fa" points={[[0.09, 0.67, 0.13], [-0.09, 0.27, 0.13]]} />
      </>}
    </group> : null}
    {kind === "signal-stack" ? <group>
      {[0, 1, 2].map(i => <group key={i} position={[0, i * 0.28 + 0.1, 0]}>
        <StoneBox preserveColor activeNight={activeNight} color={accent} scale={[0.92, 0.23, 0.56]} />
        {[0, 1, 2].map(j => <mesh key={j} position={[-0.3 + j * 0.13, 0, 0.29]}><sphereGeometry args={[0.027, 8, 6]} /><meshBasicMaterial color="#eadbbc" /></mesh>)}
        <StoneBox preserveColor activeNight={activeNight} color="#422f2b" scale={[0.24, 0.04, 0.01]} position={[0.22, 0, 0.29]} />
      </group>)}
    </group> : null}
    {kind === "laurel" ? <group position={[0, 0.45, 0]}>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.36, 0.36, 0.1, 32]} /><SketchMaterial activeNight={activeNight} color={accent} darkColor={accent} /><SketchEdges activeNight={activeNight} /></mesh>
      <mesh position={[0, 0, 0.065]}><torusGeometry args={[0.27, 0.018, 6, 30]} /><meshBasicMaterial color="#f4e3a8" /></mesh>
      {[-1, 1].flatMap(side => Array.from({
        length: 5
      }, (_, i) => <mesh key={`${side}-${i}`} position={[side * (0.44 + Math.sin(i / 4 * Math.PI) * 0.09), -0.3 + i * 0.16, 0]} rotation={[0, 0, side * (-0.6 + i * 0.15)]} scale={[0.065, 0.12, 0.035]}><sphereGeometry args={[1, 8, 6]} /><SketchMaterial activeNight={activeNight} color="#899768" darkColor="#899768" /></mesh>))}
    </group> : null}
  </group>;
}
