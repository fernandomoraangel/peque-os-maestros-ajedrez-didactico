import * as THREE from 'three';
import { PieceColor, PieceSetId, PieceStyleMode, PieceType } from '../types/chess';

export interface PieceMaterials {
  primary: THREE.MeshStandardMaterial;
  secondary: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  darkDetail: THREE.MeshStandardMaterial;
  foliage?: THREE.MeshStandardMaterial;
}

let cachedMicroBumpTex: THREE.CanvasTexture | null = null;
function getMicroBumpTexture(): THREE.CanvasTexture {
  if (cachedMicroBumpTex) return cachedMicroBumpTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, y, 2 + Math.random() * 4, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  cachedMicroBumpTex = tex;
  return tex;
}

function upgradeToRealisticMaterials(
  mats: PieceMaterials,
  setId: PieceSetId
): PieceMaterials {
  const bump = getMicroBumpTexture();
  const isGlossy = setId === 'cars' || setId === 'monster' || setId === 'mario' || setId === 'modern';
  const makePhysical = (m: THREE.MeshStandardMaterial, extraClearcoat = 0.55) => {
    const p = new THREE.MeshPhysicalMaterial({
      color: m.color.clone(),
      roughness: Math.max(0.14, m.roughness * 0.78),
      metalness: Math.min(0.88, m.metalness + (setId === 'cars' || setId === 'monster' || setId === 'modern' ? 0.16 : 0.04)),
      clearcoat: isGlossy ? extraClearcoat : 0.35,
      clearcoatRoughness: isGlossy ? 0.15 : 0.32,
      bumpMap: bump,
      bumpScale: setId === 'cars' || setId === 'monster' ? 0.004 : 0.015,
    });
    m.dispose();
    return p;
  };
  return {
    primary: makePhysical(mats.primary, 0.72),
    secondary: makePhysical(mats.secondary, 0.45),
    accent: makePhysical(mats.accent, 0.8),
    darkDetail: makePhysical(mats.darkDetail, 0.3),
    foliage: mats.foliage ? makePhysical(mats.foliage, 0.5) : undefined,
  };
}

export function createPieceMaterialPalette(
  setId: PieceSetId,
  color: PieceColor,
  pieceStyle: PieceStyleMode = 'illustrated'
): PieceMaterials {
  const isWhite = color === 'w';
  const baseMats = createBaseMaterialPalette(setId, isWhite);
  return pieceStyle === 'realistic' ? upgradeToRealisticMaterials(baseMats, setId) : baseMats;
}

function createBaseMaterialPalette(
  setId: PieceSetId,
  isWhite: boolean
): PieceMaterials {

  if (setId === 'animals') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfff8eb : 0x5c3d28,
        roughness: 0.48,
        metalness: 0.04,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf2d7b3 : 0x3a2518,
        roughness: 0.65,
        metalness: 0.02,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf59e0b : 0xfbbf24,
        roughness: 0.28,
        metalness: 0.45,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1e1b18 : 0xfff7ed,
        roughness: 0.3,
        metalness: 0.1,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x6ee7b7 : 0x15803d,
        roughness: 0.55,
        metalness: 0.02,
      }),
    };
  }

  if (setId === 'forest') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf3f9f2 : 0x1f3a2e,
        roughness: 0.5,
        metalness: 0.04,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xd9c29c : 0x453123,
        roughness: 0.72,
        metalness: 0.02,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        roughness: 0.25,
        metalness: 0.65,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1b2b22 : 0xecfdf5,
        roughness: 0.35,
        metalness: 0.05,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x34d399 : 0x059669,
        roughness: 0.52,
        metalness: 0.03,
      }),
    };
  }

  if (setId === 'mario') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfffdf5 : 0x2a2a40,
        roughness: 0.42,
        metalness: 0.05,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x2563eb : 0x4c1d95,
        roughness: 0.48,
        metalness: 0.06,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xef4444 : 0x9333ea,
        roughness: 0.28,
        metalness: 0.18,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1e293b : 0xf8fafc,
        roughness: 0.35,
        metalness: 0.1,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x22c55e : 0x0d9488,
        roughness: 0.4,
        metalness: 0.05,
      }),
    };
  }

  if (setId === 'cars') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xef4444 : 0x1e293b,
        roughness: 0.2,
        metalness: 0.55,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf8fafc : 0x334155,
        roughness: 0.45,
        metalness: 0.15,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfacc15 : 0x38bdf8,
        roughness: 0.25,
        metalness: 0.65,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.75,
        metalness: 0.05,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x38bdf8 : 0x6366f1,
        roughness: 0.18,
        metalness: 0.4,
      }),
    };
  }

  if (setId === 'monster') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf97316 : 0x334155,
        roughness: 0.25,
        metalness: 0.45,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf1f5f9 : 0x64748b,
        roughness: 0.35,
        metalness: 0.6,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfacc15 : 0xa855f7,
        roughness: 0.25,
        metalness: 0.65,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: 0x111827,
        roughness: 0.9,
        metalness: 0.02,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x7dd3fc : 0x6366f1,
        roughness: 0.15,
        metalness: 0.35,
      }),
    };
  }

  if (setId === 'pawpatrol') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfef3c7 : 0x334155,
        roughness: 0.5,
        metalness: 0.04,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfffbeb : 0x1e293b,
        roughness: 0.58,
        metalness: 0.03,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xef4444 : 0x3b82f6,
        roughness: 0.32,
        metalness: 0.22,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1e293b : 0xf8fafc,
        roughness: 0.35,
        metalness: 0.08,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        roughness: 0.25,
        metalness: 0.65,
      }),
    };
  }

  if (setId === 'grinch') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x84cc16 : 0x3f6212,
        roughness: 0.55,
        metalness: 0.03,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xf8fafc : 0x1e293b,
        roughness: 0.6,
        metalness: 0.02,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xef4444 : 0x991b1b,
        roughness: 0.38,
        metalness: 0.12,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1e293b : 0xfef08a,
        roughness: 0.35,
        metalness: 0.1,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        roughness: 0.25,
        metalness: 0.65,
      }),
    };
  }

  if (setId === 'navidad') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xdc2626 : 0x7f1d1d,
        roughness: 0.42,
        metalness: 0.08,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xfffdf8 : 0xe2e8f0,
        roughness: 0.52,
        metalness: 0.04,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xd97706 : 0x92400e,
        roughness: 0.48,
        metalness: 0.1,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.35,
        metalness: 0.12,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x16a34a : 0x14532d,
        roughness: 0.48,
        metalness: 0.05,
      }),
    };
  }

  if (setId === 'modern') {
    return {
      primary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xffffff : 0x1e293b,
        roughness: 0.32,
        metalness: 0.08,
      }),
      secondary: new THREE.MeshStandardMaterial({
        color: isWhite ? 0xe2e8f0 : 0x0f172a,
        roughness: 0.45,
        metalness: 0.12,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x2563eb : 0xf59e0b,
        roughness: 0.22,
        metalness: 0.6,
      }),
      darkDetail: new THREE.MeshStandardMaterial({
        color: isWhite ? 0x1e293b : 0xf8fafc,
        roughness: 0.3,
        metalness: 0.15,
      }),
    };
  }

  // Staunton Classic (polished boxwood vs ebonized walnut)
  return {
    primary: new THREE.MeshStandardMaterial({
      color: isWhite ? 0xf5e9d3 : 0x2d221c,
      roughness: 0.34,
      metalness: 0.04,
    }),
    secondary: new THREE.MeshStandardMaterial({
      color: isWhite ? 0xdfc9a6 : 0x1c1410,
      roughness: 0.55,
      metalness: 0.02,
    }),
    accent: new THREE.MeshStandardMaterial({
      color: isWhite ? 0xd4a373 : 0xb4844c,
      roughness: 0.28,
      metalness: 0.35,
    }),
    darkDetail: new THREE.MeshStandardMaterial({
      color: isWhite ? 0x3b2a20 : 0xf3e5ce,
      roughness: 0.4,
      metalness: 0.05,
    }),
  };
}

