import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store';
import { advanceDay, setGamePhase, addEvent, damageCrop, CROP_DATA, type GameEvent } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Play, FastForward, AlertTriangle, Sparkles } from 'lucide-react';
 import { FarmCanvas } from '@/components/game/FarmCanvas';
 import { EventModal, CALENDAR_EVENTS } from '@/components/game/EventModal';

// Random events pool
const EVENT_POOL: Omit<GameEvent, 'id' | 'resolved'>[] = [
  {
    type: 'weather',
    title: 'Drought',
    titleHi: 'सूखा',
    description: 'Low rainfall is affecting your crops. Yield may decrease by 30%.',
    descriptionHi: 'कम बारिश आपकी फसलों को प्रभावित कर रही है। उपज 30% तक कम हो सकती है।',
    impact: 30,
    insuranceCoverable: true,
  },
  {
    type: 'weather',
    title: 'Flood',
    titleHi: 'बाढ़',
    description: 'Heavy rains have caused flooding. Yield may decrease by 40%.',
    descriptionHi: 'भारी बारिश से बाढ़ आई है। उपज 40% तक कम हो सकती है।',
    impact: 40,
    insuranceCoverable: true,
  },
  {
    type: 'weather',
    title: 'Pest Attack',
    titleHi: 'कीट हमला',
    description: 'Pests are damaging your crops. Yield may decrease by 25%.',
    descriptionHi: 'कीट आपकी फसलों को नुकसान पहुंचा रहे हैं। उपज 25% तक कम हो सकती है।',
    impact: 25,
    insuranceCoverable: true,
  },
   // Calendar events included from EventModal
   ...CALENDAR_EVENTS,
];

const Cultivation = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { language } = useAppSelector((state) => state.settings);
  const { currentCrop, currentDay, activeEvents, hasInsurance } = useAppSelector(
    (state) => state.game
  );

  const [isSimulating, setIsSimulating] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
   const [showEventModal, setShowEventModal] = useState(false);

  const cropData = currentCrop ? CROP_DATA[currentCrop.type] : null;
  const growthProgress = cropData && currentCrop
    ? Math.min((currentCrop.daysPlanted / cropData.growthDays) * 100, 100)
    : 0;

  // Check if crop is ready
  useEffect(() => {
    if (currentCrop?.stage === 'ready') {
      dispatch(setGamePhase('harvest'));
      navigate('/market');
    }
  }, [currentCrop?.stage, dispatch, navigate]);

  const simulateDay = () => {
    dispatch(advanceDay());

     // Random chance for event (25% per day for more engagement)
     if (Math.random() < 0.25 && activeEvents.length === 0) {
      const randomEvent = EVENT_POOL[Math.floor(Math.random() * EVENT_POOL.length)];
      const event: GameEvent = {
        ...randomEvent,
        id: `event_${Date.now()}`,
        resolved: false,
      };
      dispatch(addEvent(event));
      setCurrentEvent(event);
       setShowEventModal(true);
    }
  };

   const handleEventClose = () => {
    setCurrentEvent(null);
     setShowEventModal(false);
  };

  const fastForward = async () => {
    setIsSimulating(true);
    for (let i = 0; i < 5; i++) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      simulateDay();
    }
    setIsSimulating(false);
  };

  if (!currentCrop) {
    navigate('/planning');
    return null;
  }

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('cultivation.title')} />

      <main className="p-4 space-y-4">
         {/* 2D Farm Visualization */}
         <FarmCanvas
           growthProgress={growthProgress}
           cropHealth={currentCrop.health}
           currentDay={currentCrop.daysPlanted}
           totalDays={cropData?.growthDays || 30}
           cropType={currentCrop.type}
         />
 
        {/* Crop Status */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="text-2xl">
                  {currentCrop.stage === 'seed' && '🌱'}
                  {currentCrop.stage === 'sprout' && '🌿'}
                  {currentCrop.stage === 'grown' && '🌾'}
                  {currentCrop.stage === 'ready' && '🌾✨'}
                </span>
                {t(`crops.${currentCrop.type}`)}
              </CardTitle>
              <span className="text-sm text-muted-foreground">
                {t('common.day')} {currentDay}/30
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Growth Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t('crops.growthProgress')}</span>
                <span>{Math.round(growthProgress)}%</span>
              </div>
              <Progress value={growthProgress} className="h-4" />
            </div>

            {/* Health */}
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('crops.cropHealth')}</span>
              <span
                className={cn(
                  'font-bold',
                  currentCrop.health >= 70
                    ? 'text-success'
                    : currentCrop.health >= 40
                    ? 'text-warning'
                    : 'text-destructive'
                )}
              >
                {currentCrop.health}%
              </span>
            </div>

            {/* Insurance status */}
            {hasInsurance && (
              <div className="flex items-center gap-2 text-sm text-success">
                <Sparkles className="w-4 h-4" />
                {t('insurance.insured')}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Simulation Controls */}
        <div className="flex gap-3">
          <Button
            onClick={simulateDay}
            disabled={isSimulating || currentCrop.stage === 'ready'}
            className="flex-1 touch-button"
          >
            <Play className="w-5 h-5" />
            {t('common.next')} {t('common.day')}
          </Button>
          <Button
            onClick={fastForward}
            disabled={isSimulating || currentCrop.stage === 'ready'}
            variant="outline"
            className="touch-button"
          >
            <FastForward className="w-5 h-5" />
            x5
          </Button>
        </div>

        {/* Active Events */}
        {activeEvents.length > 0 && !currentEvent && (
          <Card className="farm-card border-warning event-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-warning mb-2">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-semibold">{t('cultivation.eventAlert')}</span>
              </div>
              {activeEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between">
                  <p>{language === 'hi' ? event.titleHi : event.title}</p>
                  <Button size="sm" onClick={() => setCurrentEvent(event)}>
                    View
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Mentor tip */}
        <Card className="farm-card bg-primary/5">
          <CardContent className="p-4">
            <p className="text-sm">
              <span className="font-semibold">💡 {t('mentor.tip')}: </span>
              {t('cultivation.watchGrow')}
            </p>
          </CardContent>
        </Card>
      </main>

       {/* Event Modal */}
       {showEventModal && currentEvent && (
         <EventModal event={currentEvent} onClose={handleEventClose} />
       )}

      <BottomNav />
    </div>
  );
};

export default Cultivation;
