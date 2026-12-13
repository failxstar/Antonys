import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';

const OUTPUT_DIR = path.resolve('public/models');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function mergeGeometries(geometries) {
  let totalVerts = 0;
  let totalIndices = 0;

  const prepared = geometries.map((g) => {
    const geom = g.index ? g : toIndexed(g);
    totalVerts += geom.attributes.position.count;
    totalIndices += geom.index.count;
    return geom;
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = new Uint16Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (const geom of prepared) {
    const pos = geom.attributes.position;
    const norm = geom.attributes.normal;
    const uv = geom.attributes.uv;
    const idx = geom.index;

    positions.set(pos.array, vOffset * 3);
    if (norm) normals.set(norm.array, vOffset * 3);
    if (uv) uvs.set(uv.array, vOffset * 2);

    for (let i = 0; i < idx.count; i++) {
      indices[iOffset + i] = idx.getX(i) + vOffset;
    }

    vOffset += pos.count;
    iOffset += idx.count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  merged.computeBoundingBox();
  return merged;
}

function toIndexed(geom) {
  const count = geom.attributes.position.count;
  const idx = new Uint16Array(count);
  for (let i = 0; i < count; i++) idx[i] = i;
  const clone = geom.clone();
  clone.setIndex(new THREE.BufferAttribute(idx, 1));
  return clone;
}

function writeGLB(filePath, meshes) {
  // meshes: Array<{ name, geometry, baseColor: [r,g,b,a], metallic, roughness, emissive?: [r,g,b] }>
  const bufferChunks = [];
  let byteOffset = 0;

  const accessors = [];
  const bufferViews = [];
  const gltfMeshes = [];
  const nodes = [];
  const materials = [];

  const pad4 = (len) => (4 - (len % 4)) % 4;

  meshes.forEach((m, idx) => {
    const geom = m.geometry.index ? m.geometry : toIndexed(m.geometry);
    geom.computeBoundingBox();
    const posAttr = geom.attributes.position;
    const normAttr = geom.attributes.normal;
    const uvAttr = geom.attributes.uv;
    const idxAttr = geom.index;

    const posBytes = Buffer.from(posAttr.array.buffer, posAttr.array.byteOffset, posAttr.array.byteLength);
    const normBytes = Buffer.from(normAttr.array.buffer, normAttr.array.byteOffset, normAttr.array.byteLength);
    const uvBytes = Buffer.from(uvAttr.array.buffer, uvAttr.array.byteOffset, uvAttr.array.byteLength);
    const idxArray = idxAttr.array instanceof Uint16Array ? idxAttr.array : new Uint16Array(idxAttr.array);
    const idxBytes = Buffer.from(idxArray.buffer, idxArray.byteOffset, idxArray.byteLength);

    const addView = (buf, target) => {
      const offset = byteOffset;
      bufferChunks.push(buf);
      byteOffset += buf.length;
      const pad = pad4(buf.length);
      if (pad > 0) {
        bufferChunks.push(Buffer.alloc(pad));
        byteOffset += pad;
      }
      const viewIndex = bufferViews.length;
      bufferViews.push({
        buffer: 0,
        byteOffset: offset,
        byteLength: buf.length,
        target,
      });
      return viewIndex;
    };

    const posView = addView(posBytes, 34962);
    const normView = addView(normBytes, 34962);
    const uvView = addView(uvBytes, 34962);
    const idxView = addView(idxBytes, 34963);

    const bb = geom.boundingBox;
    const posAccessor = accessors.length;
    accessors.push({
      bufferView: posView,
      componentType: 5126,
      count: posAttr.count,
      type: 'VEC3',
      min: [bb.min.x, bb.min.y, bb.min.z],
      max: [bb.max.x, bb.max.y, bb.max.z],
    });

    const normAccessor = accessors.length;
    accessors.push({
      bufferView: normView,
      componentType: 5126,
      count: normAttr.count,
      type: 'VEC3',
    });

    const uvAccessor = accessors.length;
    accessors.push({
      bufferView: uvView,
      componentType: 5126,
      count: uvAttr.count,
      type: 'VEC2',
    });

    const idxAccessor = accessors.length;
    accessors.push({
      bufferView: idxView,
      componentType: 5123,
      count: idxArray.length,
      type: 'SCALAR',
    });

    const mat = {
      name: `${m.name}_mat`,
      pbrMetallicRoughness: {
        baseColorFactor: m.baseColor,
        metallicFactor: m.metallic,
        roughnessFactor: m.roughness,
      },
    };
    if (m.emissive) {
      mat.emissiveFactor = m.emissive;
    }
    materials.push(mat);

    gltfMeshes.push({
      name: m.name,
      primitives: [
        {
          attributes: {
            POSITION: posAccessor,
            NORMAL: normAccessor,
            TEXCOORD_0: uvAccessor,
          },
          indices: idxAccessor,
          material: idx,
        },
      ],
    });

    nodes.push({
      name: m.name,
      mesh: idx,
    });
  });

  const binBuffer = Buffer.concat(bufferChunks);
  const gltfJson = {
    asset: { version: '2.0', generator: "Antony's Kalyana Veedu Compact GLB Builder" },
    scene: 0,
    scenes: [{ nodes: nodes.map((_, i) => i) }],
    nodes,
    meshes: gltfMeshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuffer.length }],
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltfJson), 'utf8');
  const jsonPad = pad4(jsonBuf.length);
  if (jsonPad > 0) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  }

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binBuffer.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // glTF
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonChunkHeader = Buffer.alloc(8);
  jsonChunkHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonChunkHeader.writeUInt32LE(0x4e4f534a, 4); // JSON

  const binChunkHeader = Buffer.alloc(8);
  binChunkHeader.writeUInt32LE(binBuffer.length, 0);
  binChunkHeader.writeUInt32LE(0x004e4942, 4); // BIN

  const finalBuf = Buffer.concat([header, jsonChunkHeader, jsonBuf, binChunkHeader, binBuffer]);
  fs.writeFileSync(filePath, finalBuf);
  console.log(`Generated ${path.basename(filePath)} (${(finalBuf.length / 1024).toFixed(1)} KB)`);
}

