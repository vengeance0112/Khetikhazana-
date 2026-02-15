import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { setPlayerName, setAvatar, startGame, completeOnboarding } from '@/store/gameSlice';
import { setLanguage } from '@/store/settingsSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { KCDisplay } from '@/components/game/KCDisplay';
import { cn } from '@/lib/utils';
import { Sprout, Globe, User, Coins, ArrowRight } from 'lucide-react';

const Welcome = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { onboardingCompleted, gameStarted } = useAppSelector((state) => state.game);
  const { language } = useAppSelector((state) => state.settings);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(1);

  // If already onboarded, redirect to farm
  if (onboardingCompleted && gameStarted) {
    navigate('/farm');
    return null;
  }

  const handleLanguageSelect = (lang: 'en' | 'hi') => {
    dispatch(setLanguage(lang));
    i18n.changeLanguage(lang);
  };

  const handleComplete = () => {
    dispatch(setPlayerName(name || 'Farmer'));
    dispatch(setAvatar(selectedAvatar));
    dispatch(startGame());
    dispatch(completeOnboarding());
    navigate('/farm');
  };

  const avatars = [
    { id: 1, emoji: '👨‍🌾' },
    { id: 2, emoji: '👩‍🌾' },
    { id: 3, emoji: '🧑‍🌾' },
    { id: 4, emoji: '👴' },
    { id: 5, emoji: '👵' },
    { id: 6, emoji: '🧑' },
  ];

  const steps = [
    // Step 0: Language Selection
    <div key="lang" className="flex flex-col items-center gap-6 animate-fade-in">
      <Globe className="w-16 h-16 text-primary" />
      <h2 className="text-2xl font-bold text-center">{t('welcome.selectLanguage')}</h2>
      <div className="flex gap-4">
        <Button
          size="lg"
          variant={language === 'en' ? 'default' : 'outline'}
          onClick={() => handleLanguageSelect('en')}
          className="touch-button min-w-[120px]"
        >
          English
        </Button>
        <Button
          size="lg"
          variant={language === 'hi' ? 'default' : 'outline'}
          onClick={() => handleLanguageSelect('hi')}
          className="touch-button min-w-[120px]"
        >
          हिंदी
        </Button>
      </div>
      <Button onClick={() => setStep(1)} className="touch-button mt-4">
        {t('common.next')} <ArrowRight className="w-4 h-4" />
      </Button>
    </div>,

    // Step 1: Avatar Selection
    <div key="avatar" className="flex flex-col items-center gap-6 animate-fade-in">
      <User className="w-16 h-16 text-primary" />
      <h2 className="text-2xl font-bold text-center">{t('welcome.chooseAvatar')}</h2>
      <div className="grid grid-cols-3 gap-4">
        {avatars.map(({ id, emoji }) => (
          <button
            key={id}
            onClick={() => setSelectedAvatar(id)}
            className={cn(
              'text-5xl p-4 rounded-2xl border-2 transition-all',
              selectedAvatar === id
                ? 'border-primary bg-primary/10 scale-110'
                : 'border-muted hover:border-primary/50'
            )}
          >
            {emoji}
          </button>
        ))}
      </div>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => setStep(0)} className="touch-button">
          {t('common.back')}
        </Button>
        <Button onClick={() => setStep(2)} className="touch-button">
          {t('common.next')} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>,

    // Step 2: Name Entry
    <div key="name" className="flex flex-col items-center gap-6 animate-fade-in">
      <div className="text-6xl">{avatars.find(a => a.id === selectedAvatar)?.emoji}</div>
      <h2 className="text-2xl font-bold text-center">{t('welcome.enterName')}</h2>
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t('welcome.namePlaceholder')}
        className="text-lg text-center max-w-xs h-14"
      />
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => setStep(1)} className="touch-button">
          {t('common.back')}
        </Button>
        <Button onClick={() => setStep(3)} className="touch-button">
          {t('common.next')} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>,

    // Step 3: Starting Bonus
    <div key="bonus" className="flex flex-col items-center gap-6 animate-fade-in">
      <Coins className="w-20 h-20 text-kc-gold animate-coin-bounce" />
      <h2 className="text-2xl font-bold text-center">{t('welcome.startingBonus')}</h2>
      <KCDisplay amount={10000} size="lg" animate />
      <Card className="farm-card max-w-sm">
        <CardContent className="p-4 text-center">
          <p className="text-muted-foreground">
            {language === 'en' 
              ? 'Use these Khazana Coins wisely to grow your farm!'
              : 'अपने खेत को बढ़ाने के लिए इन खज़ाना सिक्कों का बुद्धिमानी से उपयोग करें!'}
          </p>
        </CardContent>
      </Card>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => setStep(2)} className="touch-button">
          {t('common.back')}
        </Button>
        <Button onClick={handleComplete} className="touch-button bg-primary">
          {t('welcome.startJourney')} <Sprout className="w-4 h-4" />
        </Button>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-background to-muted/30">
      {/* Logo */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="text-5xl mb-2">🌾</div>
        <h1 className="text-3xl font-bold text-primary">{t('appName')}</h1>
        <p className="text-muted-foreground">{t('appTagline')}</p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {[0, 1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              'w-2 h-2 rounded-full transition-all',
              step === s ? 'w-6 bg-primary' : 'bg-muted'
            )}
          />
        ))}
      </div>

      {/* Current step content */}
      {steps[step]}
    </div>
  );
};

export default Welcome;
