/**
 * 3D视图容器组件
 * 整合场景、宠物、粒子系统的主渲染组件
 */
import React, { Suspense, useState, useCallback } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Scene3D from './Scene3D';
import Pet3D from './Pet3D';

interface PetView3DProps {
  petType: 'CAT' | 'DOG' | 'RABBIT';
  petMood: 'HAPPY' | 'SAD' | 'HUNGRY' | 'TIRED' | 'SICK' | 'NORMAL';
  petColor?: string;
  interactionType?: string | null;
  isLevelUp?: boolean;
}

// 加载占位组件
const LoadingFallback: React.FC = () => (
  <View style={styles.loadingContainer}>
    <Text style={styles.loadingText}>Loading...</Text>
  </View>
);

// 3D场景内容
const SceneContent: React.FC<PetView3DProps> = ({
  petType,
  petMood,
  petColor,
  interactionType,
  isLevelUp,
}) => {
  return (
    <>
      {/* 场景环境 */}
      <Scene3D />

      {/* 宠物角色 */}
      <Pet3D
        type={petType}
        mood={petMood}
        color={petColor}
        isInteracting={!!interactionType}
        interactionType={interactionType || undefined}
      />

      {/* 相机控制 */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
};

// 主3D视图组件
export const PetView3D: React.FC<PetView3DProps> = (props) => {
  const [isReady, setIsReady] = useState(false);

  const handleCreated = useCallback(() => {
    setIsReady(true);
  }, []);

  return (
    <View style={styles.container}>
      <Canvas
        camera={{ position: [0, 0.5, 4], fov: 50 }}
        onCreated={handleCreated}
        style={styles.canvas}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
        }}
      >
        <Suspense fallback={null}>
          <SceneContent {...props} />
        </Suspense>
      </Canvas>
      {!isReady && <LoadingFallback />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  canvas: {
    flex: 1,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  loadingText: {
    color: '#00ffff',
    fontSize: 18,
    fontWeight: '600',
    textShadowColor: '#00ffff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});

export default PetView3D;