// 1. South Indian Mandap Pillar (stepped plinth, carved shaft, lotus capital)
function buildMandapPillar() {
  const baseBox1 = new THREE.BoxGeometry(0.68, 0.16, 0.68);
  baseBox1.translate(0, 0.08, 0);
  const baseBox2 = new THREE.BoxGeometry(0.54, 0.14, 0.54);
  baseBox2.translate(0, 0.23, 0);

  const shaftPoints = [
    new THREE.Vector2(0.01, 0.3),
    new THREE.Vector2(0.24, 0.3),
    new THREE.Vector2(0.26, 0.42),
    new THREE.Vector2(0.18, 0.56),
    new THREE.Vector2(0.16, 1.45),
    new THREE.Vector2(0.21, 1.56),
    new THREE.Vector2(0.15, 1.66),
    new THREE.Vector2(0.14, 2.7),
    new THREE.Vector2(0.22, 2.86),
    new THREE.Vector2(0.29, 3.04),
    new THREE.Vector2(0.24, 3.16),
    new THREE.Vector2(0.01, 3.16),
  ];
  const shaft = new THREE.LatheGeometry(shaftPoints, 18);

  const capitalBox = new THREE.BoxGeometry(0.64, 0.16, 0.64);
  capitalBox.translate(0, 3.24, 0);

  const ring1 = new THREE.TorusGeometry(0.21, 0.032, 8, 20);
  ring1.rotateX(Math.PI / 2);
  ring1.translate(0, 0.9, 0);

  const ring2 = new THREE.TorusGeometry(0.2, 0.032, 8, 20);
  ring2.rotateX(Math.PI / 2);
  ring2.translate(0, 2.15, 0);

  const bodyGeom = mergeGeometries([baseBox1, baseBox2, shaft, capitalBox]);
  const accentGeom = mergeGeometries([ring1, ring2]);

  writeGLB(path.join(OUTPUT_DIR, 'mandap_pillar.glb'), [
    {
      name: 'PillarBody',
      geometry: bodyGeom,
      baseColor: [0.95, 0.91, 0.83, 1],
      metallic: 0.12,
      roughness: 0.48,
    },
    {
      name: 'PillarBrassRings',
      geometry: accentGeom,
      baseColor: [0.85, 0.7, 0.42, 1],
      metallic: 0.78,
      roughness: 0.25,
    },
  ]);
}

// 2. Traditional Brass Kuthuvilakku Oil Lamp
function buildKuthuvilakku() {
  const lampPoints = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.26, 0.0),
    new THREE.Vector2(0.24, 0.05),
    new THREE.Vector2(0.12, 0.12),
    new THREE.Vector2(0.06, 0.28),
    new THREE.Vector2(0.09, 0.36),
    new THREE.Vector2(0.05, 0.45),
    new THREE.Vector2(0.05, 0.72),
    new THREE.Vector2(0.085, 0.78),
    new THREE.Vector2(0.045, 0.86),
    new THREE.Vector2(0.21, 0.94),
    new THREE.Vector2(0.19, 0.99),
    new THREE.Vector2(0.05, 0.96),
    new THREE.Vector2(0.03, 1.15),
    new THREE.Vector2(0.06, 1.21),
    new THREE.Vector2(0.015, 1.32),
    new THREE.Vector2(0.0, 1.35),
  ];
  const stand = new THREE.LatheGeometry(lampPoints, 18);

  const flame = new THREE.ConeGeometry(0.045, 0.14, 10);
  flame.translate(0.15, 1.04, 0);
  const flame2 = new THREE.ConeGeometry(0.045, 0.14, 10);
  flame2.translate(-0.15, 1.04, 0);
  const flame3 = new THREE.ConeGeometry(0.045, 0.14, 10);
  flame3.translate(0, 1.04, 0.15);

  const flamesGeom = mergeGeometries([flame, flame2, flame3]);

  writeGLB(path.join(OUTPUT_DIR, 'kuthuvilakku.glb'), [
    {
      name: 'BrassLamp',
      geometry: stand,
      baseColor: [0.87, 0.69, 0.34, 1],
      metallic: 0.85,
      roughness: 0.24,
    },
    {
      name: 'LampFlames',
      geometry: flamesGeom,
      baseColor: [1.0, 0.82, 0.35, 1],
      metallic: 0.0,
      roughness: 0.3,
      emissive: [1.0, 0.58, 0.12],
    },
  ]);
}

