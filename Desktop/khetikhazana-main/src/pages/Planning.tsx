import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store';
import { plantCrop, spendKc, CROP_DATA, type CropType } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Check, X, Sprout, ArrowRight } from 'lucide-react';

const Planning = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { kcBalance, currentSeason, level } = useAppSelector((state) => state.game);

  const [selectedCrop, setSelectedCrop] = useState<CropType | null>(null);
  const [inputQuality, setInputQuality] = useState<'budget' | 'premium'>('budget');
  const [budgetAllocation, setBudgetAllocation] = useState({
    seeds: 30,
    fertilizer: 25,
    pesticide: 20,
    labor: 15,
    reserve: 10,
  });

  const availableCrops = Object.entries(CROP_DATA).filter(
    ([, data]) => data.minLevel <= level
  );

  const selectedCropData = selectedCrop ? CROP_DATA[selectedCrop] : null;
  const isSeasonCompatible = selectedCropData?.seasons.includes(currentSeason);
  
  const baseCost = selectedCropData?.baseCost || 0;
  const qualityMultiplier = inputQuality === 'premium' ? 1.5 : 1;
  const totalCost = Math.floor(baseCost * qualityMultiplier);
  const remainingKC = kcBalance - totalCost;
  const canAfford = remainingKC >= 0;

  const handleStartCultivation = () => {
    if (selectedCrop && canAfford && isSeasonCompatible) {
      dispatch(spendKc(totalCost));
      dispatch(plantCrop({ type: selectedCrop, inputQuality }));
      navigate('/cultivation');
    }
  };

  const getCropEmoji = (type: CropType) => {
    const emojis: Record<CropType, string> = {
      rice: '🌾',
      wheat: '🌾',
      cotton: '☁️',
      maize: '🌽',
      soybean: '🫘',
    };
    return emojis[type];
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('planning.title')} />

      <main className="p-4 space-y-4">
        {/* Crop Selection */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('planning.selectCrop')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {availableCrops.map(([type, data]) => {
                const isCompatible = data.seasons.includes(currentSeason);
                const isSelected = selectedCrop === type;
                
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedCrop(type as CropType)}
                    className={cn(
                      'p-4 rounded-xl border-2 text-left transition-all',
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-muted hover:border-primary/50',
                      !isCompatible && 'opacity-50'
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{getCropEmoji(type as CropType)}</span>
                      {isCompatible ? (
                        <Check className="w-4 h-4 text-success" />
                      ) : (
                        <X className="w-4 h-4 text-destructive" />
                      )}
                    </div>
                    <p className="font-semibold">{t(`crops.${type}`)}</p>
                    <p className="text-xs text-muted-foreground">
                      <KCDisplay amount={data.baseCost} size="sm" />
                    </p>
                  </button>
                );
              })}
            </div>
            
            {selectedCrop && !isSeasonCompatible && (
              <p className="mt-3 text-sm text-destructive flex items-center gap-1">
                <X className="w-4 h-4" />
                {t('planning.seasonMismatch')}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Input Quality */}
        {selectedCrop && (
          <Card className="farm-card animate-fade-in">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{t('planning.inputQuality')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setInputQuality('budget')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-center transition-all',
                    inputQuality === 'budget'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  )}
                >
                  <p className="font-semibold">{t('planning.budget')}</p>
                  <p className="text-sm text-muted-foreground">1x cost</p>
                </button>
                <button
                  onClick={() => setInputQuality('premium')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-center transition-all',
                    inputQuality === 'premium'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  )}
                >
                  <p className="font-semibold">{t('planning.premium')}</p>
                  <p className="text-sm text-muted-foreground">1.5x cost, better yield</p>
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cost Summary */}
        {selectedCrop && (
          <Card className="farm-card animate-fade-in">
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('planning.totalCost')}</span>
                <KCDisplay amount={totalCost} size="md" />
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('planning.remaining')}</span>
                <span className={cn(
                  'font-bold',
                  canAfford ? 'text-success' : 'text-destructive'
                )}>
                  <KCDisplay amount={Math.abs(remainingKC)} size="md" />
                  {!canAfford && ' (insufficient)'}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Start Button */}
        <Button
          onClick={handleStartCultivation}
          disabled={!selectedCrop || !canAfford || !isSeasonCompatible}
          className="w-full touch-button"
        >
          <Sprout className="w-5 h-5" />
          {t('planning.startCultivation')}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Planning;
