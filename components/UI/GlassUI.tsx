/**
 * 玻璃拟态UI组件库
 * 现代iOS风格的半透明、模糊背景UI组件
 */
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 玻璃卡片组件
export const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: any;
  intensity?: number;
}> = ({ children, style, intensity = 50 }) => {
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.glassCardWeb, style]}>
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="light" style={[styles.glassCard, style]}>
      <View style={styles.glassCardInner}>
        {children}
      </View>
    </BlurView>
  );
};

// 玻璃按钮组件
export const GlassButton: React.FC<{
  onPress: () => void;
  icon: string;
  label: string;
  color?: string;
  disabled?: boolean;
  cooldown?: number;
  size?: 'small' | 'medium' | 'large';
}> = ({
  onPress,
  icon,
  label,
  color = '#ff6b9d',
  disabled = false,
  cooldown = 0,
  size = 'medium',
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!disabled) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }
  }, [disabled]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const buttonSize = {
    small: { width: 60, height: 60, iconSize: 24, fontSize: 10 },
    medium: { width: 75, height: 75, iconSize: 28, fontSize: 11 },
    large: { width: 90, height: 90, iconSize: 32, fontSize: 12 },
  }[size];

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.6],
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Animated.View
        style={[
          styles.glassButton,
          {
            width: buttonSize.width,
            height: buttonSize.height,
            transform: [{ scale: scaleAnim }],
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        {/* 发光效果 */}
        {!disabled && (
          <Animated.View
            style={[
              styles.buttonGlow,
              {
                backgroundColor: color,
                opacity: glowOpacity,
              },
            ]}
          />
        )}

        {/* 按钮内容 */}
        <LinearGradient
          colors={disabled ? ['rgba(150,150,150,0.3)', 'rgba(100,100,100,0.2)'] : [`${color}40`, `${color}20`]}
          style={styles.buttonGradient}
        >
          <Text style={[styles.buttonIcon, { fontSize: buttonSize.iconSize }]}>
            {icon}
          </Text>
          <Text style={[styles.buttonLabel, { fontSize: buttonSize.fontSize }]}>
            {label}
          </Text>
          {cooldown > 0 && (
            <View style={styles.cooldownOverlay}>
              <Text style={styles.cooldownText}>{Math.ceil(cooldown / 1000)}s</Text>
            </View>
          )}
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};

// 属性条组件 - 现代化设计
export const GlassProgressBar: React.FC<{
  value: number;
  maxValue?: number;
  label: string;
  icon: string;
  color: string;
  showValue?: boolean;
}> = ({ value, maxValue = 100, label, icon, color, showValue = true }) => {
  const progress = Math.min(value / maxValue, 1);
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedWidth, {
      toValue: progress,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start();
  }, [progress]);

  const widthInterpolate = animatedWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressIcon}>{icon}</Text>
        <Text style={styles.progressLabel}>{label}</Text>
        {showValue && (
          <Text style={styles.progressValue}>{Math.round(value)}</Text>
        )}
      </View>
      <View style={styles.progressTrack}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: widthInterpolate,
              backgroundColor: color,
            },
          ]}
        >
          <LinearGradient
            colors={[`${color}`, `${color}cc`]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressGradient}
          />
        </Animated.View>
      </View>
    </View>
  );
};

// 宠物信息卡片
export const PetInfoCard: React.FC<{
  name: string;
  level: number;
  mood: string;
  type: string;
}> = ({ name, level, mood, type }) => {
  const moodEmoji: Record<string, string> = {
    HAPPY: '😊',
    SAD: '😢',
    HUNGRY: '🤤',
    TIRED: '😴',
    SICK: '🤒',
    NORMAL: '😌',
  };

  const typeLabel: Record<string, string> = {
    CAT: '猫咪',
    DOG: '狗狗',
    RABBIT: '兔子',
  };

  return (
    <GlassCard style={styles.petInfoCard}>
      <View style={styles.petInfoHeader}>
        <Text style={styles.petName}>{name}</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>Lv.{level}</Text>
        </View>
      </View>
      <View style={styles.petInfoDetails}>
        <View style={styles.infoTag}>
          <Text style={styles.infoTagText}>{typeLabel[type] || type}</Text>
        </View>
        <View style={styles.moodTag}>
          <Text style={styles.moodEmoji}>{moodEmoji[mood] || '😌'}</Text>
          <Text style={styles.moodText}>{getMoodLabel(mood)}</Text>
        </View>
      </View>
    </GlassCard>
  );
};

// 获取情绪标签
const getMoodLabel = (mood: string): string => {
  const labels: Record<string, string> = {
    HAPPY: '开心',
    SAD: '难过',
    HUNGRY: '饥饿',
    TIRED: '困倦',
    SICK: '生病',
    NORMAL: '正常',
  };
  return labels[mood] || '正常';
};

// 浮动操作按钮
export const FloatingActionButton: React.FC<{
  onPress: () => void;
  icon: string;
  color?: string;
}> = ({ onPress, icon, color = '#ff6b9d' }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.fab,
          {
            backgroundColor: color,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.fabIcon}>{icon}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

// 通知提示组件
export const Toast: React.FC<{
  message: string;
  type?: 'success' | 'error' | 'info';
  visible: boolean;
}> = ({ message, type = 'info', visible }) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -100,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const colors = {
    success: ['#81c784', '#66bb6a'],
    error: ['#e57373', '#ef5350'],
    info: ['#64b5f6', '#42a5f5'],
  };

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <LinearGradient
        colors={colors[type]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.toastGradient}
      >
        <Text style={styles.toastText}>{message}</Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  // 玻璃卡片
  glassCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  glassCardWeb: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(10px)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  glassCardInner: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 20,
  },

  // 玻璃按钮
  glassButton: {
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  buttonGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 30,
    opacity: 0.3,
  },
  buttonGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  buttonIcon: {
    marginBottom: 4,
  },
  buttonLabel: {
    color: '#fff',
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  cooldownOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cooldownText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // 进度条
  progressContainer: {
    marginVertical: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  progressLabel: {
    flex: 1,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  progressValue: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressGradient: {
    flex: 1,
    borderRadius: 4,
  },

  // 宠物信息卡片
  petInfoCard: {
    padding: 16,
  },
  petInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  petName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  levelBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.5)',
  },
  levelText: {
    color: '#ffd700',
    fontWeight: 'bold',
    fontSize: 14,
  },
  petInfoDetails: {
    flexDirection: 'row',
    gap: 8,
  },
  infoTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  infoTagText: {
    color: '#fff',
    fontSize: 12,
  },
  moodTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  moodEmoji: {
    fontSize: 14,
  },
  moodText: {
    color: '#fff',
    fontSize: 12,
  },

  // 浮动按钮
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 24,
  },

  // Toast
  toast: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    zIndex: 1000,
  },
  toastGradient: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default {
  GlassCard,
  GlassButton,
  GlassProgressBar,
  PetInfoCard,
  FloatingActionButton,
  Toast,
};
