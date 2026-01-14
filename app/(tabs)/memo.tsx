/**
 * 备忘录页面
 */
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from '../../src/contexts/MemoContext';
import { MemoCard, MemoEditor } from '../../components/Memo';
import {
  MemoItem,
  MemoCategory,
  CATEGORY_CONFIG,
  getAllCategories,
} from '../../src/types/memo.types';

export default function MemoScreen() {
  const {
    loading,
    filter,
    setFilter,
    getFilteredMemos,
    addMemo,
    updateMemo,
    deleteMemo,
    toggleComplete,
    togglePin,
    getStats,
  } = useMemo();

  const [editorVisible, setEditorVisible] = useState(false);
  const [editingMemo, setEditingMemo] = useState<MemoItem | null>(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MemoCategory | null>(null);
  const [showCompleted, setShowCompleted] = useState(true);

  const memos = getFilteredMemos();
  const stats = getStats();

  // 搜索
  const handleSearch = useCallback((text: string) => {
    setSearchText(text);
    setFilter({ ...filter, searchText: text || undefined });
  }, [filter, setFilter]);

  // 分类筛选
  const handleCategoryFilter = useCallback((category: MemoCategory | null) => {
    setSelectedCategory(category);
    setFilter({ ...filter, category: category || undefined });
  }, [filter, setFilter]);

  // 切换显示已完成
  const handleToggleShowCompleted = useCallback(() => {
    const newValue = !showCompleted;
    setShowCompleted(newValue);
    setFilter({ ...filter, showCompleted: newValue });
  }, [showCompleted, filter, setFilter]);

  // 新建备忘录
  const handleAddMemo = useCallback(() => {
    setEditingMemo(null);
    setEditorVisible(true);
  }, []);

  // 编辑备忘录
  const handleEditMemo = useCallback((memo: MemoItem) => {
    setEditingMemo(memo);
    setEditorVisible(true);
  }, []);

  // 保存备忘录
  const handleSaveMemo = useCallback(async (memoData: Partial<MemoItem>) => {
    if (editingMemo) {
      await updateMemo(editingMemo.id, memoData);
    } else {
      await addMemo(memoData);
    }
  }, [editingMemo, addMemo, updateMemo]);

  // 删除备忘录
  const handleDeleteMemo = useCallback((id: string) => {
    Alert.alert(
      '删除备忘录',
      '确定要删除这条备忘录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => deleteMemo(id),
        },
      ]
    );
  }, [deleteMemo]);

  // 渲染备忘录卡片
  const renderMemoCard = useCallback(({ item }: { item: MemoItem }) => (
    <MemoCard
      memo={item}
      onPress={() => handleEditMemo(item)}
      onToggleComplete={() => toggleComplete(item.id)}
      onTogglePin={() => togglePin(item.id)}
      onDelete={() => handleDeleteMemo(item.id)}
    />
  ), [handleEditMemo, toggleComplete, togglePin, handleDeleteMemo]);

  // 空状态
  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>暂无备忘录</Text>
      <Text style={styles.emptyText}>点击下方按钮创建第一条备忘录</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={StyleSheet.absoluteFill} />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>加载中...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={StyleSheet.absoluteFill} />

      {/* 头部 */}
      <View style={styles.header}>
        <Text style={styles.title}>备忘录</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>全部</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#ffd93d' }]}>{stats.pending}</Text>
            <Text style={styles.statLabel}>待办</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#4caf50' }]}>{stats.completed}</Text>
            <Text style={styles.statLabel}>完成</Text>
          </View>
        </View>
      </View>

      {/* 搜索栏 */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={handleSearch}
            placeholder="搜索备忘录..."
            placeholderTextColor="rgba(255,255,255,0.4)"
          />
          {searchText ? (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* 显示已完成切换 */}
        <TouchableOpacity
          style={[styles.filterToggle, showCompleted && styles.filterToggleActive]}
          onPress={handleToggleShowCompleted}
        >
          <Text style={styles.filterToggleIcon}>✓</Text>
        </TouchableOpacity>
      </View>

      {/* 分类筛选 */}
      <View style={styles.categoryFilter}>
        <TouchableOpacity
          style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
          onPress={() => handleCategoryFilter(null)}
        >
          <Text style={[styles.categoryChipText, !selectedCategory && styles.categoryChipTextActive]}>
            全部
          </Text>
        </TouchableOpacity>
        {getAllCategories().map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const isActive = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                isActive && { backgroundColor: `${config.color}30`, borderColor: config.color },
              ]}
              onPress={() => handleCategoryFilter(cat)}
            >
              <Text style={styles.categoryChipIcon}>{config.icon}</Text>
              <Text style={[styles.categoryChipText, isActive && { color: config.color }]}>
                {config.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 备忘录列表 */}
      <FlatList
        data={memos}
        renderItem={renderMemoCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />

      {/* 新建按钮 */}
      <TouchableOpacity style={styles.fab} onPress={handleAddMemo}>
        <LinearGradient
          colors={['#00ffff', '#00bfff']}
          style={styles.fabGradient}
        >
          <Text style={styles.fabIcon}>+</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* 编辑器 */}
      <MemoEditor
        visible={editorVisible}
        memo={editingMemo}
        onSave={handleSaveMemo}
        onClose={() => setEditorVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#00ffff',
    fontSize: 16,
  },

  // 头部
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 2,
  },

  // 搜索
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 12,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
  },
  clearIcon: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    padding: 4,
  },
  filterToggle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  filterToggleActive: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    borderColor: '#4caf50',
  },
  filterToggleIcon: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.6)',
  },

  // 分类筛选
  categoryFilter: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
    flexWrap: 'wrap',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: 4,
  },
  categoryChipActive: {
    backgroundColor: 'rgba(0,255,255,0.15)',
    borderColor: '#00ffff',
  },
  categoryChipIcon: {
    fontSize: 12,
  },
  categoryChipText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  categoryChipTextActive: {
    color: '#00ffff',
  },

  // 列表
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  // 空状态
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },

  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    bottom: Platform.OS === 'ios' ? 40 : 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabIcon: {
    fontSize: 32,
    color: '#1a1a2e',
    fontWeight: '300',
  },
});
