/**
 * 数据存储工具
 * 处理宠物数据的持久化存储
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pet } from '../types/pet.types';
import { STORAGE_KEYS } from './constants';

/**
 * 保存宠物数据
 */
export const savePetData = async (pet: Pet): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(pet);
    await AsyncStorage.setItem(STORAGE_KEYS.PET_DATA, jsonValue);
  } catch (error) {
    console.error('Error saving pet data:', error);
    throw error;
  }
};

/**
 * 加载宠物数据
 */
export const loadPetData = async (): Promise<Pet | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.PET_DATA);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading pet data:', error);
    return null;
  }
};

/**
 * 删除宠物数据
 */
export const deletePetData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.PET_DATA);
  } catch (error) {
    console.error('Error deleting pet data:', error);
    throw error;
  }
};

/**
 * 保存设置
 */
export const saveSettings = async (settings: Record<string, any>): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(settings);
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, jsonValue);
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

/**
 * 加载设置
 */
export const loadSettings = async (): Promise<Record<string, any> | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading settings:', error);
    return null;
  }
};

/**
 * 清除所有数据
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing all data:', error);
    throw error;
  }
};

/**
 * 检查是否有保存的宠物数据
 */
export const hasSavedPet = async (): Promise<boolean> => {
  try {
    const pet = await loadPetData();
    return pet !== null;
  } catch (error) {
    return false;
  }
};
