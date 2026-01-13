/**
 * 主页面 - 现代化3D虚拟宠物界面
 * 可收起的底部抽屉设计，最大化3D展示区域
 */
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  Platform,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { usePet } from '../../src/contexts/PetContext';
import { PetView3D } from '../../components/3D';
import {
  GlassCard,
  GlassButton,
  GlassProgressBar,
  Toast,
} from '../../components/UI/GlassUI';
import { InteractionType, getAllInteractionTypes, getInteractionConfig } from '../../src/types/interaction.types';
import { PetType, PetPersonality, PetColor } from '../../src/types/pet.types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// 抽屉高度配置
const DRAWER_COLLAPSED_HEIGHT = 120; // 收起时只显示按钮
const DRAWER_EXPANDED_HEIGHT = 380; // 展开时显示全部

// 交互按钮配置
const INTERACTION_BUTTONS: {
  type: InteractionType;
  icon: string;
  label: string;
  color: string;
}[] = [
  { type: InteractionType.FEED, icon: '🍖', label: '喂食', color: '#ff6b6b' },
  { type: InteractionType.PLAY, icon: '🎾', label: '玩耍', color: '#ffd93d' },
  { type: InteractionType.CLEAN, icon: '🛁', label: '清洁', color: '#4ecdc4' },
  { type: InteractionType.SLEEP, icon: '💤', label: '睡觉', color: '#a78bfa' },
  { type: InteractionType.PET, icon: '💕', label: '抚摸', color: '#ff6b9d' },
  { type: InteractionType.TALK, icon: '💬', label: '对话', color: '#64b5f6' },
];

