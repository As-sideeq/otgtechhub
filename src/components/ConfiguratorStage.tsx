import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { motion, useInView } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

// Self-hosted Draco decoder (see /public/draco) — keeps model loading inside
// our own CSP instead of reaching out to Google's gstatic.com by default.
useGLTF.setDecoderPath("/draco/");

type ProductKey = "extinguisher" | "isolator" | "chair";

const products: { key: ProductKey; label: string }[] = [
  { key: "extinguisher", label: "Fire Extinguisher" },
  { key: "isolator", label: "Glute Isolator" },
  { key: "chair", label: "Chair" },
];

const MODEL_URL: Record<ProductKey, string> = {
  extinguisher: "/models/fire-extinguisher.glb",
  isolator: "/models/elite-glute.glb",
  chair: "/models/chair.glb",
};

// Only the default model is fetched up-front. The others (several MB each) are
// warmed in the background on desktop only; on phones/tablets or with Data Saver
// on they load when their tab is tapped, so we don't burn mobile data.
useGLTF.preload(MODEL_URL.extinguisher);

const CAMERA_POSITION: [number, number, number] = [0, 0.5, 4.2];
const CAMERA_FOV = 38;

/**
 * How much of the visible frame a model may fill.
 *
 * On desktop the <Canvas> is drawn 12% larger than the visible frame on every
 * side (see `lg:-inset-[12%]` below) so a model that tilts while dragging is
 * never clipped by the canvas edge. The model is then fitted to 96% of the
 * *frame*: 0.96 / (1 + 2 * 0.12). Keep the two numbers in sync.
 */
const DESKTOP_FILL = 0.96 / 1.24;
/**
 * Below lg the stage is its own block under the hero text (no oversized canvas),
 * so the model gets a little less of the frame to leave room for tilting.
 */
const MOBILE_FILL = 0.74;

/** Rotation state shared between the DOM drag handlers and the render loop. */
type DragState = {
  dragging: boolean;
  lastX: number;
  lastY: number;
  rotY: number;
  rotX: number;
};

type Prepared = {
  /** Model centred on the origin, at its authored size. */
  root: THREE.Group;
  /** Height (y extent) of the model. */
  height: number;
  /** Furthest any vertex is from the vertical axis: the footprint radius at any rotation. */
  radius: number;
};

/** Clone the model (materials/textures stay exactly as authored), centre it, and measure it. */
function prepareModel(source: THREE.Group): Prepared {
  const cloned = source.clone(true);
  cloned.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });

  const box = new THREE.Box3().setFromObject(cloned, true);
  const center = box.getCenter(new THREE.Vector3());
  cloned.position.sub(center);

  const root = new THREE.Group();
  root.add(cloned);
  root.updateMatrixWorld(true);

  let maxR2 = 0;
  const v = new THREE.Vector3();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const position = mesh.geometry.getAttribute("position");
    if (!position) return;
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
      const d = v.x * v.x + v.z * v.z;
      if (d > maxR2) maxR2 = d;
    }
  });

  return {
    root,
    height: box.max.y - box.min.y || 1,
    radius: Math.sqrt(maxR2) || 0.5,
  };
}

/**
 * Scale at which the model, at any rotation around its vertical axis, fills
 * `fill` of the view (1 = touches the edge). Projects a cylinder that bounds the
 * model through the real camera, so perspective is accounted for exactly.
 */
function fitScale(p: Prepared, aspect: number, fill: number): number {
  const cam = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 100);
  cam.position.set(...CAMERA_POSITION);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();

  const half = p.height / 2;
  const points: THREE.Vector3[] = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    const x = Math.cos(a) * p.radius;
    const z = Math.sin(a) * p.radius;
    points.push(new THREE.Vector3(x, -half, z), new THREE.Vector3(x, half, z));
  }

  const v = new THREE.Vector3();
  let scale = 1;
  // Perspective makes the relationship non-linear, so converge in a few passes.
  for (let i = 0; i < 8; i++) {
    let m = 0;
    for (const q of points) {
      v.copy(q).multiplyScalar(scale).project(cam);
      m = Math.max(m, Math.abs(v.x), Math.abs(v.y));
    }
    if (m <= 0) break;
    scale *= fill / m;
  }
  return scale;
}

function Scene({
  productKey,
  drag,
  fill,
}: {
  productKey: ProductKey;
  drag: MutableRefObject<DragState>;
  fill: number;
}) {
  const gltf = useGLTF(MODEL_URL[productKey]) as unknown as { scene: THREE.Group };
  const { width, height } = useThree((state) => state.size);

  const prepared = useMemo(() => prepareModel(gltf.scene), [gltf.scene]);
  const scale = useMemo(
    () => fitScale(prepared, height > 0 ? width / height : 1, fill),
    [prepared, width, height, fill]
  );

  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const d = drag.current;
    if (!d.dragging) {
      d.rotY += delta * 0.3; // idle auto-rotation
      d.rotX += (0 - d.rotX) * Math.min(1, delta * 2); // ease the tilt back to level
    }
    const k = Math.min(1, delta * 8);
    g.rotation.y += (d.rotY - g.rotation.y) * k;
    g.rotation.x += (d.rotX - g.rotation.x) * k;
  });

  const scaledHeight = prepared.height * scale;
  const scaledRadius = prepared.radius * scale;

  return (
    <>
      <group ref={groupRef}>
        <group scale={scale}>
          <primitive object={prepared.root} />
        </group>
      </group>
      <ContactShadows
        position={[0, -scaledHeight / 2 - 0.01, 0]}
        opacity={0.45}
        scale={Math.max(3, scaledRadius * 5)}
        blur={2.5}
        far={scaledHeight + 0.5}
      />
    </>
  );
}

