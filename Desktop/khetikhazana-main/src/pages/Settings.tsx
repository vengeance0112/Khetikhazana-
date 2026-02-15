import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store';
import { setLanguage, setVoiceEnabled, setSoundEffectsEnabled, setSoundVolume } from '@/store/settingsSlice';
import { resetGame } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Globe, Volume2, VolumeX, RotateCcw, Trash2, Info, Trophy } from 'lucide-react';

const Settings = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { language, voiceEnabled, soundEffectsEnabled, soundVolume } = useAppSelector(
    (state) => state.settings
  );

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'hi' : 'en';
    dispatch(setLanguage(newLang));
    i18n.changeLanguage(newLang);
  };

  const handleReset = () => {
    dispatch(resetGame());
    navigate('/');
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('settings.title')} showKC={false} showSeason={false} showDay={false} />

      <main className="p-4 space-y-4">
        {/* Language */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {t('settings.language')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="font-medium">
                {language === 'en' ? 'English' : 'हिंदी'}
              </span>
              <Button variant="outline" onClick={handleLanguageToggle}>
                {language === 'en' ? 'हिंदी' : 'English'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Voice & Sound */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              Audio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>{t('settings.voiceNarration')}</span>
              <Switch
                checked={voiceEnabled}
                onCheckedChange={(checked) => dispatch(setVoiceEnabled(checked))}
              />
            </div>
            <div className="flex items-center justify-between">
              <span>{t('settings.soundEffects')}</span>
              <Switch
                checked={soundEffectsEnabled}
                onCheckedChange={(checked) => dispatch(setSoundEffectsEnabled(checked))}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span>{t('settings.volume')}</span>
                <span className="text-sm text-muted-foreground">{soundVolume}%</span>
              </div>
              <Slider
                value={[soundVolume]}
                onValueChange={([val]) => dispatch(setSoundVolume(val))}
                max={100}
                step={10}
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card className="farm-card">
          <CardContent className="p-4 space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => navigate('/achievements')}
            >
              <Trophy className="w-4 h-4" />
              {t('achievements.title')}
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => navigate('/')}
            >
              <RotateCcw className="w-4 h-4" />
              {t('settings.replayTutorial')}
            </Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="farm-card border-destructive/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full gap-2">
                  <Trash2 className="w-4 h-4" />
                  {t('settings.resetGame')}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t('settings.resetGame')}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t('settings.resetConfirm')}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReset}>
                    {t('common.confirm')}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="farm-card">
          <CardContent className="p-4 text-center text-sm text-muted-foreground">
            <p className="font-semibold">{t('appName')} - {t('appTagline')}</p>
            <p>{t('settings.version')} 1.0.0</p>
            <p className="mt-2">Financial Literacy Through Farming</p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Settings;
