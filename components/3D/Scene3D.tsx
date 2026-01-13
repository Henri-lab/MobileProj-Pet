/**
 * 高级3D场景 - 赛博朋克/二次元风格
 * 使用Three.js着色器实现酷炫效果
 */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 全息网格地板
export const HolographicFloor: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#ff00ff') },
        uColor2: { value: new THREE.Color('#00ffff') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec2 vUv;
        varying vec3 vPosition;

        void main() {
          // 网格线
          float gridX = abs(fract(vPosition.x * 2.0 - 0.5) - 0.5) / fwidth(vPosition.x * 2.0);
          float gridZ = abs(fract(vPosition.z * 2.0 - 0.5) - 0.5) / fwidth(vPosition.z * 2.0);
          float grid = 1.0 - min(min(gridX, gridZ), 1.0);

          // 扫描线效果
          float scanLine = sin(vPosition.z * 10.0 + uTime * 3.0) * 0.5 + 0.5;

          // 距离衰减
          float dist = length(vPosition.xz);
          float fade = 1.0 - smoothstep(0.0, 5.0, dist);

          // 颜色混合
          vec3 color = mix(uColor1, uColor2, scanLine);

          gl_FragColor = vec4(color, grid * fade * 0.6);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame(({ clock }) => {
    if (shaderMaterial) {
      shaderMaterial.uniforms.uTime.value = clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} material={shaderMaterial}>
      <planeGeometry args={[12, 12, 32, 32]} />
    </mesh>
  );
};

// 动态背景 - 渐变流体效果
export const DynamicBackground: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;

        vec3 palette(float t) {
          vec3 a = vec3(0.5, 0.5, 0.5);
          vec3 b = vec3(0.5, 0.5, 0.5);
          vec3 c = vec3(1.0, 1.0, 1.0);
          vec3 d = vec3(0.263, 0.416, 0.557);
          return a + b * cos(6.28318 * (c * t + d));
        }

        void main() {
          vec2 uv = vUv * 2.0 - 1.0;
          float d = length(uv);

          vec3 col = palette(d + uTime * 0.2);

          // 添加噪声纹理
          float noise = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
          col += noise * 0.05;

          // 渐变到边缘变暗
          col *= 1.0 - d * 0.3;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  useFrame(({ clock }) => {
    if (shaderMaterial) {
      shaderMaterial.uniforms.uTime.value = clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -5]} material={shaderMaterial}>
      <planeGeometry args={[15, 10]} />
    </mesh>
  );
};

// 浮动光球
export const FloatingOrbs: React.FC<{ count?: number }> = ({ count = 8 }) => {
  const orbsRef = useRef<THREE.Group>(null);

  const orbData = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 6,
        Math.random() * 3 - 0.5,
        (Math.random() - 0.5) * 4 - 1,
      ] as [number, number, number],
      scale: 0.1 + Math.random() * 0.15,
      speed: 0.5 + Math.random() * 1,
      color: ['#ff6b9d', '#00ffff', '#ff00ff', '#ffff00', '#00ff88'][i % 5],
      phase: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame(({ clock }) => {
    if (orbsRef.current) {
      orbsRef.current.children.forEach((orb, i) => {
        const data = orbData[i];
        orb.position.y = data.position[1] + Math.sin(clock.elapsedTime * data.speed + data.phase) * 0.5;
        orb.position.x = data.position[0] + Math.cos(clock.elapsedTime * data.speed * 0.5 + data.phase) * 0.3;
      });
    }
  });

  return (
    <group ref={orbsRef}>
      {orbData.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
};

// 粒子星尘系统
export const StardustParticles: React.FC<{ count?: number }> = ({ count = 200 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = Math.random() * 6 - 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;

      // 随机颜色：粉、青、紫
      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.4; colors[i * 3 + 2] = 0.6;
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 1;
      } else {
        colors[i * 3] = 0.8; colors[i * 3 + 1] = 0.4; colors[i * 3 + 2] = 1;
      }
    }

    return [positions, colors];
  }, [count]);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += 0.005;
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = -1;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y = clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
};

// 光环效果
export const GlowRing: React.FC<{ radius?: number; color?: string }> = ({
  radius = 2,
  color = '#00ffff'
}) => {
  const ringRef = useRef<THREE.Mesh>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;

        void main() {
          float pulse = sin(uTime * 2.0) * 0.3 + 0.7;
          float alpha = (1.0 - abs(vUv.y - 0.5) * 2.0) * pulse;
          gl_FragColor = vec4(uColor, alpha * 0.5);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, [color]);

  useFrame(({ clock }) => {
    if (ringRef.current && shaderMaterial) {
      shaderMaterial.uniforms.uTime.value = clock.elapsedTime;
      ringRef.current.rotation.z = clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]} material={shaderMaterial}>
      <ringGeometry args={[radius - 0.1, radius, 64]} />
    </mesh>
  );
};

// 主场景组件
export const Scene3D: React.FC = () => {
  return (
    <group>
      {/* 环境光 */}
      <ambientLight intensity={0.3} color="#ffffff" />

      {/* 主光源 */}
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />

      {/* 彩色点光源 */}
      <pointLight position={[-3, 2, 2]} intensity={1} color="#ff00ff" distance={10} />
      <pointLight position={[3, 2, 2]} intensity={1} color="#00ffff" distance={10} />
      <pointLight position={[0, 3, -2]} intensity={0.5} color="#ffff00" distance={8} />

      {/* 动态背景 */}
      <DynamicBackground />

      {/* 全息地板 */}
      <HolographicFloor />

      {/* 光环 */}
      <GlowRing radius={1.8} color="#ff00ff" />
      <GlowRing radius={2.2} color="#00ffff" />

      {/* 浮动光球 */}
      <FloatingOrbs count={10} />

      {/* 星尘粒子 */}
      <StardustParticles count={150} />
    </group>
  );
};

export default Scene3D;
