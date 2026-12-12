import React, { useEffect, useRef, useState } from 'react';
import { Lock, LockOpen } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BOARD_THEMES } from '../data/curriculum';
import {
  build3DPiece,
  createPieceMaterialPalette,
  PieceMaterials,
} from '../three/pieceFactory';
import { BoardThemeId, PieceColor, PieceSetId, PieceStyleMode, PieceType } from '../types/chess';

export interface ChessBoard3DProps {
  boardMap: Record<string, { type: PieceType; color: PieceColor }>;
  pieceSet: PieceSetId;
  pieceStyle?: PieceStyleMode;
  boardTheme: BoardThemeId;
  selectedSquare: string | null;
  legalTargets: string[];
  lastMove: { from: string; to: string; piece?: PieceType } | null;
  hintMove?: { from: string; to: string } | null;
  targetStars?: string[];
  checkSquare?: string | null;
  orientation: PieceColor;
  showCoordinates: boolean;
  onSquareClick: (square: string) => void;
  /** Tailwind height classes for the viewport (defaults to the fixed responsive heights). */
  heightClassName?: string;
}

const LOCK_STORAGE_KEY = 'pequenos_maestros_3d_locked';

interface WalkingTransition {
  group: THREE.Group;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  progress: number;
  duration: number;
  isKnight: boolean;
  targetSquare: string;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function squareToWorld(square: string, out = new THREE.Vector3()): THREE.Vector3 {
  const fileIdx = square.charCodeAt(0) - 97; // 0..7
  const rankIdx = parseInt(square[1], 10) - 1; // 0..7
  const x = fileIdx - 3.5;
  const z = 3.5 - rankIdx;
  return out.set(x, 0.05, z);
}

function createWoodTexture(baseHex: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const c = new THREE.Color(baseHex);
  ctx.fillStyle = `#${c.getHexString()}`;
  ctx.fillRect(0, 0, 256, 256);

  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 65; i++) {
    ctx.strokeStyle = i % 2 === 0 ? '#000000' : '#ffffff';
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    const y = (i / 65) * 256;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 8, 170, y + (Math.random() - 0.5) * 8, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCoordLabelTexture(label: string, bgHex: string, fgHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = fgHex;
  ctx.font = '700 72px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 66);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarMesh(): THREE.Group {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  const spikes = 5;
  const outer = 0.24;
  const inner = 0.11;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.center();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.35,
    roughness: 0.22,
    metalness: 0.65,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  g.add(mesh);
  return g;
}

type CameraPreset = 'classic' | 'top' | 'side';

export const ChessBoard3D: React.FC<ChessBoard3DProps> = ({
  boardMap,
  pieceSet,
  pieceStyle = 'illustrated',
  boardTheme,
  selectedSquare,
  legalTargets,
  lastMove,
  hintMove,
  targetStars = [],
  checkSquare,
  orientation,
  showCoordinates,
  onSquareClick,
  heightClassName = 'h-[480px] sm:h-[540px] lg:h-[580px]',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [locked, setLocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCK_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const onSquareClickRef = useRef(onSquareClick);
  onSquareClickRef.current = onSquareClick;

  const [dockOpen, setDockOpen] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('classic');
  const [walkingStatus, setWalkingStatus] = useState<string | null>(null);

  // Refs to share React state changes cleanly with Three.js loop without remounting WebGL
  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    piecesLayer: THREE.Group;
    markersLayer: THREE.Group;
    coordsLayer: THREE.Group;
    boardTiles: Record<string, THREE.Mesh>;
    boardFrameMesh: THREE.Mesh;
    paletteCache: Record<string, PieceMaterials>;
    pieceMeshes: Record<string, { key: string; group: THREE.Group }>;
    transitions: WalkingTransition[];
    stars: THREE.Group[];
    cameraTargetGoal: THREE.Vector3 | null;
    cameraPosGoal: THREE.Vector3 | null;
    maxAnisotropy: number;
    requestRender?: () => void;
  } | null>(null);

  // Detect Software WebGL once
  const applyCameraPreset = (preset: CameraPreset, orient: PieceColor) => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    const sign = orient === 'w' ? 1 : -1;
    if (preset === 'classic') {
      ctx.cameraPosGoal = new THREE.Vector3(0, 7.6, 7.4 * sign);
    } else if (preset === 'top') {
      ctx.cameraPosGoal = new THREE.Vector3(0, 10.6, 0.8 * sign);
    } else {
      ctx.cameraPosGoal = new THREE.Vector3(6.8 * sign, 5.2, 5.2 * sign);
    }
    ctx.cameraTargetGoal = new THREE.Vector3(0, 0.15, 0);
  };

  // Mount Three.js scene once
  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f0e8);
    scene.fog = new THREE.Fog(0xf4f0e8, 18, 36);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 7.6, 7.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Mandatory studio environment reflection
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x8b6f47, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.45);
    keyLight.position.set(6, 11, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc7d2fe, 0.45);
    rimLight.position.set(-7, 6, -8);
    scene.add(rimLight);

