import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/addons/utils/SkeletonUtils.js";
import { InkEdgesGroup } from "./InkEdges";

const CAT_URL = new URL("./assets/cat/toon-cat.glb", import.meta.url).href;
const CAT_HEIGHT = 1.55;
const LEG_NAMES = {
  "front-left": "foot.F.IK.L_031",
  "front-right": "foot.F.IK.R_033",
  "hind-left": "foot.B.IK.L_032",
  "hind-right": "foot.B.IK.R_034",
};
const boneName = (name) => THREE.PropertyBinding.sanitizeNodeName(name);
const blend = (rate, delta) => 1 - Math.exp(-rate * Math.min(delta, 0.05));

// The authored palette keeps the muzzle, paws, irises and whiskers separate.
// Recolouring those palette regions preserves the face on both backgrounds.
function monochromePalette(source, night) {
  const canvas = document.createElement("canvas");
  canvas.width = source.image.width;
  canvas.height = source.image.height;
  const context = canvas.getContext("2d");
  context.drawImage(source.image, 0, 0);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < pixels.data.length; index += 4) {
    const x = (index / 4) % canvas.width;
    const r = pixels.data[index];
    const g = pixels.data[index + 1];
    const b = pixels.data[index + 2];
    const brightness = (r * 0.2126 + g * 0.7152 + b * 0.0722) / 255;
    let colour;
    if (x / canvas.width < 0.28 || (r > g * 1.12 && g > b * 1.25 && x / canvas.width < 0.53)) {
      const shade = 0.86 + brightness * 0.17;
      colour = (night ? [230, 231, 225] : [39, 41, 43]).map((value) => value * shade);
    } else if (x / canvas.width >= 0.88) {
      colour = [18 + brightness * 15, 20 + brightness * 15, 22 + brightness * 15];
    } else if (b > r && x / canvas.width < 0.54) {
      colour = night ? [105, 116, 117] : [191, 201, 193];
    } else if (x / canvas.width >= 0.75 && g >= r * 0.9) {
      const value = (night ? 239 : 215) + brightness * 16;
      colour = [value, value, value - 4];
    } else {
      colour = night ? [159, 143, 143] : [123, 120, 120];
    }
    pixels.data[index] = colour[0];
    pixels.data[index + 1] = colour[1];
    pixels.data[index + 2] = colour[2];
  }

  context.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = source.flipY;
  texture.wrapS = source.wrapS;
  texture.wrapT = source.wrapT;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  return texture;
}

