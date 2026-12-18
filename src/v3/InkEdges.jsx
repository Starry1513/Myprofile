/**
 * Sketch ink edges adapted from PenguinDevs/PortfolioSite.
 * Copyright (c) 2026 Jason Yi, MIT. See assets/reference/LICENSE.txt.
 * Accepts local theme state; no service registry or framework dependency.
 */
/* eslint-disable react-refresh/only-export-components -- Imperative edge attachment is also used by skinned models. */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferAttribute,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  Color,
  Vector3
} from "three";
const INK_CLIP_VERT_PARS = (
  /* glsl */
  `
varying vec3 vInkWorldPos;
`
);
const INK_CLIP_VERT_MAIN = (
  /* glsl */
  `
vInkWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
`
);
const INK_CLIP_FRAG_PARS = (
  /* glsl */
  `
uniform float uInkClipY;
varying vec3 vInkWorldPos;
`
);
const INK_CLIP_FRAG_MAIN = (
  /* glsl */
  `
if (vInkWorldPos.y < uInkClipY) discard;
`
);
const INK_FRAG_PARS = (
  /* glsl */
  `
varying vec3 vInkObjPos;
uniform float uInkSeed;
uniform float uInkGapFreq;
uniform float uInkGapThreshold;
uniform float uInkWobble;

float inkHash(vec3 p) {
  p = fract(p * vec3(443.8975, 397.2973, 491.1871));
  p += dot(p, p.yxz + 19.19);
  return fract((p.x + p.y) * p.z);
}

float inkNoise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a  = inkHash(i);
  float b  = inkHash(i + vec3(1,0,0));
  float c  = inkHash(i + vec3(0,1,0));
  float d  = inkHash(i + vec3(1,1,0));
  float e  = inkHash(i + vec3(0,0,1));
  float f2 = inkHash(i + vec3(1,0,1));
  float g  = inkHash(i + vec3(0,1,1));
  float h  = inkHash(i + vec3(1,1,1));
  return mix(
    mix(mix(a, b, f.x), mix(c, d, f.x), f.y),
    mix(mix(e, f2, f.x), mix(g, h, f.x), f.y),
    f.z
  );
}
`
);
const INK_FRAG_MAIN = (
  /* glsl */
  `
  {
    vec3 inkP = vInkObjPos * uInkGapFreq + uInkSeed;
    float inkN  = inkNoise3D(inkP);
    float inkN2 = inkNoise3D(inkP * 2.13 + 7.7);
    float gapMask = smoothstep(
      uInkGapThreshold - uInkWobble,
      uInkGapThreshold + uInkWobble,
      inkN
    );
    float opVar = 0.8 + 0.2 * inkN2;
    diffuseColor.a *= gapMask * opVar;
  }
`
);
const INK_DRAW_VERT_PARS = (
  /* glsl */
  `
attribute float aDrawOrder;
attribute float aIsEnd;
attribute vec3 aSegmentOrigin;
uniform float uDrawProgress;
varying float vSegProgress;
`
);
const SEGMENT_EXTRUDE_WINDOW = 0.08;
const INK_DRAW_EXTRUDE = (
  /* glsl */
  `
{
  float segProg = smoothstep(aDrawOrder, aDrawOrder + ${SEGMENT_EXTRUDE_WINDOW.toFixed(2)}, uDrawProgress);
  vSegProgress = segProg;
  // end vertices collapse toward the segment origin when not yet drawn.
  // start vertices have origin == position, so the mix is a no-op.
  float lerpFactor = mix(1.0, segProg, aIsEnd);
  transformed = mix(aSegmentOrigin, transformed, lerpFactor);
}
`
);
const INK_DRAW_FRAG_PARS = (
  /* glsl */
  `
varying float vSegProgress;
`
);
const INK_DRAW_FRAG_MAIN = (
  /* glsl */
  `
  {
    float drawMask = smoothstep(0.0, 0.02, vSegProgress);
    diffuseColor.a *= drawMask;
  }
`
);
function extractEdges(geometry, thresholdAngle, creaseOffset = 0) {
  const thresholdDot = Math.cos(thresholdAngle * Math.PI / 180);
  const posAttr = geometry.getAttribute("position");
  if (!posAttr) return { positions: new Float32Array(0) };
  const indexAttr = geometry.getIndex();
  const pos = posAttr.array;
  const stride = posAttr.itemSize;
  const getVertex = (idx, out) => {
    out.set(pos[idx * stride], pos[idx * stride + 1], pos[idx * stride + 2]);
  };
  let triCount;
  let triIndex;
  if (indexAttr) {
    const idx = indexAttr.array;
    triCount = idx.length / 3;
    triIndex = (i) => idx[i];
  } else {
    triCount = posAttr.count / 3;
    triIndex = (i) => i;
  }
  const faceNormals = [];
  const _a = new Vector3(), _b = new Vector3(), _c = new Vector3();
  const _ab = new Vector3(), _ac = new Vector3();
  for (let f = 0; f < triCount; f++) {
    getVertex(triIndex(f * 3), _a);
    getVertex(triIndex(f * 3 + 1), _b);
    getVertex(triIndex(f * 3 + 2), _c);
    _ab.subVectors(_b, _a);
    _ac.subVectors(_c, _a);
    faceNormals.push(new Vector3().crossVectors(_ab, _ac).normalize());
  }
  const precision = 1e4;
  const quantise = (v) => `${Math.round(v.x * precision)},${Math.round(v.y * precision)},${Math.round(v.z * precision)}`;
  const edgeFaceMap = /* @__PURE__ */ new Map();
  const edgeVerts = /* @__PURE__ */ new Map();
  const edgeOrigIndices = /* @__PURE__ */ new Map();
  const _v0 = new Vector3(), _v1 = new Vector3();
  for (let f = 0; f < triCount; f++) {
    for (let e = 0; e < 3; e++) {
      const i0 = triIndex(f * 3 + e);
      const i1 = triIndex(f * 3 + (e + 1) % 3);
      getVertex(i0, _v0);
      getVertex(i1, _v1);
      const k0 = quantise(_v0);
      const k1 = quantise(_v1);
      const edgeKey = k0 < k1 ? k0 + "|" + k1 : k1 + "|" + k0;
      let faces = edgeFaceMap.get(edgeKey);
      if (!faces) {
        faces = [];
        edgeFaceMap.set(edgeKey, faces);
        edgeVerts.set(edgeKey, [_v0.clone(), _v1.clone()]);
        // The key is sorted only to deduplicate faces. Endpoint positions keep
        // their original order, so their skin indices/weights must do the same.
        edgeOrigIndices.set(edgeKey, [i0, i1]);
      }
      faces.push(f);
    }
  }
  const segments = [];
  const vertexIndices = [];
  const _offset = new Vector3();
  edgeFaceMap.forEach((faces, key) => {
    let include = false;
    if (faces.length === 1) {
      include = true;
    } else if (faces.length === 2) {
      include = faceNormals[faces[0]].dot(faceNormals[faces[1]]) <= thresholdDot;
    }
    if (include) {
      const [va, vb] = edgeVerts.get(key);
      if (creaseOffset !== 0 && faces.length >= 1) {
        _offset.copy(faceNormals[faces[0]]);
        if (faces.length >= 2) {
          _offset.add(faceNormals[faces[1]]);
        }
        const len = _offset.length();
        if (len > 1e-6) {
          _offset.multiplyScalar(creaseOffset / len);
          va.add(_offset);
          vb.add(_offset);
        }
      }
      segments.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
      const [ia, ib] = edgeOrigIndices.get(key);
      vertexIndices.push(ia, ib);
    }
  });
  return { positions: new Float32Array(segments), vertexIndices };
}
function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = h * 31 + s.charCodeAt(i) | 0;
  }
  return Math.abs(h) % 1e3;
}
function copySkinDataForEdges(geometry, vertexIndices) {
  const siAttr = geometry.getAttribute("skinIndex");
  const swAttr = geometry.getAttribute("skinWeight");
  if (!siAttr || !swAttr) return null;
  const skinIndices = new Float32Array(vertexIndices.length * 4);
  const skinWeights = new Float32Array(vertexIndices.length * 4);
  for (let i = 0; i < vertexIndices.length; i++) {
    const vi = vertexIndices[i];
    skinIndices[i * 4] = siAttr.getX(vi);
    skinIndices[i * 4 + 1] = siAttr.getY(vi);
    skinIndices[i * 4 + 2] = siAttr.getZ(vi);
    skinIndices[i * 4 + 3] = siAttr.getW(vi);
    skinWeights[i * 4] = swAttr.getX(vi);
    skinWeights[i * 4 + 1] = swAttr.getY(vi);
    skinWeights[i * 4 + 2] = swAttr.getZ(vi);
    skinWeights[i * 4 + 3] = swAttr.getW(vi);
  }
  return { skinIndices, skinWeights };
}
function computeDrawOrder(positions) {
  const segmentCount = positions.length / 6;
  if (segmentCount === 0) {
    return {
      drawOrder: new Float32Array(0),
      isEnd: new Float32Array(0),
      segmentOrigin: new Float32Array(0)
    };
  }
  const precision = 1e4;
  const quantise = (x, y, z) => `${Math.round(x * precision)},${Math.round(y * precision)},${Math.round(z * precision)}`;
  const segKeys = [];
  for (let s = 0; s < segmentCount; s++) {
    const base = s * 6;
    const k0 = quantise(positions[base], positions[base + 1], positions[base + 2]);
    const k1 = quantise(positions[base + 3], positions[base + 4], positions[base + 5]);
    segKeys.push([k0, k1]);
  }
  const vertexSegments = /* @__PURE__ */ new Map();
  for (let s = 0; s < segmentCount; s++) {
    for (const key of segKeys[s]) {
      let list = vertexSegments.get(key);
      if (!list) {
        list = [];
        vertexSegments.set(key, list);
      }
      list.push(s);
    }
  }
  const adj = Array.from({ length: segmentCount }, () => []);
  for (const [vertexKey, segs] of vertexSegments.entries()) {
    for (let i = 0; i < segs.length; i++) {
      for (let j = i + 1; j < segs.length; j++) {
        adj[segs[i]].push({ segment: segs[j], sharedKey: vertexKey });
        adj[segs[j]].push({ segment: segs[i], sharedKey: vertexKey });
      }
    }
  }
  const segmentLevel = new Int32Array(segmentCount).fill(-1);
  const segStartIdx = new Uint8Array(segmentCount);
  let maxLevel = 0;
  const startSegment = 0;
  segmentLevel[startSegment] = 0;
  segStartIdx[startSegment] = 0;
  const queue = [startSegment];
  let head = 0;
  while (head < queue.length) {
    const current = queue[head++];
    const nextLevel = segmentLevel[current] + 1;
    for (const { segment: neighbour, sharedKey } of adj[current]) {
      if (segmentLevel[neighbour] !== -1) continue;
      segmentLevel[neighbour] = nextLevel;
      if (nextLevel > maxLevel) maxLevel = nextLevel;
      segStartIdx[neighbour] = segKeys[neighbour][0] === sharedKey ? 0 : 1;
      queue.push(neighbour);
    }
  }
  for (let s = 0; s < segmentCount; s++) {
    if (segmentLevel[s] !== -1) continue;
    const componentStart = maxLevel + 1;
    segmentLevel[s] = componentStart;
    segStartIdx[s] = 0;
    maxLevel = componentStart;
    queue.push(s);
    while (head < queue.length) {
      const current = queue[head++];
      const nextLevel = segmentLevel[current] + 1;
      for (const { segment: neighbour, sharedKey } of adj[current]) {
        if (segmentLevel[neighbour] !== -1) continue;
        segmentLevel[neighbour] = nextLevel;
        if (nextLevel > maxLevel) maxLevel = nextLevel;
        segStartIdx[neighbour] = segKeys[neighbour][0] === sharedKey ? 0 : 1;
        queue.push(neighbour);
      }
    }
  }
  const drawOrder = new Float32Array(segmentCount * 2);
  const isEnd = new Float32Array(segmentCount * 2);
  const segmentOrigin = new Float32Array(segmentCount * 2 * 3);
  for (let s = 0; s < segmentCount; s++) {
    const normalised = maxLevel > 0 ? segmentLevel[s] / maxLevel : 0;
    drawOrder[s * 2] = normalised;
    drawOrder[s * 2 + 1] = normalised;
    const si = segStartIdx[s];
    const ei = 1 - si;
    isEnd[s * 2 + si] = 0;
    isEnd[s * 2 + ei] = 1;
    const base = s * 6;
    const ox = positions[base + si * 3];
    const oy = positions[base + si * 3 + 1];
    const oz = positions[base + si * 3 + 2];
    segmentOrigin[s * 2 * 3] = ox;
    segmentOrigin[s * 2 * 3 + 1] = oy;
    segmentOrigin[s * 2 * 3 + 2] = oz;
    segmentOrigin[(s * 2 + 1) * 3] = ox;
    segmentOrigin[(s * 2 + 1) * 3 + 1] = oy;
    segmentOrigin[(s * 2 + 1) * 3 + 2] = oz;
  }
  return { drawOrder, isEnd, segmentOrigin };
}
function buildInkLines(edgePositions, params, skinning) {
  if (edgePositions.length === 0) return null;
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(edgePositions, 3));
  const hasDrawReveal = !!params.drawProgress;
  if (hasDrawReveal) {
    const drawData = computeDrawOrder(edgePositions);
    geo.setAttribute("aDrawOrder", new BufferAttribute(drawData.drawOrder, 1));
    geo.setAttribute("aIsEnd", new BufferAttribute(drawData.isEnd, 1));
    geo.setAttribute("aSegmentOrigin", new BufferAttribute(drawData.segmentOrigin, 3));
    const segCount = edgePositions.length / 6;
    params.drawProgress.segmentCount = (params.drawProgress.segmentCount ?? 0) + segCount;
  }
  if (skinning) {
    geo.setAttribute("skinIndex", new BufferAttribute(skinning.skinIndices, 4));
    geo.setAttribute("skinWeight", new BufferAttribute(skinning.skinWeights, 4));
  }
  const mat = new LineBasicMaterial({
    color: params.color,
    transparent: true,
    opacity: params.opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const baseKey = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => (typeof baseKey === "function" ? baseKey.call(mat) : "") + (params.clipY ? "|inkClipY" : "") + (hasDrawReveal ? "|inkDraw" : "");
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uInkSeed = { value: params.seed };
    shader.uniforms.uInkGapFreq = { value: params.gapFreq };
    shader.uniforms.uInkGapThreshold = { value: params.gapThreshold };
    shader.uniforms.uInkWobble = { value: params.wobble };
    let vertPars = "varying vec3 vInkObjPos;\n";
    let vertMain = "vInkObjPos = transformed;\n";
    if (hasDrawReveal) {
      shader.uniforms.uDrawProgress = params.drawProgress;
      vertPars += INK_DRAW_VERT_PARS;
    }
    shader.vertexShader = shader.vertexShader.replace(
      "void main() {",
      vertPars + "void main() {"
    );
    if (hasDrawReveal) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n" + INK_DRAW_EXTRUDE
      );
    }
    shader.vertexShader = shader.vertexShader.replace(
      "#include <project_vertex>",
      vertMain + "#include <project_vertex>"
    );
    let fragPars = INK_FRAG_PARS;
    let fragMainPrefix = "";
    let fragMainSuffix = INK_FRAG_MAIN;
    if (params.clipY) {
      shader.uniforms.uInkClipY = params.clipY;
      shader.vertexShader = shader.vertexShader.replace(
        "varying vec3 vInkObjPos;",
        "varying vec3 vInkObjPos;\n" + INK_CLIP_VERT_PARS
      );
      shader.vertexShader = shader.vertexShader.replace(
        "vInkObjPos = transformed;",
        "vInkObjPos = transformed;\n" + INK_CLIP_VERT_MAIN
      );
      fragPars = INK_CLIP_FRAG_PARS + fragPars;
      fragMainPrefix = INK_CLIP_FRAG_MAIN;
    }
    if (hasDrawReveal) {
      fragPars += INK_DRAW_FRAG_PARS;
      fragMainSuffix += INK_DRAW_FRAG_MAIN;
    }
    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      fragPars + "void main() {\n" + fragMainPrefix
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      fragMainSuffix + "\n	#include <opaque_fragment>"
    );
  };
  const lineObj = new LineSegments(geo, mat);
  lineObj.castShadow = false;
  if (skinning) {
    lineObj.isSkinnedMesh = true;
    lineObj.skeleton = skinning.skeleton;
    lineObj.bindMatrix = skinning.bindMatrix;
    lineObj.bindMatrixInverse = skinning.bindMatrixInverse;
  }
  return lineObj;
}
const DEFAULTS = {
  thresholdAngle: 30,
  creaseOffset: 0,
  width: 2,
  colour: "#1a1a1a",
  seed: 0,
  gapFreq: 8,
  gapThreshold: 0.4,
  wobble: 0.15,
  opacity: 0.9
};

