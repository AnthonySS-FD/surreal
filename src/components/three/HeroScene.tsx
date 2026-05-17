"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const r = 3 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.001;
    ref.current.rotation.x += 0.0005;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ff4e0e"
        size={0.045}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingTorus() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.22;
    ref.current.position.y = Math.sin(t * 0.4) * 0.15;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1.4, 0.04, 24, 220]} />
      <meshBasicMaterial color="#ff4e0e" wireframe transparent opacity={0.45} />
    </mesh>
  );
}

function InnerRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = -t * 0.12;
    ref.current.rotation.z = t * 0.16;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.85, 0.012, 12, 140]} />
      <meshBasicMaterial color="#e6d5b7" wireframe transparent opacity={0.22} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.8]}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <fogExp2 attach="fog" args={["#1e223d", 0.18]} />
        <ParticleField />
        <FloatingTorus />
        <InnerRing />
      </Suspense>
    </Canvas>
  );
}
