"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

export type ModuleKey = "WEB" | "AI" | "SYSTEMS";

interface SparkCoreSceneProps {
  isMobile: boolean;
  isInView: boolean;
  scrollProgress: number;
  activeModule: ModuleKey;
  onSelectModule: (key: ModuleKey) => void;
}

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
    float wave = sin(position.x * 5.0 + uTime * 2.2) *
                 cos(position.y * 5.0 - uTime * 1.8) *
                 sin(position.z * 5.0 + uTime * 1.5);
    vNoise = wave;
    vec3 displaced = position + normal * (wave * 0.036 * uIntensity);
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
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.1);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.4 + vNoise * 5.0);
    vec3 baseColor = mix(uColorA, uColorB, pulse);
    vec3 rimColor = mix(uColorB, vec3(1.0, 0.96, 1.0), 0.45);
    vec3 finalColor = mix(baseColor, rimColor, fresnel) * (1.1 + fresnel * 1.15) * uIntensity;
    gl_FragColor = vec4(finalColor, 0.96);
  }
`;

/**
 * Layer 1 (Top): Floating Web Interface & Live Analytics Dashboard Plane
 */
function WebInterfaceLayer({
  active,
  hovered,
  onSelect,
  onHover,
}: {
  active: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (state: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const barRefs = useRef<Array<THREE.Mesh | null>>([]);
  const emphasized = active || hovered;

  const bars = useMemo(
    () => [
      { x: -0.05, baseH: 0.24, color: "#A855F7", phase: 0.0 },
      { x: 0.16, baseH: 0.42, color: "#C084FC", phase: 0.9 },
      { x: 0.37, baseH: 0.31, color: "#F472B6", phase: 1.7 },
      { x: 0.58, baseH: 0.54, color: "#38BDF8", phase: 2.4 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = 0.92 + (emphasized ? 0.1 : 0) + Math.sin(t * 1.15) * 0.035;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.1
      );
    }

    for (let i = 0; i < bars.length; i++) {
      const mesh = barRefs.current[i];
      if (!mesh) continue;
      const spec = bars[i];
      const wave = 1 + Math.sin(t * 1.9 + spec.phase) * 0.14;
      const boost = emphasized ? 1.18 : 0.88;
      const scaleY = wave * boost;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, scaleY, 0.12);
      mesh.position.y = -0.28 + (spec.baseH * mesh.scale.y) / 2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-0.08, 0.92, 0.22]}
      rotation={[0.1, -0.22, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
    >
      {/* Frosted glass web viewport frame */}
      <RoundedBox args={[1.95, 1.05, 0.06]} radius={0.04} smoothness={2}>
        <meshStandardMaterial
          color={emphasized ? "#1C1036" : "#120A24"}
          metalness={0.62}
          roughness={0.2}
          transparent
          opacity={0.9}
          envMapIntensity={1.6}
        />
      </RoundedBox>

      {/* Luminous top edge highlight */}
      <mesh position={[0, 0.525, 0]}>
        <boxGeometry args={[1.85, 0.016, 0.07]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive="#A855F7"
          emissiveIntensity={emphasized ? 2.2 : 0.85}
        />
      </mesh>

      {/* Browser / Portal Header Strip */}
      <mesh position={[0, 0.36, 0.036]}>
        <boxGeometry args={[1.72, 0.1, 0.012]} />
        <meshStandardMaterial color="#1F123A" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* 3 Header window control dots */}
      {[-0.76, -0.68, -0.6].map((xPos, idx) => (
        <mesh key={xPos} position={[xPos, 0.36, 0.046]}>
          <sphereGeometry args={[0.02, 12, 12]} />
          <meshStandardMaterial
            color={idx === 0 ? "#F472B6" : idx === 1 ? "#A855F7" : "#38BDF8"}
            emissive={idx === 0 ? "#F472B6" : idx === 1 ? "#A855F7" : "#38BDF8"}
            emissiveIntensity={emphasized ? 1.8 : 0.9}
          />
        </mesh>
      ))}

      {/* Left UI layout skeleton blocks (Navigation / Cards) */}
      <mesh position={[-0.56, 0.11, 0.038]}>
        <boxGeometry args={[0.52, 0.24, 0.014]} />
        <meshStandardMaterial
          color="#26174A"
          emissive="#A855F7"
          emissiveIntensity={emphasized ? 0.55 : 0.2}
        />
      </mesh>
      <mesh position={[-0.56, -0.18, 0.038]}>
        <boxGeometry args={[0.52, 0.22, 0.014]} />
        <meshStandardMaterial color="#1D1138" metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Right Analytics Dashboard Card Backdrop */}
      <mesh position={[0.31, -0.02, 0.035]}>
        <boxGeometry args={[1.05, 0.58, 0.01]} />
        <meshStandardMaterial color="#170E2E" metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Live 3D Chart Bars */}
      {bars.map((bar, idx) => (
        <mesh
          key={bar.x}
          ref={(el) => {
            barRefs.current[idx] = el;
          }}
          position={[bar.x, -0.28 + bar.baseH / 2, 0.055]}
        >
          <boxGeometry args={[0.12, bar.baseH, 0.035]} />
          <meshStandardMaterial
            color={bar.color}
            emissive={bar.color}
            emissiveIntensity={emphasized ? 1.7 : 0.75}
            metalness={0.35}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Layer 2 (Center): AI Workflow & Automation Core with 3 Orbiting Pipeline Nodes
 */
function AiWorkflowCoreLayer({
  active,
  hovered,
  activeAccent,
  onSelect,
  onHover,
}: {
  active: boolean;
  hovered: boolean;
  activeAccent: string;
  onSelect: () => void;
  onHover: (state: boolean) => void;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<Array<THREE.Group | null>>([]);
  const emphasized = active || hovered;

  const colorA = useMemo(() => new THREE.Color("#A855F7"), []);
  const colorB = useMemo(() => new THREE.Color(activeAccent), [activeAccent]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uColorA: { value: new THREE.Color("#A855F7") },
      uColorB: { value: new THREE.Color("#F472B6") },
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uColorA.value.lerp(colorA, 0.08);
      matRef.current.uniforms.uColorB.value.lerp(colorB, 0.08);
      matRef.current.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uIntensity.value,
        emphasized ? 1.45 : 1.0,
        0.08
      );
    }

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += delta * (emphasized ? 0.5 : 0.25);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (emphasized ? 0.55 : 0.28);
    }

    const orbitRadius = emphasized ? 1.24 : 1.12;
    const speed = emphasized ? 0.95 : 0.55;
    for (let i = 0; i < 3; i++) {
      const node = nodeRefs.current[i];
      if (!node) continue;
      const theta = t * speed + (i * Math.PI * 2) / 3;
      node.position.set(
        Math.cos(theta) * orbitRadius,
        Math.sin(theta * 2) * 0.1,
        Math.sin(theta) * orbitRadius
      );
      node.rotation.y += delta * 1.2;
    }
  });

  const nodeColors = ["#A855F7", "#F472B6", "#38BDF8"];

  return (
    <group
      position={[0, 0.02, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
    >
      {/* Procedural GLSL AI Reasoning Core */}
      <group ref={coreGroupRef}>
        <mesh>
          <icosahedronGeometry args={[0.38, 2]} />
          <shaderMaterial
            ref={matRef}
            vertexShader={CORE_VERTEX_SHADER}
            fragmentShader={CORE_FRAGMENT_SHADER}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Outer geometric AI cage */}
        <mesh scale={emphasized ? 1.14 : 1.05}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#F472B6"
            emissive={emphasized ? "#F472B6" : "#A855F7"}
            emissiveIntensity={emphasized ? 1.4 : 0.65}
            wireframe
            transparent
            opacity={0.48}
          />
        </mesh>
      </group>

      {/* Tilted Iridescent Automation Orbit Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.35, -0.24, 0]}>
        <torusGeometry args={[1.15, 0.028, 20, 84]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          metalness={0.12}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
          iridescence={1}
          iridescenceIOR={1.65}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* 3 Orbiting Pipeline Nodes: Capture -> Process -> Deliver */}
      {nodeColors.map((col, idx) => (
        <group
          key={col}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
        >
          <mesh>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#1A0F2E"
              emissive={col}
              emissiveIntensity={emphasized ? 2.1 : 1.1}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Layer 3 (Foundation): Custom Software Modules, CRM/ERP Blocks & API Conduits
 */
function SystemFoundationLayer({
  active,
  hovered,
  activeAccent,
  onSelect,
  onHover,
}: {
  active: boolean;
  hovered: boolean;
  activeAccent: string;
  onSelect: () => void;
  onHover: (state: boolean) => void;
}) {
  const blocksRef = useRef<Array<THREE.Group | null>>([]);
  const pulseXRef = useRef<THREE.Mesh>(null);
  const pulseZRef = useRef<THREE.Mesh>(null);
  const streamRefs = useRef<Array<THREE.Mesh | null>>([]);
  const emphasized = active || hovered;

  const systemBlocks = useMemo(
    () => [
      { pos: [-0.95, 0.22, 0.35] as [number, number, number], size: [0.68, 0.26, 0.54] as [number, number, number], accent: "#38BDF8" },
      { pos: [0.0, 0.2, 0.72] as [number, number, number], size: [0.76, 0.22, 0.48] as [number, number, number], accent: "#A855F7" },
      { pos: [0.95, 0.25, 0.32] as [number, number, number], size: [0.68, 0.32, 0.54] as [number, number, number], accent: "#38BDF8" },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < systemBlocks.length; i++) {
      const grp = blocksRef.current[i];
      if (!grp) continue;
      const baseY = systemBlocks[i].pos[1];
      const targetY = baseY + (emphasized ? 0.08 + Math.sin(t * 2 + i) * 0.02 : 0);
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, 0.14);
    }

    if (pulseXRef.current) {
      pulseXRef.current.position.x = Math.sin(t * 1.8) * 1.1;
    }
    if (pulseZRef.current) {
      pulseZRef.current.position.z = Math.cos(t * 1.6) * 0.78;
    }

    for (let i = 0; i < 3; i++) {
      const packet = streamRefs.current[i];
      if (!packet) continue;
      const cycle = ((t * (0.6 + i * 0.12) + i * 0.33) % 1);
      packet.position.y = -0.62 + cycle * 1.48;
      const fade = Math.sin(cycle * Math.PI);
      packet.scale.setScalar(Math.max(0.05, fade));
    }
  });

  const conduitXs = [-0.62, 0, 0.62];

  return (
    <group
      position={[0, -0.82, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
    >
      {/* Main architectural obsidian platform */}
      <RoundedBox args={[3.15, 0.18, 2.3]} radius={0.07} smoothness={2}>
        <meshStandardMaterial
          color="#0F091D"
          metalness={0.86}
          roughness={0.22}
          envMapIntensity={1.5}
        />
      </RoundedBox>

      {/* Active perimeter rim */}
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[3.19, 0.022, 2.34]} />
        <meshStandardMaterial
          color={activeAccent}
          emissive={activeAccent}
          emissiveIntensity={emphasized ? 1.35 : 0.6}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Center connection ring beneath AI core */}
      <mesh position={[0, 0.095, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.72, 48]} />
        <meshStandardMaterial
          color={activeAccent}
          emissive={activeAccent}
          emissiveIntensity={emphasized ? 1.5 : 0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3 Modular Software System Blocks (CRM, API Bridge, Database/ERP) */}
      {systemBlocks.map((block, idx) => (
        <group
          key={idx}
          ref={(el) => {
            blocksRef.current[idx] = el;
          }}
          position={block.pos}
        >
          <RoundedBox args={block.size} radius={0.04} smoothness={2}>
            <meshStandardMaterial
              color={emphasized ? "#1D113A" : "#150D2A"}
              metalness={0.8}
              roughness={0.18}
              envMapIntensity={1.7}
            />
          </RoundedBox>
          <mesh position={[0, block.size[1] / 2 + 0.008, 0]}>
            <boxGeometry args={[block.size[0] * 0.65, 0.016, 0.05]} />
            <meshStandardMaterial
              color={block.accent}
              emissive={block.accent}
              emissiveIntensity={emphasized ? 2.2 : 0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Horizontal API circuit tracks & traveling signals */}
      <mesh position={[0, 0.096, 1.02]}>
        <boxGeometry args={[2.5, 0.012, 0.024]} />
        <meshStandardMaterial color="#2D1B54" />
      </mesh>
      <mesh ref={pulseXRef} position={[0, 0.105, 1.02]}>
        <boxGeometry args={[0.3, 0.016, 0.032]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={2.0}
        />
      </mesh>

      <mesh position={[1.38, 0.096, 0]}>
        <boxGeometry args={[0.024, 0.012, 1.8]} />
        <meshStandardMaterial color="#2D1B54" />
      </mesh>
      <mesh ref={pulseZRef} position={[1.38, 0.105, 0]}>
        <boxGeometry args={[0.032, 0.016, 0.28]} />
        <meshStandardMaterial
          color="#F472B6"
          emissive="#F472B6"
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* Vertical API Conduit Pillars linking Systems -> AI Core -> Web UI */}
      {conduitXs.map((xPos, idx) => (
        <group key={xPos} position={[xPos, 0.82, -0.32]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 1.48, 8]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#A855F7"
              emissiveIntensity={emphasized ? 1.1 : 0.45}
              transparent
              opacity={0.42}
            />
          </mesh>
          <mesh
            ref={(el) => {
              streamRefs.current[idx] = el;
            }}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[0.045, 0.09, 0.045]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={2.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BusinessEngineRig({
  isMobile,
  scrollProgress,
  activeModule,
  onSelectModule,
}: Omit<SparkCoreSceneProps, "isInView">) {
  const rigRef = useRef<THREE.Group>(null);
  const [hoveredModule, setHoveredModule] = useState<ModuleKey | null>(null);

  const effectiveModule = hoveredModule ?? activeModule;
  const activeAccent = MODULE_ACCENTS[effectiveModule];

  useEffect(() => {
    document.body.style.cursor = hoveredModule !== null ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredModule]);

  useFrame((state) => {
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (rigRef.current) {
      const targetRotY = px * 0.2 + scrollProgress * 0.36;
      const targetRotX = -py * 0.1 + scrollProgress * 0.12;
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
        -0.14 - scrollProgress * 0.25,
        0.06
      );
    }
  });

  return (
    <group ref={rigRef} scale={isMobile ? 0.84 : 0.96} position={[0, -0.14, 0]}>
      <Float speed={1.25} rotationIntensity={0.05} floatIntensity={0.12}>
        <WebInterfaceLayer
          active={activeModule === "WEB"}
          hovered={hoveredModule === "WEB"}
          onSelect={() => onSelectModule("WEB")}
          onHover={(state) => setHoveredModule(state ? "WEB" : null)}
        />

        <AiWorkflowCoreLayer
          active={activeModule === "AI"}
          hovered={hoveredModule === "AI"}
          activeAccent={activeAccent}
          onSelect={() => onSelectModule("AI")}
          onHover={(state) => setHoveredModule(state ? "AI" : null)}
        />
      </Float>

      <SystemFoundationLayer
        active={activeModule === "SYSTEMS"}
        hovered={hoveredModule === "SYSTEMS"}
        activeAccent={activeAccent}
        onSelect={() => onSelectModule("SYSTEMS")}
        onHover={(state) => setHoveredModule(state ? "SYSTEMS" : null)}
      />

      <Sparkles
        count={isMobile ? 12 : 22}
        scale={[4.0, 3.2, 4.0]}
        size={1.45}
        speed={0.22}
        opacity={0.45}
        color={activeAccent}
      />
    </group>
  );
}

export default function SparkCoreScene({
  isMobile,
  isInView,
  scrollProgress,
  activeModule,
  onSelectModule,
}: SparkCoreSceneProps) {
  return (
    <Canvas
      frameloop={isInView ? "always" : "never"}
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [3.65, 2.35, 4.95], fov: 35 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.38} />
      <directionalLight position={[5, 8, 5]} intensity={1.35} color="#F8FAFC" />
      <pointLight position={[-3, 3, 2]} intensity={16} color="#A855F7" />
      <pointLight position={[3, 1.5, -2]} intensity={14} color="#F472B6" />

      {/* Baked Procedural Studio HDRI Reflections (rendered once, zero network requests) */}
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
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

      <BusinessEngineRig
        isMobile={isMobile}
        scrollProgress={scrollProgress}
        activeModule={activeModule}
        onSelectModule={onSelectModule}
      />
    </Canvas>
  );
}
