/**
 * 玻璃球效果测试
 * 展示Three.js的高级材质和光影效果
 */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 玻璃球组件
export const GlassSphere: React.FC = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.3;
    }

    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.x = t * 0.5;
      innerSphereRef.current.rotation.y = t * 0.7;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.4;
      ringRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 外层玻璃球 */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          transmission={0.95}
          thickness={0.5}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0}
          ior={1.5}
        />
      </mesh>

      {/* 内部发光核心 */}
      <mesh ref={innerSphereRef}>
        <icosahedronGeometry args={[0.4, 2]} />
        <meshStandardMaterial
          color="#ff00ff"
          emissive="#ff00ff"
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* 环绕光环 */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={2}
        />
      </mesh>

      {/* 第二个光环 */}
      <mesh rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[0.9, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#ffff00"
          emissive="#ffff00"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* 浮动粒子 */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 0.6;
        const y = Math.sin(i * 0.5) * 0.3;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              y,
              Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#ff6b9d' : '#00ffff'}
              emissive={i % 2 === 0 ? '#ff6b9d' : '#00ffff'}
              emissiveIntensity={2}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export default GlassSphere;
