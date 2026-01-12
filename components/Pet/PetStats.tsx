/**
 * 宠物属性显示组件
 * 显示宠物的所有属性条
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ProgressBar } from '../UI/ProgressBar';
import { PetStats } from '../../src/types/pet.types';
import { COLORS } from '../../src/utils/constants';

interface PetStatsProps {
  stats: PetStats;
}

export const PetStatsDisplay: React.FC<PetStatsProps> = ({ stats }) => {
  return (
    <View style={styles.container}>
      <ProgressBar
        label="饥饿"
        value={stats.hunger}
        color={COLORS.hunger}
        icon="🍖"
      />
      <ProgressBar
        label="快乐"
        value={stats.happiness}
        color={COLORS.happiness}
        icon="😊"
      />
      <ProgressBar
        label="健康"
        value={stats.health}
        color={COLORS.health}
        icon="❤️"
      />
      <ProgressBar
        label="能量"
        value={stats.energy}
        color={COLORS.energy}
        icon="⚡"
      />
      <ProgressBar
        label="经验"
        value={stats.experience}
        color={COLORS.experience}
        icon="⭐"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
