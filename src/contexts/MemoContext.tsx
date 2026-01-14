/**
 * 备忘录状态管理 Context
 */
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  MemoItem,
  MemoCategory,
  MemoPriority,
  MemoStatus,
  MemoFilter,
  MemoSortBy,
  MemoSortOrder,
  createDefaultMemo,
} from '../types/memo.types';

const STORAGE_KEY = '@virtual_pet:memos';

interface MemoContextType {
  memos: MemoItem[];
  loading: boolean;
  filter: MemoFilter;
  sortBy: MemoSortBy;
  sortOrder: MemoSortOrder;

  // CRUD 操作
  addMemo: (memo: Partial<MemoItem>) => Promise<MemoItem>;
  updateMemo: (id: string, updates: Partial<MemoItem>) => Promise<void>;
  deleteMemo: (id: string) => Promise<void>;
  getMemo: (id: string) => MemoItem | undefined;

  // 状态操作
  toggleComplete: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  archiveMemo: (id: string) => Promise<void>;

  // 筛选和排序
  setFilter: (filter: MemoFilter) => void;
  setSortBy: (sortBy: MemoSortBy) => void;
  setSortOrder: (order: MemoSortOrder) => void;
  clearFilter: () => void;

  // 获取筛选后的备忘录
  getFilteredMemos: () => MemoItem[];

  // 统计
  getStats: () => {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    byCategory: Record<MemoCategory, number>;
  };
}

const MemoContext = createContext<MemoContextType | undefined>(undefined);

export const useMemo = () => {
  const context = useContext(MemoContext);
  if (!context) {
    throw new Error('useMemo must be used within a MemoProvider');
  }
  return context;
};

interface MemoProviderProps {
  children: ReactNode;
}

export const MemoProvider: React.FC<MemoProviderProps> = ({ children }) => {
  const [memos, setMemos] = useState<MemoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<MemoFilter>({});
  const [sortBy, setSortBy] = useState<MemoSortBy>('createdAt');
  const [sortOrder, setSortOrder] = useState<MemoSortOrder>('desc');

  // 加载数据
  useEffect(() => {
    loadMemos();
  }, []);

  const loadMemos = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setMemos(JSON.parse(data));
      }
    } catch (error) {
      console.error('Failed to load memos:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveMemos = async (newMemos: MemoItem[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newMemos));
    } catch (error) {
      console.error('Failed to save memos:', error);
    }
  };

  // 添加备忘录
  const addMemo = useCallback(async (partial: Partial<MemoItem>): Promise<MemoItem> => {
    const newMemo = createDefaultMemo(partial);
    const newMemos = [newMemo, ...memos];
    setMemos(newMemos);
    await saveMemos(newMemos);
    return newMemo;
  }, [memos]);

  // 更新备忘录
  const updateMemo = useCallback(async (id: string, updates: Partial<MemoItem>) => {
    const newMemos = memos.map(memo =>
      memo.id === id
        ? { ...memo, ...updates, updatedAt: Date.now() }
        : memo
    );
    setMemos(newMemos);
    await saveMemos(newMemos);
  }, [memos]);

  // 删除备忘录
  const deleteMemo = useCallback(async (id: string) => {
    const newMemos = memos.filter(memo => memo.id !== id);
    setMemos(newMemos);
    await saveMemos(newMemos);
  }, [memos]);

  // 获取单个备忘录
  const getMemo = useCallback((id: string) => {
    return memos.find(memo => memo.id === id);
  }, [memos]);

  // 切换完成状态
  const toggleComplete = useCallback(async (id: string) => {
    const memo = memos.find(m => m.id === id);
    if (memo) {
      const newStatus = memo.status === MemoStatus.COMPLETED
        ? MemoStatus.PENDING
        : MemoStatus.COMPLETED;
      await updateMemo(id, {
        status: newStatus,
        completedAt: newStatus === MemoStatus.COMPLETED ? Date.now() : undefined,
      });
    }
  }, [memos, updateMemo]);

  // 切换置顶
  const togglePin = useCallback(async (id: string) => {
    const memo = memos.find(m => m.id === id);
    if (memo) {
      await updateMemo(id, { pinned: !memo.pinned });
    }
  }, [memos, updateMemo]);

  // 归档
  const archiveMemo = useCallback(async (id: string) => {
    await updateMemo(id, { status: MemoStatus.ARCHIVED });
  }, [updateMemo]);

  // 清除筛选
  const clearFilter = useCallback(() => {
    setFilter({});
  }, []);

  // 获取筛选后的备忘录
  const getFilteredMemos = useCallback(() => {
    let result = [...memos];

    // 应用筛选
    if (filter.category) {
      result = result.filter(m => m.category === filter.category);
    }
    if (filter.priority) {
      result = result.filter(m => m.priority === filter.priority);
    }
    if (filter.status) {
      result = result.filter(m => m.status === filter.status);
    }
    if (filter.searchText) {
      const search = filter.searchText.toLowerCase();
      result = result.filter(m =>
        m.title.toLowerCase().includes(search) ||
        m.content.toLowerCase().includes(search)
      );
    }
    if (filter.tags && filter.tags.length > 0) {
      result = result.filter(m =>
        filter.tags!.some(tag => m.tags.includes(tag))
      );
    }
    if (!filter.showCompleted) {
      result = result.filter(m => m.status !== MemoStatus.COMPLETED);
    }
    if (!filter.showArchived) {
      result = result.filter(m => m.status !== MemoStatus.ARCHIVED);
    }

    // 排序 - 置顶的优先
    result.sort((a, b) => {
      if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }

      let comparison = 0;
      switch (sortBy) {
        case 'createdAt':
          comparison = a.createdAt - b.createdAt;
          break;
        case 'updatedAt':
          comparison = a.updatedAt - b.updatedAt;
          break;
        case 'dueDate':
          comparison = (a.dueDate || 0) - (b.dueDate || 0);
          break;
        case 'priority':
          const priorityOrder = { URGENT: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
      }

      return sortOrder === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [memos, filter, sortBy, sortOrder]);

  // 统计
  const getStats = useCallback(() => {
    const byCategory = {} as Record<MemoCategory, number>;
    Object.values(MemoCategory).forEach(cat => {
      byCategory[cat] = memos.filter(m => m.category === cat).length;
    });

    return {
      total: memos.length,
      pending: memos.filter(m => m.status === MemoStatus.PENDING).length,
      inProgress: memos.filter(m => m.status === MemoStatus.IN_PROGRESS).length,
      completed: memos.filter(m => m.status === MemoStatus.COMPLETED).length,
      byCategory,
    };
  }, [memos]);

  const value: MemoContextType = {
    memos,
    loading,
    filter,
    sortBy,
    sortOrder,
    addMemo,
    updateMemo,
    deleteMemo,
    getMemo,
    toggleComplete,
    togglePin,
    archiveMemo,
    setFilter,
    setSortBy,
    setSortOrder,
    clearFilter,
    getFilteredMemos,
    getStats,
  };

  return (
    <MemoContext.Provider value={value}>
      {children}
    </MemoContext.Provider>
  );
};

export default MemoContext;