// 迷你状态指示器
const MiniStats: React.FC<{ stats: any }> = ({ stats }) => {
  const getStatusColor = (value: number) => {
    if (value > 60) return '#4ecdc4';
    if (value > 30) return '#ffd93d';
    return '#ff6b6b';
  };

  return (
    <View style={styles.miniStats}>
      {[
        { icon: '🍖', value: stats.hunger },
        { icon: '😊', value: stats.happiness },
        { icon: '💚', value: stats.health },
        { icon: '⚡', value: stats.energy },
      ].map((stat, i) => (
        <View key={i} style={styles.miniStatItem}>
          <Text style={styles.miniStatIcon}>{stat.icon}</Text>
          <View style={styles.miniStatBar}>
            <View
              style={[
                styles.miniStatFill,
                {
                  width: `${stat.value}%`,
                  backgroundColor: getStatusColor(stat.value),
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
};

// 顶部信息栏 - 精简版
const TopInfoBar: React.FC<{
  name: string;
  level: number;
  mood: string;
  type: string;
}> = ({ name, level, mood, type }) => {
  const moodEmoji: Record<string, string> = {
    HAPPY: '😊', SAD: '😢', HUNGRY: '🤤', TIRED: '😴', SICK: '🤒', NORMAL: '😌',
  };

  return (
    <View style={styles.topInfoBar}>
      <LinearGradient
        colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.2)', 'transparent']}
        style={styles.topInfoGradient}
      >
        <View style={styles.topInfoContent}>
          <View style={styles.petNameContainer}>
            <Text style={styles.petName}>{name}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Lv.{level}</Text>
            </View>
          </View>
          <Text style={styles.moodIndicator}>{moodEmoji[mood] || '😌'}</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

export default function HomeScreen() {
  const { pet, loading, createPet, interact, lastInteractionTime } = usePet();
  const [cooldowns, setCooldowns] = useState<Record<InteractionType, number>>({} as Record<InteractionType, number>);
  const [currentInteraction, setCurrentInteraction] = useState<string | null>(null);
  const [isLevelUp, setIsLevelUp] = useState(false);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; visible: boolean }>({
    message: '',
    type: 'info',
    visible: false,
  });
  const [previousLevel, setPreviousLevel] = useState<number | null>(null);

  // 抽屉动画
  const drawerHeight = useRef(new Animated.Value(DRAWER_COLLAPSED_HEIGHT)).current;

  // 切换抽屉
  const toggleDrawer = useCallback(() => {
    const toValue = drawerExpanded ? DRAWER_COLLAPSED_HEIGHT : DRAWER_EXPANDED_HEIGHT;
    Animated.spring(drawerHeight, {
      toValue,
      useNativeDriver: false,
      tension: 65,
      friction: 10,
    }).start();
    setDrawerExpanded(!drawerExpanded);
  }, [drawerExpanded]);

  // 手势处理
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dy) > 10;
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy < -50) {
          // 向上滑动 - 展开
          Animated.spring(drawerHeight, {
            toValue: DRAWER_EXPANDED_HEIGHT,
            useNativeDriver: false,
          }).start();
          setDrawerExpanded(true);
        } else if (gestureState.dy > 50) {
          // 向下滑动 - 收起
          Animated.spring(drawerHeight, {
            toValue: DRAWER_COLLAPSED_HEIGHT,
            useNativeDriver: false,
          }).start();
          setDrawerExpanded(false);
        }
      },
    })
  ).current;

  // 更新冷却时间
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const newCooldowns: Record<InteractionType, number> = {} as Record<InteractionType, number>;

      getAllInteractionTypes().forEach((type) => {
        const config = getInteractionConfig(type);
        const lastTime = lastInteractionTime[type] || 0;
        const remaining = Math.max(0, config.cooldown - (now - lastTime));
        newCooldowns[type] = remaining;
      });

      setCooldowns(newCooldowns);
    }, 100);

    return () => clearInterval(interval);
  }, [lastInteractionTime]);

  // 检测升级
  useEffect(() => {
    if (pet && previousLevel !== null && pet.stats.level > previousLevel) {
      setIsLevelUp(true);
      showToast(`恭喜升级到 Lv.${pet.stats.level}！`, 'success');
      setTimeout(() => setIsLevelUp(false), 3000);
    }
    if (pet) {
      setPreviousLevel(pet.stats.level);
    }
  }, [pet?.stats.level]);

  // 显示提示
  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 2500);
  }, []);

  // 处理交互
  const handleInteraction = async (type: InteractionType) => {
    const config = getInteractionConfig(type);

    if (cooldowns[type] > 0) {
      showToast(`请等待 ${Math.ceil(cooldowns[type] / 1000)} 秒`, 'error');
      return;
    }

    setCurrentInteraction(type);
    const success = await interact(type);

    if (success) {
      showToast(`${config.name}成功！`, 'success');
    } else {
      showToast('能量不足，让宠物休息一下吧', 'error');
    }

    setTimeout(() => setCurrentInteraction(null), 1500);
  };

  // 创建宠物
  const handleCreatePet = async (type: PetType) => {
    const names: Record<PetType, string> = {
      [PetType.CAT]: '小喵',
      [PetType.DOG]: '小汪',
      [PetType.RABBIT]: '小兔',
    };
    await createPet(names[type], type, PetPersonality.ENERGETIC, PetColor.ORANGE);
  };

  // 加载状态
  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  // 欢迎页面
  if (!pet) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={StyleSheet.absoluteFill} />
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>CYBER PET</Text>
          <Text style={styles.welcomeSubtitle}>选择你的伙伴</Text>

          <View style={styles.petSelection}>
            {[
              { type: PetType.CAT, emoji: '🐱', name: '猫咪', color: '#ff6b9d' },
              { type: PetType.DOG, emoji: '🐶', name: '狗狗', color: '#00ffff' },
              { type: PetType.RABBIT, emoji: '🐰', name: '兔子', color: '#ff00ff' },
            ].map((option) => (
              <TouchableOpacity
                key={option.type}
                style={styles.petOption}
                onPress={() => handleCreatePet(option.type)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[`${option.color}40`, `${option.color}20`]}
                  style={styles.petOptionGradient}
                >
                  <Text style={styles.petOptionEmoji}>{option.emoji}</Text>
                  <Text style={[styles.petOptionName, { color: option.color }]}>{option.name}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    );
  }

  // 主游戏界面
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Toast 提示 */}
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />

      {/* 3D视图区域 - 全屏 */}
      <View style={styles.view3DContainer}>
        <PetView3D
          petType={pet.type as 'CAT' | 'DOG' | 'RABBIT'}
          petMood={pet.mood as 'HAPPY' | 'SAD' | 'HUNGRY' | 'TIRED' | 'SICK' | 'NORMAL'}
          petColor={pet.color}
          interactionType={currentInteraction}
          isLevelUp={isLevelUp}
        />
      </View>

      {/* 顶部信息栏 */}
      <TopInfoBar
        name={pet.name}
        level={pet.stats.level}
        mood={pet.mood}
        type={pet.type}
      />

      {/* 底部抽屉 */}
      <Animated.View
        style={[styles.drawer, { height: drawerHeight }]}
        {...panResponder.panHandlers}
      >
        <LinearGradient
          colors={['rgba(20,20,40,0.95)', 'rgba(10,10,30,0.98)']}
          style={styles.drawerGradient}
        >
          {/* 拖动指示器 */}
          <TouchableOpacity onPress={toggleDrawer} style={styles.drawerHandle}>
            <View style={styles.drawerHandleBar} />
            <Text style={styles.drawerHandleText}>
              {drawerExpanded ? '收起' : '展开详情'}
            </Text>
          </TouchableOpacity>

          {/* 收起状态 - 只显示按钮 */}
          {!drawerExpanded && (
            <View style={styles.collapsedContent}>
              <MiniStats stats={pet.stats} />
              <View style={styles.quickButtons}>
                {INTERACTION_BUTTONS.slice(0, 4).map((btn) => (
                  <TouchableOpacity
                    key={btn.type}
                    style={[
                      styles.quickButton,
                      { borderColor: btn.color },
                      cooldowns[btn.type] > 0 && styles.quickButtonDisabled,
                    ]}
                    onPress={() => handleInteraction(btn.type)}
                    disabled={cooldowns[btn.type] > 0}
                  >
                    <Text style={styles.quickButtonIcon}>{btn.icon}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* 展开状态 - 显示全部 */}
          {drawerExpanded && (
            <View style={styles.expandedContent}>
              {/* 属性条 */}
              <View style={styles.statsContainer}>
                <GlassProgressBar value={pet.stats.hunger} label="饥饿" icon="🍖" color="#ff6b6b" />
                <GlassProgressBar value={pet.stats.happiness} label="快乐" icon="😊" color="#ffd93d" />
                <GlassProgressBar value={pet.stats.health} label="健康" icon="💚" color="#4ecdc4" />
                <GlassProgressBar value={pet.stats.energy} label="能量" icon="⚡" color="#a78bfa" />
                <GlassProgressBar value={pet.stats.experience} label="经验" icon="✨" color="#ff6b9d" />
              </View>

              {/* 交互按钮 */}
              <View style={styles.interactionButtons}>
                {INTERACTION_BUTTONS.map((btn) => (
                  <GlassButton
                    key={btn.type}
                    icon={btn.icon}
                    label={btn.label}
                    color={btn.color}
                    onPress={() => handleInteraction(btn.type)}
                    disabled={cooldowns[btn.type] > 0}
                    cooldown={cooldowns[btn.type]}
                    size="small"
                  />
                ))}
              </View>
            </View>
          )}
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
  },

  // 加载状态
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#00ffff',
    fontWeight: '500',
  },

  // 欢迎页面
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 8,
    textShadowColor: '#00ffff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    letterSpacing: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 50,
    letterSpacing: 4,
  },
  petSelection: {
    flexDirection: 'row',
    gap: 20,
  },
  petOption: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  petOptionGradient: {
    width: 100,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  petOptionEmoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  petOptionName: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
  },

  // 3D视图 - 全屏
  view3DContainer: {
    ...StyleSheet.absoluteFillObject,
  },

  // 顶部信息栏
  topInfoBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  topInfoGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  topInfoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  petNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  petName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  levelBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.5)',
  },
  levelText: {
    color: '#ffd700',
    fontWeight: 'bold',
    fontSize: 12,
  },
  moodIndicator: {
    fontSize: 28,
  },

  // 底部抽屉
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },
  drawerGradient: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: 'rgba(0, 255, 255, 0.3)',
  },
  drawerHandle: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  drawerHandleBar: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: 4,
  },
  drawerHandleText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
  },

  // 收起状态
  collapsedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  miniStats: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  miniStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  miniStatIcon: {
    fontSize: 12,
    marginBottom: 2,
  },
  miniStatBar: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  miniStatFill: {
    height: '100%',
    borderRadius: 2,
  },
  quickButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  quickButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  quickButtonDisabled: {
    opacity: 0.4,
  },
  quickButtonIcon: {
    fontSize: 20,
  },

  // 展开状态
  expandedContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  statsContainer: {
    marginBottom: 16,
  },
  interactionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
});
