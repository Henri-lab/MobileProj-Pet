/**
 * 宠物类型定义
 * 定义了电子宠物系统的核心数据结构
 */

// 宠物种类
export enum PetType {
  CAT = 'cat',
  DOG = 'dog',
  RABBIT = 'rabbit',
}

// 宠物性格
export enum PetPersonality {
  ENERGETIC = 'energetic', // 活泼型：互动频繁，消耗快
  CALM = 'calm',           // 安静型：互动少，消耗慢
  GREEDY = 'greedy',       // 贪吃型：饥饿值下降快
  LAZY = 'lazy',           // 懒惰型：能量恢复慢
}

// 宠物情绪状态
export enum PetMood {
  HAPPY = 'happy',         // 开心
  SAD = 'sad',             // 悲伤
  HUNGRY = 'hungry',       // 饥饿
  TIRED = 'tired',         // 困倦
  SICK = 'sick',           // 生病
  NORMAL = 'normal',       // 正常
}

// 宠物颜色
export enum PetColor {
  BROWN = 'brown',
  WHITE = 'white',
  BLACK = 'black',
  ORANGE = 'orange',
  GRAY = 'gray',
}

// 宠物属性
export interface PetStats {
  hunger: number;      // 饥饿值 (0-100, 0=饿死, 100=饱)
  happiness: number;   // 快乐值 (0-100)
  health: number;      // 健康值 (0-100)
  energy: number;      // 能量值 (0-100)
  level: number;       // 等级 (1-99)
  experience: number;  // 经验值 (0-100, 满100升级)
}

// 宠物完整数据
export interface Pet {
  id: string;
  name: string;
  type: PetType;
  personality: PetPersonality;
  color: PetColor;
  stats: PetStats;
  mood: PetMood;
  createdAt: number;           // 创建时间戳
  lastInteraction: number;     // 最后交互时间戳
  lastUpdate: number;          // 最后更新时间戳
  customData?: Record<string, any>; // 扩展数据
}

// 性格影响系数
export interface PersonalityModifiers {
  hungerDecayRate: number;     // 饥饿值衰减速率
  happinessDecayRate: number;  // 快乐值衰减速率
  energyRecoveryRate: number;  // 能量恢复速率
  interactionBonus: number;    // 交互奖励加成
}

// 获取性格影响系数
export const getPersonalityModifiers = (personality: PetPersonality): PersonalityModifiers => {
  switch (personality) {
    case PetPersonality.ENERGETIC:
      return {
        hungerDecayRate: 1.2,
        happinessDecayRate: 1.5,
        energyRecoveryRate: 1.0,
        interactionBonus: 1.3,
      };
    case PetPersonality.CALM:
      return {
        hungerDecayRate: 0.8,
        happinessDecayRate: 0.7,
        energyRecoveryRate: 1.2,
        interactionBonus: 0.9,
      };
    case PetPersonality.GREEDY:
      return {
        hungerDecayRate: 1.5,
        happinessDecayRate: 1.0,
        energyRecoveryRate: 1.0,
        interactionBonus: 1.2,
      };
    case PetPersonality.LAZY:
      return {
        hungerDecayRate: 0.9,
        happinessDecayRate: 0.9,
        energyRecoveryRate: 0.7,
        interactionBonus: 0.8,
      };
    default:
      return {
        hungerDecayRate: 1.0,
        happinessDecayRate: 1.0,
        energyRecoveryRate: 1.0,
        interactionBonus: 1.0,
      };
  }
};

// 宠物名称本地化
export const getPetTypeName = (type: PetType): string => {
  switch (type) {
    case PetType.CAT:
      return '猫咪';
    case PetType.DOG:
      return '狗狗';
    case PetType.RABBIT:
      return '兔子';
    default:
      return '宠物';
  }
};

// 性格名称本地化
export const getPersonalityName = (personality: PetPersonality): string => {
  switch (personality) {
    case PetPersonality.ENERGETIC:
      return '活泼';
    case PetPersonality.CALM:
      return '安静';
    case PetPersonality.GREEDY:
      return '贪吃';
    case PetPersonality.LAZY:
      return '懒惰';
    default:
      return '普通';
  }
};

// 情绪名称本地化
export const getMoodName = (mood: PetMood): string => {
  switch (mood) {
    case PetMood.HAPPY:
      return '开心';
    case PetMood.SAD:
      return '悲伤';
    case PetMood.HUNGRY:
      return '饥饿';
    case PetMood.TIRED:
      return '困倦';
    case PetMood.SICK:
      return '生病';
    case PetMood.NORMAL:
      return '正常';
    default:
      return '未知';
  }
};
