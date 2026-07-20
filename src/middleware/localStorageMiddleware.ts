import type { Middleware } from "@reduxjs/toolkit";

export const STORAGE_KEYS = {
  TASKS: 'focus_tasks',
  SESSIONS: 'focus_sessions',
  STATISTICS: 'focus_statistics',
  SETTINGS: 'focus_settings',
};

export const loadState = (key: string) => {
  try {
    const serializedState = localStorage.getItem(key);

    if (serializedState === null) {
      return undefined;
    }

    return JSON.parse(serializedState);

  } catch (err) {
    console.error(`Ошибка загрузки ${key} из localStorage:`, err);
    return undefined;
  }
};

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  const state = store.getState();
  
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(state.tasks.tasks));
    
    if (state.settings) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    }
    
    if (state.statistics) {
      localStorage.setItem(STORAGE_KEYS.STATISTICS, JSON.stringify(state.statistics));
    }
    
    if (state.sessions) {
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(state.sessions));
    }
    
  } catch (error) {
    console.error('Ошибка сохранения в localStorage:', error);
  }
  
  return result;
};