    // Table surface under board so it sits grounded
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0xebe5d9,
      roughness: 0.9,
      metalness: 0.0,
    });
    const tablePlane = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), tableMat);
    tablePlane.rotation.x = -Math.PI / 2;
    tablePlane.position.y = -0.26;
    tablePlane.receiveShadow = true;
    scene.add(tablePlane);

    // Board group
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    const frameGeo = new THREE.BoxGeometry(8.9, 0.3, 8.9);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x6e4a2a,
      roughness: 0.55,
      metalness: 0.05,
    });
    const boardFrameMesh = new THREE.Mesh(frameGeo, frameMat);
    boardFrameMesh.position.y = -0.11;
    boardFrameMesh.receiveShadow = true;
    boardFrameMesh.castShadow = true;
    boardGroup.add(boardFrameMesh);

    const boardTiles: Record<string, THREE.Mesh> = {};
    const clickableMeshes: THREE.Object3D[] = [];
    const tileGeo = new THREE.BoxGeometry(0.985, 0.08, 0.985);

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sq = `${FILES[f]}${r + 1}`;
        const isLight = (f + r) % 2 === 1;
        const mat = new THREE.MeshStandardMaterial({
          color: isLight ? 0xf3e5ce : 0xb58457,
          roughness: 0.48,
          metalness: 0.03,
        });
        const tile = new THREE.Mesh(tileGeo, mat);
        tile.position.set(f - 3.5, 0.01, 3.5 - r);
        tile.receiveShadow = true;
        tile.userData.square = sq;
        boardGroup.add(tile);
        boardTiles[sq] = tile;
        clickableMeshes.push(tile);
      }
    }

    const markersLayer = new THREE.Group();
    const piecesLayer = new THREE.Group();
    const coordsLayer = new THREE.Group();
    scene.add(markersLayer, piecesLayer, coordsLayer);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minPolarAngle = 0.12;
    controls.minDistance = 5.5;
    controls.maxDistance = 16;
    controls.enablePan = false;
    controls.target.set(0, 0.15, 0);

    controls.addEventListener('start', () => {
      if (sceneRefs.current) {
        sceneRefs.current.cameraPosGoal = null;
        sceneRefs.current.cameraTargetGoal = null;
      }
    });

    sceneRefs.current = {
      scene,
      camera,
      renderer,
      controls,
      piecesLayer,
      markersLayer,
      coordsLayer,
      boardTiles,
      boardFrameMesh,
      paletteCache: {},
      pieceMeshes: {},
      transitions: [],
      stars: [],
      cameraTargetGoal: null,
      cameraPosGoal: null,
      maxAnisotropy,
    };

    // Raycasting pointer click (distinguish drag vs tap)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 7) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      // Check pieces first (find ancestor with userData.square), then board tiles
      const pieceHits = raycaster.intersectObjects(piecesLayer.children, true);
      if (pieceHits.length > 0) {
        let obj: THREE.Object3D | null = pieceHits[0].object;
        while (obj && !obj.userData.square) {
          obj = obj.parent;
        }
        if (obj?.userData.square) {
          onSquareClickRef.current(obj.userData.square);
          return;
        }
      }

      const tileHits = raycaster.intersectObjects(clickableMeshes, false);
      if (tileHits.length > 0 && tileHits[0].object.userData.square) {
        onSquareClickRef.current(tileHits[0].object.userData.square);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for container-aware responsiveness
    const ro = new ResizeObserver(() => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(mount);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop with Software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const _tmpVec = new THREE.Vector3();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const ctx = sceneRefs.current;
      if (!ctx) return;

      // 1. Camera preset damping
      if (ctx.cameraPosGoal) {
        ctx.camera.position.x = THREE.MathUtils.damp(ctx.camera.position.x, ctx.cameraPosGoal.x, 6, delta);
        ctx.camera.position.y = THREE.MathUtils.damp(ctx.camera.position.y, ctx.cameraPosGoal.y, 6, delta);
        ctx.camera.position.z = THREE.MathUtils.damp(ctx.camera.position.z, ctx.cameraPosGoal.z, 6, delta);
        if (ctx.camera.position.distanceTo(ctx.cameraPosGoal) < 0.04) {
          ctx.camera.position.copy(ctx.cameraPosGoal);
          ctx.cameraPosGoal = null;
        }
      }
      if (ctx.cameraTargetGoal) {
        ctx.controls.target.lerp(ctx.cameraTargetGoal, 1 - Math.exp(-6 * delta));
        if (ctx.controls.target.distanceTo(ctx.cameraTargetGoal) < 0.02) {
          ctx.cameraTargetGoal = null;
        }
      }
      ctx.controls.update();

      // 2. Walking & leaping transitions for pieces
      for (let i = ctx.transitions.length - 1; i >= 0; i--) {
        const tr = ctx.transitions[i];
        tr.progress = Math.min(1, tr.progress + delta / tr.duration);
        const t = tr.progress;
        // Smooth ease in-out
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        _tmpVec.lerpVectors(tr.fromPos, tr.toPos, ease);
        const dx = tr.toPos.x - tr.fromPos.x;
        const dz = tr.toPos.z - tr.fromPos.z;
        const moveDist = Math.hypot(dx, dz);

        const leftFoot = tr.group.userData.leftFoot as THREE.Mesh | undefined;
        const rightFoot = tr.group.userData.rightFoot as THREE.Mesh | undefined;
        const bodyGroup = tr.group.userData.bodyGroup as THREE.Group | undefined;

        if (tr.isKnight) {
          // Gallop leap arc
          const arcY = Math.sin(t * Math.PI) * 1.15;
          tr.group.position.set(_tmpVec.x, _tmpVec.y + arcY, _tmpVec.z);
          if (moveDist > 0.01) {
            tr.group.rotation.y = Math.atan2(dx, dz);
          }
          if (bodyGroup) {
            bodyGroup.rotation.x = Math.cos(t * Math.PI) * -0.28;
          }
        } else {
          // Charming bipedal/character walk cycle!
          const stepFreq = Math.max(2, Math.round(moveDist * 2.4)) * Math.PI;
          const phase = t * stepFreq;
          const bob = Math.abs(Math.sin(phase)) * 0.14;
          tr.group.position.set(_tmpVec.x, _tmpVec.y + bob, _tmpVec.z);

          if (moveDist > 0.01) {
            tr.group.rotation.y = Math.atan2(dx, dz);
          }
          if (bodyGroup) {
            bodyGroup.rotation.z = Math.sin(phase) * 0.12;
            bodyGroup.rotation.x = 0.08 * Math.sin(t * Math.PI);
          }
          const footBaseY: number = tr.group.userData.footBaseY ?? 0.045;
          const footBaseZ: number = tr.group.userData.footBaseZ ?? 0.06;
          if (leftFoot && rightFoot) {
            leftFoot.position.z = footBaseZ + Math.sin(phase) * 0.13;
            leftFoot.position.y = footBaseY + Math.max(0, Math.sin(phase)) * 0.09;
            rightFoot.position.z = footBaseZ - Math.sin(phase) * 0.13;
            rightFoot.position.y = footBaseY + Math.max(0, -Math.sin(phase)) * 0.09;
          }
        }

        if (t >= 1) {
          tr.group.position.copy(tr.toPos);
          tr.group.rotation.y = tr.group.userData.baseYaw ?? 0;
          if (bodyGroup) {
            bodyGroup.rotation.set(0, 0, 0);
          }
          if (leftFoot && rightFoot) {
            const footBaseY: number = tr.group.userData.footBaseY ?? 0.045;
            const footBaseZ: number = tr.group.userData.footBaseZ ?? 0.06;
            leftFoot.position.z = footBaseZ;
            leftFoot.position.y = footBaseY;
            rightFoot.position.z = footBaseZ;
            rightFoot.position.y = footBaseY;
          }
          ctx.transitions.splice(i, 1);
          if (ctx.transitions.length === 0) {
            setWalkingStatus(null);
          }
        }
      }

      // 3. Spin lesson target stars
      for (const s of ctx.stars) {
        s.rotation.y = elapsed * 1.9;
        s.position.y = 0.42 + Math.sin(elapsed * 3.2 + s.position.x) * 0.08;
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, []);

  // Freeze / unfreeze the camera (tap-to-move keeps working: it uses its own pointer handlers)
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (ctx) ctx.controls.enabled = !locked;
    try {
      localStorage.setItem(LOCK_STORAGE_KEY, locked ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [locked]);

  // Update board theme colors & frame texture
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    const theme = BOARD_THEMES[boardTheme];

    const lightTex = createWoodTexture(theme.hexLight);
    lightTex.anisotropy = ctx.maxAnisotropy;
    const darkTex = createWoodTexture(theme.hexDark);
    darkTex.anisotropy = ctx.maxAnisotropy;
    const frameTex = createWoodTexture(theme.hexFrame);
    frameTex.anisotropy = ctx.maxAnisotropy;

    const frameMat = ctx.boardFrameMesh.material as THREE.MeshStandardMaterial;
    frameMat.color.setHex(0xffffff);
    frameMat.map = frameTex;
    frameMat.needsUpdate = true;

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sq = `${FILES[f]}${r + 1}`;
        const isLight = (f + r) % 2 === 1;
        const mat = ctx.boardTiles[sq].material as THREE.MeshStandardMaterial;
        mat.color.setHex(0xffffff);
        mat.map = isLight ? lightTex : darkTex;
        mat.needsUpdate = true;
      }
    }
  }, [boardTheme]);

  // Update 3D engraved coordinate tiles around wooden rim
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    while (ctx.coordsLayer.children.length > 0) {
      ctx.coordsLayer.remove(ctx.coordsLayer.children[0]);
    }
    if (!showCoordinates) return;

    const theme = BOARD_THEMES[boardTheme];
    const plateGeo = new THREE.PlaneGeometry(0.4, 0.4);

    for (let i = 0; i < 8; i++) {
      const fileLabel = FILES[i];
      const fTex = createCoordLabelTexture(fileLabel, theme.frame, '#F8FAFC');
      fTex.anisotropy = ctx.maxAnisotropy;
      const fMat = new THREE.MeshBasicMaterial({ map: fTex, polygonOffset: true, polygonOffsetFactor: -1 });
      const bottomBadge = new THREE.Mesh(plateGeo, fMat);
      bottomBadge.rotation.x = -Math.PI / 2;
      bottomBadge.position.set(i - 3.5, 0.046, 4.22);
      ctx.coordsLayer.add(bottomBadge);

      const rankLabel = String(i + 1);
      const rTex = createCoordLabelTexture(rankLabel, theme.frame, '#F8FAFC');
      rTex.anisotropy = ctx.maxAnisotropy;
      const rMat = new THREE.MeshBasicMaterial({ map: rTex, polygonOffset: true, polygonOffsetFactor: -1 });
      const leftBadge = new THREE.Mesh(plateGeo, rMat);
      leftBadge.rotation.x = -Math.PI / 2;
      leftBadge.position.set(-4.22, 0.046, 3.5 - i);
      ctx.coordsLayer.add(leftBadge);
    }
  }, [showCoordinates, boardTheme]);

  // Update camera orientation when flipping sides
  useEffect(() => {
    applyCameraPreset(cameraPreset, orientation);
  }, [orientation, cameraPreset]);

  // Sync 3D pieces + trigger walking animation on move
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;

    const getPalette = (setId: PieceSetId, color: PieceColor, style: PieceStyleMode) => {
      const k = `${setId}:${style}:${color}`;
      if (!ctx.paletteCache[k]) {
        ctx.paletteCache[k] = createPieceMaterialPalette(setId, color, style);
      }
      return ctx.paletteCache[k];
    };

    // Check if we can smoothly walk a moved piece from lastMove.from -> lastMove.to
    let walkedGroup: THREE.Group | null = null;
    if (lastMove && ctx.pieceMeshes[lastMove.from]) {
      const targetPiece = boardMap[lastMove.to];
      const prevEntry = ctx.pieceMeshes[lastMove.from];
      if (targetPiece && prevEntry.key === `${pieceSet}:${pieceStyle}:${targetPiece.color}:${targetPiece.type}`) {
        walkedGroup = prevEntry.group;
        delete ctx.pieceMeshes[lastMove.from];

        // Remove any captured piece at destination
        if (ctx.pieceMeshes[lastMove.to]) {
          ctx.piecesLayer.remove(ctx.pieceMeshes[lastMove.to].group);
          delete ctx.pieceMeshes[lastMove.to];
        }

        walkedGroup.userData.square = lastMove.to;
        ctx.pieceMeshes[lastMove.to] = {
          key: prevEntry.key,
          group: walkedGroup,
        };

        const fromPos = walkedGroup.position.clone();
        fromPos.y = 0.05;
        const toPos = squareToWorld(lastMove.to);
        const dist = fromPos.distanceTo(toPos);

        if (dist > 0.1) {
          const isKnight = targetPiece.type === 'n';
          ctx.transitions = ctx.transitions.filter((t) => t.group !== walkedGroup);
          ctx.transitions.push({
            group: walkedGroup,
            fromPos,
            toPos,
            progress: 0,
            duration: isKnight ? 0.58 : Math.min(0.95, 0.38 + dist * 0.11),
            isKnight,
            targetSquare: lastMove.to,
          });
          setWalkingStatus(isKnight ? 'Saltando...' : 'Caminando...');
        }
      }
    }

    // Reconcile all remaining squares
    const desiredSquares = new Set(Object.keys(boardMap));
    for (const sq of Object.keys(ctx.pieceMeshes)) {
      const p = boardMap[sq];
      const desiredKey = p ? `${pieceSet}:${pieceStyle}:${p.color}:${p.type}` : null;
      if (!desiredSquares.has(sq) || ctx.pieceMeshes[sq].key !== desiredKey) {
        ctx.piecesLayer.remove(ctx.pieceMeshes[sq].group);
        delete ctx.pieceMeshes[sq];
      }
    }

    for (const [sq, piece] of Object.entries(boardMap)) {
      const desiredKey = `${pieceSet}:${pieceStyle}:${piece.color}:${piece.type}`;
      if (!ctx.pieceMeshes[sq]) {
        const mats = getPalette(pieceSet, piece.color, pieceStyle);
        const group = build3DPiece(piece.type, piece.color, pieceSet, mats, pieceStyle);
        group.userData.square = sq;
        squareToWorld(sq, group.position);
        ctx.piecesLayer.add(group);
        ctx.pieceMeshes[sq] = { key: desiredKey, group };
      } else {
        ctx.pieceMeshes[sq].group.userData.square = sq;
      }
    }
  }, [boardMap, pieceSet, pieceStyle, lastMove]);

  // Update visual markers (selection, legal moves, hints, check, stars)
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;

    while (ctx.markersLayer.children.length > 0) {
      ctx.markersLayer.remove(ctx.markersLayer.children[0]);
    }
    ctx.stars = [];

    const addFlatDisc = (sq: string, color: number, radius: number, opacity = 0.82) => {
      const geo = new THREE.CircleGeometry(radius, 24);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      const pos = squareToWorld(sq);
      mesh.position.set(pos.x, 0.056, pos.z);
      ctx.markersLayer.add(mesh);
    };

    const addRing = (sq: string, color: number, innerR = 0.34, outerR = 0.44) => {
      const geo = new THREE.RingGeometry(innerR, outerR, 28);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.9,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      const pos = squareToWorld(sq);
      mesh.position.set(pos.x, 0.058, pos.z);
      ctx.markersLayer.add(mesh);
    };

    if (lastMove) {
      addRing(lastMove.from, 0xfbbf24, 0.36, 0.44);
      addRing(lastMove.to, 0xfbbf24, 0.36, 0.44);
    }

    if (selectedSquare) {
      addRing(selectedSquare, 0x059669, 0.32, 0.46);
    }

    if (checkSquare) {
      addFlatDisc(checkSquare, 0xef4444, 0.44, 0.55);
    }

    if (hintMove) {
      addRing(hintMove.from, 0x4f46e5, 0.34, 0.46);
      addRing(hintMove.to, 0x4f46e5, 0.34, 0.46);
    }

    for (const sq of legalTargets) {
      if (boardMap[sq]) {
        addRing(sq, 0x10b981, 0.33, 0.45);
      } else {
        addFlatDisc(sq, 0x10b981, 0.14, 0.85);
      }
    }

    for (const starSq of targetStars) {
      const star = createStarMesh();
      const pos = squareToWorld(starSq);
      star.position.set(pos.x, 0.42, pos.z);
      ctx.markersLayer.add(star);
      ctx.stars.push(star);
    }
  }, [selectedSquare, legalTargets, lastMove, hintMove, targetStars, checkSquare, boardMap]);

  return (
    <div className={`relative w-full ${heightClassName} rounded-2xl overflow-hidden border border-slate-200 bg-[#F4F0E8] shadow-sm`}>
      <div
        ref={containerRef}
        className={`w-full h-full ${locked ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`}
      />

      {/* Top-left lightweight instruction & walking cue (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
        <div className="rounded-lg bg-white/95 border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
          {walkingStatus
            ? walkingStatus
            : locked
              ? 'Vista fija · Toca una pieza para caminar'
              : 'Arrastra para girar · Toca una pieza para caminar'}
        </div>
      </div>

      {/* Top-right camera lock toggle */}
      <button
        type="button"
        onClick={() => setLocked((v) => !v)}
        aria-pressed={locked}
        title={locked ? 'Permitir girar la cámara' : 'Dejar la vista quieta'}
        className={`absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors cursor-pointer ${
          locked
            ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
            : 'bg-white/95 border-slate-200 text-slate-700 hover:bg-slate-50'
        }`}
      >
        {locked ? <Lock className="w-3.5 h-3.5" /> : <LockOpen className="w-3.5 h-3.5" />}
        {locked ? 'Vista fija' : 'Fijar vista'}
      </button>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10 max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="rounded-lg bg-slate-900/90 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {dockOpen ? '▾ Ocultar cámara 3D' : '▴ Cámara 3D'}
        </button>

        {dockOpen && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-white/95 border border-slate-200 p-1.5 shadow-md">
            <button
              type="button"
              onClick={() => setCameraPreset('classic')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cameraPreset === 'classic'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Vista Clásica
            </button>
            <button
              type="button"
              onClick={() => setCameraPreset('top')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cameraPreset === 'top'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Desde Arriba
            </button>
            <button
              type="button"
              onClick={() => setCameraPreset('side')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cameraPreset === 'side'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Vista Lateral
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