function createCharacter(source, nativeAnimations) {
  const model = cloneSkeleton(source);
  const materials = [];
  const textures = [];
  const theme = { value: 0 };
  let body;

  model.traverse((object) => {
    if (!object.isMesh) return;
    object.castShadow = true;
    object.receiveShadow = false;
    object.frustumCulled = false;
    if (object.isSkinnedMesh && !body) {
      body = object;
      object.name = "v3-cat-body";
    }
    const originalMaterials = Array.isArray(object.material) ? object.material : [object.material];
    const replacements = originalMaterials.map((original) => {
      const dayMap = monochromePalette(original.map, false);
      const nightMap = monochromePalette(original.map, true);
      textures.push(dayMap, nightMap);
      const material = new THREE.MeshStandardMaterial({
        map: dayMap,
        color: "#ffffff",
        roughness: 0.82,
        metalness: 0,
        flatShading: false,
        side: THREE.DoubleSide,
        emissive: "#ffffff",
        emissiveIntensity: 0.012,
      });
      material.name = "Cat monochrome palette";
      material.userData.bodyColor = new THREE.Color("#27292b");
      material.onBeforeCompile = (shader) => {
        shader.uniforms.catNightMap = { value: nightMap };
        shader.uniforms.catTheme = theme;
        shader.fragmentShader = `uniform sampler2D catNightMap;\nuniform float catTheme;\n${shader.fragmentShader}`;
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <map_fragment>",
          `#ifdef USE_MAP
            vec4 catDay = texture2D(map, vMapUv);
            vec4 catNight = texture2D(catNightMap, vMapUv);
            diffuseColor *= mix(catDay, catNight, catTheme);
          #endif`,
        );
      };
      material.customProgramCacheKey = () => "v3-cat-monochrome-v1";
      materials.push(material);
      return material;
    });
    object.material = Array.isArray(object.material) ? replacements : replacements[0];
  });

  const walkClip = nativeAnimations.find((clip) => clip.name === "Scene") ?? nativeAnimations[0];
  // The imported bind pose is mid-stride. Average a complete symmetric gait to
  // bring all four legs under the body instead of freezing a raised paw.
  if (walkClip) {
    const sampler = new THREE.AnimationMixer(model);
    sampler.clipAction(walkClip).play();
    const poses = [];
    model.traverse((object) => {
      if (object.isBone) poses.push({ object, position: new THREE.Vector3(), quaternion: new THREE.Quaternion() });
    });
    const samples = 32;
    const chains = [
      ["leg.upper.F.L_014", "leg.lower.F.L_015", "foot.F.L_016", "foot.F.IK.L_031"],
      ["leg.upper.F.R_024", "leg.lower.F.R_00", "foot.F.R_025", "foot.F.IK.R_033"],
      ["thigh.B.L_03", "leg.upper.B.L_04", "leg.lower.B.L_05", "foot.B.L_06", "foot.B.IK.L_032"],
      ["thigh.B.R_026", "leg.upper.B.R_027", "leg.lower.B.R_028", "foot.B.R_029", "foot.B.IK.R_034"],
    ].map((names) => ({ bones: names.map((name) => model.getObjectByName(boneName(name))), samples: [] }));
    for (let index = 0; index < samples; index += 1) {
      sampler.setTime(index * walkClip.duration / samples);
      model.updateMatrixWorld(true);
      poses.forEach(({ object, position, quaternion }) => {
        position.addScaledVector(object.position, 1 / samples);
        if (index === 0) quaternion.copy(object.quaternion);
        else quaternion.slerp(object.quaternion, 1 / (index + 1));
      });
      chains.forEach((chain) => {
        chain.samples.push({
          foot: chain.bones.at(-2).getWorldPosition(new THREE.Vector3()),
          pose: chain.bones.map((bone) => ({ position: bone.position.clone(), quaternion: bone.quaternion.clone() })),
        });
      });
    }
    sampler.stopAllAction();
    sampler.uncacheRoot(model);
    poses.forEach(({ object, position, quaternion }) => {
      object.position.copy(position);
      object.quaternion.copy(quaternion);
    });
    // Pick the middle of each leg's own contact phase. Averaging bent swing
    // poses alone would leave the paws curled above the floor while idle.
    chains.forEach((chain) => {
      const floor = Math.min(...chain.samples.map((sample) => sample.foot.y));
      const centreZ = chain.samples.reduce((sum, sample) => sum + sample.foot.z / samples, 0);
      const score = (sample) => Math.abs(sample.foot.z - centreZ) + (sample.foot.y - floor) * 5;
      const planted = chain.samples.reduce((best, sample) => score(sample) < score(best) ? sample : best);
      chain.bones.forEach((bone, index) => {
        bone.position.copy(planted.pose[index].position);
        bone.quaternion.copy(planted.pose[index].quaternion);
      });
    });
  }

  // A constant standing clip lets the authored walk fade naturally to rest.
  const standingTracks = [];
  model.traverse((object) => {
    if (!object.isBone) return;
    const quaternion = object.quaternion.toArray();
    const position = object.position.toArray();
    standingTracks.push(new THREE.QuaternionKeyframeTrack(`${object.name}.quaternion`, [0, 1], [...quaternion, ...quaternion]));
    standingTracks.push(new THREE.VectorKeyframeTrack(`${object.name}.position`, [0, 1], [...position, ...position]));
  });
  const mixer = new THREE.AnimationMixer(model);
  const standing = mixer.clipAction(new THREE.AnimationClip("Standing", 1, standingTracks)).play();
  const walking = walkClip ? mixer.clipAction(walkClip).play() : null;
  walking?.setEffectiveWeight(0);
  mixer.update(0);
  model.updateMatrixWorld(true);
  model.traverse((object) => object.skeleton?.update());

  const bounds = new THREE.Box3().setFromObject(model, true);
  const size = bounds.getSize(new THREE.Vector3());
  const centre = bounds.getCenter(new THREE.Vector3());
  const scale = CAT_HEIGHT / size.y;
  const head = model.getObjectByName(boneName("head_018"));
  const torso = model.getObjectByName(boneName("torso_02"));
  const forward = head.getWorldPosition(new THREE.Vector3()).sub(torso.getWorldPosition(new THREE.Vector3()));
  const nativeHeading = Math.atan2(forward.x, forward.z);
  const legs = Object.fromEntries(Object.entries(LEG_NAMES).map(([label, name]) => [label, boneName(name)]));
  const boneScale = model.getObjectByName(legs["front-left"]).getWorldScale(new THREE.Vector3()).x * scale;
  const dayColour = new THREE.Color("#27292b");
  const nightColour = new THREE.Color("#e6e7e1");
  const footVertices = [];
  const positions = body.geometry.attributes.position;
  body.geometry.computeBoundingBox();
  const rawBounds = body.geometry.boundingBox;
  const pawHeight = rawBounds.min.y + (rawBounds.max.y - rawBounds.min.y) * 0.18;
  for (let index = 0; index < positions.count; index += 1) {
    if (positions.getY(index) <= pawHeight) footVertices.push(index);
  }

  return {
    model, body, footVertices, materials, textures, mixer, standing, walking, theme, scale, boneScale,
    offset: [-centre.x * scale, -bounds.min.y * scale + 0.015, -centre.z * scale],
    heading: Math.PI / 2 - nativeHeading,
    head,
    tail: model.getObjectByName(boneName("tail_07")),
    legs,
    walkDuration: walkClip?.duration ?? 0,
    setTheme(value) {
      theme.value = value;
      materials.forEach((material) => material.userData.bodyColor.lerpColors(dayColour, nightColour, value));
    },
  };
}

