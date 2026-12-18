import assert from "node:assert/strict";
import test from "node:test";
import {
  ARRIVAL_THRESHOLD,
  AUTOPILOT_DECEL_DISTANCE,
  AUTOPILOT_MAX_SPEED,
  AUTOPILOT_MIN_SPEED,
  AUTOPILOT_WALK_DISTANCE,
  AUTOPILOT_WALK_SPEED,
  EXHIBIT_LAYOUT,
  MOVE_ACCELERATION,
  MOVE_MAX_SPEED,
  MOVE_SPEED,
  SCROLL_FRICTION,
  SCROLL_SENSITIVITY,
  SLOT_WRAP_BUFFER,
  TILE_WIDTH,
  TRACK_LENGTH,
  WORLD_SECTIONS,
  applyFriction,
  applyWheelImpulse,
  acceleratedMoveSpeed,
  autopilotSpeed,
  clampCameraCenter,
  circularDelta,
  circularNavEntries,
  htmlPixelsToWorld,
  perspectiveVisibleWidth,
  resolveSlotPosition,
  resolveWrappedX,
  sectionAtPosition,
  wrapPosition,
} from "./worldLayout.js";

const EPSILON = 1e-6;
const SECTION_ORDER = ["home", "awards", "projects", "experience"];

test("the gallery track closes on whole 12-unit floor tiles", () => {
  assert.equal(TRACK_LENGTH, 288);
  assert.equal(TILE_WIDTH, 12);
  assert.ok(TRACK_LENGTH > TILE_WIDTH);
  assert.equal(TRACK_LENGTH % TILE_WIDTH, 0);
  assert.equal(Number.isInteger(TRACK_LENGTH / TILE_WIDTH), true);
  assert.equal(wrapPosition(TRACK_LENGTH), 0);
  assert.equal(wrapPosition(TRACK_LENGTH * 3), 0);
  assert.equal(wrapPosition(-1), TRACK_LENGTH - 1);
  assert.equal(wrapPosition(-TRACK_LENGTH - 1), TRACK_LENGTH - 1);
});

test("every exhibit is an independent, unique, ordered circular slot", () => {
  const allSlots = [
    ...Object.values(EXHIBIT_LAYOUT.home),
    EXHIBIT_LAYOUT.awards.sign,
    ...EXHIBIT_LAYOUT.awards.items,
    EXHIBIT_LAYOUT.projects.sign,
    ...EXHIBIT_LAYOUT.projects.items,
    EXHIBIT_LAYOUT.experience.sign,
    ...EXHIBIT_LAYOUT.experience.items,
  ];
  assert.equal(new Set(allSlots).size, allSlots.length);
  assert.deepEqual([...allSlots].sort((a, b) => a - b), allSlots);
  assert.ok(allSlots.every((slot) => slot >= 0 && slot < TRACK_LENGTH));

  const projectGaps = EXHIBIT_LAYOUT.projects.items
    .slice(1)
    .map((x, index) => x - EXHIBIT_LAYOUT.projects.items[index]);
  assert.deepEqual(projectGaps, [24, 24]);
});

test("section identity changes exactly at each rangeStart, including track wrap", () => {
  for (const section of WORLD_SECTIONS) {
    assert.equal(sectionAtPosition(section.rangeStart), section.id);
    assert.equal(sectionAtPosition(section.rangeStart + EPSILON), section.id);

    const sectionIndex = WORLD_SECTIONS.indexOf(section);
    const previous = WORLD_SECTIONS[(sectionIndex - 1 + WORLD_SECTIONS.length) % WORLD_SECTIONS.length];
    assert.equal(sectionAtPosition(section.rangeStart - EPSILON), previous.id);

    assert.equal(sectionAtPosition(section.rangeStart + TRACK_LENGTH), section.id);
    assert.equal(sectionAtPosition(section.rangeStart - TRACK_LENGTH), section.id);
  }

  assert.equal(sectionAtPosition(0), "home");
  assert.equal(sectionAtPosition(33.99), "home");
  assert.equal(sectionAtPosition(34), "awards");
  assert.equal(sectionAtPosition(57.99), "awards");
  assert.equal(sectionAtPosition(58), "projects");
  assert.equal(sectionAtPosition(131.99), "projects");
  assert.equal(sectionAtPosition(132), "experience");
  assert.equal(sectionAtPosition(257.99), "experience");
  assert.equal(sectionAtPosition(258), "home");
  assert.equal(sectionAtPosition(288), "home");
  assert.equal(sectionAtPosition(TRACK_LENGTH - EPSILON), "home");
});

test("navigation ranges are independent of the user-selected lighting", () => {
  assert.ok(WORLD_SECTIONS.every(section => !("phase" in section)));
  assert.equal(EXHIBIT_LAYOUT.home.lighting, 24);
});

test("circular math chooses the closest continuous copy", () => {
  assert.equal(circularDelta(286, 2), 4);
  assert.equal(circularDelta(2, 286), -4);
  assert.equal(resolveWrappedX(2, 286), 290);
  assert.equal(resolveWrappedX(286, 2), -2);
});

test("slots wrap only beyond the off-camera buffer and remain stable afterward", () => {
  const threshold = TRACK_LENGTH / 2 + SLOT_WRAP_BUFFER;
  assert.equal(resolveSlotPosition(threshold, 0), threshold);
  assert.equal(resolveSlotPosition(-threshold, 0), -threshold);

  const wrappedLeft = resolveSlotPosition(threshold + EPSILON, 0);
  const wrappedRight = resolveSlotPosition(-threshold - EPSILON, 0);
  assert.equal(wrappedLeft, threshold + EPSILON - TRACK_LENGTH);
  assert.equal(wrappedRight, -threshold - EPSILON + TRACK_LENGTH);
  assert.equal(resolveSlotPosition(wrappedLeft, 0), wrappedLeft);
  assert.equal(resolveSlotPosition(wrappedRight, 0), wrappedRight);
});

