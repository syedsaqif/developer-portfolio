"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Icosahedron } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

function SculpturalCore() {
  const groupRef = useRef<Group>(null);
  const wireRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.x += (1.7 + pointer.x * 0.35 - groupRef.current.position.x) * 0.025;
      groupRef.current.position.y += (0.15 + pointer.y * 0.25 - groupRef.current.position.y) * 0.025;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.14;
      wireRef.current.rotation.y = t * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.18;
      innerRef.current.rotation.z = t * 0.12;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
      <group ref={groupRef} position={[1.7, 0.15, 0]}>
        {/* Outer Sand wireframe geodesic shell */}
        <Icosahedron ref={wireRef} args={[1.55, 1]}>
          <meshStandardMaterial
            color="#D8CBB3"
            wireframe
            transparent
            opacity={0.18}
            roughness={0.4}
          />
        </Icosahedron>

        {/* Inner distorted Electric Blue core */}
        <Icosahedron ref={innerRef} args={[0.95, 4]}>
          <MeshDistortMaterial
            color="#2F6BFF"
            distort={0.32}
            speed={2}
            roughness={0.2}
            metalness={0.85}
            emissive="#2F6BFF"
            emissiveIntensity={0.45}
            transparent
            opacity={0.38}
          />
        </Icosahedron>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        zIndex: 0,
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.25]}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.1} color="#D8CBB3" />
        <pointLight position={[-3, -2, 4]} intensity={0.8} color="#2F6BFF" />
        <pointLight position={[3, 2, 2]} intensity={0.5} color="#2F6BFF" />
        <SculpturalCore />
      </Canvas>
    </div>
  );
}
