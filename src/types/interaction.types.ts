/**
 * 交互类型定义
 * 定义了宠物交互系统的数据结构
 */

import { PetStats } from './pet.types';

// 交互类型
export enum InteractionType {
  FEED = 'feed',       // 喂食
  PLAY = 'play',       // 玩耍
  CLEAN = 'clean',     // 清洁
  SLEEP = 'sleep',     // 睡觉
  PET = 'pet',         // 抚摸
  TALK = 'talk',       // 对话
}

// 交互效果
export interface InteractionEffect {
  hunger?: number;      // 饥饿值变化
  happiness?: number;   // 快乐值变化
  health?: number;      // 健康值变化
  energy?: number;      // 能量值变化
  experience?: number;  // 经验值变化
}

// 交互配置
export interface InteractionConfig {
  type: InteractionType;
  name: string;
  description: string;
  icon: string;
  cooldown: number;     // 冷却时间（毫秒）
  energyCost: number;   // 能量消耗
  effect: InteractionEffect;
}

// 交互历史记录
export interface InteractionHistory {
  type: InteractionType;
  timestamp: number;
  statsBefor: PetStats;
  statsAfter: PetStats;
}

// 获取交互配置
export const getInteractionConfig = (type: InteractionType): InteractionConfig => {
  switch (type) {
    case InteractionType.FEED:
      return {
        type: InteractionType.FEED,
        name: '喂食',
        description: '给宠物喂食，恢复饥饿值',
        icon: '🍖',
        cooldown: 60000, // 1分钟
        energyCost: 0,
        effect: {
          hunger: 30,
          happiness: 5,
          experience: 2,
        },
      };
    case InteractionType.PLAY:
      return {
        type: InteractionType.PLAY,
        name: '玩耍',
        description: '和宠物玩耍，提升快乐值',
        icon: '🎾',
        cooldown: 120000, // 2分钟
        energyCost: 20,
        effect: {
          happiness: 25,
          hunger: -10,
          experience: 5,
        },
      };
    case InteractionType.CLEAN:
      return {
        type: InteractionType.CLEAN,
        name: '清洁',
        description: '给宠物清洁，提升健康值',
        icon: '🛁',
        cooldown: 180000, // 3分钟
        energyCost: 0,
        effect: {
          health: 20,
          happiness: 10,
          experience: 3,
        },
      };
    case InteractionType.SLEEP:
      return {
        type: InteractionType.SLEEP,
        name: '睡觉',
        description: '让宠物睡觉，恢复能量值',
        icon: '😴',
        cooldown: 300000, // 5分钟
        energyCost: -50, // 负值表示恢复
        effect: {
          energy: 50,
          health: 10,
          experience: 1,
        },
      };
    case InteractionType.PET:
      return {
        type: InteractionType.PET,
        name: '抚摸',
        description: '抚摸宠物，随机提升属性',
        icon: '👋',
        cooldown: 30000, // 30秒
        energyCost: 0,
        effect: {
          happiness: 15,
          health: 5,
          experience: 2,
        },
      };
    case InteractionType.TALK:
      return {
        type: InteractionType.TALK,
        name: '对话',
        description: '和宠物对话，了解状态',
        icon: '💬',
        cooldown: 10000, // 10秒
        energyCost: 0,
        effect: {
          happiness: 5,
          experience: 1,
        },
      };
    default:
      return {
        type: InteractionType.PET,
        name: '交互',
        description: '与宠物互动',
        icon: '❓',
        cooldown: 0,
        energyCost: 0,
        effect: {},
      };
  }
};

// 获取所有交互类型
export const getAllInteractionTypes = (): InteractionType[] => {
  return [
    InteractionType.FEED,
    InteractionType.PLAY,
    InteractionType.CLEAN,
    InteractionType.SLEEP,
    InteractionType.PET,
    InteractionType.TALK,
  ];
};