/**
 * Attach independently owned ink geometry to a mesh or a group.
 * Cached GLTF geometry/materials are never modified. Supports skinned meshes.
 * The returned cleanup only disposes the line resources created here.
 */
export function attachSketchEdges(target, options = {}) {
  const opts = { ...DEFAULTS, ...options };
  const attached = [];
  const meshes = [];
  target.traverse((node) => {
    if (node.isMesh && !node.userData.sketchInk && node.geometry && (!opts.filter || opts.filter(node))) meshes.push(node);
  });
  meshes.forEach((mesh, index) => {
    const { positions, vertexIndices } = extractEdges(mesh.geometry, opts.thresholdAngle, opts.creaseOffset);
    let skinning;
    if (mesh.isSkinnedMesh && vertexIndices && mesh.skeleton) {
      const skinData = copySkinDataForEdges(mesh.geometry, vertexIndices);
      if (skinData) skinning = { ...skinData, skeleton: mesh.skeleton, bindMatrix: mesh.bindMatrix, bindMatrixInverse: mesh.bindMatrixInverse };
    }
    const line = buildInkLines(positions, {
      color: opts.colour,
      opacity: opts.opacity,
      seed: opts.seed + hashStr(mesh.name || `mesh-${index}`),
      gapFreq: opts.gapFreq,
      gapThreshold: opts.gapThreshold,
      wobble: opts.wobble,
      clipY: opts.clipY,
      drawProgress: opts.drawProgress,
    }, skinning);
    if (!line) return;
    line.userData.sketchInk = true;
    line.name = `${mesh.name || "mesh"}-sketch-edges`;
    if (skinning) line.frustumCulled = false;
    mesh.add(line);
    attached.push(line);
  });
  return {
    lines: attached,
    dispose() {
      attached.forEach((line) => {
        line.removeFromParent();
        line.geometry.dispose();
        line.material.dispose();
      });
    },
  };
}

