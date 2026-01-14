/**
 * 备忘录卡片组件
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MemoItem,
  CATEGORY_CONFIG,
  PRIORITY_CONFIG,
  STATUS_CONFIG,
} from '../../src/types/memo.types';

interface MemoCardProps {
  memo: MemoItem;
  onPress: () => void;
  onToggleComplete: () => void;
  onTogglePin: () => void;
  onDelete: () => void;
}

export const MemoCard: React.FC<MemoCardProps> = ({
  memo,
  onPress,
  onToggleComplete,
  onTogglePin,
  onDelete,
}) => {
  const categoryConfig = CATEGORY_CONFIG[memo.category];
  const priorityConfig = PRIORITY_CONFIG[memo.priority];
  const statusConfig = STATUS_CONFIG[memo.status];
  const isCompleted = memo.status === 'COMPLETED';

  // 格式化日期
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - timestamp;

    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;

    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.card, isCompleted && styles.cardCompleted]}>
        {/* 左侧颜色条 */}
        <View style={[styles.colorBar, { backgroundColor: priorityConfig.color }]} />

        <View style={styles.content}>
          {/* 头部 */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {/* 完成按钮 */}
              <TouchableOpacity onPress={onToggleComplete} style={styles.checkButton}>
                <View style={[
                  styles.checkbox,
                  isCompleted && { backgroundColor: '#4caf50', borderColor: '#4caf50' }
                ]}>
                  {isCompleted && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </TouchableOpacity>

              {/* 标题 */}
              <Text
                style={[styles.title, isCompleted && styles.titleCompleted]}
                numberOfLines={1}
              >
                {memo.title || '无标题'}
              </Text>
            </View>

            {/* 置顶按钮 */}
            <TouchableOpacity onPress={onTogglePin} style={styles.pinButton}>
              <Text style={[styles.pinIcon, memo.pinned && styles.pinned]}>
                {memo.pinned ? '📌' : '📍'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* 内容预览 */}
          {memo.content ? (
            <Text style={styles.preview} numberOfLines={2}>
              {memo.content}
            </Text>
          ) : null}

          {/* 标签 */}
          <View style={styles.tags}>
            {/* 分类 */}
            <View style={[styles.tag, { backgroundColor: `${categoryConfig.color}20` }]}>
              <Text style={styles.tagIcon}>{categoryConfig.icon}</Text>
              <Text style={[styles.tagText, { color: categoryConfig.color }]}>
                {categoryConfig.label}
              </Text>
            </View>

            {/* 优先级 */}
            <View style={[styles.tag, { backgroundColor: `${priorityConfig.color}20` }]}>
              <Text style={styles.tagIcon}>{priorityConfig.icon}</Text>
              <Text style={[styles.tagText, { color: priorityConfig.color }]}>
                {priorityConfig.label}
              </Text>
            </View>

            {/* 自定义标签 */}
            {memo.tags.slice(0, 2).map((tag, index) => (
              <View key={index} style={[styles.tag, styles.customTag]}>
                <Text style={styles.customTagText}>#{tag}</Text>
              </View>
            ))}
          </View>

          {/* 底部信息 */}
          <View style={styles.footer}>
            <Text style={styles.time}>{formatDate(memo.updatedAt)}</Text>

            {memo.dueDate && (
              <View style={styles.dueDate}>
                <Text style={styles.dueDateIcon}>📅</Text>
                <Text style={[
                  styles.dueDateText,
                  memo.dueDate < Date.now() && !isCompleted && styles.overdue
                ]}>
                  {new Date(memo.dueDate).toLocaleDateString()}
                </Text>
              </View>
            )}

            {/* 删除按钮 */}
            <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardCompleted: {
    opacity: 0.6,
  },
  colorBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkButton: {
    marginRight: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: 'rgba(255, 255, 255, 0.5)',
  },
  pinButton: {
    padding: 4,
  },
  pinIcon: {
    fontSize: 16,
    opacity: 0.5,
  },
  pinned: {
    opacity: 1,
  },
  preview: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 10,
    lineHeight: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  tagIcon: {
    fontSize: 12,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '500',
  },
  customTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  customTagText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.4)',
  },
  dueDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dueDateIcon: {
    fontSize: 12,
  },
  dueDateText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  overdue: {
    color: '#ff5252',
  },
  deleteButton: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 14,
    opacity: 0.5,
  },
});

export default MemoCard;
