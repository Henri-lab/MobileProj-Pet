/**
 * 宠物展示组件
 * 显示宠物的外观和当前状态
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Pet, getMoodName, getPetTypeName, getPersonalityName } from '../../src/types/pet.types';
import { COLORS } from '../../src/utils/constants';

interface PetDisplayProps {
  pet: Pet;
}

// 根据宠物类型和情绪返回表情
const getPetEmoji = (pet: Pet): string => {
  const { type, mood } = pet;

  // 基础表情映射
  const emojiMap: Record<string, Record<string, string>> = {
    cat: {
      happy: '😺',
      sad: '😿',
      hungry: '🙀',
      tired: '😴',
      sick: '🤒',
      normal: '😸',
    },
    dog: {
      happy: '🐶',
      sad: '😢',
      hungry: '🤤',
      tired: '😴',
      sick: '🤒',
      normal: '🐕',
    },
    rabbit: {
      happy: '🐰',
      sad: '😢',
      hungry: '🤤',
      tired: '😴',
      sick: '🤒',
      normal: '🐇',
    },
  };

  return emojiMap[type]?.[mood] || '🐾';
};

export const PetDisplay: React.FC<PetDisplayProps> = ({ pet }) => {
  const emoji = getPetEmoji(pet);

  return (
    <View style={styles.container}>
      <View style={styles.petContainer}>
        <Text style={styles.petEmoji}>{emoji}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.petName}>{pet.name}</Text>
        <View style={styles.detailsRow}>
          <Text style={styles.detailText}>
            {getPetTypeName(pet.type)} · {getPersonalityName(pet.personality)}
          </Text>
        </View>
        <View style={styles.statusRow}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Lv.{pet.stats.level}</Text>
          </View>
          <View style={[styles.statusBadge, styles.moodBadge]}>
            <Text style={styles.statusText}>{getMoodName(pet.mood)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  petContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 100,
    marginBottom: 20,
  },
  petEmoji: {
    fontSize: 120,
  },
  infoContainer: {
    alignItems: 'center',
  },
  petName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
  },
  moodBadge: {
    backgroundColor: COLORS.secondary,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
});
