/**
 * 备忘录类型定义
 */

// 备忘录优先级
export enum MemoPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

// 备忘录分类
export enum MemoCategory {
  WORK = 'WORK',
  PERSONAL = 'PERSONAL',
  SHOPPING = 'SHOPPING',
  IDEAS = 'IDEAS',
  HEALTH = 'HEALTH',
  FINANCE = 'FINANCE',
  OTHER = 'OTHER',
}

// 备忘录状态
export enum MemoStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

// 备忘录项
export interface MemoItem {
  id: string;
  title: string;
  content: string;
  category: MemoCategory;
  priority: MemoPriority;
  status: MemoStatus;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  dueDate?: number;
  completedAt?: number;
  color?: string;
  pinned: boolean;
}

// 备忘录筛选条件
export interface MemoFilter {
  category?: MemoCategory;
  priority?: MemoPriority;
  status?: MemoStatus;
  searchText?: string;
  tags?: string[];
  showCompleted?: boolean;
  showArchived?: boolean;
}

// 备忘录排序
export type MemoSortBy = 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title';
export type MemoSortOrder = 'asc' | 'desc';

// 分类配置
export const CATEGORY_CONFIG: Record<MemoCategory, { label: string; icon: string; color: string }> = {
  [MemoCategory.WORK]: { label: '工作', icon: '💼', color: '#4169e1' },
  [MemoCategory.PERSONAL]: { label: '个人', icon: '👤', color: '#ff6b9d' },
  [MemoCategory.SHOPPING]: { label: '购物', icon: '🛒', color: '#ffd93d' },
  [MemoCategory.IDEAS]: { label: '想法', icon: '💡', color: '#a78bfa' },
  [MemoCategory.HEALTH]: { label: '健康', icon: '❤️', color: '#4ecdc4' },
  [MemoCategory.FINANCE]: { label: '财务', icon: '💰', color: '#50c878' },
  [MemoCategory.OTHER]: { label: '其他', icon: '📌', color: '#9e9e9e' },
};

// 优先级配置
export const PRIORITY_CONFIG: Record<MemoPriority, { label: string; icon: string; color: string }> = {
  [MemoPriority.LOW]: { label: '低', icon: '🔵', color: '#64b5f6' },
  [MemoPriority.MEDIUM]: { label: '中', icon: '🟡', color: '#ffd93d' },
  [MemoPriority.HIGH]: { label: '高', icon: '🟠', color: '#ff9800' },
  [MemoPriority.URGENT]: { label: '紧急', icon: '🔴', color: '#ff5252' },
};

// 状态配置
export const STATUS_CONFIG: Record<MemoStatus, { label: string; icon: string; color: string }> = {
  [MemoStatus.PENDING]: { label: '待办', icon: '⏳', color: '#9e9e9e' },
  [MemoStatus.IN_PROGRESS]: { label: '进行中', icon: '🔄', color: '#2196f3' },
  [MemoStatus.COMPLETED]: { label: '已完成', icon: '✅', color: '#4caf50' },
  [MemoStatus.ARCHIVED]: { label: '已归档', icon: '📦', color: '#757575' },
};

// 创建新备忘录的默认值
export const createDefaultMemo = (partial?: Partial<MemoItem>): MemoItem => ({
  id: `memo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  title: '',
  content: '',
  category: MemoCategory.OTHER,
  priority: MemoPriority.MEDIUM,
  status: MemoStatus.PENDING,
  tags: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
  pinned: false,
  ...partial,
});

// 获取所有分类
export const getAllCategories = (): MemoCategory[] => Object.values(MemoCategory);

// 获取所有优先级
export const getAllPriorities = (): MemoPriority[] => Object.values(MemoPriority);

// 获取所有状态
export const getAllStatuses = (): MemoStatus[] => Object.values(MemoStatus);
