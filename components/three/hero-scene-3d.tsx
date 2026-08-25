'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sphere, Icosahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================
   DNA Helix — two intertwined spirals with connecting rungs
   ============================================ */
function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  const helixData = useMemo(() => {
    const points: { a: THREE.Vector3; b: THREE.Vector3; rung: THREE.Vector3 }[] = [];
    const turns = 3;
    const segments = 64;
    const radius = 1.6;
    const height = 8;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * turns * Math.PI * 2;
      const y = (t - 0.5) * height;

      points.push({
        a: new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius),
        b: new THREE.Vector3(
          Math.cos(angle + Math.PI) * radius,
          y,
          Math.sin(angle + Math.PI) * radius
        ),
        rung: new THREE.Vector3(0, y, 0),
      });
    }
    return points;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.15;
    // Parallax tilt based on mouse
    const targetX = mouse.y * 0.2;
    const targetZ = mouse.x * 0.2;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Strand A — teal spheres */}
      {helixData.map((p, i) => (
        <mesh key={`a-${i}`} position={p.a}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#14e0c6"
            emissive="#14e0c6"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.6}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}

      {/* Strand B — cyan spheres */}
      {helixData.map((p, i) => (
        <mesh key={`b-${i}`} position={p.b}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#5eead4"
            emissive="#5eead4"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.6}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}

      {/* Connecting rungs */}
      {helixData
        .filter((_, i) => i % 2 === 0)
        .map((p, i) => {
          const mid = p.a.clone().add(p.b).multiplyScalar(0.5);
          const len = p.a.distanceTo(p.b);
          const dir = p.a.clone().sub(p.b).normalize();
          const quat = new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            dir
          );
          return (
            <mesh
              key={`rung-${i}`}
              position={mid}
              quaternion={quat}
            >
              <cylinderGeometry args={[0.02, 0.02, len, 8]} />
              <meshStandardMaterial
                color="#2bf0d8"
                emissive="#14e0c6"
                emissiveIntensity={0.3}
                transparent
                opacity={0.4}
              />
            </mesh>
          );
        })}
    </group>
  );
}

/* ============================================
   Particle field — floating ambient particles
   ============================================ */
function ParticleField({ count = 400 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.03;
      points.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#5eead4"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ============================================
   Volumetric orbs — soft glowing spheres
   ============================================ */
function VolumetricOrbs() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.2}>
        <Sphere args={[0.5, 32, 32]} position={[-4, 1, -2]}>
          <meshStandardMaterial
            color="#14e0c6"
            emissive="#14e0c6"
            emissiveIntensity={0.4}
            transparent
            opacity={0.15}
            roughness={0.1}
            metalness={0.8}
          />
        </Sphere>
      </Float>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
        <Icosahedron args={[0.7, 1]} position={[4, -1, -1]}>
          <meshStandardMaterial
            color="#5eead4"
            emissive="#5eead4"
            emissiveIntensity={0.3}
            transparent
            opacity={0.12}
            roughness={0.2}
            metalness={0.7}
            wireframe
          />
        </Icosahedron>
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1}>
        <Torus args={[0.8, 0.15, 16, 48]} position={[3, 2, -3]}>
          <meshStandardMaterial
            color="#2bf0d8"
            emissive="#14e0c6"
            emissiveIntensity={0.3}
            transparent
            opacity={0.2}
            roughness={0.3}
            metalness={0.6}
          />
        </Torus>
      </Float>
    </>
  );
}

/* ============================================
   Scene composition
   ============================================ */
function Scene() {
  const { camera } = useThree();

  useFrame((state) => {
    const scrollProgress = Math.min(
      window.scrollY / window.innerHeight,
      1
    );
    // Camera dolly through model on scroll
    camera.position.z = 8 - scrollProgress * 4;
    camera.position.y = scrollProgress * 2;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#5eead4" />
      <pointLight position={[-5, -3, 3]} intensity={0.6} color="#14e0c6" />
      <spotLight
        position={[0, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={1.5}
        color="#2bf0d8"
      />
      <DNAHelix />
      <ParticleField />
      <VolumetricOrbs />
      <fog attach="fog" args={['#0a1128', 6, 20]} />
    </>
  );
}

/* ============================================
   Main 3D canvas — lazy loaded
   ============================================ */
export function HeroScene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
