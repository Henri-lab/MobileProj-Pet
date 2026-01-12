import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import { usePet } from '../../src/contexts/PetContext';
import { PetDisplay } from '../../components/Pet/PetDisplay';
import { PetStatsDisplay } from '../../components/Pet/PetStats';
import { InteractionButton } from '../../components/Interactions/InteractionButton';
import { InteractionType, getAllInteractionTypes, getInteractionConfig } from '../../src/types/interaction.types';
import { PetType, PetPersonality, PetColor } from '../../src/types/pet.types';
import { COLORS } from '../../src/utils/constants';

export default function HomeScreen() {
  const { pet, loading, createPet, interact, lastInteractionTime } = usePet();
  const [cooldowns, setCooldowns] = useState<Record<InteractionType, number>>({} as Record<InteractionType, number>);

  // 更新冷却时间
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const newCooldowns: Record<InteractionType, number> = {} as Record<InteractionType, number>;

      getAllInteractionTypes().forEach((type) => {
        const config = getInteractionConfig(type);
        const lastTime = lastInteractionTime[type] || 0;
        const remaining = Math.max(0, config.cooldown - (now - lastTime));
        newCooldowns[type] = remaining;
      });

      setCooldowns(newCooldowns);
    }, 100);

    return () => clearInterval(interval);
  }, [lastInteractionTime]);

  // 处理交互
  const handleInteraction = async (type: InteractionType) => {
    const success = await interact(type);
    if (!success) {
      const config = getInteractionConfig(type);
      if (cooldowns[type] > 0) {
        Alert.alert('冷却中', `请等待 ${Math.ceil(cooldowns[type] / 1000)} 秒后再试`);
      } else {
        Alert.alert('能量不足', '宠物能量不足，让它休息一下吧！');
      }
    }
  };

  // 创建示例宠物
  const handleCreatePet = async () => {
    await createPet('小喵', PetType.CAT, PetPersonality.ENERGETIC, PetColor.ORANGE);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (!pet) {
    return (
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>欢迎来到虚拟宠物</Text>
        <Text style={styles.welcomeText}>创建你的第一只宠物吧！</Text>
        <TouchableOpacity style={styles.createButton} onPress={handleCreatePet}>
          <Text style={styles.createButtonText}>创建宠物</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <PetDisplay pet={pet} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>属性</Text>
        <PetStatsDisplay stats={pet.stats} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>互动</Text>
        <View style={styles.interactionsGrid}>
          {getAllInteractionTypes().map((type) => (
            <InteractionButton
              key={type}
              type={type}
              onPress={() => handleInteraction(type)}
              cooldownRemaining={cooldowns[type]}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: 16,
    gap: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: 18,
    color: COLORS.textLight,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 18,
    color: COLORS.textLight,
    marginBottom: 32,
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  createButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  interactionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});