// 3. Carved Bridal Mandap Sofa / Throne
function buildBridalThrone() {
  const seat = new THREE.BoxGeometry(1.75, 0.24, 0.78);
  seat.translate(0, 0.36, 0);

  const cushion = new THREE.BoxGeometry(1.56, 0.14, 0.68);
  cushion.translate(0, 0.54, 0.02);

  const armL = new THREE.BoxGeometry(0.16, 0.42, 0.74);
  armL.translate(-0.82, 0.58, 0);
  const armR = new THREE.BoxGeometry(0.16, 0.42, 0.74);
  armR.translate(0.82, 0.58, 0);

  const legFL = new THREE.CylinderGeometry(0.045, 0.03, 0.24, 10);
  legFL.translate(-0.78, 0.12, 0.3);
  const legFR = new THREE.CylinderGeometry(0.045, 0.03, 0.24, 10);
  legFR.translate(0.78, 0.12, 0.3);
  const legBL = new THREE.CylinderGeometry(0.045, 0.03, 0.24, 10);
  legBL.translate(-0.78, 0.12, -0.3);
  const legBR = new THREE.CylinderGeometry(0.045, 0.03, 0.24, 10);
  legBR.translate(0.78, 0.12, -0.3);

  const backMain = new THREE.BoxGeometry(1.66, 0.82, 0.14);
  backMain.translate(0, 0.94, -0.31);

  const crown = new THREE.CylinderGeometry(0.46, 0.62, 0.24, 16, 1, false, -Math.PI / 2, Math.PI);
  crown.rotateX(-Math.PI / 2);
  crown.scale(1.2, 0.65, 0.24);
  crown.translate(0, 1.32, -0.31);

  const frameGeom = mergeGeometries([seat, armL, armR, legFL, legFR, legBL, legBR, crown]);
  const upholsteryGeom = mergeGeometries([cushion, backMain]);

  writeGLB(path.join(OUTPUT_DIR, 'bridal_throne.glb'), [
    {
      name: 'ThroneGoldFrame',
      geometry: frameGeom,
      baseColor: [0.85, 0.7, 0.42, 1],
      metallic: 0.75,
      roughness: 0.28,
    },
    {
      name: 'ThroneSilkCushion',
      geometry: upholsteryGeom,
      baseColor: [0.96, 0.92, 0.84, 1],
      metallic: 0.05,
      roughness: 0.72,
    },
  ]);
}

// 4. Brass Kalash / Purnakumbham Urn with Coconut
function buildKalashUrn() {
  const potPoints = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.12, 0.0),
    new THREE.Vector2(0.1, 0.05),
    new THREE.Vector2(0.22, 0.18),
    new THREE.Vector2(0.24, 0.28),
    new THREE.Vector2(0.14, 0.4),
    new THREE.Vector2(0.11, 0.46),
    new THREE.Vector2(0.16, 0.52),
    new THREE.Vector2(0.13, 0.52),
    new THREE.Vector2(0.09, 0.46),
  ];
  const pot = new THREE.LatheGeometry(potPoints, 16);

  const coconut = new THREE.SphereGeometry(0.11, 12, 10);
  coconut.scale(1, 1.15, 1);
  coconut.translate(0, 0.58, 0);

  writeGLB(path.join(OUTPUT_DIR, 'kalash_urn.glb'), [
    {
      name: 'KalashBrassPot',
      geometry: pot,
      baseColor: [0.86, 0.67, 0.31, 1],
      metallic: 0.84,
      roughness: 0.24,
    },
    {
      name: 'KalashCoconut',
      geometry: coconut,
      baseColor: [0.42, 0.25, 0.13, 1],
      metallic: 0.02,
      roughness: 0.85,
    },
  ]);
}

buildMandapPillar();
buildKuthuvilakku();
buildBridalThrone();
buildKalashUrn();
