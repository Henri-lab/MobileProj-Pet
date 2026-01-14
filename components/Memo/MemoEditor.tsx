/**
 * 备忘录编辑器组件
 */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MemoItem,
  MemoCategory,
  MemoPriority,
  MemoStatus,
  CATEGORY_CONFIG,
  PRIORITY_CONFIG,
  getAllCategories,
  getAllPriorities,
} from '../../src/types/memo.types';

interface MemoEditorProps {
  visible: boolean;
  memo?: MemoItem | null;
  onSave: (memo: Partial<MemoItem>) => void;
  onClose: () => void;
}

export const MemoEditor: React.FC<MemoEditorProps> = ({
  visible,
  memo,
  onSave,
  onClose,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<MemoCategory>(MemoCategory.OTHER);
  const [priority, setPriority] = useState<MemoPriority>(MemoPriority.MEDIUM);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  // 初始化表单
  useEffect(() => {
    if (memo) {
      setTitle(memo.title);
      setContent(memo.content);
      setCategory(memo.category);
      setPriority(memo.priority);
      setTags(memo.tags);
    } else {
      setTitle('');
      setContent('');
      setCategory(MemoCategory.OTHER);
      setPriority(MemoPriority.MEDIUM);
      setTags([]);
    }
  }, [memo, visible]);

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    onSave({
      ...(memo || {}),
      title: title.trim(),
      content: content.trim(),
      category,
      priority,
      tags,
    });

    onClose();
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <LinearGradient
            colors={['#1a1a2e', '#16213e']}
            style={styles.gradient}
          >
            {/* 头部 */}
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeText}>取消</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitle}>
                {memo ? '编辑备忘录' : '新建备忘录'}
              </Text>
              <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                <Text style={styles.saveText}>保存</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
              {/* 标题 */}
              <View style={styles.field}>
                <Text style={styles.label}>标题</Text>
                <TextInput
                  style={styles.titleInput}
                  value={title}
                  onChangeText={setTitle}
                  placeholder="输入标题..."
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  maxLength={100}
                />
              </View>

              {/* 内容 */}
              <View style={styles.field}>
                <Text style={styles.label}>内容</Text>
                <TextInput
                  style={styles.contentInput}
                  value={content}
                  onChangeText={setContent}
                  placeholder="输入内容..."
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* 分类 */}
              <View style={styles.field}>
                <Text style={styles.label}>分类</Text>
                <View style={styles.optionGrid}>
                  {getAllCategories().map((cat) => {
                    const config = CATEGORY_CONFIG[cat];
                    const isSelected = category === cat;
                    return (
                      <TouchableOpacity
                        key={cat}
                        style={[
                          styles.optionButton,
                          isSelected && { backgroundColor: `${config.color}30`, borderColor: config.color },
                        ]}
                        onPress={() => setCategory(cat)}
                      >
                        <Text style={styles.optionIcon}>{config.icon}</Text>
                        <Text style={[styles.optionText, isSelected && { color: config.color }]}>
                          {config.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* 优先级 */}
              <View style={styles.field}>
                <Text style={styles.label}>优先级</Text>
                <View style={styles.priorityRow}>
                  {getAllPriorities().map((pri) => {
                    const config = PRIORITY_CONFIG[pri];
                    const isSelected = priority === pri;
                    return (
                      <TouchableOpacity
                        key={pri}
                        style={[
                          styles.priorityButton,
                          isSelected && { backgroundColor: `${config.color}30`, borderColor: config.color },
                        ]}
                        onPress={() => setPriority(pri)}
                      >
                        <Text style={styles.priorityIcon}>{config.icon}</Text>
                        <Text style={[styles.priorityText, isSelected && { color: config.color }]}>
                          {config.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* 标签 */}
              <View style={styles.field}>
                <Text style={styles.label}>标签</Text>
                <View style={styles.tagInputRow}>
                  <TextInput
                    style={styles.tagInput}
                    value={tagInput}
                    onChangeText={setTagInput}
                    placeholder="添加标签..."
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    onSubmitEditing={addTag}
                    returnKeyType="done"
                  />
                  <TouchableOpacity onPress={addTag} style={styles.addTagButton}>
                    <Text style={styles.addTagText}>+</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.tagList}>
                  {tags.map((tag, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.tagChip}
                      onPress={() => removeTag(tag)}
                    >
                      <Text style={styles.tagChipText}>#{tag}</Text>
                      <Text style={styles.tagRemove}>×</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 20 : 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  saveButton: {
    padding: 8,
  },
  saveText: {
    color: '#00ffff',
    fontSize: 16,
    fontWeight: '600',
  },
  form: {
    flex: 1,
    padding: 16,
  },
  field: {
    marginBottom: 24,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    marginBottom: 10,
    fontWeight: '500',
  },
  titleInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  contentInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    fontSize: 15,
    minHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 6,
  },
  optionIcon: {
    fontSize: 16,
  },
  optionText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 6,
  },
  priorityIcon: {
    fontSize: 14,
  },
  priorityText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
  },
  tagInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  tagInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 12,
    color: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  addTagButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 255, 0.3)',
  },
  addTagText: {
    color: '#00ffff',
    fontSize: 24,
    fontWeight: '300',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  tagChipText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
  },
  tagRemove: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 16,
  },
});

export default MemoEditor;
