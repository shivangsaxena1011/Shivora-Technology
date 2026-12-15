"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Html,
  Lightformer,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

interface SparkCoreSceneProps {
  isMobile: boolean;
  scrollProgress: number;
}

type ModuleKey = "WEB" | "AI" | "SYSTEMS";

const MODULE_ACCENTS: Record<ModuleKey, string> = {
  WEB: "#A855F7",
  AI: "#F472B6",
  SYSTEMS: "#38BDF8",
};

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    float wave = sin(position.x * 4.5 + uTime * 2.1) *
                 cos(position.y * 4.5 - uTime * 1.7) *
                 sin(position.z * 4.5 + uTime * 1.4);
    vNoise = wave;
    vec3 displaced = position + normal * (wave * 0.045 * uIntensity);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.2);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2 + vNoise * 5.0);
    vec3 baseColor = mix(uColorA, uColorB, pulse);
    vec3 rimColor = mix(uColorB, vec3(1.0, 0.96, 1.0), 0.45);
    vec3 finalColor = mix(baseColor, rimColor, fresnel) * (1.15 + fresnel * 1.1) * uIntensity;
    gl_FragColor = vec4(finalColor, 0.96);
  }
`;

function ShaderEnergyCore({
  accentHex,
  boosted,
}: {
  accentHex: string;
  boosted: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const colorA = useMemo(() => new THREE.Color("#A855F7"), []);
  const colorB = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uColorA: { value: new THREE.Color("#A855F7") },
      uColorB: { value: new THREE.Color("#F472B6") },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uColorA.value.lerp(colorA, 0.08);
    matRef.current.uniforms.uColorB.value.lerp(colorB, 0.08);
    matRef.current.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uIntensity.value,
      boosted ? 1.45 : 1.05,
      0.08
    );
  });

  return (
    <mesh>
      <icosahedronGeometry args={[0.56, 4]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={CORE_VERTEX_SHADER}
        fragmentShader={CORE_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

interface VoxelSpec {
  id: string;
  basePos: [number, number, number];
  phase: number;
  hasAccent: boolean;
  accentColor: string;
}

function KineticMonolith({
  expanded,
  scrollProgress,
  activeAccent,
}: {
  expanded: boolean;
  scrollProgress: number;
  activeAccent: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const voxelRefs = useRef<Array<THREE.Group | null>>([]);

  const voxels = useMemo<VoxelSpec[]>(() => {
    const items: VoxelSpec[] = [];
    const coords = [-0.42, 0, 0.42];
    let idx = 0;
    for (const x of coords) {
      for (const y of coords) {
        for (const z of coords) {
          // Leave the exact center hollow so the GLSL core glows through fissures
          if (x === 0 && y === 0 && z === 0) continue;
          const isCorner =
            Math.abs(x) > 0 && Math.abs(y) > 0 && Math.abs(z) > 0;
          items.push({
            id: `${x}-${y}-${z}`,
            basePos: [x, y, z],
            phase: idx * 0.37,
            hasAccent: isCorner || idx % 5 === 0,
            accentColor: idx % 2 === 0 ? "#A855F7" : "#F472B6",
          });
          idx++;
        }
      }
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        Math.sin(t * 0.45) * 0.08,
        0.05
      );
    }

    const baseSpread = 1.06 + (expanded ? 0.26 : 0) + scrollProgress * 0.28;
    for (let i = 0; i < voxels.length; i++) {
      const ref = voxelRefs.current[i];
      if (!ref) continue;
      const spec = voxels[i];
      const wave = Math.sin(t * 1.45 + spec.phase) * 0.075;
      const factor = baseSpread + wave;
      ref.position.set(
        spec.basePos[0] * factor,
        spec.basePos[1] * factor,
        spec.basePos[2] * factor
      );
      const s = 1 + (expanded ? 0.04 : 0);
      ref.scale.setScalar(s);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.72, 0]}>
      <ShaderEnergyCore accentHex={activeAccent} boosted={expanded} />

      {voxels.map((spec, index) => (
        <group
          key={spec.id}
          ref={(el) => {
            voxelRefs.current[index] = el;
          }}
          position={spec.basePos}
        >
          <RoundedBox args={[0.36, 0.36, 0.36]} radius={0.045} smoothness={3}>
            <meshPhysicalMaterial
              color="#120B24"
              metalness={0.86}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.12}
              envMapIntensity={1.85}
            />
          </RoundedBox>
          {spec.hasAccent && (
            <mesh scale={[0.92, 0.92, 0.92]}>
              <boxGeometry args={[0.34, 0.34, 0.34]} />
              <meshStandardMaterial
                color={spec.accentColor}
                emissive={spec.accentColor}
                emissiveIntensity={expanded ? 1.3 : 0.75}
                wireframe
                transparent
                opacity={0.45}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

interface RisingCubeSpec {
  angle: number;
  radius: number;
  speed: number;
  yOffset: number;
  size: number;
  color: string;
}

function RisingMicroVoxels({ isMobile }: { isMobile: boolean }) {
  const refs = useRef<Array<THREE.Mesh | null>>([]);

  const cubes = useMemo<RisingCubeSpec[]>(() => {
    const count = isMobile ? 6 : 12;
    return Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2,
      radius: 1.15 + (i % 3) * 0.35,
      speed: 0.35 + (i % 4) * 0.1,
      yOffset: (i / count) * 2.2,
      size: 0.09 + (i % 3) * 0.035,
      color: i % 2 === 0 ? "#A855F7" : "#F472B6",
    }));
  }, [isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < cubes.length; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const c = cubes[i];
      const cycle = ((t * c.speed + c.yOffset) % 2.4) / 2.4; // 0 -> 1
      const y = -0.1 + cycle * 2.45;
      const theta = c.angle + t * 0.25;
      mesh.position.set(
        Math.cos(theta) * c.radius,
        y,
        Math.sin(theta) * c.radius
      );
      mesh.rotation.x += delta * 0.9;
      mesh.rotation.y += delta * 0.7;
      const fadeScale = Math.sin(cycle * Math.PI);
      mesh.scale.setScalar(Math.max(0.01, fadeScale));
    }
  });

  return (
    <group>
      {cubes.map((c, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
        >
          <boxGeometry args={[c.size, c.size, c.size]} />
          <meshStandardMaterial
            color="#190E30"
            emissive={c.color}
            emissiveIntensity={1.4}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function DeckKeycapModule({
  label,
  position,
  accentColor,
  active,
  onSelect,
  onHoverChange,
}: {
  label: ModuleKey;
  position: [number, number, number];
  accentColor: string;
  active: boolean;
  onSelect: () => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  const capRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(() => {
    if (!capRef.current) return;
    const targetY = hovered ? -0.035 : active ? -0.02 : 0;
    capRef.current.position.y = THREE.MathUtils.lerp(
      capRef.current.position.y,
      targetY,
      0.18
    );
  });

  return (
    <group position={position}>
      {/* Recessed glowing socket */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[0.58, 0.04, 0.58]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={hovered || active ? 1.8 : 0.7}
        />
      </mesh>

      {/* Interactive physical beveled keycap */}
      <group
        ref={capRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHoverChange(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onHoverChange(false);
          document.body.style.cursor = "auto";
        }}
      >
        <RoundedBox args={[0.52, 0.16, 0.52]} radius={0.045} smoothness={3}>
          <meshPhysicalMaterial
            color={active ? "#251447" : "#150D2A"}
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.9}
          />
        </RoundedBox>
        <mesh position={[0, 0.082, 0]}>
          <boxGeometry args={[0.28, 0.012, 0.04]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={hovered || active ? 2.1 : 1.0}
          />
        </mesh>
      </group>

      <Html
        position={[0, -0.24, 0.34]}
        center
        distanceFactor={8.5}
        style={{ pointerEvents: "none" }}
      >
        <div
          className="rounded border px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] whitespace-nowrap transition-colors"
          style={{
            borderColor:
              hovered || active ? accentColor : "rgba(255,255,255,0.16)",
            backgroundColor: "rgba(11, 7, 22, 0.9)",
            color: hovered || active ? accentColor : "#E2E8F0",
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

function ArchitecturalBase({
  activeModule,
  onSelectModule,
  onHoverModule,
}: {
  activeModule: ModuleKey;
  onSelectModule: (key: ModuleKey) => void;
  onHoverModule: (key: ModuleKey | null) => void;
}) {
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulse1Ref.current) {
      pulse1Ref.current.position.x = Math.sin(t * 1.4) * 1.45;
    }
    if (pulse2Ref.current) {
      pulse2Ref.current.position.z = Math.cos(t * 1.4) * 1.45;
    }
  });

  return (
    <group position={[0, -0.68, 0]}>
      {/* Main beveled obsidian deck */}
      <RoundedBox args={[3.4, 0.24, 3.4]} radius={0.09} smoothness={4}>
        <meshPhysicalMaterial
          color="#0F091D"
          metalness={0.88}
          roughness={0.24}
          clearcoat={0.85}
          clearcoatRoughness={0.15}
          envMapIntensity={1.5}
        />
      </RoundedBox>

      {/* Glowing perimeter trim */}
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[3.44, 0.025, 3.44]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive="#A855F7"
          emissiveIntensity={0.65}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Recessed center pedestal ring */}
      <mesh position={[0, 0.125, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 1.04, 48]} />
        <meshStandardMaterial
          color={MODULE_ACCENTS[activeModule]}
          emissive={MODULE_ACCENTS[activeModule]}
          emissiveIntensity={1.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Light-rail tracks + traveling data pulses */}
      <mesh position={[0, 0.122, 1.42]}>
        <boxGeometry args={[3.0, 0.012, 0.025]} />
        <meshStandardMaterial color="#2D1B54" />
      </mesh>
      <mesh ref={pulse1Ref} position={[0, 0.132, 1.42]}>
        <boxGeometry args={[0.35, 0.018, 0.035]} />
        <meshStandardMaterial
          color="#F472B6"
          emissive="#F472B6"
          emissiveIntensity={2.0}
        />
      </mesh>

      <mesh position={[1.42, 0.122, 0]}>
        <boxGeometry args={[0.025, 0.012, 3.0]} />
        <meshStandardMaterial color="#2D1B54" />
      </mesh>
      <mesh ref={pulse2Ref} position={[1.42, 0.132, 0]}>
        <boxGeometry args={[0.035, 0.018, 0.35]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive="#A855F7"
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* 3 Interactive 3D Keycap Modules */}
      <DeckKeycapModule
        label="WEB"
        position={[-0.95, 0.2, 1.05]}
        accentColor={MODULE_ACCENTS.WEB}
        active={activeModule === "WEB"}
        onSelect={() => onSelectModule("WEB")}
        onHoverChange={(h) => onHoverModule(h ? "WEB" : null)}
      />
      <DeckKeycapModule
        label="AI"
        position={[0.0, 0.2, 1.22]}
        accentColor={MODULE_ACCENTS.AI}
        active={activeModule === "AI"}
        onSelect={() => onSelectModule("AI")}
        onHoverChange={(h) => onHoverModule(h ? "AI" : null)}
      />
      <DeckKeycapModule
        label="SYSTEMS"
        position={[0.95, 0.2, 1.05]}
        accentColor={MODULE_ACCENTS.SYSTEMS}
        active={activeModule === "SYSTEMS"}
        onSelect={() => onSelectModule("SYSTEMS")}
        onHoverChange={(h) => onHoverModule(h ? "SYSTEMS" : null)}
      />
    </group>
  );
}

function NexusEngineRig({ isMobile, scrollProgress }: SparkCoreSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const glassRingRef = useRef<THREE.Mesh>(null);
  const [monolithHovered, setMonolithHovered] = useState(false);
  const [hoveredModule, setHoveredModule] = useState<ModuleKey | null>(null);
  const [selectedModule, setSelectedModule] = useState<ModuleKey>("AI");

  const activeModule = hoveredModule ?? selectedModule;
  const activeAccent = MODULE_ACCENTS[activeModule];

  useFrame((state, delta) => {
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (rigRef.current) {
      const targetRotY = px * 0.22 + scrollProgress * 0.4;
      const targetRotX = -py * 0.12 + scrollProgress * 0.14;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        0.06
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        0.06
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        -0.1 - scrollProgress * 0.35,
        0.06
      );
    }

    if (glassRingRef.current) {
      glassRingRef.current.rotation.z += delta * 0.28;
    }
  });

  return (
    <group
      ref={rigRef}
      scale={isMobile ? 0.72 : 0.94}
      onPointerOver={() => setMonolithHovered(true)}
      onPointerOut={() => setMonolithHovered(false)}
    >
      <Float speed={1.35} rotationIntensity={0.08} floatIntensity={0.18}>
        <KineticMonolith
          expanded={monolithHovered || hoveredModule !== null}
          scrollProgress={scrollProgress}
          activeAccent={activeAccent}
        />

        {/* Tilted Iridescent Glass Orbit Ring */}
        <mesh
          ref={glassRingRef}
          position={[0, 0.72, 0]}
          rotation={[Math.PI / 2.7, -0.35, 0]}
        >
          <torusGeometry args={[1.45, 0.045, 24, 96]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            metalness={0.1}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={1}
            iridescenceIOR={1.65}
            envMapIntensity={2.2}
          />
        </mesh>
      </Float>

      <RisingMicroVoxels isMobile={isMobile} />

      <ArchitecturalBase
        activeModule={activeModule}
        onSelectModule={setSelectedModule}
        onHoverModule={setHoveredModule}
      />

      <Sparkles
        count={isMobile ? 22 : 48}
        scale={[4.5, 3.6, 4.5]}
        size={1.6}
        speed={0.25}
        opacity={0.5}
        color={activeAccent}
      />
    </group>
  );
}

export default function SparkCoreScene({
  isMobile,
  scrollProgress,
}: SparkCoreSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [4.2, 3.0, 5.4], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#F8FAFC" />
      <pointLight position={[-3, 3, 2]} intensity={18} color="#A855F7" />
      <pointLight position={[3, 1.5, -2]} intensity={14} color="#F472B6" />

      {/* Procedural Studio HDRI Reflections (zero external downloads) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFFFFF"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color="#A855F7"
          position={[-5, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#F472B6"
          position={[5, 2, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#38BDF8"
          position={[0, 3, -5]}
          scale={4}
        />
      </Environment>

      <NexusEngineRig isMobile={isMobile} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
