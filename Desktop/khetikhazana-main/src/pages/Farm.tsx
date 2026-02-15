import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { SeasonIndicator } from '@/components/game/SeasonIndicator';
import { TutorialOverlay } from '@/components/game/TutorialOverlay';
import { DailyRewardModal } from '@/components/game/DailyRewardModal';
import { FarmCanvas } from '@/components/game/FarmCanvas';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CROP_DATA } from '@/store/gameSlice';
import { Sprout, TrendingUp, Calendar, Play } from 'lucide-react';

const Farm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
   const { currentCrop, currentDay, currentSeason, gamePhase, level, tutorialCompleted, lastLoginDate, currentCycle } = useAppSelector(
    (state) => state.game
  );
   
   const [showDailyReward, setShowDailyReward] = useState(false);
   
   // Check for daily reward
   useEffect(() => {
     const today = new Date().toISOString().split('T')[0];
     if (lastLoginDate !== today && tutorialCompleted) {
       setShowDailyReward(true);
     }
   }, [lastLoginDate, tutorialCompleted]);

  const cropData = currentCrop ? CROP_DATA[currentCrop.type] : null;
  const growthProgress = cropData && currentCrop
    ? Math.min((currentCrop.daysPlanted / cropData.growthDays) * 100, 100)
    : 0;

   // Show tutorial for new users
   if (!tutorialCompleted) {
     return <TutorialOverlay />;
   }

  return (
    <div className="min-h-screen pb-20 bg-background">
       {/* Daily Reward Modal */}
       {showDailyReward && (
         <DailyRewardModal onClose={() => setShowDailyReward(false)} />
       )}
       
      <GameHeader showKC showSeason showDay />

      <main className="p-4 space-y-4">
         {/* 2D Farm Canvas */}
         <FarmCanvas
           growthProgress={currentCrop ? growthProgress : 0}
           cropHealth={currentCrop?.health || 100}
           currentDay={currentCrop?.daysPlanted || 0}
           totalDays={cropData?.growthDays || 30}
           cropType={currentCrop?.type || 'rice'}
         />

        {/* Crop Status */}
        {currentCrop ? (
          <Card className="farm-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">
                    {currentCrop.type === 'rice' && '🌾'}
                    {currentCrop.type === 'wheat' && '🌾'}
                    {currentCrop.type === 'cotton' && '🌿'}
                    {currentCrop.type === 'maize' && '🌽'}
                    {currentCrop.type === 'soybean' && '🫘'}
                  </span>
                  <div>
                    <p className="font-semibold">{t(`crops.${currentCrop.type}`)}</p>
                    <p className="text-sm text-muted-foreground">
                      {t(`crops.stages.${currentCrop.stage}`)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{t('crops.cropHealth')}</p>
                  <p className={`font-bold ${
                    currentCrop.health >= 70 ? 'text-success' :
                    currentCrop.health >= 40 ? 'text-warning' : 'text-destructive'
                  }`}>
                    {currentCrop.health}%
                  </p>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('crops.growthProgress')}</span>
                  <span>{Math.round(growthProgress)}%</span>
                </div>
                <Progress value={growthProgress} className="h-3" />
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="farm-card border-dashed">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-4">{t('farm.noCrop')}</p>
              <Button 
                onClick={() => navigate('/planning')} 
                className="touch-button"
              >
                <Play className="w-4 h-4" />
                {t('farm.startPlanning')}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/finance')}
            className="h-16 flex-col gap-1"
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs">{t('farm.viewFinances')}</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/planning')}
            className="h-16 flex-col gap-1"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs">{t('farm.startPlanning')}</span>
          </Button>
        </div>

        {/* Level indicator */}
        <div className="text-center text-sm text-muted-foreground">
          <span className="font-medium">
            {t(`levels.level${level}`)}
          </span>
          <span className="mx-2">•</span>
           <span>{t('common.cycle')} {currentCycle}</span>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Farm;
