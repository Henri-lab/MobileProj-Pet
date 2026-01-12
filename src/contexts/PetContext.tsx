/**
 * 宠物状态管理 Context
 * 管理全局宠物状态和交互逻辑
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  Pet,
  PetType,
  PetPersonality,
  PetColor,
  PetMood,
} from '../types/pet.types';
import { InteractionType, InteractionEffect, getInteractionConfig } from '../types/interaction.types';
import {
  updatePetStats,
  applyInteractionEffect,
  checkLevelUp,
  determineMood,
  generatePetId,
} from '../utils/petLogic';
import { savePetData, loadPetData } from '../utils/storage';
import { DEFAULT_STATS, AUTO_SAVE_INTERVAL, STATS_UPDATE_INTERVAL } from '../utils/constants';

interface PetContextType {
  pet: Pet | null;
  loading: boolean;
  createPet: (name: string, type: PetType, personality: PetPersonality, color: PetColor) => Promise<void>;
  interact: (type: InteractionType) => Promise<boolean>;
  updateStats: () => void;
  resetPet: () => Promise<void>;
  lastInteractionTime: Record<InteractionType, number>;
}

const PetContext = createContext<PetContextType | undefined>(undefined);

export const usePet = () => {
  const context = useContext(PetContext);
  if (!context) {
    throw new Error('usePet must be used within a PetProvider');
  }
  return context;
};

interface PetProviderProps {
  children: ReactNode;
}

export const PetProvider: React.FC<PetProviderProps> = ({ children }) => {
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastInteractionTime, setLastInteractionTime] = useState<Record<InteractionType, number>>({} as Record<InteractionType, number>);

  // 加载宠物数据
  useEffect(() => {
    const loadPet = async () => {
      try {
        const savedPet = await loadPetData();
        if (savedPet) {
          // 更新宠物状态（基于时间流逝）
          const updatedPet = updatePetStats(savedPet);
          setPet(updatedPet);
          await savePetData(updatedPet);
        }
      } catch (error) {
        console.error('Error loading pet:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPet();
  }, []);

  // 自动保存
  useEffect(() => {
    if (!pet) return;

    const saveInterval = setInterval(async () => {
      try {
        await savePetData(pet);
      } catch (error) {
        console.error('Error auto-saving pet:', error);
      }
    }, AUTO_SAVE_INTERVAL);

    return () => clearInterval(saveInterval);
  }, [pet]);

  // 定时更新属性
  useEffect(() => {
    if (!pet) return;

    const updateInterval = setInterval(() => {
      setPet((currentPet) => {
        if (!currentPet) return null;
        return updatePetStats(currentPet);
      });
    }, STATS_UPDATE_INTERVAL);

    return () => clearInterval(updateInterval);
  }, [pet]);

  // 创建新宠物
  const createPet = useCallback(async (
    name: string,
    type: PetType,
    personality: PetPersonality,
    color: PetColor
  ) => {
    const newPet: Pet = {
      id: generatePetId(),
      name,
      type,
      personality,
      color,
      stats: { ...DEFAULT_STATS },
      mood: PetMood.HAPPY,
      createdAt: Date.now(),
      lastInteraction: Date.now(),
      lastUpdate: Date.now(),
    };

    setPet(newPet);
    await savePetData(newPet);
  }, []);

  // 交互
  const interact = useCallback(async (type: InteractionType): Promise<boolean> => {
    if (!pet) return false;

    const config = getInteractionConfig(type);
    const now = Date.now();

    // 检查冷却时间
    const lastTime = lastInteractionTime[type] || 0;
    if (now - lastTime < config.cooldown) {
      return false;
    }

    // 检查能量是否足够
    if (pet.stats.energy < config.energyCost) {
      return false;
    }

    // 应用交互效果
    let newStats = applyInteractionEffect(pet.stats, config.effect, pet.personality);

    // 扣除能量消耗
    newStats = {
      ...newStats,
      energy: Math.max(0, newStats.energy - config.energyCost),
    };

    // 检查升级
    const { stats: finalStats, leveledUp } = checkLevelUp(newStats);

    // 更新情绪
    const newMood = determineMood(finalStats);

    // 更新宠物
    const updatedPet: Pet = {
      ...pet,
      stats: finalStats,
      mood: newMood,
      lastInteraction: now,
      lastUpdate: now,
    };

    setPet(updatedPet);
    await savePetData(updatedPet);

    // 更新交互时间
    setLastInteractionTime((prev) => ({
      ...prev,
      [type]: now,
    }));

    // 如果升级了，可以在这里触发通知
    if (leveledUp) {
      console.log('Level up!', finalStats.level);
    }

    return true;
  }, [pet, lastInteractionTime]);

  // 手动更新属性
  const updateStats = useCallback(() => {
    if (!pet) return;
    const updatedPet = updatePetStats(pet);
    setPet(updatedPet);
  }, [pet]);

  // 重置宠物
  const resetPet = useCallback(async () => {
    setPet(null);
    setLastInteractionTime({} as Record<InteractionType, number>);
    await savePetData(null as any);
  }, []);

  const value: PetContextType = {
    pet,
    loading,
    createPet,
    interact,
    updateStats,
    resetPet,
    lastInteractionTime,
  };

  return <PetContext.Provider value={value}>{children}</PetContext.Provider>;
};