function buildLatheProfile(points: Array<[number, number]>, segments = 20): THREE.LatheGeometry {
  const vecs = points.map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(vecs, segments);
  geo.computeVertexNormals();
  return geo;
}

function addWalkingFeet(
  root: THREE.Group,
  mat: THREE.MeshStandardMaterial,
  radius = 0.075
): { leftFoot: THREE.Mesh; rightFoot: THREE.Mesh } {
  const footGeo = new THREE.SphereGeometry(radius, 12, 10);
  footGeo.scale(1.1, 0.65, 1.45);
  const leftFoot = new THREE.Mesh(footGeo, mat);
  leftFoot.position.set(-0.13, radius * 0.62, 0.06);
  leftFoot.castShadow = true;

  const rightFoot = new THREE.Mesh(footGeo, mat);
  rightFoot.position.set(0.13, radius * 0.62, 0.06);
  rightFoot.castShadow = true;

  root.add(leftFoot, rightFoot);
  return { leftFoot, rightFoot };
}

function createStauntonOrModernPiece(
  type: PieceType,
  mats: PieceMaterials,
  isModern: boolean
): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.secondary, 0.058);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  // Base pedestal
  const base = new THREE.Mesh(
    buildLatheProfile([
      [0, 0.03],
      [0.33, 0.03],
      [0.34, 0.08],
      [0.29, 0.13],
      [0.24, 0.16],
      [0, 0.16],
    ]),
    mats.secondary
  );
  base.castShadow = true;
  base.receiveShadow = true;
  bodyGroup.add(base);

  // Felt collar ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.025, 10, 24),
    mats.accent
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.17;
  bodyGroup.add(ring);

  if (type === 'p') {
    const stem = new THREE.Mesh(
      buildLatheProfile([
        [0, 0.16],
        [0.21, 0.16],
        [0.14, 0.34],
        [0.1, 0.52],
        [0.16, 0.56],
        [0.09, 0.6],
        [0, 0.6],
      ]),
      mats.primary
    );
    stem.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 18, 14), mats.primary);
    head.position.y = 0.72;
    head.castShadow = true;
    bodyGroup.add(stem, head);
    if (isModern) {
      const cap = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 20), mats.accent);
      cap.rotation.x = Math.PI / 2;
      cap.position.y = 0.72;
      bodyGroup.add(cap);
    }
  } else if (type === 'r') {
    const tower = new THREE.Mesh(
      buildLatheProfile([
        [0, 0.16],
        [0.24, 0.16],
        [0.19, 0.45],
        [0.17, 0.68],
        [0.23, 0.74],
        [0.23, 0.85],
        [0, 0.85],
      ]),
      mats.primary
    );
    tower.castShadow = true;
    bodyGroup.add(tower);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 18), mats.accent);
    band.position.y = 0.7;
    bodyGroup.add(band);

    // 6 battlements
    const battGeo = new THREE.BoxGeometry(0.08, 0.1, 0.08);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const b = new THREE.Mesh(battGeo, mats.primary);
      b.position.set(Math.cos(angle) * 0.18, 0.89, Math.sin(angle) * 0.18);
      b.rotation.y = -angle;
      b.castShadow = true;
      bodyGroup.add(b);
    }
  } else if (type === 'n') {
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.18, 18), mats.primary);
    plinth.position.y = 0.25;
    plinth.castShadow = true;

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.26), mats.primary);
    neck.position.set(0, 0.5, -0.02);
    neck.rotation.x = 0.28;
    neck.castShadow = true;

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.34), mats.primary);
    head.position.set(0, 0.73, 0.08);
    head.rotation.x = 0.42;
    head.castShadow = true;

    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.12), mats.accent);
    mane.position.set(0, 0.56, -0.14);
    mane.rotation.x = 0.22;

    const earGeo = new THREE.ConeGeometry(0.04, 0.11, 8);
    const earL = new THREE.Mesh(earGeo, mats.primary);
    earL.position.set(-0.06, 0.87, -0.02);
    const earR = new THREE.Mesh(earGeo, mats.primary);
    earR.position.set(0.06, 0.87, -0.02);

    bodyGroup.add(plinth, neck, head, mane, earL, earR);
  } else if (type === 'b') {
    const stem = new THREE.Mesh(
      buildLatheProfile([
        [0, 0.16],
        [0.23, 0.16],
        [0.14, 0.45],
        [0.11, 0.62],
        [0.17, 0.66],
        [0, 0.66],
      ]),
      mats.primary
    );
    stem.castShadow = true;

    const miter = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), mats.primary);
    miter.scale.set(0.95, 1.45, 0.95);
    miter.position.y = 0.85;
    miter.castShadow = true;

    const sash = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 18), mats.accent);
    sash.position.set(0, 0.86, 0);
    sash.rotation.set(0.6, 0, 0.5);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), mats.accent);
    finial.position.y = 1.09;

    bodyGroup.add(stem, miter, sash, finial);
  } else if (type === 'q') {
    const stem = new THREE.Mesh(
      buildLatheProfile([
        [0, 0.16],
        [0.26, 0.16],
        [0.16, 0.5],
        [0.13, 0.78],
        [0.22, 0.92],
        [0, 0.92],
      ]),
      mats.primary
    );
    stem.castShadow = true;

    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.028, 10, 24), mats.accent);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = 0.93;

    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), mats.primary);
    dome.position.y = 0.95;

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), mats.accent);
    orb.position.y = 1.13;

    bodyGroup.add(stem, crownRing, dome, orb);
    const pointGeo = new THREE.ConeGeometry(0.035, 0.11, 8);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(pointGeo, mats.accent);
      p.position.set(Math.cos(angle) * 0.18, 1.0, Math.sin(angle) * 0.18);
      bodyGroup.add(p);
    }
  } else if (type === 'k') {
    const stem = new THREE.Mesh(
      buildLatheProfile([
        [0, 0.16],
        [0.27, 0.16],
        [0.17, 0.52],
        [0.14, 0.84],
        [0.23, 0.98],
        [0, 0.98],
      ]),
      mats.primary
    );
    stem.castShadow = true;

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 10, 24), mats.accent);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.98;

    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.06), mats.accent);
    crossV.position.y = 1.14;
    crossV.castShadow = true;
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.06), mats.accent);
    crossH.position.y = 1.17;
    crossH.castShadow = true;

    bodyGroup.add(stem, collar, crossV, crossH);
  }

  return root;
}

function createAnimalPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.accent, 0.072);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  // Low pedestal
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.32, 0.08, 22), mats.secondary);
  disc.position.y = 0.07;
  disc.castShadow = true;
  disc.receiveShadow = true;
  bodyGroup.add(disc);

  const addEyes = (y: number, z: number, spacing = 0.085) => {
    const eyeGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spacing, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spacing, y, z);
    bodyGroup.add(eL, eR);
  };

  if (type === 'p') {
    // Pollito Explorador
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), mats.primary);
    body.scale.set(1, 1.08, 1);
    body.position.y = 0.32;
    body.castShadow = true;

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 8, 18), mats.accent);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.25;

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.11, 8), mats.accent);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.34, 0.24);

    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 8), mats.accent);
    tuft.position.set(0, 0.56, 0);

    bodyGroup.add(body, scarf, beak, tuft);
    addEyes(0.39, 0.19, 0.08);
  } else if (type === 'r') {
    // Tortuga Castillo
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.foliage || mats.secondary
    );
    shell.position.y = 0.14;
    shell.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), mats.primary);
    head.position.set(0, 0.24, 0.26);
    head.castShadow = true;

    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.28, 14), mats.primary);
    turret.position.y = 0.46;
    turret.castShadow = true;

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 14), mats.accent);
    rim.position.y = 0.62;

    bodyGroup.add(shell, head, turret, rim);
    addEyes(0.27, 0.34, 0.045);
  } else if (type === 'n') {
    // Ponny Saltarín
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.32, 16), mats.primary);
    torso.position.y = 0.28;
    torso.castShadow = true;

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.3), mats.primary);
    head.position.set(0, 0.55, 0.06);
    head.rotation.x = 0.25;
    head.castShadow = true;

    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.12), mats.accent);
    mane.position.set(0, 0.48, -0.11);

    const earGeo = new THREE.ConeGeometry(0.04, 0.1, 8);
    const eL = new THREE.Mesh(earGeo, mats.primary);
    eL.position.set(-0.07, 0.69, -0.02);
    const eR = new THREE.Mesh(earGeo, mats.primary);
    eR.position.set(0.07, 0.69, -0.02);

    bodyGroup.add(torso, head, mane, eL, eR);
    addEyes(0.58, 0.18, 0.075);
  } else if (type === 'b') {
    // Búho Sabio
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), mats.primary);
    body.scale.set(1, 1.32, 0.95);
    body.position.y = 0.39;
    body.castShadow = true;

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 8), mats.accent);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.44, 0.22);

    const capBoard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.32), mats.accent);
    capBoard.position.y = 0.7;
    capBoard.rotation.y = Math.PI / 4;
    capBoard.castShadow = true;

    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.08, 12), mats.secondary);
    capBase.position.y = 0.65;

    bodyGroup.add(body, beak, capBoard, capBase);
    addEyes(0.49, 0.19, 0.08);
  } else if (type === 'q') {
    // Leona Reina
    const gown = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.56, 18), mats.secondary);
    gown.position.y = 0.38;
    gown.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 14), mats.primary);
    head.position.y = 0.68;
    head.castShadow = true;

    const earGeo = new THREE.SphereGeometry(0.06, 10, 8);
    const eL = new THREE.Mesh(earGeo, mats.primary);
    eL.position.set(-0.14, 0.83, 0);
    const eR = new THREE.Mesh(earGeo, mats.primary);
    eR.position.set(0.14, 0.83, 0);

    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 16), mats.accent);
    crown.rotation.x = Math.PI / 2;
    crown.position.y = 0.87;

    const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.accent);
    jewel.position.y = 0.93;

    bodyGroup.add(gown, head, eL, eR, crown, jewel);
    addEyes(0.7, 0.17, 0.07);
  } else if (type === 'k') {
    // León Noble
    const gown = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.6, 18), mats.secondary);
    gown.position.y = 0.4;
    gown.castShadow = true;

    const mane = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), mats.accent);
    mane.scale.set(1.05, 1.05, 0.72);
    mane.position.set(0, 0.72, -0.03);
    mane.castShadow = true;

    const face = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    face.position.set(0, 0.72, 0.05);

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.14, 12), mats.accent);
    crown.position.y = 0.98;
    crown.castShadow = true;

    bodyGroup.add(gown, mane, face, crown);
    addEyes(0.74, 0.21, 0.07);
  }

  return root;
}

function createForestPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.secondary, 0.068);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 18), mats.secondary);
  base.position.y = 0.07;
  base.castShadow = true;
  root.add(base);

  const addEyes = (y: number, z: number, spacing = 0.075) => {
    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spacing, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spacing, y, z);
    bodyGroup.add(eL, eR);
  };

  const leafMat = mats.foliage || mats.accent;

  if (type === 'p') {
    // Duende Bellota
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 12), mats.primary);
    body.position.y = 0.3;
    body.castShadow = true;

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.21, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.secondary
    );
    cap.position.y = 0.36;
    cap.castShadow = true;

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), leafMat);
    stem.position.y = 0.6;
    bodyGroup.add(body, cap, stem);
    addEyes(0.3, 0.17, 0.07);
  } else if (type === 'r') {
    // Torre Roble
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.48, 14), mats.secondary);
    trunk.position.y = 0.34;
    trunk.castShadow = true;

    const canopy1 = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), leafMat);
    canopy1.position.set(0, 0.68, 0);
    canopy1.castShadow = true;
    const canopy2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), leafMat);
    canopy2.position.set(-0.14, 0.58, 0);
    const canopy3 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), leafMat);
    canopy3.position.set(0.14, 0.58, 0);

    const door = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.05), mats.accent);
    door.position.set(0, 0.22, 0.19);
    bodyGroup.add(trunk, canopy1, canopy2, canopy3, door);
  } else if (type === 'n') {
    // Unicornio Veloz
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.36, 14), mats.primary);
    neck.position.y = 0.3;
    neck.castShadow = true;

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.3), mats.primary);
    head.position.set(0, 0.56, 0.06);
    head.rotation.x = 0.22;
    head.castShadow = true;

    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.24, 10), mats.accent);
    horn.position.set(0, 0.75, 0.12);
    horn.rotation.x = 0.3;
    horn.castShadow = true;

    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.11), leafMat);
    mane.position.set(0, 0.48, -0.1);

    bodyGroup.add(neck, head, horn, mane);
    addEyes(0.58, 0.18, 0.07);
  } else if (type === 'b') {
    // Zorro Mago
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.52, 16), mats.primary);
    robe.position.y = 0.35;
    robe.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), mats.accent);
    head.position.y = 0.62;
    head.castShadow = true;

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.3, 14), leafMat);
    hat.position.y = 0.86;
    hat.castShadow = true;

    bodyGroup.add(robe, head, hat);
    addEyes(0.62, 0.14, 0.06);
  } else if (type === 'q') {
    // Hada Reina
    const dress = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.58, 16), mats.primary);
    dress.position.y = 0.38;
    dress.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), mats.primary);
    head.position.y = 0.72;
    head.castShadow = true;

    const wingGeo = new THREE.BoxGeometry(0.28, 0.2, 0.03);
    const wL = new THREE.Mesh(wingGeo, leafMat);
    wL.position.set(-0.2, 0.52, -0.1);
    wL.rotation.z = 0.35;
    const wR = new THREE.Mesh(wingGeo, leafMat);
    wR.position.set(0.2, 0.52, -0.1);
    wR.rotation.z = -0.35;

    const tiara = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 8), mats.accent);
    tiara.position.y = 0.92;

    bodyGroup.add(dress, head, wL, wR, tiara);
    addEyes(0.73, 0.14, 0.06);
  } else if (type === 'k') {
    // Ciervo Rey
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.58, 16), mats.secondary);
    robe.position.y = 0.38;
    robe.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    head.position.y = 0.72;
    head.castShadow = true;

    const antlerGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.28, 8);
    const aL = new THREE.Mesh(antlerGeo, mats.accent);
    aL.position.set(-0.15, 0.94, 0);
    aL.rotation.z = 0.45;
    const aR = new THREE.Mesh(antlerGeo, mats.accent);
    aR.position.set(0.15, 0.94, 0);
    aR.rotation.z = -0.45;

    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 8), mats.accent);
    crown.position.y = 0.94;

    bodyGroup.add(robe, head, aL, aR, crown);
    addEyes(0.73, 0.16, 0.065);
  }

  return root;
}

function createMarioPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.secondary, 0.072);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 18), mats.primary);
  base.position.y = 0.07;
  base.castShadow = true;
  root.add(base);

  const addEyes = (y: number, z: number, spacing = 0.075) => {
    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spacing, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spacing, y, z);
    bodyGroup.add(eL, eR);
  };

  const greenMat = mats.foliage || mats.secondary;

  if (type === 'p') {
    // Champiñón Toad
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.24, 14), mats.primary);
    stem.position.y = 0.23;
    stem.castShadow = true;

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      mats.accent
    );
    cap.position.y = 0.32;
    cap.castShadow = true;

    const spotGeo = new THREE.SphereGeometry(0.07, 10, 8);
    const s1 = new THREE.Mesh(spotGeo, mats.primary);
    s1.position.set(0, 0.54, 0.05);
    const s2 = new THREE.Mesh(spotGeo, mats.primary);
    s2.position.set(-0.17, 0.42, 0.12);
    const s3 = new THREE.Mesh(spotGeo, mats.primary);
    s3.position.set(0.17, 0.42, 0.12);

    bodyGroup.add(stem, cap, s1, s2, s3);
    addEyes(0.25, 0.15, 0.055);
  } else if (type === 'r') {
    // Tubería + Bloque ?
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.34, 16), greenMat);
    pipe.position.y = 0.28;
    pipe.castShadow = true;

    const pipeLip = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 16), greenMat);
    pipeLip.position.y = 0.46;
    pipeLip.castShadow = true;

    const qBlock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), mats.accent);
    qBlock.position.y = 0.68;
    qBlock.castShadow = true;

    bodyGroup.add(pipe, pipeLip, qBlock);
  } else if (type === 'n') {
    // Dino Yoshi
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.32, 14), greenMat);
    torso.position.y = 0.27;
    torso.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), greenMat);
    head.position.set(0, 0.52, 0.04);
    head.castShadow = true;

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), greenMat);
    snout.position.set(0, 0.49, 0.18);
    snout.castShadow = true;

    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.1), mats.accent);
    crest.position.set(0, 0.56, -0.11);

    bodyGroup.add(torso, head, snout, crest);
    addEyes(0.58, 0.17, 0.065);
  } else if (type === 'b') {
    // Mago Estrella
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 16), mats.secondary);
    robe.position.y = 0.36;
    robe.castShadow = true;

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 16), mats.accent);
    brim.position.y = 0.6;

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 14), mats.accent);
    hat.position.y = 0.78;
    hat.castShadow = true;

    const starOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.075), mats.primary);
    starOrb.position.set(0, 0.99, 0);

    bodyGroup.add(robe, brim, hat, starOrb);
  } else if (type === 'q') {
    // Princesa del Reino
    const gown = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.58, 18), mats.accent);
    gown.position.y = 0.39;
    gown.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mats.primary);
    head.position.y = 0.72;
    head.castShadow = true;

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.12, 10), greenMat);
    crown.position.y = 0.91;

    bodyGroup.add(gown, head, crown);
    addEyes(0.73, 0.14, 0.06);
  } else if (type === 'k') {
    // Súper Héroe M
    const overalls = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.38, 16), mats.secondary);
    overalls.position.y = 0.3;
    overalls.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    head.position.y = 0.62;
    head.castShadow = true;

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.accent
    );
    cap.position.y = 0.66;
    cap.castShadow = true;

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.14), mats.accent);
    visor.position.set(0, 0.67, 0.16);

    const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.06), mats.darkDetail);
    mustache.position.set(0, 0.57, 0.17);

    bodyGroup.add(overalls, head, cap, visor, mustache);
    addEyes(0.63, 0.16, 0.065);
  }

  return root;
}

function createCarsPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Wheels act as animated walking feet!
  const wheelGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const leftFoot = new THREE.Mesh(wheelGeo, mats.darkDetail);
  leftFoot.position.set(-0.22, 0.09, 0.14);
  leftFoot.castShadow = true;
  const rightFoot = new THREE.Mesh(wheelGeo, mats.darkDetail);
  rightFoot.position.set(0.22, 0.09, 0.14);
  rightFoot.castShadow = true;
  root.add(leftFoot, rightFoot);

  const rearL = new THREE.Mesh(wheelGeo, mats.darkDetail);
  rearL.position.set(-0.22, 0.09, -0.16);
  const rearR = new THREE.Mesh(wheelGeo, mats.darkDetail);
  rearR.position.set(0.22, 0.09, -0.16);
  bodyGroup.add(rearL, rearR);

  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.footBaseY = 0.09;
  root.userData.footBaseZ = 0.14;
  root.userData.bodyGroup = bodyGroup;

  const glassMat = mats.foliage || mats.secondary;

  const addWindshieldEyes = (y: number, z: number) => {
    const eyeGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-0.075, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(0.075, y, z);
    bodyGroup.add(eL, eR);
  };

  if (type === 'p') {
    // Mini Kart Pit
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.46), mats.primary);
    chassis.position.y = 0.2;
    chassis.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.24), glassMat);
    cabin.position.set(0, 0.35, -0.02);
    bodyGroup.add(chassis, cabin);
    addWindshieldEyes(0.36, 0.1);
  } else if (type === 'r') {
    // Grúa Mate
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.5), mats.accent);
    chassis.position.y = 0.21;
    chassis.castShadow = true;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.24), mats.accent);
    cab.position.set(0, 0.39, 0.08);
    const boom = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.08), mats.secondary);
    boom.position.set(0, 0.48, -0.18);
    boom.rotation.x = -0.5;
    bodyGroup.add(chassis, cab, boom);
    addWindshieldEyes(0.41, 0.21);
  } else if (type === 'n') {
    // Camioneta Rally
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.22, 0.52), mats.primary);
    chassis.position.y = 0.25;
    chassis.castShadow = true;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.26), glassMat);
    cab.position.set(0, 0.43, 0.02);
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.1), mats.accent);
    spoiler.position.set(0, 0.46, -0.22);
    bodyGroup.add(chassis, cab, spoiler);
    addWindshieldEyes(0.43, 0.16);
  } else if (type === 'b') {
    // Coupé Clásico
    const chassis = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.52, 16), mats.foliage || mats.primary);
    chassis.rotation.x = Math.PI / 2;
    chassis.scale.set(1, 1, 0.68);
    chassis.position.y = 0.22;
    chassis.castShadow = true;
    const roof = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10), mats.secondary);
    roof.position.set(0, 0.34, -0.02);
    bodyGroup.add(chassis, roof);
    addWindshieldEyes(0.38, 0.15);
  } else if (type === 'q') {
    // Súper GT Campeona
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.58), mats.accent);
    chassis.position.y = 0.2;
    chassis.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10), glassMat);
    cabin.scale.set(1, 0.85, 1.2);
    cabin.position.set(0, 0.34, 0.02);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.12), mats.primary);
    wing.position.set(0, 0.42, -0.24);
    bodyGroup.add(chassis, cabin, wing);
    addWindshieldEyes(0.37, 0.22);
  } else if (type === 'k') {
    // Bólido #95
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.6), mats.primary);
    chassis.position.y = 0.21;
    chassis.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.26), glassMat);
    cabin.position.set(0, 0.37, 0.02);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.12), mats.accent);
    wing.position.set(0, 0.44, -0.24);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.18, 8), mats.accent);
    crown.position.set(0, 0.54, 0.02);
    bodyGroup.add(chassis, cabin, wing, crown);
    addWindshieldEyes(0.38, 0.16);
  }

  return root;
}

function createMonsterPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Pawns are a smaller "mini monster"; everything scales with s
  const s = type === 'p' ? 0.82 : 1;
  const wheelR = 0.15 * s;
  const wheelX = 0.25 * s;
  const wheelZ = 0.18 * s;

  // Giant tires (front pair animate as walking feet)
  const wheelGeo = new THREE.CylinderGeometry(wheelR, wheelR, 0.11 * s, 18);
  wheelGeo.rotateZ(Math.PI / 2);
  const treadGeo = new THREE.TorusGeometry(wheelR * 0.98, 0.022 * s, 6, 18);
  treadGeo.rotateY(Math.PI / 2);
  const makeWheel = () => {
    const w = new THREE.Mesh(wheelGeo, mats.darkDetail);
    w.castShadow = true;
    w.add(new THREE.Mesh(treadGeo, mats.darkDetail));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.42, wheelR * 0.42, 0.115 * s, 12), mats.secondary);
    hub.rotation.z = Math.PI / 2;
    w.add(hub);
    return w;
  };
  const leftFoot = makeWheel();
  leftFoot.position.set(-wheelX, wheelR, wheelZ);
  const rightFoot = makeWheel();
  rightFoot.position.set(wheelX, wheelR, wheelZ);
  root.add(leftFoot, rightFoot);
  const rearL = makeWheel();
  rearL.position.set(-wheelX, wheelR, -wheelZ);
  const rearR = makeWheel();
  rearR.position.set(wheelX, wheelR, -wheelZ);
  bodyGroup.add(rearL, rearR);

  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.footBaseY = wheelR;
  root.userData.footBaseZ = wheelZ;
  root.userData.bodyGroup = bodyGroup;

  const glassMat = mats.foliage || mats.secondary;

  // Raised body on suspension
  const bodyY = wheelR + 0.17 * s;
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44 * s, 0.15 * s, 0.56 * s), mats.primary);
  chassis.position.y = bodyY;
  chassis.castShadow = true;
  const axleGeo = new THREE.CylinderGeometry(0.025 * s, 0.025 * s, 0.17 * s, 8);
  for (const z of [wheelZ, -wheelZ]) {
    for (const x of [-wheelX * 0.6, wheelX * 0.6]) {
      const strut = new THREE.Mesh(axleGeo, mats.secondary);
      strut.position.set(x, wheelR + 0.07 * s, z);
      bodyGroup.add(strut);
    }
  }
  const cabY = bodyY + 0.15 * s;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.34 * s, 0.15 * s, 0.26 * s), glassMat);
  cab.position.set(0, cabY, 0.01);
  cab.castShadow = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(0.36 * s, 0.03 * s, 0.28 * s), mats.primary);
  roof.position.set(0, cabY + 0.09 * s, 0.01);
  bodyGroup.add(chassis, cab, roof);

  // Windshield eyes
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const eyeGeo = new THREE.SphereGeometry(0.042 * s, 12, 10);
  const pupilGeo = new THREE.SphereGeometry(0.022 * s, 10, 8);
  for (const x of [-0.075 * s, 0.075 * s]) {
    const e = new THREE.Mesh(eyeGeo, eyeWhite);
    e.position.set(x, cabY + 0.01, 0.14 * s + 0.01);
    e.scale.z = 0.5;
    const p = new THREE.Mesh(pupilGeo, mats.darkDetail);
    p.position.set(x, cabY + 0.005, 0.16 * s + 0.01);
    bodyGroup.add(e, p);
  }

  // Grin grille on the front bumper
  const grin = new THREE.Mesh(new THREE.TorusGeometry(0.09 * s, 0.018 * s, 6, 14, Math.PI), eyeWhite);
  grin.rotation.z = Math.PI;
  grin.position.set(0, bodyY + 0.02 * s, 0.285 * s);
  bodyGroup.add(grin);

  const topY = cabY + 0.105 * s;

  if (type === 'r') {
    // Battlement roll cage
    const merlonGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    for (const [x, z] of [[-0.13, -0.09], [0.13, -0.09], [-0.13, 0.11], [0.13, 0.11]]) {
      const m = new THREE.Mesh(merlonGeo, mats.secondary);
      m.position.set(x, topY + 0.04, z);
      m.castShadow = true;
      bodyGroup.add(m);
    }
  } else if (type === 'n') {
    // Jump-ready: rear spoiler + twin exhaust stacks
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.1), mats.accent);
    spoiler.position.set(0, topY + 0.05, -0.24);
    const stackGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.2, 8);
    const st1 = new THREE.Mesh(stackGeo, mats.secondary);
    st1.position.set(-0.14, topY + 0.02, -0.16);
    const st2 = new THREE.Mesh(stackGeo, mats.secondary);
    st2.position.set(0.14, topY + 0.02, -0.16);
    bodyGroup.add(spoiler, st1, st2);
  } else if (type === 'b') {
    // Antenna with a ball tip (bishop finial)
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), mats.secondary);
    antenna.position.set(0, topY + 0.11, -0.02);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), mats.accent);
    ball.position.set(0, topY + 0.24, -0.02);
    bodyGroup.add(antenna, ball);
  } else if (type === 'q') {
    // Tiara of spikes
    const spikeGeo = new THREE.ConeGeometry(0.035, 0.12, 8);
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(spikeGeo, mats.accent);
      sp.position.set(-0.12 + i * 0.06, topY + 0.06 + (i === 2 ? 0.03 : 0), 0.02);
      bodyGroup.add(sp);
    }
  } else if (type === 'k') {
    // Crown + cross
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 14), mats.accent);
    band.position.set(0, topY + 0.035, 0.01);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.04), mats.accent);
    crossV.position.set(0, topY + 0.15, 0.01);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.04), mats.accent);
    crossH.position.set(0, topY + 0.17, 0.01);
    bodyGroup.add(band, crossV, crossH);
  } else {
    // Pawn: little roof beacon
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.accent);
    beacon.position.set(0, topY + 0.03, 0.01);
    bodyGroup.add(beacon);
  }

  return root;
}

function createPawPatrolPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.accent, 0.072);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 18), mats.secondary);
  base.position.y = 0.07;
  base.castShadow = true;
  root.add(base);

  const badgeMat = mats.foliage || mats.accent;

  const addEyes = (y: number, z: number, spacing = 0.075) => {
    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spacing, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spacing, y, z);
    bodyGroup.add(eL, eR);
  };

  if (type === 'p') {
    // Cachorro Aprendiz
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.24, 14), mats.accent);
    torso.position.y = 0.22;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    head.position.y = 0.45;
    head.castShadow = true;
    const earGeo = new THREE.BoxGeometry(0.07, 0.18, 0.09);
    const eL = new THREE.Mesh(earGeo, mats.accent);
    eL.position.set(-0.18, 0.44, 0);
    const eR = new THREE.Mesh(earGeo, mats.accent);
    eR.position.set(0.18, 0.44, 0);
    bodyGroup.add(torso, head, eL, eR);
    addEyes(0.47, 0.16, 0.065);
  } else if (type === 'r') {
    // Torre de Control
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.46, 14), mats.secondary);
    shaft.position.y = 0.33;
    shaft.castShadow = true;
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.1, 16), mats.accent);
    deck.position.y = 0.59;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 14), mats.accent);
    roof.position.y = 0.75;
    const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.06), badgeMat);
    badge.position.set(0, 0.42, 0.17);
    bodyGroup.add(shaft, deck, roof, badge);
  } else if (type === 'n') {
    // Cachorro Policía
    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.3, 14), mats.accent);
    vest.position.y = 0.26;
    vest.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    head.position.y = 0.53;
    head.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.1, 14), mats.accent);
    cap.position.y = 0.7;
    const badge = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), badgeMat);
    badge.position.set(0, 0.71, 0.16);
    bodyGroup.add(vest, head, cap, badge);
    addEyes(0.55, 0.16, 0.065);
  } else if (type === 'b') {
    // Cachorra Aviadora
    const vest = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.46, 14), mats.accent);
    vest.position.y = 0.32;
    vest.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), mats.primary);
    head.position.y = 0.6;
    const goggleGeo = new THREE.BoxGeometry(0.26, 0.08, 0.12);
    const goggles = new THREE.Mesh(goggleGeo, badgeMat);
    goggles.position.set(0, 0.74, 0.08);
    bodyGroup.add(vest, head, goggles);
    addEyes(0.61, 0.15, 0.065);
  } else if (type === 'q') {
    // Cachorra Bombera
    const vest = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.52, 16), mats.accent);
    vest.position.y = 0.36;
    vest.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), mats.secondary);
    head.position.y = 0.66;
    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.accent
    );
    helmet.position.y = 0.7;
    const crest = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), badgeMat);
    crest.position.set(0, 0.89, 0.05);
    bodyGroup.add(vest, head, helmet, crest);
    addEyes(0.67, 0.15, 0.065);
  } else if (type === 'k') {
    // Líder de Rescate
    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.44, 16), mats.accent);
    vest.position.y = 0.33;
    vest.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mats.primary);
    head.position.y = 0.68;
    const hair = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.2, 10), mats.darkDetail);
    hair.position.y = 0.88;
    const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.075), badgeMat);
    shield.position.set(0, 0.42, 0.22);
    bodyGroup.add(vest, head, hair, shield);
    addEyes(0.69, 0.16, 0.065);
  }

  return root;
}

function createGrinchPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.accent, 0.072);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.08, 18), mats.secondary);
  base.position.y = 0.07;
  base.castShadow = true;
  root.add(base);

  const goldMat = mats.foliage || mats.accent;

  const addEyes = (y: number, z: number, spacing = 0.075) => {
    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spacing, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spacing, y, z);
    bodyGroup.add(eL, eR);
  };

  if (type === 'p') {
    // Regalito Quién
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), mats.accent);
    box.position.y = 0.28;
    box.castShadow = true;
    const ribbon1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.36), goldMat);
    ribbon1.position.y = 0.28;
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16), goldMat);
    bow.position.y = 0.5;
    bodyGroup.add(box, ribbon1, bow);
  } else if (type === 'r') {
    // Chimenea Nevada
    const brick = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.38), mats.accent);
    brick.position.y = 0.34;
    brick.castShadow = true;
    const snowCap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.1, 0.44), mats.secondary);
    snowCap.position.y = 0.6;
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 8, 16), mats.primary);
    wreath.position.set(0, 0.36, 0.2);
    bodyGroup.add(brick, snowCap, wreath);
  } else if (type === 'n') {
    // Perrito Max
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.3, 14), goldMat);
    torso.position.y = 0.26;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), goldMat);
    head.position.y = 0.5;
    const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.24, 8), mats.accent);
    antler.position.y = 0.72;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.accent);
    nose.position.set(0, 0.49, 0.17);
    bodyGroup.add(torso, head, antler, nose);
    addEyes(0.54, 0.15, 0.065);
  } else if (type === 'b') {
    // Sabio Sombrero
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.48, 16), mats.secondary);
    robe.position.y = 0.34;
    robe.castShadow = true;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 16), mats.accent);
    brim.position.y = 0.58;
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.32, 14), mats.accent);
    hat.position.y = 0.76;
    hat.rotation.z = 0.12;
    bodyGroup.add(robe, brim, hat);
  } else if (type === 'q') {
    // Cindy Festiva
    const dress = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.54, 16), mats.accent);
    dress.position.y = 0.38;
    dress.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), mats.secondary);
    head.position.y = 0.7;
    const hairCone = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 10), goldMat);
    hairCone.position.y = 0.92;
    const bow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mats.accent);
    bow.position.y = 1.03;
    bodyGroup.add(dress, head, hairCone, bow);
    addEyes(0.71, 0.14, 0.06);
  } else if (type === 'k') {
    // Gruñón Verde
    const torso = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.54, 16), mats.primary);
    torso.position.y = 0.38;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 12), mats.primary);
    head.position.y = 0.72;
    head.castShadow = true;
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 14), mats.secondary);
    hatBrim.position.y = 0.87;
    const hatTop = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 14), mats.accent);
    hatTop.position.y = 1.02;
    const heart = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), mats.accent);
    heart.position.set(0, 0.44, 0.21);
    bodyGroup.add(torso, head, hatBrim, hatTop, heart);
    addEyes(0.74, 0.17, 0.07);
  }

  return root;
}

function createNavidadPiece(type: PieceType, mats: PieceMaterials): THREE.Group {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const { leftFoot, rightFoot } = addWalkingFeet(root, mats.accent, 0.068);
  root.userData.leftFoot = leftFoot;
  root.userData.rightFoot = rightFoot;
  root.userData.bodyGroup = bodyGroup;

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.32, 0.1, 20),
    mats.secondary
  );
  base.position.y = 0.08;
  base.castShadow = true;
  base.receiveShadow = true;
  bodyGroup.add(base);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.25,
    metalness: 0.68,
  });

  const addEyes = (y: number, z: number, spread = 0.068) => {
    const eyeGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const eL = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eL.position.set(-spread, y, z);
    const eR = new THREE.Mesh(eyeGeo, mats.darkDetail);
    eR.position.set(spread, y, z);
    bodyGroup.add(eL, eR);
  };

  if (type === 'p') {
    // Galletita de Jengibre
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.28, 14), mats.accent);
    body.position.y = 0.25;
    body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), mats.accent);
    head.position.y = 0.49;
    head.castShadow = true;
    const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), mats.primary);
    btn1.position.set(0, 0.29, 0.16);
    const btn2 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), mats.foliage || goldMat);
    btn2.position.set(0, 0.21, 0.17);
    bodyGroup.add(body, head, btn1, btn2);
    addEyes(0.51, 0.15, 0.06);
  } else if (type === 'r') {
    // Árbol de Navidad
    const treeMat = mats.foliage || mats.primary;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.16, 12), mats.accent);
    trunk.position.y = 0.18;
    const tier1 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.28, 16), treeMat);
    tier1.position.y = 0.34;
    tier1.castShadow = true;
    const tier2 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.26, 16), treeMat);
    tier2.position.y = 0.51;
    tier2.castShadow = true;
    const tier3 = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.22, 16), treeMat);
    tier3.position.y = 0.66;
    tier3.castShadow = true;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), goldMat);
    star.position.y = 0.81;
    bodyGroup.add(trunk, tier1, tier2, tier3, star);
  } else if (type === 'n') {
    // Reno Rodolfo
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.28, 14), mats.accent);
    torso.position.y = 0.25;
    torso.castShadow = true;
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 16), mats.primary);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.38;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), mats.accent);
    head.position.y = 0.52;
    head.castShadow = true;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), mats.primary);
    nose.position.set(0, 0.5, 0.17);
    const antGeo = new THREE.CylinderGeometry(0.018, 0.024, 0.22, 8);
    const antL = new THREE.Mesh(antGeo, goldMat);
    antL.position.set(-0.11, 0.72, 0);
    antL.rotation.z = 0.4;
    const antR = new THREE.Mesh(antGeo, goldMat);
    antR.position.set(0.11, 0.72, 0);
    antR.rotation.z = -0.4;
    bodyGroup.add(torso, scarf, head, nose, antL, antR);
    addEyes(0.55, 0.15, 0.065);
  } else if (type === 'b') {
    // Muñeco de Nieve
    const ball1 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), mats.secondary);
    ball1.position.y = 0.28;
    ball1.castShadow = true;
    const ball2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mats.secondary);
    ball2.position.y = 0.55;
    ball2.castShadow = true;
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 16), mats.primary);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.43;
    const carrot = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.13, 8),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
    );
    carrot.rotation.x = Math.PI / 2;
    carrot.position.set(0, 0.54, 0.19);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 14), mats.darkDetail);
    brim.position.y = 0.69;
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 14), mats.darkDetail);
    hat.position.y = 0.77;
    bodyGroup.add(ball1, ball2, scarf, carrot, brim, hat);
    addEyes(0.58, 0.14, 0.055);
  } else if (type === 'q') {
    // Mamá Noel
    const dress = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.54, 16), mats.primary);
    dress.position.y = 0.38;
    dress.castShadow = true;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 16), mats.secondary);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.56;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mats.secondary);
    head.position.y = 0.7;
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), mats.secondary);
    bun.position.set(0, 0.87, -0.05);
    bodyGroup.add(dress, collar, head, bun);
    addEyes(0.71, 0.14, 0.06);
  } else if (type === 'k') {
    // Papá Noel
    const coat = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.54, 16), mats.primary);
    coat.position.y = 0.38;
    coat.castShadow = true;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.225, 0.07, 16), mats.darkDetail);
    belt.position.y = 0.3;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.04), goldMat);
    buckle.position.set(0, 0.3, 0.21);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 12), mats.secondary);
    head.position.y = 0.72;
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.22, 12), mats.secondary);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 0.61, 0.09);
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.038, 8, 16), mats.secondary);
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.y = 0.84;
    const hatTop = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.22, 14), mats.primary);
    hatTop.position.y = 0.96;
    bodyGroup.add(coat, belt, buckle, head, beard, hatBrim, hatTop);
    addEyes(0.74, 0.16, 0.065);
  }

  return root;
}

