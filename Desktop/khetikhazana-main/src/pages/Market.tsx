import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store';
 import { sellCrop, addKc, CROP_DATA, SELLING_CHANNELS, type SellingChannel } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
 import { NegotiationGame } from '@/components/game/NegotiationGame';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Store, Clock, Check, Lock } from 'lucide-react';

const Market = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentCrop, level } = useAppSelector((state) => state.game);
  const { language } = useAppSelector((state) => state.settings);

  const [selectedChannel, setSelectedChannel] = useState<SellingChannel | null>(null);
   const [showNegotiation, setShowNegotiation] = useState(false);

  if (!currentCrop) {
    navigate('/farm');
    return null;
  }

  const cropData = CROP_DATA[currentCrop.type];
  const baseValue = Math.floor(cropData.baseYield * (currentCrop.health / 100));
  const qualityBonus = currentCrop.inputQuality === 'premium' ? 1.2 : 1;
  const adjustedValue = Math.floor(baseValue * qualityBonus);

  const handleSell = () => {
     if (selectedChannel === 'direct') {
       // Show negotiation mini-game for direct sales
       setShowNegotiation(true);
     } else if (selectedChannel) {
      dispatch(sellCrop({ channel: selectedChannel, baseValue: adjustedValue }));
      navigate('/allocation');
    }
  };

   const handleNegotiationComplete = (finalPrice: number) => {
     // Add the negotiated price directly
     dispatch(addKc(finalPrice));
     // Clear the crop without going through sellCrop to avoid double payment
     dispatch(sellCrop({ channel: 'direct', baseValue: 0 }));
     navigate('/allocation');
   };
 
   const handleNegotiationCancel = () => {
     setShowNegotiation(false);
     setSelectedChannel(null);
   };
 
  const channels: SellingChannel[] = ['middleman', 'mandi', 'direct', 'government'];

   // Show negotiation game
   if (showNegotiation) {
     return (
       <div className="min-h-screen pb-20 bg-background">
         <GameHeader title={t('market.negotiation')} />
         <main className="p-4">
           <NegotiationGame
             basePrice={adjustedValue}
             onComplete={handleNegotiationComplete}
             onCancel={handleNegotiationCancel}
           />
         </main>
         <BottomNav />
       </div>
     );
   }
 
  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('market.title')} />

      <main className="p-4 space-y-4">
        {/* Crop to sell */}
        <Card className="farm-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌾</span>
                <div>
                  <p className="font-semibold">{t(`crops.${currentCrop.type}`)}</p>
                  <p className="text-sm text-muted-foreground">
                    {t('crops.cropHealth')}: {currentCrop.health}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{t('market.estimatedValue')}</p>
                <KCDisplay amount={adjustedValue} size="md" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selling Channels */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Store className="w-4 h-4" />
              {t('market.selectChannel')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {channels.map((channel) => {
              const data = SELLING_CHANNELS[channel];
              const isLocked = data.minLevel > level;
              const isSelected = selectedChannel === channel;
              const finalPrice = Math.floor(adjustedValue * data.priceMultiplier);

              return (
                <button
                  key={channel}
                  onClick={() => !isLocked && setSelectedChannel(channel)}
                  disabled={isLocked}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 text-left transition-all',
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50',
                    isLocked && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        {language === 'hi' ? data.nameHi : data.name}
                      </span>
                      {isLocked && <Lock className="w-4 h-4 text-muted-foreground" />}
                      {isSelected && <Check className="w-4 h-4 text-primary" />}
                    </div>
                    <KCDisplay amount={finalPrice} size="sm" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{language === 'hi' ? data.descriptionHi : data.description}</span>
                    {data.paymentDays > 0 && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {data.paymentDays} {t('common.days')}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Price Summary */}
        {selectedChannel && (
          <Card className="farm-card animate-fade-in">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">{t('market.finalPrice')}</span>
                <KCDisplay
                  amount={Math.floor(adjustedValue * SELLING_CHANNELS[selectedChannel].priceMultiplier)}
                  size="lg"
                />
              </div>
              {SELLING_CHANNELS[selectedChannel].paymentDays > 0 && (
                <p className="text-sm text-muted-foreground mt-2">
                  Payment in {SELLING_CHANNELS[selectedChannel].paymentDays} days
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Sell Button */}
        <Button
          onClick={handleSell}
          disabled={!selectedChannel}
          className="w-full touch-button"
        >
          {t('market.sell')}
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Market;
