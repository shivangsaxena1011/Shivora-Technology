"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SparkCoreSceneProps {
  isMobile: boolean;
  scrollProgress: number;
}

interface OrbitModuleProps {
  label: "WEB" | "SYSTEMS" | "DATA";
  radius: number;
  speed: number;
  phase: number;
  tilt: number;
  accentColor: string;
  geometryType: "octahedron" | "box" | "dodecahedron";
}

function OrbitModule({
  label,
  radius,
  speed,
  phase,
  tilt,
  accentColor,
  geometryType,
}: OrbitModuleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() * speed + phase;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(t) * radius;
      groupRef.current.position.z = Math.sin(t) * radius;
      groupRef.current.position.y = Math.sin(t * 1.4) * tilt;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.7;
      const targetScale = hovered ? 1.25 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.12
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {geometryType === "octahedron" && <octahedronGeometry args={[0.26, 0]} />}
        {geometryType === "box" && <boxGeometry args={[0.36, 0.36, 0.36]} />}
        {geometryType === "dodecahedron" && (
          <dodecahedronGeometry args={[0.25, 0]} />
        )}
        <meshStandardMaterial
          color={hovered ? accentColor : "#141E2C"}
          emissive={accentColor}
          emissiveIntensity={hovered ? 0.95 : 0.38}
          metalness={0.75}
          roughness={0.22}
          wireframe={geometryType === "box" && !hovered}
        />
      </mesh>
      <Html
        position={[0, 0.46, 0]}
        center
        distanceFactor={8}
        style={{ pointerEvents: "none" }}
      >
        <div
          className="rounded border px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] transition-colors"
          style={{
            borderColor: hovered
              ? accentColor
              : "rgba(255, 255, 255, 0.16)",
            backgroundColor: "rgba(8, 11, 22, 0.85)",
            color: hovered ? accentColor : "#F4F7FA",
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

function SparkCoreAssembly({ isMobile, scrollProgress }: SparkCoreSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const ringMaterialProps = useMemo(
    () => ({
      color: "#1B283A",
      metalness: 0.88,
      roughness: 0.2,
    }),
    []
  );

  useFrame((state, delta) => {
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootRef.current) {
      const targetRotY = pointerX * 0.35 + scrollProgress * 1.1;
      const targetRotX = -pointerY * 0.22 + scrollProgress * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.05
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -scrollProgress * 0.65,
        0.06
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.z += delta * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.18;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={rootRef} scale={isMobile ? 0.78 : 1}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
        {/* Central Luminous Geometric Core */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#101725"
            emissive="#72E4C3"
            emissiveIntensity={0.42}
            metalness={0.85}
            roughness={0.18}
            wireframe
          />
        </mesh>

        {/* Inner Energy Heart */}
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#72E4C3"
            emissive="#72E4C3"
            emissiveIntensity={1.2}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Metallic Interconnected Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.028, 16, 80]} />
          <meshStandardMaterial
            {...ringMaterialProps}
            emissive="#72E4C3"
            emissiveIntensity={0.22}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[1.88, 0.022, 16, 80]} />
          <meshStandardMaterial
            {...ringMaterialProps}
            emissive="#C3A5FF"
            emissiveIntensity={0.25}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -Math.PI / 6, 0]}>
          <torusGeometry args={[2.18, 0.016, 12, 80]} />
          <meshStandardMaterial
            color="#24344D"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Orbiting Modules: WEB, SYSTEMS, DATA */}
      <OrbitModule
        label="WEB"
        radius={2.35}
        speed={0.42}
        phase={0}
        tilt={0.45}
        accentColor="#72E4C3"
        geometryType="octahedron"
      />
      <OrbitModule
        label="SYSTEMS"
        radius={2.55}
        speed={0.34}
        phase={(Math.PI * 2) / 3}
        tilt={-0.55}
        accentColor="#C3A5FF"
        geometryType="box"
      />
      <OrbitModule
        label="DATA"
        radius={2.2}
        speed={0.48}
        phase={(Math.PI * 4) / 3}
        tilt={0.35}
        accentColor="#72E4C3"
        geometryType="dodecahedron"
      />

      {/* Controlled Energy Particles */}
      <Sparkles
        count={isMobile ? 28 : 65}
        scale={6.2}
        size={1.8}
        speed={0.32}
        opacity={0.55}
        color="#72E4C3"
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
      camera={{ position: [0, 0.35, 6.4], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={24} color="#72E4C3" />
      <pointLight position={[-4, -3, 3]} intensity={18} color="#C3A5FF" />
      <directionalLight position={[0, 5, 5]} intensity={1.1} color="#F4F7FA" />
      <SparkCoreAssembly isMobile={isMobile} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
