import { Platform } from 'react-native';

const STORAGE_KEY = 'REVROUTE_DRIVER_SESSION';
const memoryStore = {};

export const storage = {
  getItem: async (key = STORAGE_KEY) => {
    try {
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      }
      const memoryItem = memoryStore[key];
      return memoryItem ? JSON.parse(memoryItem) : null;
    } catch (e) {
      console.warn('Storage getItem error:', e);
      return null;
    }
  },

  setItem: async (value, key = STORAGE_KEY) => {
    try {
      const stringified = JSON.stringify(value);
      memoryStore[key] = stringified;
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, stringified);
      }
    } catch (e) {
      console.warn('Storage setItem error:', e);
    }
  },

  removeItem: async (key = STORAGE_KEY) => {
    try {
      delete memoryStore[key];
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch (e) {
      console.warn('Storage removeItem error:', e);
    }
  },
};
