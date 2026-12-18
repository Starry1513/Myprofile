import { useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { resolveSlotPosition } from "./worldLayout";

const COLORS = {
  day: { ink: "#1a1a1a", muted: "#66625e", paper: "#ffffff", button: "#f5f5f5", border: "#1a1a1a", chip: "#e8e8e8" },
  night: { ink: "#eeeeee", muted: "#c0bdb8", paper: "#3d3d3d", button: "#333333", border: "#888888", chip: "#333333" },
};
function paletteColour(activeNight, role) { return COLORS[activeNight ? "night" : "day"][role]; }

export function CircularSlot({ baseX, children, playerRef }) {
  const groupRef = useRef(null);

  useFrame(() => {
    if (!groupRef.current || !playerRef.current) return;
    groupRef.current.position.x = resolveSlotPosition(
      groupRef.current.position.x,
      playerRef.current.position.x,
    );
  });

  return (
    <group position={[baseX, 0, 0]} ref={groupRef}>
      {children}
    </group>
  );
}
export function WorldHtml({ activeNight, children, className, distanceFactor = 10, position }) {
  const contentRef = useRef(null);
  const visibilityRef = useRef(null);
  const visibilityClockRef = useRef(0);

  useFrame((state, delta) => {
    visibilityClockRef.current += delta;
    if (visibilityClockRef.current < 0.1) return;
    visibilityClockRef.current = 0;

    const content = contentRef.current;
    if (!content) return;
    const rect = content.getBoundingClientRect();
    const visible = (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.right >= 0 &&
      rect.left <= state.size.width &&
      rect.bottom >= 0 &&
      rect.top <= state.size.height - 58
    );
    if (visible === visibilityRef.current) return;

    visibilityRef.current = visible;
    content.inert = !visible;
    if (visible) content.removeAttribute("aria-hidden");
    else content.setAttribute("aria-hidden", "true");
  });

  return (
    <Html
      center
      distanceFactor={distanceFactor}
      position={position}
      transform
      zIndexRange={[0, 0]}
    >
      <div
        className={`v3-world-html ${activeNight ? "is-night" : "is-day"} ${className ?? ""}`}
        ref={contentRef}
        style={{
          "--v3-world-ink": paletteColour(activeNight, "ink"),
          "--v3-world-muted": paletteColour(activeNight, "muted"),
          "--v3-world-paper": paletteColour(activeNight, "paper"),
          "--v3-world-button": paletteColour(activeNight, "button"),
          "--v3-world-border": paletteColour(activeNight, "border"),
          "--v3-world-chip": paletteColour(activeNight, "chip"),
        }}
      >
        {children}
      </div>
    </Html>
  );
}