/** Use as a mesh child, or supply target={groupRef} to outline a model. */
export function SketchEdges({
  target,
  activeNight = false,
  color = "#1a1a1a",
  darkColor = "#e0e0e0",
  colour,
  darkColour,
  thresholdAngle = 30,
  creaseOffset = 0,
  seed = 7,
  gapFreq = 8,
  gapThreshold = 0.4,
  wobble = 0.15,
  opacity = 0.9,
  drawProgress,
  clipY,
  filter,
}) {
  const markerRef = useRef(null);
  const edgesRef = useRef(null);
  const targetColor = useMemo(() => new Color(activeNight ? (darkColour ?? darkColor) : (colour ?? color)), [activeNight, color, colour, darkColor, darkColour]);

  useEffect(() => {
    const object = target?.current ?? target ?? markerRef.current?.parent;
    if (!object?.traverse) return undefined;
    const edges = attachSketchEdges(object, { thresholdAngle, creaseOffset, seed, gapFreq, gapThreshold, wobble, opacity, drawProgress, clipY, filter });
    edges.lines.forEach((line) => line.material.color.copy(targetColor));
    edgesRef.current = edges;
    return () => {
      edges.dispose();
      edgesRef.current = null;
    };
    // Theme is updated below without rebuilding the edge geometry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, thresholdAngle, creaseOffset, seed, gapFreq, gapThreshold, wobble, opacity, drawProgress, clipY, filter]);

  useFrame((_, delta) => {
    const alpha = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    edgesRef.current?.lines.forEach((line) => line.material.color.lerp(targetColor, alpha));
  });
  return target ? null : <group ref={markerRef} />;
}

export const InkEdgesGroup = SketchEdges;
