/**
 * 游戏常量配置
 * 定义了游戏的各种常量和配置参数
 */

// 属性衰减配置（每小时）
export const DECAY_RATES = {
  HUNGER: 5,      // 饥饿值每小时下降5点
  HAPPINESS: 3,   // 快乐值每小时下降3点
  HEALTH: 1,      // 健康值每小时下降1点（当其他属性过低时）
  ENERGY: 2,      // 能量值每小时下降2点
};

// 属性阈值
export const STAT_THRESHOLDS = {
  CRITICAL: 20,   // 危险阈值
  LOW: 40,        // 低阈值
  MEDIUM: 60,     // 中等阈值
  HIGH: 80,       // 高阈值
};

// 等级系统
export const LEVEL_CONFIG = {
  MAX_LEVEL: 99,
  EXP_PER_LEVEL: 100,
  EXP_MULTIPLIER: 1.1, // 每级经验需求增长系数
};

// 自动保存间隔（毫秒）
export const AUTO_SAVE_INTERVAL = 30000; // 30秒

// 属性更新间隔（毫秒）
export const STATS_UPDATE_INTERVAL = 60000; // 1分钟

// 存储键名
export const STORAGE_KEYS = {
  PET_DATA: '@virtual_pet:pet_data',
  SETTINGS: '@virtual_pet:settings',
  INTERACTION_HISTORY: '@virtual_pet:interaction_history',
};

// 默认宠物属性
export const DEFAULT_STATS = {
  hunger: 80,
  happiness: 80,
  health: 100,
  energy: 100,
  level: 1,
  experience: 0,
};

// 属性最大值
export const MAX_STAT_VALUE = 100;
export const MIN_STAT_VALUE = 0;

// 动画配置
export const ANIMATION_CONFIG = {
  DURATION: 300,
  EASING: 'ease-in-out',
};

// 颜色主题
export const COLORS = {
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  success: '#95E1D3',
  warning: '#FFE66D',
  danger: '#FF6B6B',
  background: '#F7F7F7',
  text: '#2C3E50',
  textLight: '#7F8C8D',
  border: '#E0E0E0',

  // 属性条颜色
  hunger: '#FF6B6B',
  happiness: '#FFD93D',
  health: '#6BCF7F',
  energy: '#4ECDC4',
  experience: '#A78BFA',
};

// 宠物默认名称
export const DEFAULT_PET_NAMES = {
  cat: ['小喵', '咪咪', '喵喵', '橘猫', '黑猫'],
  dog: ['旺财', '小狗', '汪汪', '大黄', '小白'],
  rabbit: ['兔兔', '小白', '跳跳', '萝卜', '棉花'],
};

// 情绪判断规则
export const MOOD_RULES = {
  HAPPY: {
    minHappiness: 70,
    minHealth: 60,
    minHunger: 50,
  },
  SAD: {
    maxHappiness: 30,
  },
  HUNGRY: {
    maxHunger: 30,
  },
  TIRED: {
    maxEnergy: 30,
  },
  SICK: {
    maxHealth: 30,
  },
};

// 通知消息
export const NOTIFICATION_MESSAGES = {
  HUNGRY: '你的宠物饿了，快去喂食吧！',
  TIRED: '你的宠物累了，让它休息一下吧！',
  SAD: '你的宠物不开心，陪它玩耍吧！',
  SICK: '你的宠物生病了，需要照顾！',
  LEVEL_UP: '恭喜！你的宠物升级了！',
};