/** Toon Cat FREE, Omabuarts Studio, CC BY 4.0; see assets/cat/ATTRIBUTION.txt. */
export default function PlayerCat({ activeNight, motionRef, playerRef, reducedMotion }) {
  const source = useGLTF(CAT_URL);
  const character = useMemo(() => createCharacter(source.scene, source.animations), [source]);
  const visualRef = useRef(null);
  const normalizedRef = useRef(null);
  const directionRef = useRef(1);
  const walkWeightRef = useRef(0);
  const elapsedRef = useRef(0);
  const turn = useMemo(() => new THREE.Quaternion(), []);
  const vertical = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const idleHeadRef = useRef(new THREE.Quaternion());
  const idleTailRef = useRef(new THREE.Quaternion());
  const idleHeadAxis = useMemo(() => new THREE.Vector3(0, 0, 1), []);
  const idleTailAxis = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const paw = useMemo(() => new THREE.Vector3(), []);
  const floor = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => {
    // useFrame owns the mixer's lifetime. React StrictMode replays this cleanup
    // while retaining the character, so stopping its actions here would freeze
    // the gait on the subsequent setup. The private mixer is garbage collected.
    character.materials.forEach((material) => material.dispose());
    character.textures.forEach((texture) => texture.dispose());
  }, [character]);

  useFrame((_, frameDelta) => {
    const delta = Math.min(frameDelta, 0.05);
    const motion = motionRef.current ?? {};
    const speed = Math.abs(motion.speed ?? 0);
    const moving = !reducedMotion && Boolean(motion.moving) && speed > 0.02;
    if (motion.direction) directionRef.current = Math.sign(motion.direction);
    const targetWeight = moving ? 1 : 0;
    // Remove last frame's additive idle before the mixer evaluates its tracks.
    // Constant clips may skip writes, so relying on the mixer to reset it drifts.
    character.head.quaternion.multiply(idleHeadRef.current.invert());
    character.tail.quaternion.multiply(idleTailRef.current.invert());
    idleHeadRef.current.identity();
    idleTailRef.current.identity();
    walkWeightRef.current = reducedMotion ? 0 : THREE.MathUtils.lerp(walkWeightRef.current, targetWeight, blend(10, delta));
    if (Math.abs(walkWeightRef.current - targetWeight) < 0.001) walkWeightRef.current = targetWeight;
    character.walking?.setEffectiveWeight(walkWeightRef.current);
    character.walking?.setEffectiveTimeScale(THREE.MathUtils.clamp(speed / 3.2, 0.55, 2.4));
    character.standing.setEffectiveWeight(1 - walkWeightRef.current);
    character.mixer.update(reducedMotion ? 0 : delta);

    if (!reducedMotion) {
      elapsedRef.current += delta;
      const idle = 1 - walkWeightRef.current;
      idleHeadRef.current.setFromAxisAngle(idleHeadAxis, Math.sin(elapsedRef.current * 1.1) * 0.018 * idle);
      idleTailRef.current.setFromAxisAngle(idleTailAxis, Math.sin(elapsedRef.current * 1.3) * 0.035 * idle);
      character.head.quaternion.multiply(idleHeadRef.current);
      character.tail.quaternion.multiply(idleTailRef.current);
    }

    character.setTheme(THREE.MathUtils.lerp(character.theme.value, activeNight ? 1 : 0, blend(7, delta)));
    const visual = visualRef.current;
    if (visual) {
      const heading = character.heading + (directionRef.current < 0 ? Math.PI : 0);
      turn.setFromAxisAngle(vertical, heading);
      if (reducedMotion) visual.quaternion.copy(turn);
      else visual.quaternion.slerp(turn, blend(12, delta));
      visual.userData.facing = directionRef.current;
      visual.userData.animation = {
        state: moving ? "walking" : "standing",
        walkWeight: walkWeightRef.current,
        walkTime: character.walking?.time ?? 0,
        duration: character.walkDuration,
      };

      // The authored cycle has a few centimetres of contact drift. Correct only
      // the lowest paw, leaving the upper body's original gait intact.
      visual.updateMatrixWorld(true);
      character.body.skeleton.update();
      let lowestPaw = Infinity;
      character.footVertices.forEach((index) => {
        character.body.getVertexPosition(index, paw);
        paw.applyMatrix4(character.body.matrixWorld);
        lowestPaw = Math.min(lowestPaw, paw.y);
      });
      visual.getWorldPosition(floor);
      if (normalizedRef.current && Number.isFinite(lowestPaw)) {
        normalizedRef.current.position.y += floor.y + 0.015 - lowestPaw;
      }
    }
  });

  return (
    <group ref={playerRef}>
      <group
        ref={visualRef}
        name="v3-cat-visual"
        rotation={[0, character.heading, 0]}
        userData={{ facing: 1, legs: character.legs, modelScale: character.boneScale }}
      >
        <group ref={normalizedRef} position={character.offset} scale={character.scale}>
          <primitive object={character.model} dispose={null} />
        </group>
        <group name="v3-cat-center" position={[0, CAT_HEIGHT * 0.48, 0]} />
      </group>
      <InkEdgesGroup
        target={visualRef}
        activeNight={activeNight}
        thresholdAngle={58}
        creaseOffset={0.006}
        color="#101112"
        darkColor="#a0a29d"
        opacity={0.62}
        gapFreq={8}
        gapThreshold={0.28}
        wobble={0.1}
      />
    </group>
  );
}

useGLTF.preload(CAT_URL);
