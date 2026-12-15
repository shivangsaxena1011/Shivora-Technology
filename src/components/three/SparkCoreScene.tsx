"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SparkCoreSceneProps {
  isMobile: boolean;
  scrollProgress: number;
}

interface OrbitModuleProps {
  label: "WEB" | "AI & AUTO" | "SYSTEMS";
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
  const targetScaleVec = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() * speed + phase;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(t) * radius;
      groupRef.current.position.z = Math.sin(t) * radius;
      groupRef.current.position.y = Math.sin(t * 1.4) * tilt;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.48;
      meshRef.current.rotation.y += delta * 0.65;
      targetScaleVec.setScalar(hovered ? 1.25 : 1);
      meshRef.current.scale.lerp(targetScaleVec, 0.12);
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
        {geometryType === "box" && <boxGeometry args={[0.35, 0.35, 0.35]} />}
        {geometryType === "dodecahedron" && (
          <dodecahedronGeometry args={[0.25, 0]} />
        )}
        <meshStandardMaterial
          color={hovered ? accentColor : "#1A0F2E"}
          emissive={accentColor}
          emissiveIntensity={hovered ? 1.05 : 0.45}
          metalness={0.78}
          roughness={0.2}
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
          className="rounded border px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap transition-colors"
          style={{
            borderColor: hovered
              ? accentColor
              : "rgba(255, 255, 255, 0.16)",
            backgroundColor: "rgba(11, 7, 22, 0.88)",
            color: hovered ? accentColor : "#F8FAFC",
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
      color: "#22133D",
      metalness: 0.88,
      roughness: 0.2,
    }),
    []
  );

  useFrame((state, delta) => {
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootRef.current) {
      const targetRotY = pointerX * 0.32 + scrollProgress * 1.05;
      const targetRotX = -pointerY * 0.2 + scrollProgress * 0.22;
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
        -scrollProgress * 0.6,
        0.06
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.26;
      coreRef.current.rotation.z += delta * 0.14;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.16;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={rootRef} scale={isMobile ? 0.78 : 1}>
      <Float speed={1.5} rotationIntensity={0.16} floatIntensity={0.32}>
        {/* Outer Geometric Core */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#1A0F2E"
            emissive="#A855F7"
            emissiveIntensity={0.5}
            metalness={0.84}
            roughness={0.18}
            wireframe
          />
        </mesh>

        {/* Inner Luminous Core */}
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#A855F7"
            emissive="#F472B6"
            emissiveIntensity={1.15}
            metalness={0.45}
            roughness={0.15}
          />
        </mesh>

        {/* Interconnected Metallic Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.028, 16, 80]} />
          <meshStandardMaterial
            {...ringMaterialProps}
            emissive="#A855F7"
            emissiveIntensity={0.28}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[1.88, 0.022, 16, 80]} />
          <meshStandardMaterial
            {...ringMaterialProps}
            emissive="#F472B6"
            emissiveIntensity={0.25}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -Math.PI / 6, 0]}>
          <torusGeometry args={[2.18, 0.016, 12, 80]} />
          <meshStandardMaterial
            color="#2B184B"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Orbiting Capabilities */}
      <OrbitModule
        label="WEB"
        radius={2.15}
        speed={0.42}
        phase={0}
        tilt={0.42}
        accentColor="#A855F7"
        geometryType="octahedron"
      />
      <OrbitModule
        label="AI & AUTO"
        radius={2.25}
        speed={0.34}
        phase={(Math.PI * 2) / 3}
        tilt={-0.48}
        accentColor="#F472B6"
        geometryType="box"
      />
      <OrbitModule
        label="SYSTEMS"
        radius={2.05}
        speed={0.48}
        phase={(Math.PI * 4) / 3}
        tilt={0.35}
        accentColor="#A855F7"
        geometryType="dodecahedron"
      />

      <Sparkles
        count={isMobile ? 28 : 65}
        scale={6.2}
        size={1.8}
        speed={0.3}
        opacity={0.55}
        color="#A855F7"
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
      camera={{ position: [0, 0.35, 7.4], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={24} color="#A855F7" />
      <pointLight position={[-4, -3, 3]} intensity={18} color="#F472B6" />
      <directionalLight position={[0, 5, 5]} intensity={1.1} color="#F8FAFC" />
      <SparkCoreAssembly isMobile={isMobile} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
