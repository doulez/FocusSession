import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from '../features/tasks/tasksSlice';
import sessionReducer from '../features/session/sessionSlice';
import settingsReducer from '../features/settings/settingsSlice';
import statisticsReducer from '../features/statistics/statisticsSlice';
import { 
  localStorageMiddleware, 
  loadState, 
  STORAGE_KEYS 
} from '../middleware/localStorageMiddleware';

const preloadedState = {
  tasks: {
    tasks: loadState(STORAGE_KEYS.TASKS) || []
  },
  settings: loadState(STORAGE_KEYS.SETTINGS) || undefined,
  statistics: loadState(STORAGE_KEYS.STATISTICS) || undefined,
  session: loadState(STORAGE_KEYS.SESSIONS) || undefined
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    session: sessionReducer,
    statistics: statisticsReducer,
    settings: settingsReducer,
  },
  preloadedState, 
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(localStorageMiddleware), 
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;