export const TRACK_LENGTH = 216;
export const TILE_WIDTH = 12;
export const SLOT_WRAP_BUFFER = 12;

export const MOVE_SPEED = 5;
export const MOVE_ACCELERATION = 9;
export const MOVE_MAX_SPEED = 22;
export const SCROLL_SENSITIVITY = 0.08;
export const SCROLL_FRICTION = 12;
export const SWIPE_SENSITIVITY = 0.3;
export const FLING_SENSITIVITY = 0.06;
export const TOUCH_MOMENTUM_FRICTION = 2.5;

export const AUTOPILOT_MAX_SPEED = 85;
export const AUTOPILOT_DECEL_DISTANCE = 10;
export const AUTOPILOT_MIN_SPEED = 1.5;
export const AUTOPILOT_WALK_DISTANCE = 2;
export const AUTOPILOT_WALK_SPEED = 4;
export const ARRIVAL_THRESHOLD = 0.05;

// Sorted by rangeStart. The final Home range wraps across the end of the track.
export const WORLD_SECTIONS = [
  { id: "awards", anchor: 46, rangeStart: 32 },
  { id: "projects", anchor: 84, rangeStart: 70 },
  { id: "experience", anchor: 184, rangeStart: 170 },
  { id: "home", anchor: 0, rangeStart: 202 },
];

// Every exhibit owns its own circular slot. Sections are navigation ranges only.
export const EXHIBIT_LAYOUT = {
  home: {
    title: 0,
    education: 20,
    lighting: 24,
  },
  awards: {
    sign: 32,
    items: [36, 42, 48, 54, 60],
  },
  projects: {
    sign: 72,
    items: [84, 108, 132, 156],
  },
  experience: {
    sign: 172,
    items: [184],
  },
};

export function wrapPosition(x, length = TRACK_LENGTH) {
  return ((x % length) + length) % length;
}

export function circularDelta(from, to, length = TRACK_LENGTH) {
  const raw = to - from;
  return raw - length * Math.round(raw / length);
}

export function resolveWrappedX(baseX, referenceX, length = TRACK_LENGTH) {
  const ringReference = wrapPosition(referenceX, length);
  const difference = baseX - ringReference;
  const wrappedDifference = difference - length * Math.floor((difference + length / 2) / length);
  return referenceX + wrappedDifference;
}

export function resolveSlotPosition(currentX, playerX, length = TRACK_LENGTH, buffer = SLOT_WRAP_BUFFER) {
  const distance = currentX - playerX;
  const threshold = length / 2 + buffer;
  if (distance > threshold) return currentX - length;
  if (distance < -threshold) return currentX + length;
  return currentX;
}

export function sectionAtPosition(x) {
  const wrapped = wrapPosition(x);
  let result = WORLD_SECTIONS[WORLD_SECTIONS.length - 1];
  for (const section of WORLD_SECTIONS) {
    if (section.rangeStart <= wrapped) result = section;
  }
  return result.id;
}

export function sectionAnchor(sectionId) {
  return WORLD_SECTIONS.find((section) => section.id === sectionId)?.anchor ?? 0;
}

export function applyWheelImpulse(velocity, deltaX, deltaY) {
  return velocity + (deltaX + deltaY) * SCROLL_SENSITIVITY;
}

export function acceleratedMoveSpeed(heldSeconds) {
  const duration = Math.max(0, Number.isFinite(heldSeconds) ? heldSeconds : 0);
  return Math.min(MOVE_MAX_SPEED, MOVE_SPEED + duration * MOVE_ACCELERATION);
}

export function applyFriction(velocity, deltaSeconds, friction = SCROLL_FRICTION) {
  const next = velocity * Math.exp(-friction * deltaSeconds);
  return Math.abs(next) < 0.01 ? 0 : next;
}

export function autopilotSpeed(distance) {
  if (distance <= ARRIVAL_THRESHOLD) return 0;
  return Math.min(AUTOPILOT_MAX_SPEED, Math.max(AUTOPILOT_MIN_SPEED, distance * 5.2));
}

// Fast-launch sprint with silky, zero-overshoot brake: cubic-bezier(0.16, 1, 0.3, 1).
export function easeSprintBrake(progress) {
  const u = Math.max(0, Math.min(1, progress));
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  // Solve B_x(t) = u for t via Newton-Raphson (P1x = 0.16, P2x = 0.30).
  let t = u;
  for (let i = 0; i < 5; i += 1) {
    const inv = 1 - t;
    const x = 3 * inv * inv * t * 0.16 + 3 * inv * t * t * 0.3 + t * t * t;
    const dx = 3 * inv * inv * 0.16 + 6 * inv * t * (0.3 - 0.16) + 3 * t * t * (1 - 0.3);
    if (Math.abs(dx) < 1e-6) break;
    t = Math.max(0, Math.min(1, t - (x - u) / dx));
  }
  const inv = 1 - t;
  // P1y = 1.0, P2y = 1.0 -> crisp sprint launch, silky progressive brake to 0 velocity.
  return 3 * inv * inv * t + 3 * inv * t * t + t * t * t;
}

export function autopilotDuration(distance) {
  return Math.max(0.45, Math.min(0.95, 0.4 + Math.abs(distance) / 115));
}

export function circularNavEntries(activeSection, order) {
  const activeIndex = Math.max(0, order.indexOf(activeSection));
  return [
    order[(activeIndex - 1 + order.length) % order.length],
    order[activeIndex],
    order[(activeIndex + 1) % order.length],
  ];
}

// drei Html's transform mode maps CSS pixels to world units at distanceFactor / 400.
export function htmlPixelsToWorld(pixels, distanceFactor) {
  return pixels * distanceFactor / 400;
}

export function perspectiveVisibleWidth(aspect, depth = 25, fovDegrees = 30) {
  return 2 * depth * Math.tan((fovDegrees * Math.PI / 180) / 2) * aspect;
}

export function clampCameraCenter(cameraX, playerX, visibleWidth, edgeMargin = 0.1) {
  const halfVisible = visibleWidth / 2;
  const margin = visibleWidth * edgeMargin;
  return Math.max(
    playerX - halfVisible + margin,
    Math.min(playerX + halfVisible - margin, cameraX),
  );
}
