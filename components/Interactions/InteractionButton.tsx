/**
 * 交互按钮组件
 * 用于触发宠物交互
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { InteractionType, getInteractionConfig } from '../../src/types/interaction.types';
import { COLORS } from '../../src/utils/constants';

interface InteractionButtonProps {
  type: InteractionType;
  onPress: () => void;
  disabled?: boolean;
  cooldownRemaining?: number;
}

export const InteractionButton: React.FC<InteractionButtonProps> = ({
  type,
  onPress,
  disabled = false,
  cooldownRemaining = 0,
}) => {
  const config = getInteractionConfig(type);
  const isOnCooldown = cooldownRemaining > 0;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        (disabled || isOnCooldown) && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled || isOnCooldown}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{config.icon}</Text>
      <Text style={styles.label}>{config.name}</Text>
      {isOnCooldown && (
        <Text style={styles.cooldown}>
          {Math.ceil(cooldownRemaining / 1000)}s
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    minWidth: 100,
    aspectRatio: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  buttonDisabled: {
    opacity: 0.5,
    borderColor: COLORS.border,
  },
  icon: {
    fontSize: 36,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  cooldown: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
});