test("held keyboard input starts at five units and accelerates to a safe cap", () => {
  assert.equal(MOVE_SPEED, 5);
  assert.equal(MOVE_ACCELERATION, 9);
  assert.equal(MOVE_MAX_SPEED, 22);
  assert.equal(acceleratedMoveSpeed(0), MOVE_SPEED);
  assert.equal(acceleratedMoveSpeed(0.5), 9.5);
  assert.equal(acceleratedMoveSpeed(1), 14);
  assert.equal(acceleratedMoveSpeed(10), MOVE_MAX_SPEED);
  assert.equal(acceleratedMoveSpeed(-1), MOVE_SPEED);
  assert.equal(acceleratedMoveSpeed(Number.NaN), MOVE_SPEED);
});

test("wheel and trackpad deltas add continuous inertia without section snapping", () => {
  assert.equal(SCROLL_SENSITIVITY, 0.15);
  assert.equal(SCROLL_FRICTION, 4);
  assert.equal(applyWheelImpulse(0, 0, 100), 15);
  assert.equal(applyWheelImpulse(3, -20, 0), 0);
  assert.equal(applyWheelImpulse(1, 8, 12), 4);
  assert.ok(Math.abs(applyFriction(15, 0.25) - 15 * Math.exp(-1)) < Number.EPSILON * 16);

  let position = 0;
  let velocity = applyWheelImpulse(0, 0, 40);
  const frameSeconds = 1 / 60;
  for (let frame = 0; frame < 180; frame += 1) {
    velocity = applyFriction(velocity, frameSeconds);
    position += velocity * frameSeconds;
  }

  assert.ok(position > 0 && position < 2);
  assert.ok(!WORLD_SECTIONS.some(({ anchor }) => Math.abs(position - anchor) < EPSILON));
  assert.equal(velocity, 0);
});

test("autopilot follows the reference arrival, walk, deceleration, and max-speed phases", () => {
  assert.equal(AUTOPILOT_MIN_SPEED, 2);
  assert.equal(AUTOPILOT_WALK_SPEED, 4);
  assert.equal(AUTOPILOT_WALK_DISTANCE, 3);
  assert.equal(AUTOPILOT_DECEL_DISTANCE, 60);
  assert.equal(AUTOPILOT_MAX_SPEED, 100);

  assert.equal(autopilotSpeed(0), 0);
  assert.equal(autopilotSpeed(ARRIVAL_THRESHOLD), 0);
  assert.ok(autopilotSpeed(ARRIVAL_THRESHOLD + EPSILON) > AUTOPILOT_MIN_SPEED);
  assert.ok(autopilotSpeed(ARRIVAL_THRESHOLD + EPSILON) < AUTOPILOT_WALK_SPEED);
  assert.ok(autopilotSpeed(2.5) < AUTOPILOT_WALK_SPEED);
  assert.ok(autopilotSpeed(AUTOPILOT_WALK_DISTANCE - EPSILON) <= AUTOPILOT_WALK_SPEED);
  assert.ok(autopilotSpeed(AUTOPILOT_WALK_DISTANCE - EPSILON) > AUTOPILOT_MIN_SPEED);

  assert.ok(
    Math.abs(
      autopilotSpeed(AUTOPILOT_WALK_DISTANCE)
        - AUTOPILOT_MAX_SPEED * Math.sqrt(AUTOPILOT_WALK_DISTANCE / AUTOPILOT_DECEL_DISTANCE),
    ) < EPSILON,
  );
  assert.equal(autopilotSpeed(15), 50);
  assert.ok(autopilotSpeed(AUTOPILOT_DECEL_DISTANCE - EPSILON) < AUTOPILOT_MAX_SPEED);
  assert.equal(autopilotSpeed(AUTOPILOT_DECEL_DISTANCE), AUTOPILOT_MAX_SPEED);
  assert.equal(autopilotSpeed(AUTOPILOT_DECEL_DISTANCE + 100), AUTOPILOT_MAX_SPEED);
});

test("all four footer states expose exactly previous, active, and next", () => {
  const expected = {
    home: ["experience", "home", "awards"],
    awards: ["home", "awards", "projects"],
    projects: ["awards", "projects", "experience"],
    experience: ["projects", "experience", "home"],
  };

  for (const active of SECTION_ORDER) {
    const entries = circularNavEntries(active, SECTION_ORDER);
    assert.equal(entries.length, 3);
    assert.equal(entries[1], active);
    assert.deepEqual(entries, expected[active]);
  }
});

test("reference Html scaling keeps one project inside its independent 24-unit slot", () => {
  assert.equal(htmlPixelsToWorld(500, 10.5), 13.125);
  assert.ok(htmlPixelsToWorld(500, 10.5) < 24);
});

test("camera width and ten-percent edge clamp keep the player inside the safe band", () => {
  const visibleWidth = perspectiveVisibleWidth(1600 / 900);
  const playerX = 20;
  const leftClamp = clampCameraCenter(-100, playerX, visibleWidth);
  const rightClamp = clampCameraCenter(100, playerX, visibleWidth);
  const allowedOffset = visibleWidth * 0.4;

  assert.ok(Math.abs((playerX - allowedOffset) - leftClamp) < EPSILON);
  assert.ok(Math.abs((playerX + allowedOffset) - rightClamp) < EPSILON);
  assert.equal(clampCameraCenter(playerX, playerX, visibleWidth), playerX);
});