let cachedWoodGrainTex: THREE.CanvasTexture | null = null;
function getWoodGrainColorTexture(): THREE.CanvasTexture {
  if (cachedWoodGrainTex) return cachedWoodGrainTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);
  ctx.globalAlpha = 0.14;
  for (let i = 0; i < 42; i++) {
    ctx.strokeStyle = i % 2 === 0 ? '#5c3a21' : '#d6b78c';
    ctx.lineWidth = 1 + Math.random() * 2.2;
    ctx.beginPath();
    const x = (i / 42) * 128;
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + (Math.random() - 0.5) * 8, 42, x + (Math.random() - 0.5) * 8, 86, x, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  cachedWoodGrainTex = tex;
  return tex;
}

function addRealisticSculptDetails(
  root: THREE.Group,
  type: PieceType,
  color: PieceColor,
  setId: PieceSetId,
  mats: PieceMaterials
): void {
  const bodyGroup = (root.userData.bodyGroup as THREE.Group) || root;
  const isW = color === 'w';

  const chromeMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    roughness: 0.16,
    metalness: 0.92,
    clearcoat: 0.85,
  });

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xfacc15,
    roughness: 0.2,
    metalness: 0.88,
    clearcoat: 0.75,
  });

  const capeMat = new THREE.MeshPhysicalMaterial({
    color: isW ? 0xdc2626 : 0x6d28d9,
    roughness: 0.76,
    metalness: 0.04,
    sheen: 0.8,
    sheenRoughness: 0.5,
  });

  const stoneMat = new THREE.MeshStandardMaterial({
    color: isW ? 0xcbd5e1 : 0x475569,
    roughness: 0.86,
    metalness: 0.06,
  });

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.72,
    metalness: 0.05,
  });

  const ermineMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf8,
    roughness: 0.85,
    metalness: 0.02,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    emissive: 0xfde047,
    emissiveIntensity: 0.45,
    roughness: 0.2,
  });

  // Staunton & Modern collector finish upgrades
  if (setId === 'staunton' || setId === 'modern') {
    if (setId === 'staunton') {
      const grain = getWoodGrainColorTexture();
      mats.primary.map = grain;
      mats.primary.needsUpdate = true;
    }
    const brassCollar = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.022, 8, 28), goldMat);
    brassCollar.rotation.x = Math.PI / 2;
    brassCollar.position.y = 0.12;
    bodyGroup.add(brassCollar);

    const upperCollar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 8, 24), chromeMat);
    upperCollar.rotation.x = Math.PI / 2;
    upperCollar.position.y = type === 'p' ? 0.61 : type === 'r' ? 0.72 : 0.86;
    bodyGroup.add(upperCollar);
    return;
  }

  // Weighted metallic pedestal collar for non-car collectibles
  if (setId === 'monster') {
    // Raised monster truck: chrome bumper bar + glowing headlights at body height
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.045, 0.05), chromeMat);
    bumper.position.set(0, 0.25, 0.3);
    const hlGeo = new THREE.SphereGeometry(0.036, 10, 8);
    const hlL = new THREE.Mesh(hlGeo, headlightMat);
    hlL.position.set(-0.16, 0.34, 0.285);
    const hlR = new THREE.Mesh(hlGeo, headlightMat);
    hlR.position.set(0.16, 0.34, 0.285);
    bodyGroup.add(bumper, hlL, hlR);
  } else if (setId !== 'cars') {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.02, 8, 28), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.115;
    bodyGroup.add(collar);
  } else {
    // Realistic car chassis chrome hubs, grille & headlights
    const hubGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.092, 10);
    hubGeo.rotateZ(Math.PI / 2);
    const leftFoot = root.userData.leftFoot as THREE.Mesh | undefined;
    const rightFoot = root.userData.rightFoot as THREE.Mesh | undefined;
    if (leftFoot) leftFoot.add(new THREE.Mesh(hubGeo, chromeMat));
    if (rightFoot) rightFoot.add(new THREE.Mesh(hubGeo, chromeMat));

    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.04), chromeMat);
    grille.position.set(0, 0.16, 0.27);
    const hlGeo = new THREE.SphereGeometry(0.038, 10, 8);
    const hlL = new THREE.Mesh(hlGeo, headlightMat);
    hlL.position.set(-0.15, 0.2, 0.26);
    const hlR = new THREE.Mesh(hlGeo, headlightMat);
    hlR.position.set(0.15, 0.2, 0.26);
    bodyGroup.add(grille, hlL, hlR);
  }

  // Set-specific head/top anchor heights so chess costumes sit snugly on every character!
  const topYBySet: Record<PieceSetId, Record<PieceType, number>> = {
    animals: { p: 0.53, r: 0.66, n: 0.66, b: 0.71, q: 0.88, k: 0.98 },
    forest: { p: 0.56, r: 0.75, n: 0.68, b: 0.78, q: 0.90, k: 0.92 },
    mario: { p: 0.56, r: 0.82, n: 0.67, b: 0.78, q: 0.90, k: 0.84 },
    cars: { p: 0.43, r: 0.49, n: 0.53, b: 0.48, q: 0.47, k: 0.55 },
    monster: { p: 0.49, r: 0.6, n: 0.6, b: 0.6, q: 0.6, k: 0.6 },
    pawpatrol: { p: 0.61, r: 0.82, n: 0.74, b: 0.77, q: 0.88, k: 0.90 },
    grinch: { p: 0.48, r: 0.65, n: 0.67, b: 0.76, q: 0.90, k: 0.98 },
    navidad: { p: 0.60, r: 0.78, n: 0.68, b: 0.76, q: 0.88, k: 0.96 },
    staunton: { p: 0.72, r: 0.88, n: 0.85, b: 0.95, q: 1.05, k: 1.12 },
    modern: { p: 0.72, r: 0.88, n: 0.85, b: 0.95, q: 1.05, k: 1.12 },
  };
  const topY = topYBySet[setId][type];

  // ========= COSTUME BY CHESS ROLE =========
  if (type === 'p') {
    // PEÓN = Disfraz de Escudero: yelmo con penacho + escudo redondo + lanza
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      chromeMat
    );
    helm.position.y = topY - 0.04;
    helm.castShadow = true;

    const plume = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.16), capeMat);
    plume.position.set(0, topY + 0.09, -0.02);

    // Round wooden/steel shield on left flank
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 16), woodMat);
    shield.rotation.z = Math.PI / 2;
    shield.position.set(-0.26, 0.34, 0.06);
    shield.castShadow = true;
    const shieldBoss = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), goldMat);
    shieldBoss.position.set(-0.285, 0.34, 0.06);

    // Upright squire spear on right flank
    const spearShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.76, 8), woodMat);
    spearShaft.position.set(0.28, 0.46, 0.04);
    const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.13, 8), chromeMat);
    spearTip.position.set(0.28, 0.88, 0.04);
    const pennant = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.1, 0.14), capeMat);
    pennant.position.set(0.28, 0.76, -0.04);

    bodyGroup.add(helm, plume, shield, shieldBoss, spearShaft, spearTip, pennant);
    return;
  }

  if (type === 'r') {
    // TORRE = Disfraz de Castillo Fortificado: corona de almenas + muralla + portón arqueado
    const wallRing = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.24, 16, 1, true), stoneMat);
    wallRing.position.y = 0.23;
    wallRing.material.side = THREE.DoubleSide;

    // Arched oak castle gate on front
    const gate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.05), woodMat);
    gate.position.set(0, 0.21, 0.27);
    const gateArch = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12), woodMat);
    gateArch.rotation.x = Math.PI / 2;
    gateArch.position.set(0, 0.31, 0.27);

    // Castle battlements ring (6 almenas) crowning the top
    const battRing = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.032, 8, 18), stoneMat);
    battRing.rotation.x = Math.PI / 2;
    battRing.position.y = topY;
    bodyGroup.add(wallRing, gate, gateArch, battRing);

    const merlonGeo = new THREE.BoxGeometry(0.085, 0.11, 0.085);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const m = new THREE.Mesh(merlonGeo, stoneMat);
      m.position.set(Math.cos(ang) * 0.21, topY + 0.06, Math.sin(ang) * 0.21);
      m.rotation.y = -ang;
      m.castShadow = true;
      bodyGroup.add(m);
    }
    return;
  }

  if (type === 'n') {
    // CABALLO = Armadura de Caballería: gualdrapa de torneo + penacho + escudo + lanza
    const bardingL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.34), capeMat);
    bardingL.position.set(-0.23, 0.29, 0);
    const bardingR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.34), capeMat);
    bardingR.position.set(0.23, 0.29, 0);
    const trimBand = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.02, 8, 22), goldMat);
    trimBand.rotation.x = Math.PI / 2;
    trimBand.position.y = 0.21;

    // Chamfron steel visor & tall knight crest plume
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.16), chromeMat);
    visor.position.set(0, topY - 0.04, 0.1);
    visor.rotation.x = 0.25;
    const plume = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.17, 0.22), capeMat);
    plume.position.set(0, topY + 0.08, -0.03);
    plume.rotation.x = -0.25;

    // Kite shield & lance
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.16), chromeMat);
    shield.position.set(-0.26, 0.36, 0.04);
    const lance = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.85, 8), goldMat);
    lance.position.set(0.28, 0.5, 0.04);
    lance.rotation.x = 0.18;

    bodyGroup.add(bardingL, bardingR, trimBand, visor, plume, shield, lance);
    return;
  }

  if (type === 'b') {
    // ALFIL = Disfraz de Obispo: Mitra alta con hendidura diagonal + capa + báculo dorado
    const cape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.29, 0.44, 14, 1, false, Math.PI * 0.65, Math.PI * 0.7),
      capeMat
    );
    cape.position.set(0, 0.34, -0.03);
    cape.castShadow = true;

    // Tall Bishop Miter crowning the character
    const miter = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.28, 12), capeMat);
    miter.scale.set(0.95, 1, 0.72);
    miter.position.y = topY + 0.12;
    miter.castShadow = true;

    const miterBand = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 8, 18), goldMat);
    miterBand.rotation.x = Math.PI / 2;
    miterBand.position.y = topY;

    // Iconic diagonal Bishop cleft strip
    const cleft = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.16, 0.035), goldMat);
    cleft.position.set(0.02, topY + 0.11, 0.085);
    cleft.rotation.z = -0.55;

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), goldMat);
    finial.position.y = topY + 0.28;

    // Tall Golden Crozier Staff (Báculo) on right side
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.84, 8), goldMat);
    staff.position.set(0.28, 0.49, 0.04);
    const crook = new THREE.Mesh(
      new THREE.TorusGeometry(0.07, 0.02, 8, 14, Math.PI * 1.35),
      goldMat
    );
    crook.position.set(0.22, 0.91, 0.04);
    crook.rotation.z = 0.3;

    bodyGroup.add(cape, miter, miterBand, cleft, finial, staff, crook);
    return;
  }

  if (type === 'q') {
    // DAMA = Disfraz de Reina: Corona de 5 puntas con perlas + capa real + cetro
    const cape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.31, 0.48, 16, 1, false, Math.PI * 0.62, Math.PI * 0.76),
      capeMat
    );
    cape.position.set(0, 0.36, -0.04);
    cape.castShadow = true;

    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.024, 8, 22), goldMat);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = topY;
    bodyGroup.add(cape, crownRing);

    const spikeGeo = new THREE.ConeGeometry(0.032, 0.12, 8);
    const pearlGeo = new THREE.SphereGeometry(0.026, 8, 8);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const sx = Math.cos(ang) * 0.135;
      const sz = Math.sin(ang) * 0.135;
      const spike = new THREE.Mesh(spikeGeo, goldMat);
      spike.position.set(sx, topY + 0.07, sz);
      const pearl = new THREE.Mesh(pearlGeo, ermineMat);
      pearl.position.set(sx, topY + 0.14, sz);
      bodyGroup.add(spike, pearl);
    }

    // Royal Scepter on right side
    const scepter = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.82, 8), goldMat);
    scepter.position.set(0.29, 0.48, 0.04);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), chromeMat);
    gem.position.set(0.29, 0.92, 0.04);
    bodyGroup.add(scepter, gem);
    return;
  }

  // REY ('k') = Manto de Armiño + Corona Imperial con Cruz + Cetro Real
  const mantle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.33, 0.52, 16, 1, false, Math.PI * 0.6, Math.PI * 0.8),
    capeMat
  );
  mantle.position.set(0, 0.38, -0.04);
  mantle.castShadow = true;

  const ermineCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.045, 10, 22, Math.PI * 1.15),
    ermineMat
  );
  ermineCollar.rotation.x = Math.PI / 2;
  ermineCollar.rotation.z = -Math.PI * 0.08;
  ermineCollar.position.set(0, topY - 0.32, -0.02);

  // Imperial Crown + Cross
  const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.09, 16), goldMat);
  crownBand.position.y = topY + 0.04;
  const crownDome = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), capeMat);
  crownDome.scale.set(1, 0.65, 1);
  crownDome.position.y = topY + 0.08;

  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.2, 0.045), goldMat);
  crossV.position.y = topY + 0.22;
  crossV.castShadow = true;
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.045), goldMat);
  crossH.position.y = topY + 0.24;
  crossH.castShadow = true;

  // King's Scepter
  const scepter = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.88, 8), goldMat);
  scepter.position.set(0.3, 0.52, 0.04);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), goldMat);
  orb.position.set(0.3, 0.98, 0.04);

  bodyGroup.add(mantle, ermineCollar, crownBand, crownDome, crossV, crossH, scepter, orb);
}

