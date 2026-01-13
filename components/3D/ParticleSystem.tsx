/**
 * 粒子系统组件 - 魔法效果和情绪表达
 * 包含多种粒子效果：星尘、爱心、能量波等
 */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 星尘粒子 - 环绕宠物的魔法粒子
export const StardustParticles: React.FC<{
  count?: number;
  radius?: number;
  color?: string;
}> = ({ count = 50, radius = 2, color = '#ffd700' }) => {
  const particlesRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const baseColor = new THREE.Color(color);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = radius * (0.5 + Math.random() * 0.5);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) + Math.random() * 2 - 1;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      // 颜色变化
      const colorVariation = 0.8 + Math.random() * 0.2;
      colors[i * 3] = baseColor.r * colorVariation;
      colors[i * 3 + 1] = baseColor.g * colorVariation;
      colors[i * 3 + 2] = baseColor.b * colorVariation;
    }

    return [positions, colors];
  }, [count, radius, color]);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.elapsedTime * 0.1;

      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        positions[i3 + 1] += Math.sin(clock.elapsedTime * 2 + i) * 0.002;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

// 爱心粒子 - 喂食/抚摸时的效果
export const HeartParticles: React.FC<{
  active?: boolean;
  position?: [number, number, number];
}> = ({ active = false, position = [0, 0, 0] }) => {
  const heartsRef = useRef<THREE.Group>(null);
  const heartCount = 8;

  useFrame(({ clock }) => {
    if (heartsRef.current && active) {
      heartsRef.current.children.forEach((heart, i) => {
        const speed = 1 + i * 0.2;
        const time = (clock.elapsedTime * speed) % 2;
        heart.position.y = time * 1.5;
        heart.position.x = Math.sin(time * 3 + i) * 0.3;
        (heart as THREE.Mesh).scale.setScalar(1 - time * 0.4);
        ((heart as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 1 - time * 0.5;
      });
    }
  });

  if (!active) return null;

  return (
    <group ref={heartsRef} position={position}>
      {Array.from({ length: heartCount }).map((_, i) => (
        <mesh key={i} position={[Math.random() * 0.5 - 0.25, 0, Math.random() * 0.3]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial
            color="#ff6b9d"
            emissive="#ff6b9d"
            emissiveIntensity={0.5}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
};

// 能量波纹 - 交互时的波纹效果
export const EnergyRipple: React.FC<{
  active?: boolean;
  color?: string;
}> = ({ active = false, color = '#64b5f6' }) => {
  const rippleRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (rippleRef.current && active) {
      const scale = (clock.elapsedTime % 1) * 3;
      rippleRef.current.scale.set(scale, scale, 1);
      (rippleRef.current.material as THREE.MeshStandardMaterial).opacity = 1 - (clock.elapsedTime % 1);
    }
  });

  if (!active) return null;

  return (
    <mesh ref={rippleRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]}>
      <ringGeometry args={[0.3, 0.35, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

// 食物粒子 - 喂食效果
export const FoodParticles: React.FC<{
  active?: boolean;
  foodType?: 'normal' | 'treat' | 'medicine';
}> = ({ active = false, foodType = 'normal' }) => {
  const particlesRef = useRef<THREE.Group>(null);

  const particleColor = useMemo(() => {
    switch (foodType) {
      case 'treat': return '#ffd54f';
      case 'medicine': return '#81c784';
      default: return '#ffab91';
    }
  }, [foodType]);

  useFrame(({ clock }) => {
    if (particlesRef.current && active) {
      particlesRef.current.children.forEach((particle, i) => {
        const time = (clock.elapsedTime + i * 0.3) % 1.5;
        particle.position.y = 1.5 - time * 2;
        particle.rotation.z = clock.elapsedTime * 3;
        (particle as THREE.Mesh).scale.setScalar(0.8 + Math.sin(time * 5) * 0.2);
      });
    }
  });

  if (!active) return null;

  return (
    <group ref={particlesRef} position={[0, 0, 0.5]}>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[Math.random() * 0.4 - 0.2, 1.5, 0]}>
          <boxGeometry args={[0.08, 0.08, 0.08]} />
          <meshStandardMaterial
            color={particleColor}
            emissive={particleColor}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

// 睡眠粒子 - Z字符和星星
export const SleepParticles: React.FC<{
  active?: boolean;
}> = ({ active = false }) => {
  const zRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (zRef.current && active) {
      zRef.current.children.forEach((z, i) => {
        const time = (clock.elapsedTime * 0.5 + i * 0.5) % 2;
        z.position.y = time * 1.5;
        z.position.x = 0.5 + time * 0.3;
        (z as THREE.Mesh).scale.setScalar(0.5 + time * 0.3);
        ((z as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 1 - time * 0.5;
      });
    }
  });

  if (!active) return null;

  return (
    <group ref={zRef} position={[0, 0.5, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0.5, i * 0.3, 0]}>
          <boxGeometry args={[0.15, 0.03, 0.03]} />
          <meshStandardMaterial
            color="#b39ddb"
            emissive="#b39ddb"
            emissiveIntensity={0.5}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
};

// 玩耍粒子 - 彩色泡泡
export const PlayParticles: React.FC<{
  active?: boolean;
}> = ({ active = false }) => {
  const bubblesRef = useRef<THREE.Group>(null);
  const colors = ['#ff80ab', '#82b1ff', '#b9f6ca', '#ffff8d', '#ea80fc'];

  useFrame(({ clock }) => {
    if (bubblesRef.current && active) {
      bubblesRef.current.children.forEach((bubble, i) => {
        const time = (clock.elapsedTime * 1.5 + i * 0.4) % 2;
        bubble.position.y = -0.5 + time * 2;
        bubble.position.x = Math.sin(clock.elapsedTime * 3 + i) * 0.8;
        bubble.position.z = Math.cos(clock.elapsedTime * 2 + i) * 0.5;
        const scale = 0.5 + Math.sin(time * Math.PI) * 0.5;
        (bubble as THREE.Mesh).scale.setScalar(scale);
      });
    }
  });

  if (!active) return null;

  return (
    <group ref={bubblesRef}>
      {colors.map((color, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
};

// 清洁粒子 - 水滴和泡泡
export const CleanParticles: React.FC<{
  active?: boolean;
}> = ({ active = false }) => {
  const dropsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (dropsRef.current && active) {
      dropsRef.current.children.forEach((drop, i) => {
        const time = (clock.elapsedTime * 2 + i * 0.3) % 1.5;
        drop.position.y = 1.5 - time * 2.5;
        drop.position.x = Math.sin(i * 2) * 0.6;
        ((drop as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 1 - time * 0.6;
      });
    }
  });

  if (!active) return null;

  return (
    <group ref={dropsRef}>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, 1.5, 0.3]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial
            color="#81d4fa"
            emissive="#81d4fa"
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
};

// 升级特效 - 光柱和星星爆发
export const LevelUpEffect: React.FC<{
  active?: boolean;
}> = ({ active = false }) => {
  const effectRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (effectRef.current && active) {
      effectRef.current.rotation.y = clock.elapsedTime * 2;

      if (lightRef.current) {
        const pulse = 0.8 + Math.sin(clock.elapsedTime * 5) * 0.2;
        lightRef.current.scale.set(pulse, 1, pulse);
      }
    }
  });

  if (!active) return null;

  return (
    <group ref={effectRef}>
      {/* 光柱 */}
      <mesh ref={lightRef} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 4, 32, 1, true]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={1}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 环绕星星 */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1,
              Math.sin(i * 0.5) * 0.5,
              Math.sin(angle) * 1,
            ]}
          >
            <octahedronGeometry args={[0.08]} />
            <meshStandardMaterial
              color="#ffd700"
              emissive="#ffd700"
              emissiveIntensity={1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// 粒子系统管理器
export const ParticleSystem: React.FC<{
  interactionType?: string | null;
  isLevelUp?: boolean;
  mood?: string;
}> = ({ interactionType, isLevelUp = false, mood }) => {
  return (
    <group>
      {/* 背景星尘 - 始终显示 */}
      <StardustParticles count={30} radius={2.5} color="#e1bee7" />

      {/* 交互粒子效果 */}
      <HeartParticles active={interactionType === 'FEED' || interactionType === 'PET'} />
      <FoodParticles active={interactionType === 'FEED'} />
      <PlayParticles active={interactionType === 'PLAY'} />
      <CleanParticles active={interactionType === 'CLEAN'} />
      <SleepParticles active={interactionType === 'SLEEP' || mood === 'TIRED'} />
      <EnergyRipple active={!!interactionType} color="#64b5f6" />

      {/* 升级特效 */}
      <LevelUpEffect active={isLevelUp} />
    </group>
  );
};

export default ParticleSystem;
