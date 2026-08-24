import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'hasOnboarded';

export async function hasOnboarded(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(KEY)) === 'true';
  } catch {
    return false;
  }
}

export async function setOnboarded(): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, 'true');
  } catch {
    // Storage unavailable — onboarding just shows again next launch, not
    // worth surfacing an error for something this low-stakes.
  }
}
