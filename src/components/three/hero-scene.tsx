"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Line,
  OrbitControls,
  RoundedBox,
  Sparkles,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";
import { PROFILE_DATA } from "@/data/profile";

const NODE_COORDS: [number, number, number][] = [
  [2.15, 0.95, 0.45],
  [-2.1, 1.05, -0.35],
  [1.95, -1.25, -0.45],
  [-1.95, -1.15, 0.55],
  [0.25, 1.85, -0.45],
  [-0.35, -1.8, 0.4],
  [1.55, 1.45, -0.9],
  [-1.55, -1.35, -0.85],
];

const EDGE_PAIRS: [number, number][] = [
  [0, 4],
  [0, 2],
  [0, 6],
  [1, 4],
  [1, 3],
  [2, 5],
  [3, 5],
  [3, 7],
  [4, 6],
  [5, 7],
  [1, 7],
  [2, 6],
];

const PACKET_ROUTES: Array<{
  edgeIndex: number;
  speed: number;
  offset: number;
  color: string;
}> = [
  { edgeIndex: 0, speed: 0.42, offset: 0.0, color: "#477BFF" },
  { edgeIndex: 4, speed: 0.36, offset: 0.35, color: "#9875FF" },
  { edgeIndex: 7, speed: 0.48, offset: 0.65, color: "#F4F6FF" },
  { edgeIndex: 9, speed: 0.4, offset: 0.2, color: "#477BFF" },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function createRoundedAlphaMask(width = 512, height = 400, radius = 42) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(width - radius, 0);
  ctx.quadraticCurveTo(width, 0, width, radius);
  ctx.lineTo(width, height - radius);
  ctx.quadraticCurveTo(width, height, width - radius, height);
  ctx.lineTo(radius, height);
  ctx.quadraticCurveTo(0, height, 0, height - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();

  ctx.fillStyle = "#ffffff";
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createBackplateTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 512, 400);
  grad.addColorStop(0, "#080B18");
  grad.addColorStop(1, "#10162B");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 400);

  ctx.strokeStyle = "rgba(71, 123, 255, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 472, 360);

  ctx.strokeStyle = "rgba(152, 117, 255, 0.45)";
  ctx.beginPath();
  ctx.arc(256, 175, 58, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#477BFF";
  ctx.font = "700 44px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("JT", 256, 190);

  ctx.fillStyle = "#F4F6FF";
  ctx.font = "700 22px sans-serif";
  ctx.fillText("DATA MEETS QUALITY.", 256, 275);

  ctx.fillStyle = "#9299AE";
  ctx.font = "500 15px sans-serif";
  ctx.fillText("Joseph Ananda Tristan · UMN", 256, 308);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function DataPacket({
  start,
  end,
  speed,
  offset,
  color,
}: {
  start: [number, number, number];
  end: [number, number, number];
  speed: number;
  offset: number;
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startVec = useMemo(() => new THREE.Vector3(...start), [start]);
  const endVec = useMemo(() => new THREE.Vector3(...end), [end]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = (state.clock.elapsedTime * speed + offset) % 1;
    const alpha = t < 0.5 ? t * 2 : (1 - t) * 2;
    meshRef.current.position.lerpVectors(startVec, endVec, alpha);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.044, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
      />
    </mesh>
  );
}

function PortraitMonolith({ hovered, isMobile, calmMode }: { hovered: boolean; isMobile: boolean; calmMode: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);

  const rawTexture = useTexture(PROFILE_DATA.avatarPath);

  const portraitTexture = useMemo(() => {
    const cloned = rawTexture.clone();
    cloned.colorSpace = THREE.SRGBColorSpace;
    cloned.wrapS = THREE.ClampToEdgeWrapping;
    cloned.wrapT = THREE.ClampToEdgeWrapping;

    // Cover-fit 3:2 photo cleanly onto 2.40 x 1.92 portrait card plane
    const planeAspect = 2.4 / 1.92; // 1.25
    const img = cloned.image as { width?: number; height?: number } | undefined;
    const imgAspect =
      img?.width && img?.height ? img.width / img.height : 1.5;

    if (imgAspect > planeAspect) {
      const repeatX = planeAspect / imgAspect;
      cloned.repeat.set(repeatX, 1);
      cloned.offset.set((1 - repeatX) / 2, 0);
    } else {
      const repeatY = imgAspect / planeAspect;
      cloned.repeat.set(1, repeatY);
      cloned.offset.set(0, (1 - repeatY) / 2);
    }
    cloned.needsUpdate = true;
    return cloned;
  }, [rawTexture]);

  const alphaMask = useMemo(() => createRoundedAlphaMask(), []);
  const backTexture = useMemo(() => createBackplateTexture(), []);

  useEffect(() => {
    return () => {
      portraitTexture.dispose();
      alphaMask?.dispose();
      backTexture?.dispose();
    };
  }, [portraitTexture, alphaMask, backTexture]);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 64 : 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.55 + seededRandom(i * 3 + 1) * 2.15;
      const theta = seededRandom(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(i * 3 + 3) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetScale = hovered ? 1.05 : 1.0;
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        0.08
      );
      groupRef.current.scale.setScalar(nextScale);

      // Gentle alive sway + interactive pointer tilt while keeping face forward
      const targetRotX = state.pointer.y * 0.16;
      const sway = calmMode ? 0 : Math.sin(t * 0.55) * 0.16;
      const targetRotY = sway + state.pointer.x * 0.24;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.05
      );
    }

    const ringFactor = calmMode ? 0.25 : 1;
    if (ringARef.current) {
      ringARef.current.rotation.z -= dt * 0.26 * ringFactor;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x += dt * 0.18 * ringFactor;
      ringBRef.current.rotation.y += dt * 0.12 * ringFactor;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y -= dt * 0.2 * ringFactor;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={calmMode ? 0.5 : 1.5} rotationIntensity={calmMode ? 0.02 : 0.08} floatIntensity={calmMode ? 0.12 : 0.32}>
        {/* Outer Glowing Metallic-Glass Monolith Frame */}
        <RoundedBox args={[2.58, 2.1, 0.11]} radius={0.14} smoothness={5}>
          <meshPhysicalMaterial
            color="#0C1226"
            emissive="#477BFF"
            emissiveIntensity={hovered ? 0.34 : 0.2}
            roughness={0.18}
            metalness={0.65}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </RoundedBox>

        {/* Electric Blue accent inner bezel */}
        <RoundedBox args={[2.64, 2.16, 0.04]} radius={0.15} smoothness={4}>
          <meshStandardMaterial
            color="#477BFF"
            emissive="#477BFF"
            emissiveIntensity={hovered ? 0.95 : 0.55}
            transparent
            opacity={0.32}
          />
        </RoundedBox>

        {/* Front Portrait Photo Plane */}
        <mesh position={[0, 0, 0.062]}>
          <planeGeometry args={[2.4, 1.92]} />
          <meshStandardMaterial
            map={portraitTexture}
            alphaMap={alphaMask ?? undefined}
            transparent
            roughness={0.32}
            metalness={0.05}
          />
        </mesh>

        {/* Back Holographic Crest Plane (visible when orbiting 360°) */}
        <mesh position={[0, 0, -0.062]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.4, 1.92]} />
          <meshStandardMaterial
            map={backTexture ?? undefined}
            alphaMap={alphaMask ?? undefined}
            transparent
            roughness={0.25}
            metalness={0.25}
          />
        </mesh>

        {/* 4 Corner Telemetry Accents */}
        {[
          [-1.24, 0.98, 0.08],
          [1.24, 0.98, 0.08],
          [-1.24, -0.98, 0.08],
          [1.24, -0.98, 0.08],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#477BFF" : "#9875FF"}
              emissive={idx % 2 === 0 ? "#477BFF" : "#9875FF"}
              emissiveIntensity={1.1}
            />
          </mesh>
        ))}

        {/* Orbital Rings encircling the portrait */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.5, Math.PI / 7, 0]}>
          <torusGeometry args={[1.95, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#9875FF"
            emissive="#9875FF"
            emissiveIntensity={0.7}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, Math.PI / 4, 0]}>
          <torusGeometry args={[2.18, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#477BFF"
            emissive="#477BFF"
            emissiveIntensity={0.65}
            transparent
            opacity={0.85}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[Math.PI / 2.1, -Math.PI / 6, 0]}>
          <torusGeometry args={[2.42, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#F4F6FF"
            emissive="#F4F6FF"
            emissiveIntensity={0.25}
            transparent
            opacity={0.32}
          />
        </mesh>

        {/* Orbiting Data & QA Nodes */}
        {NODE_COORDS.map((pos, index) => {
          const isBlue = index % 2 === 0;
          return (
            <mesh key={index} position={pos}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color={isBlue ? "#477BFF" : "#9875FF"}
                emissive={isBlue ? "#477BFF" : "#9875FF"}
                emissiveIntensity={hovered ? 1.25 : 0.9}
              />
            </mesh>
          );
        })}

        {EDGE_PAIRS.map(([from, to], idx) => {
          const start = NODE_COORDS[from];
          const end = NODE_COORDS[to];
          if (!start || !end) return null;
          return (
            <Line
              key={idx}
              points={[start, end]}
              color={idx % 2 === 0 ? "#477BFF" : "#9875FF"}
              lineWidth={1.05}
              transparent
              opacity={hovered ? 0.45 : 0.3}
            />
          );
        })}

        {PACKET_ROUTES.map((packet, idx) => {
          const pair = EDGE_PAIRS[packet.edgeIndex];
          if (!pair) return null;
          const start = NODE_COORDS[pair[0]];
          const end = NODE_COORDS[pair[1]];
          if (!start || !end) return null;
          return (
            <DataPacket
              key={idx}
              start={start}
              end={end}
              speed={packet.speed}
              offset={packet.offset}
              color={packet.color}
            />
          );
        })}
      </Float>

      <Sparkles
        count={isMobile ? 20 : 46}
        scale={5.2}
        size={1.6}
        speed={calmMode ? 0.1 : 0.35}
        color="#9875FF"
        opacity={0.55}
      />

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#9299AE"
          size={0.034}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroScene({ isInView = true, isCoarsePointer = false, calmMode = false }: { isInView?: boolean; isCoarsePointer?: boolean; calmMode?: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={isCoarsePointer ? "h-full w-full touch-pan-y" : "h-full w-full cursor-grab active:cursor-grabbing"}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        frameloop={isInView ? "always" : "demand"}
        dpr={isCoarsePointer ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, 5.75], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={1.15} />
        <pointLight position={[4, 4, 5]} intensity={24} color="#477BFF" />
        <pointLight position={[-4, -3, 4]} intensity={18} color="#9875FF" />
        <directionalLight position={[0, 3, 5]} intensity={1.15} color="#F4F6FF" />
        <Suspense fallback={null}>
          <PortraitMonolith hovered={hovered} isMobile={isCoarsePointer} calmMode={calmMode} />
        </Suspense>
        {!isCoarsePointer ? (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
          />
        ) : null}
      </Canvas>
    </div>
  );
}