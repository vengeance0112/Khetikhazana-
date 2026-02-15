import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import gameReducer, { GameState } from './gameSlice';
import settingsReducer, { SettingsState } from './settingsSlice';
import { get, set } from 'idb-keyval';

// Persistence middleware
const persistenceMiddleware = (store: any) => (next: any) => (action: any) => {
  const result = next(action);
  
  // Save state to IndexedDB after each action
  const state = store.getState();
  set('kheti-khazana-game', state.game);
  set('kheti-khazana-settings', state.settings);
  
  return result;
};

export const store = configureStore({
  reducer: {
    game: gameReducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistenceMiddleware),
});

// Load persisted state
export const loadPersistedState = async () => {
  try {
    const [gameState, settingsState] = await Promise.all([
      get<GameState>('kheti-khazana-game'),
      get<SettingsState>('kheti-khazana-settings'),
    ]);
    
    return {
      game: gameState,
      settings: settingsState,
    };
  } catch (error) {
    console.error('Failed to load persisted state:', error);
    return { game: undefined, settings: undefined };
  }
};

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
