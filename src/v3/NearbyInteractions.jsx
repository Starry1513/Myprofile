import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { circularDelta } from "./worldLayout";
import { WorldHtml } from "./WorldPrimitives";
const NearbyContext = createContext(null);
export function NearbyInteractions({
  entries,
  playerRef,
  blocked,
  children
}) {
  const [nearestId, setNearestId] = useState(null);
  const currentId = useRef(null);
  useFrame(() => {
    const ENTER_RADIUS = 6.0;
    const EXIT_RADIUS = 8.5;
    let nearest = null;

    if (!blocked && playerRef.current) {
      const px = playerRef.current.position.x;
      let bestEntry = null;
      let bestDist = Infinity;
      let currentDist = Infinity;

      for (const entry of entries) {
        const d = Math.abs(circularDelta(px, entry.x));
        if (d < bestDist) {
          bestDist = d;
          bestEntry = entry;
        }
        if (entry.id === currentId.current) {
          currentDist = d;
        }
      }

      if (currentId.current && currentDist < EXIT_RADIUS) {
        // Keep current prompt until the cat walks away, or smoothly hand off when clearly closer to another exhibit
        if (bestEntry && bestEntry.id !== currentId.current && bestDist < ENTER_RADIUS && bestDist + 0.35 < currentDist) {
          nearest = bestEntry.id;
        } else {
          nearest = currentId.current;
        }
      } else if (bestEntry && bestDist < ENTER_RADIUS) {
        nearest = bestEntry.id;
      }
    }

    if (nearest !== currentId.current) {
      currentId.current = nearest;
      setNearestId(nearest);
    }
  });
  const nearest = useMemo(() => entries.find(entry => entry.id === nearestId), [entries, nearestId]);
  useEffect(() => {
    const onKey = event => {
      if (blocked || event.repeat || event.code !== "KeyE" || !nearest) return;
      if (event.target?.closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"], dialog')) return;
      event.preventDefault();
      nearest.onInteract();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [blocked, nearest]);
  return <NearbyContext.Provider value={nearest}>{children}</NearbyContext.Provider>;
}
export function ProximityPrompt({
  id,
  activeNight,
  position = [0, 2.1, -2.8]
}) {
  const nearest = useContext(NearbyContext);
  const {
    size
  } = useThree();
  const compact = size.width < 700 || size.height < 500;
  if (nearest?.id !== id) return null;
  return <WorldHtml activeNight={activeNight} className={`v3-proximity ${compact ? "is-compact" : ""}`} distanceFactor={6.5} position={compact ? [0, 0.1, 3.5] : position}>
      <button data-block-game-touch onClick={nearest.onInteract} type="button" aria-label={nearest.label}>
        <kbd aria-hidden="true">E</kbd><strong>{nearest.action ?? "View"}</strong>
        <span>{nearest.title}</span>
      </button>
    </WorldHtml>;
}
