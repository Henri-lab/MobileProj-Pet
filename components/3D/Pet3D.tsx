/**
 * 二次元Q版角色 - 可爱女孩风格
 * 类似初音未来/原神Q版的卡通形象
 */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Pet3DProps {
  type: 'CAT' | 'DOG' | 'RABBIT';
  mood: 'HAPPY' | 'SAD' | 'HUNGRY' | 'TIRED' | 'SICK' | 'NORMAL';
  color?: string;
  isInteracting?: boolean;
  interactionType?: string;
}

// 角色配色方案
const CHARACTER_THEMES = {
  CAT: {
    hair: '#ff6b9d',
    hairHighlight: '#ffb6c1',
    dress: '#ff69b4',
    accent: '#ff1493',
    skin: '#ffe4e1',
    eyes: '#ff69b4',
  },
  DOG: {
    hair: '#00bfff',
    hairHighlight: '#87ceeb',
    dress: '#4169e1',
    accent: '#00ffff',
    skin: '#ffe4c4',
    eyes: '#00bfff',
  },
  RABBIT: {
    hair: '#da70d6',
    hairHighlight: '#ee82ee',
    dress: '#9370db',
    accent: '#ff00ff',
    skin: '#fff0f5',
    eyes: '#da70d6',
  },
};

// 大眼睛组件 - 二次元风格
const AnimeEye: React.FC<{
  position: [number, number, number];
  mood: string;
  side: 'left' | 'right';
  color: string;
}> = ({ position, mood, side, color }) => {
  const eyeRef = useRef<THREE.Group>(null);
  const pupilRef = useRef<THREE.Mesh>(null);
  const sparkleRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    // 眨眼
    if (eyeRef.current) {
      const blinkCycle = Math.sin(clock.elapsedTime * 0.4) > 0.92;
      eyeRef.current.scale.y = blinkCycle ? 0.1 : 1;
    }
    // 瞳孔微动
    if (pupilRef.current) {
      pupilRef.current.position.x = Math.sin(clock.elapsedTime * 1.5) * 0.01;
    }
    // 星星闪烁
    if (sparkleRef.current) {
      sparkleRef.current.scale.setScalar(0.8 + Math.sin(clock.elapsedTime * 4) * 0.2);
    }
  });

  const eyeScale = useMemo(() => {
    switch (mood) {
      case 'HAPPY': return { y: 0.8, pupilY: 0.9 };
      case 'SAD': return { y: 1.1, pupilY: 1.1 };
      case 'TIRED': return { y: 0.6, pupilY: 0.8 };
      default: return { y: 1, pupilY: 1 };
    }
  }, [mood]);

  return (
    <group ref={eyeRef} position={position} scale={[1, eyeScale.y, 1]}>
      {/* 眼白 */}
      <mesh>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* 虹膜 - 渐变效果 */}
      <mesh position={[0, 0, 0.06]}>
        <circleGeometry args={[0.11, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* 瞳孔 */}
      <mesh ref={pupilRef} position={[0, -0.02, 0.08]} scale={[1, eyeScale.pupilY, 1]}>
        <circleGeometry args={[0.06, 32]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* 大高光 */}
      <mesh position={[0.04, 0.04, 0.1]}>
        <circleGeometry args={[0.035, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>

      {/* 小高光 */}
      <mesh position={[-0.03, -0.02, 0.1]}>
        <circleGeometry args={[0.02, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
      </mesh>

      {/* 星星高光 */}
      <mesh ref={sparkleRef} position={[0.05, 0.05, 0.11]}>
        <octahedronGeometry args={[0.015]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
    </group>
  );
};

// 双马尾/头发组件
const AnimeHair: React.FC<{
  type: 'CAT' | 'DOG' | 'RABBIT';
  color: string;
  highlightColor: string;
}> = ({ type, color, highlightColor }) => {
  const hairRef = useRef<THREE.Group>(null);
  const twintailLeftRef = useRef<THREE.Group>(null);
  const twintailRightRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    // 头发飘动
    if (twintailLeftRef.current) {
      twintailLeftRef.current.rotation.z = -0.3 + Math.sin(clock.elapsedTime * 2) * 0.1;
    }
    if (twintailRightRef.current) {
      twintailRightRef.current.rotation.z = 0.3 + Math.sin(clock.elapsedTime * 2 + 0.5) * 0.1;
    }
  });

  return (
    <group ref={hairRef}>
      {/* 主头发 - 刘海 */}
      <mesh position={[0, 0.15, 0.12]}>
        <sphereGeometry args={[0.35, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* 刘海细节 */}
      {[-0.12, -0.04, 0.04, 0.12].map((x, i) => (
        <mesh key={i} position={[x, 0.05, 0.28]} rotation={[0.3, 0, (i - 1.5) * 0.1]}>
          <coneGeometry args={[0.04, 0.15, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? color : highlightColor} />
        </mesh>
      ))}

      {/* 后脑勺头发 */}
      <mesh position={[0, 0.05, -0.1]}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* 双马尾 - 左 */}
      <group ref={twintailLeftRef} position={[-0.25, 0, -0.05]}>
        <mesh>
          <capsuleGeometry args={[0.08, 0.4, 8, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={highlightColor} />
        </mesh>
        {/* 发饰 */}
        <mesh position={[0, 0.2, 0.05]}>
          <torusGeometry args={[0.06, 0.02, 8, 16]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* 双马尾 - 右 */}
      <group ref={twintailRightRef} position={[0.25, 0, -0.05]}>
        <mesh>
          <capsuleGeometry args={[0.08, 0.4, 8, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={highlightColor} />
        </mesh>
        {/* 发饰 */}
        <mesh position={[0, 0.2, 0.05]}>
          <torusGeometry args={[0.06, 0.02, 8, 16]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* 猫耳/兔耳装饰 */}
      {type === 'CAT' && (
        <>
          <mesh position={[-0.18, 0.35, 0]} rotation={[0, 0, -0.3]}>
            <coneGeometry args={[0.08, 0.18, 4]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[-0.18, 0.35, 0.02]} rotation={[0, 0, -0.3]}>
            <coneGeometry args={[0.04, 0.1, 4]} />
            <meshStandardMaterial color="#ffb6c1" />
          </mesh>
          <mesh position={[0.18, 0.35, 0]} rotation={[0, 0, 0.3]}>
            <coneGeometry args={[0.08, 0.18, 4]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[0.18, 0.35, 0.02]} rotation={[0, 0, 0.3]}>
            <coneGeometry args={[0.04, 0.1, 4]} />
            <meshStandardMaterial color="#ffb6c1" />
          </mesh>
        </>
      )}

      {type === 'RABBIT' && (
        <>
          <group position={[-0.12, 0.4, -0.05]} rotation={[0.2, 0, -0.15]}>
            <mesh>
              <capsuleGeometry args={[0.05, 0.35, 4, 8]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <capsuleGeometry args={[0.025, 0.25, 4, 8]} />
              <meshStandardMaterial color="#ffb6c1" />
            </mesh>
          </group>
          <group position={[0.12, 0.4, -0.05]} rotation={[0.2, 0, 0.15]}>
            <mesh>
              <capsuleGeometry args={[0.05, 0.35, 4, 8]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <capsuleGeometry args={[0.025, 0.25, 4, 8]} />
              <meshStandardMaterial color="#ffb6c1" />
            </mesh>
          </group>
        </>
      )}

      {type === 'DOG' && (
        <>
          <mesh position={[-0.22, 0.2, 0]} rotation={[0, 0, -0.5]}>
            <capsuleGeometry args={[0.06, 0.15, 4, 8]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[0.22, 0.2, 0]} rotation={[0, 0, 0.5]}>
            <capsuleGeometry args={[0.06, 0.15, 4, 8]} />
            <meshStandardMaterial color={color} />
          </mesh>
        </>
      )}
    </group>
  );
};

// Q版身体
const ChibiBody: React.FC<{
  dressColor: string;
  accentColor: string;
  skinColor: string;
}> = ({ dressColor, accentColor, skinColor }) => {
  const bodyRef = useRef<THREE.Group>(null);
  const armLeftRef = useRef<THREE.Group>(null);
  const armRightRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    // 手臂摆动
    if (armLeftRef.current) {
      armLeftRef.current.rotation.z = -0.3 + Math.sin(clock.elapsedTime * 2) * 0.15;
    }
    if (armRightRef.current) {
      armRightRef.current.rotation.z = 0.3 + Math.sin(clock.elapsedTime * 2 + Math.PI) * 0.15;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* 身体/连衣裙 */}
      <mesh position={[0, -0.35, 0]}>
        <capsuleGeometry args={[0.2, 0.25, 8, 16]} />
        <meshStandardMaterial color={dressColor} />
      </mesh>

      {/* 裙摆 */}
      <mesh position={[0, -0.55, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.28, 0.2, 16, 1, true]} />
        <meshStandardMaterial color={dressColor} side={THREE.DoubleSide} />
      </mesh>

      {/* 领口装饰 */}
      <mesh position={[0, -0.15, 0.15]}>
        <torusGeometry args={[0.08, 0.02, 8, 16, Math.PI]} />
        <meshStandardMaterial color={accentColor} />
      </mesh>

      {/* 蝴蝶结 */}
      <group position={[0, -0.18, 0.18]}>
        <mesh position={[-0.04, 0, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshStandardMaterial color={accentColor} />
        </mesh>
        <mesh position={[0.04, 0, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshStandardMaterial color={accentColor} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* 左手臂 */}
      <group ref={armLeftRef} position={[-0.22, -0.25, 0]}>
        <mesh>
          <capsuleGeometry args={[0.05, 0.15, 4, 8]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
        {/* 袖子 */}
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color={dressColor} />
        </mesh>
      </group>

      {/* 右手臂 */}
      <group ref={armRightRef} position={[0.22, -0.25, 0]}>
        <mesh>
          <capsuleGeometry args={[0.05, 0.15, 4, 8]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
        {/* 袖子 */}
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color={dressColor} />
        </mesh>
      </group>

      {/* 腿 */}
      <mesh position={[-0.08, -0.7, 0]}>
        <capsuleGeometry args={[0.05, 0.12, 4, 8]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      <mesh position={[0.08, -0.7, 0]}>
        <capsuleGeometry args={[0.05, 0.12, 4, 8]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>

      {/* 鞋子 */}
      <mesh position={[-0.08, -0.82, 0.02]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color={accentColor} />
      </mesh>
      <mesh position={[0.08, -0.82, 0.02]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color={accentColor} />
      </mesh>
    </group>
  );
};

// 表情嘴巴
const AnimeMouth: React.FC<{ mood: string }> = ({ mood }) => {
  if (mood === 'HAPPY') {
    return (
      <mesh position={[0, -0.08, 0.28]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.04, 0.012, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#ff6b9d" />
      </mesh>
    );
  }

  if (mood === 'SAD') {
    return (
      <mesh position={[0, -0.1, 0.28]} rotation={[Math.PI, 0, 0]}>
        <torusGeometry args={[0.03, 0.01, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#ff6b9d" />
      </mesh>
    );
  }

  if (mood === 'HUNGRY') {
    return (
      <mesh position={[0, -0.08, 0.28]}>
        <circleGeometry args={[0.04, 16]} />
        <meshStandardMaterial color="#ff6b9d" />
      </mesh>
    );
  }

  // 默认微笑
  return (
    <mesh position={[0, -0.08, 0.28]}>
      <boxGeometry args={[0.06, 0.015, 0.01]} />
      <meshStandardMaterial color="#ff6b9d" />
    </mesh>
  );
};

// 情绪特效
const MoodEffects: React.FC<{ mood: string; isInteracting: boolean }> = ({ mood, isInteracting }) => {
  const effectsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (effectsRef.current) {
      effectsRef.current.rotation.y = clock.elapsedTime * 0.5;
    }
  });

  if (mood !== 'HAPPY' && !isInteracting) return null;

  return (
    <group ref={effectsRef}>
      {/* 爱心/星星环绕 */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 0.6;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              0.3 + Math.sin(i) * 0.2,
              Math.sin(angle) * radius,
            ]}
          >
            <octahedronGeometry args={[0.04]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#ff6b9d' : '#ffd700'}
              emissive={i % 2 === 0 ? '#ff6b9d' : '#ffd700'}
              emissiveIntensity={1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// 主角色组件
export const Pet3D: React.FC<Pet3DProps> = ({
  type,
  mood,
  color = '#ff6b9d',
  isInteracting = false,
  interactionType,
}) => {
  const characterRef = useRef<THREE.Group>(null);

  // 确保 type 有效，默认使用 CAT
  const upperType = type?.toUpperCase() as 'CAT' | 'DOG' | 'RABBIT';
  const safeType = (upperType && CHARACTER_THEMES[upperType]) ? upperType : 'CAT';
  const theme = CHARACTER_THEMES[safeType];

  useFrame(({ clock }) => {
    if (characterRef.current) {
      // 呼吸动画
      const breathe = Math.sin(clock.elapsedTime * 2) * 0.02;
      characterRef.current.scale.y = 1 + breathe;

      // 轻微摇摆
      characterRef.current.rotation.z = Math.sin(clock.elapsedTime * 1.5) * 0.03;

      // 交互跳跃
      if (isInteracting) {
        characterRef.current.position.y = Math.abs(Math.sin(clock.elapsedTime * 8)) * 0.3;
      } else {
        characterRef.current.position.y *= 0.9;
      }
    }
  });

  return (
    <group ref={characterRef} position={[0, -0.3, 0]} scale={1.5}>
      {/* 头部 */}
      <group position={[0, 0.1, 0]}>
        {/* 脸 */}
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color={theme.skin} />
        </mesh>

        {/* 腮红 */}
        <mesh position={[-0.18, -0.05, 0.2]} rotation={[0, 0.3, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshStandardMaterial color="#ffb6c1" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0.18, -0.05, 0.2]} rotation={[0, -0.3, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshStandardMaterial color="#ffb6c1" transparent opacity={0.6} />
        </mesh>

        {/* 眼睛 */}
        <AnimeEye position={[-0.1, 0.02, 0.2]} mood={mood} side="left" color={theme.eyes} />
        <AnimeEye position={[0.1, 0.02, 0.2]} mood={mood} side="right" color={theme.eyes} />

        {/* 嘴巴 */}
        <AnimeMouth mood={mood} />

        {/* 头发 */}
        <AnimeHair type={safeType} color={theme.hair} highlightColor={theme.hairHighlight} />
      </group>

      {/* 身体 */}
      <ChibiBody dressColor={theme.dress} accentColor={theme.accent} skinColor={theme.skin} />

      {/* 情绪特效 */}
      <MoodEffects mood={mood} isInteracting={isInteracting} />
    </group>
  );
};

export default Pet3D;
