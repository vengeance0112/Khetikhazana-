import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Language = 'en' | 'hi';

export interface SettingsState {
  language: Language;
  voiceEnabled: boolean;
  soundEffectsEnabled: boolean;
  soundVolume: number; // 0-100
}

const initialState: SettingsState = {
  language: 'en',
  voiceEnabled: true,
  soundEffectsEnabled: true,
  soundVolume: 70,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    toggleLanguage: (state) => {
      state.language = state.language === 'en' ? 'hi' : 'en';
    },
    setVoiceEnabled: (state, action: PayloadAction<boolean>) => {
      state.voiceEnabled = action.payload;
    },
    setSoundEffectsEnabled: (state, action: PayloadAction<boolean>) => {
      state.soundEffectsEnabled = action.payload;
    },
    setSoundVolume: (state, action: PayloadAction<number>) => {
      state.soundVolume = Math.max(0, Math.min(100, action.payload));
    },
    loadSettings: (state, action: PayloadAction<SettingsState>) => {
      return action.payload;
    },
    resetSettings: () => initialState,
  },
});

export const {
  setLanguage,
  toggleLanguage,
  setVoiceEnabled,
  setSoundEffectsEnabled,
  setSoundVolume,
  loadSettings,
  resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;