export function build3DPiece(
  type: PieceType,
  color: PieceColor,
  setId: PieceSetId,
  mats: PieceMaterials,
  pieceStyle: PieceStyleMode = 'illustrated'
): THREE.Group {
  let group: THREE.Group;
  if (setId === 'animals') {
    group = createAnimalPiece(type, mats);
  } else if (setId === 'forest') {
    group = createForestPiece(type, mats);
  } else if (setId === 'mario') {
    group = createMarioPiece(type, mats);
  } else if (setId === 'cars') {
    group = createCarsPiece(type, mats);
  } else if (setId === 'monster') {
    group = createMonsterPiece(type, mats);
  } else if (setId === 'pawpatrol') {
    group = createPawPatrolPiece(type, mats);
  } else if (setId === 'grinch') {
    group = createGrinchPiece(type, mats);
  } else if (setId === 'navidad') {
    group = createNavidadPiece(type, mats);
  } else {
    group = createStauntonOrModernPiece(type, mats, setId === 'modern');
  }

  if (pieceStyle === 'realistic') {
    addRealisticSculptDetails(group, type, color, setId, mats);
  }

  // Face White pieces toward -Z (towards Black) and Black pieces toward +Z (towards White)
  group.rotation.y = color === 'w' ? Math.PI : 0;
  group.userData.baseYaw = group.rotation.y;
  return group;
}