/**
 * Interactive 3D stage for the hero. Fills its parent (the hero decides the
 * frame size) and scales every product to fit inside it. Dragging rotates the
 * product (mouse and touch). Vertical swipes on touch devices still scroll.
 */
export function ConfiguratorStage() {
  const [productKey, setProductKey] = useState<ProductKey>("extinguisher");
  const [hintVisible, setHintVisible] = useState(true);
  const [grabbing, setGrabbing] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const wrapRef = useRef<HTMLDivElement>(null);
  // Stop rendering while the hero is scrolled off-screen (saves battery on phones).
  const inView = useInView(wrapRef, { margin: "120px 0px" });
  const drag = useRef<DragState>({ dragging: false, lastX: 0, lastY: 0, rotY: 0.6, rotX: 0 });

  // Warm the other models in the background, on desktop without Data Saver only.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!isDesktop || conn?.saveData) return;
    useGLTF.preload(MODEL_URL.isolator);
    useGLTF.preload(MODEL_URL.chair);
  }, [isDesktop]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    // Let the product switcher buttons behave like normal buttons.
    if ((e.target as HTMLElement).closest("button")) return;
    const d = drag.current;
    d.dragging = true;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrabbing(true);
    setHintVisible(false);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.dragging) return;
    d.rotY += (e.clientX - d.lastX) * 0.012;
    d.rotX = Math.max(-0.45, Math.min(0.45, d.rotX + (e.clientY - d.lastY) * 0.006));
    d.lastX = e.clientX;
    d.lastY = e.clientY;
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.dragging) return;
    drag.current.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setGrabbing(false);
  }

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full select-none ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/*
        On desktop the canvas is 12% bigger than the frame on every side (see DESKTOP_FILL).
        Below lg it fills the block, minus a strip at the bottom reserved for the product switcher.
      */}
      <div className="absolute inset-x-0 top-0 bottom-16 lg:-inset-[12%]">
        <Canvas
          frameloop={inView ? "always" : "never"}
          shadows
          dpr={[1, 1.75]}
          camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
          gl={{ antialias: true, powerPreference: "low-power" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 4, 2]} intensity={1.6} castShadow />
            <directionalLight position={[-3, 2, -2]} intensity={0.5} />
            <Scene productKey={productKey} drag={drag} fill={isDesktop ? DESKTOP_FILL : MOBILE_FILL} />
            {/*
              Procedural studio lighting built from Lightformers. The built-in
              `preset="studio"` downloads an .hdr file from raw.githack.com at
              runtime, which the Content-Security-Policy blocks on Netlify (that
              made the whole 3D stage fail). This version needs no network.
            */}
            <Environment resolution={256} frames={1}>
              <Lightformer form="rect" intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
              <Lightformer form="rect" intensity={1.6} position={[0, 1.5, 6]} scale={[10, 4, 1]} />
              <Lightformer form="rect" intensity={1.4} position={[-6, 1.5, 0]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} />
              <Lightformer form="rect" intensity={1.4} position={[6, 1.5, 0]} rotation-y={-Math.PI / 2} scale={[10, 4, 1]} />
              <Lightformer form="rect" intensity={0.8} position={[0, 1.5, -6]} rotation-y={Math.PI} scale={[10, 4, 1]} />
              <Lightformer form="ring" intensity={1.2} position={[0, 3, -4]} scale={4} />
            </Environment>
          </Suspense>
        </Canvas>
      </div>

      {hintVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-[4.75rem] lg:bottom-3 left-1/2 -translate-x-1/2 text-[12px] text-vellum/80 bg-ink/60 px-3 py-1.5 rounded-full pointer-events-none"
        >
          Drag to rotate
        </motion.div>
      )}

      {/* Below the frame on desktop, at the bottom of the backdrop on smaller screens. */}
      <div className="absolute bottom-3 lg:bottom-auto lg:top-full lg:mt-5 left-1/2 -translate-x-1/2 max-w-[calc(100%-1rem)] flex items-center gap-1 bg-ink/60 backdrop-blur-sm rounded-full p-1 border border-hairline-dark">
        {products.map((p) => (
          <button
            key={p.key}
            onClick={() => setProductKey(p.key)}
            className={`px-2.5 sm:px-4 py-2 lg:py-1.5 text-[12px] font-medium rounded-full transition-all duration-300 whitespace-nowrap cursor-pointer ${
              productKey === p.key
                ? "bg-brass text-ink shadow-glow"
                : "text-vellum/70 hover:text-vellum hover:bg-vellum/10"
            }`}
            aria-pressed={productKey === p.key}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
