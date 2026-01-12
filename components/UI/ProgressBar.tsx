/**
 * 进度条组件
 * 用于显示宠物属性值
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../src/utils/constants';

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue?: number;
  color: string;
  icon?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  value,
  maxValue = 100,
  color,
  icon,
}) => {
  const percentage = Math.max(0, Math.min(100, (value / maxValue) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>
          {icon && `${icon} `}
          {label}
        </Text>
        <Text style={styles.value}>{Math.round(value)}/{maxValue}</Text>
      </View>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.barFill,
            {
              width: `${percentage}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  value: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  barContainer: {
    height: 12,
    backgroundColor: COLORS.border,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
    transition: 'width 0.3s ease',
  },
});
