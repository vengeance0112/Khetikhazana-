import { useAppSelector } from '@/store';

// Web Speech API hook for text-to-speech
export const useVoice = () => {
  const { voiceEnabled, language } = useAppSelector((state) => ({
    voiceEnabled: state.settings.voiceEnabled,
    language: state.settings.language,
  }));

  const speak = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) {
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    
    // Adjust rate and pitch for clarity
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to find a suitable voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (voice) =>
        voice.lang.startsWith(language === 'hi' ? 'hi' : 'en') &&
        voice.name.toLowerCase().includes('india')
    ) || voices.find((voice) => voice.lang.startsWith(language === 'hi' ? 'hi' : 'en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const isSupported = 'speechSynthesis' in window;

  return { speak, stop, isSupported };
};
