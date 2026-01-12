/**
 * 宠物逻辑工具函数
 * 处理宠物属性计算、状态更新等核心逻辑
 */

import {
  Pet,
  PetStats,
  PetMood,
  PetPersonality,
  getPersonalityModifiers,
} from '../types/pet.types';
import {
  DECAY_RATES,
  STAT_THRESHOLDS,
  MAX_STAT_VALUE,
  MIN_STAT_VALUE,
  LEVEL_CONFIG,
  MOOD_RULES,
} from './constants';

/**
 * 限制数值在最小值和最大值之间
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

/**
 * 计算时间差（小时）
 */
export const getHoursPassed = (lastTime: number, currentTime: number = Date.now()): number => {
  return (currentTime - lastTime) / (1000 * 60 * 60);
};

/**
 * 根据时间差计算属性衰减
 */
export const calculateStatDecay = (
  stats: PetStats,
  personality: PetPersonality,
  hoursPassed: number
): PetStats => {
  const modifiers = getPersonalityModifiers(personality);

  // 计算衰减
  const hungerDecay = DECAY_RATES.HUNGER * hoursPassed * modifiers.hungerDecayRate;
  const happinessDecay = DECAY_RATES.HAPPINESS * hoursPassed * modifiers.happinessDecayRate;
  const energyDecay = DECAY_RATES.ENERGY * hoursPassed;

  // 健康值衰减：当其他属性过低时加速
  let healthDecay = 0;
  if (stats.hunger < STAT_THRESHOLDS.CRITICAL ||
      stats.happiness < STAT_THRESHOLDS.CRITICAL ||
      stats.energy < STAT_THRESHOLDS.CRITICAL) {
    healthDecay = DECAY_RATES.HEALTH * hoursPassed * 2;
  } else if (stats.hunger < STAT_THRESHOLDS.LOW ||
             stats.happiness < STAT_THRESHOLDS.LOW) {
    healthDecay = DECAY_RATES.HEALTH * hoursPassed;
  }

  return {
    ...stats,
    hunger: clamp(stats.hunger - hungerDecay, MIN_STAT_VALUE, MAX_STAT_VALUE),
    happiness: clamp(stats.happiness - happinessDecay, MIN_STAT_VALUE, MAX_STAT_VALUE),
    health: clamp(stats.health - healthDecay, MIN_STAT_VALUE, MAX_STAT_VALUE),
    energy: clamp(stats.energy - energyDecay, MIN_STAT_VALUE, MAX_STAT_VALUE),
  };
};

/**
 * 判断宠物当前情绪
 */
export const determineMood = (stats: PetStats): PetMood => {
  // 优先级：生病 > 饥饿 > 困倦 > 悲伤 > 开心 > 正常

  if (stats.health <= MOOD_RULES.SICK.maxHealth) {
    return PetMood.SICK;
  }

  if (stats.hunger <= MOOD_RULES.HUNGRY.maxHunger) {
    return PetMood.HUNGRY;
  }

  if (stats.energy <= MOOD_RULES.TIRED.maxEnergy) {
    return PetMood.TIRED;
  }

  if (stats.happiness <= MOOD_RULES.SAD.maxHappiness) {
    return PetMood.SAD;
  }

  if (stats.happiness >= MOOD_RULES.HAPPY.minHappiness &&
      stats.health >= MOOD_RULES.HAPPY.minHealth &&
      stats.hunger >= MOOD_RULES.HAPPY.minHunger) {
    return PetMood.HAPPY;
  }

  return PetMood.NORMAL;
};

/**
 * 更新宠物状态（基于时间流逝）
 */
export const updatePetStats = (pet: Pet): Pet => {
  const currentTime = Date.now();
  const hoursPassed = getHoursPassed(pet.lastUpdate, currentTime);

  // 如果时间差小于1分钟，不更新
  if (hoursPassed < 1 / 60) {
    return pet;
  }

  // 计算属性衰减
  const newStats = calculateStatDecay(pet.stats, pet.personality, hoursPassed);

  // 判断新情绪
  const newMood = determineMood(newStats);

  return {
    ...pet,
    stats: newStats,
    mood: newMood,
    lastUpdate: currentTime,
  };
};

/**
 * 应用交互效果
 */
export const applyInteractionEffect = (
  stats: PetStats,
  effect: {
    hunger?: number;
    happiness?: number;
    health?: number;
    energy?: number;
    experience?: number;
  },
  personality: PetPersonality
): PetStats => {
  const modifiers = getPersonalityModifiers(personality);

  return {
    hunger: clamp(
      stats.hunger + (effect.hunger || 0),
      MIN_STAT_VALUE,
      MAX_STAT_VALUE
    ),
    happiness: clamp(
      stats.happiness + (effect.happiness || 0) * modifiers.interactionBonus,
      MIN_STAT_VALUE,
      MAX_STAT_VALUE
    ),
    health: clamp(
      stats.health + (effect.health || 0),
      MIN_STAT_VALUE,
      MAX_STAT_VALUE
    ),
    energy: clamp(
      stats.energy + (effect.energy || 0),
      MIN_STAT_VALUE,
      MAX_STAT_VALUE
    ),
    level: stats.level,
    experience: stats.experience + (effect.experience || 0),
  };
};

/**
 * 检查并处理升级
 */
export const checkLevelUp = (stats: PetStats): { stats: PetStats; leveledUp: boolean } => {
  if (stats.experience >= LEVEL_CONFIG.EXP_PER_LEVEL && stats.level < LEVEL_CONFIG.MAX_LEVEL) {
    return {
      stats: {
        ...stats,
        level: stats.level + 1,
        experience: stats.experience - LEVEL_CONFIG.EXP_PER_LEVEL,
        // 升级时恢复部分属性
        hunger: clamp(stats.hunger + 20, MIN_STAT_VALUE, MAX_STAT_VALUE),
        happiness: clamp(stats.happiness + 20, MIN_STAT_VALUE, MAX_STAT_VALUE),
        health: clamp(stats.health + 20, MIN_STAT_VALUE, MAX_STAT_VALUE),
        energy: clamp(stats.energy + 20, MIN_STAT_VALUE, MAX_STAT_VALUE),
      },
      leveledUp: true,
    };
  }

  return { stats, leveledUp: false };
};

/**
 * 获取属性状态描述
 */
export const getStatStatus = (value: number): 'critical' | 'low' | 'medium' | 'high' => {
  if (value <= STAT_THRESHOLDS.CRITICAL) return 'critical';
  if (value <= STAT_THRESHOLDS.LOW) return 'low';
  if (value <= STAT_THRESHOLDS.MEDIUM) return 'medium';
  return 'high';
};

/**
 * 生成随机宠物ID
 */
export const generatePetId = (): string => {
  return `pet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * 获取宠物年龄（天数）
 */
export const getPetAge = (createdAt: number): number => {
  const daysPassed = (Date.now() - createdAt) / (1000 * 60 * 60 * 24);
  return Math.floor(daysPassed);
};

/**
 * 格式化时间差
 */
export const formatTimeSince = (timestamp: number): string => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  if (seconds < 60) return '刚刚';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}分钟前`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;

  const days = Math.floor(hours / 24);
  return `${days}天前`;
};
