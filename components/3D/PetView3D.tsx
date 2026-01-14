/**
 * 3D视图容器组件
 * 展示玻璃球效果
 */
import React, { Suspense, useState, useCallback } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import GlassSphere from './GlassSphere';

interface PetView3DProps {
  petType: 'CAT' | 'DOG' | 'RABBIT';
  petMood: 'HAPPY' | 'SAD' | 'HUNGRY' | 'TIRED' | 'SICK' | 'NORMAL';
  petColor?: string;
  interactionType?: string | null;
  isLevelUp?: boolean;
}

// 场景灯光
const Lighting: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff00ff" />
      <pointLight position={[10, -10, 5]} intensity={0.5} color="#00ffff" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        castShadow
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
        camera={{ position: [0, 0, 4], fov: 50 }}
        onCreated={handleCreated}
        style={styles.canvas}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#0a0a1a']} />

          <Lighting />

          {/* 玻璃球 */}
          <GlassSphere />

          {/* 相机控制 */}
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        </Suspense>
      </Canvas>

      {!isReady && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
  },
  canvas: {
    flex: 1,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a1a',
  },
  loadingText: {
    color: '#00ffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default PetView3D;
