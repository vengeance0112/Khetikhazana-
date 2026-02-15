import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { purchaseInsurance, claimInsurance } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Shield, ShieldCheck, ShieldX, Info } from 'lucide-react';

const Insurance = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { kcBalance, hasInsurance, insurancePremiumPaid, currentCrop, level } = useAppSelector(
    (state) => state.game
  );

  const canAccessInsurance = level >= 3;
  const estimatedCropValue = currentCrop ? 4000 : 0; // Simplified
  const premium = Math.floor(estimatedCropValue * 0.05);
  const canAfford = kcBalance >= premium;

  const handlePurchase = () => {
    if (canAfford && !hasInsurance) {
      dispatch(purchaseInsurance(premium));
    }
  };

  const scenarios = [
    {
      title: 'Without Insurance',
      titleHi: 'बीमा के बिना',
      scenario: 'Flood destroys 40% crops',
      scenarioHi: 'बाढ़ 40% फसल नष्ट करती है',
      loss: 4000,
      recovery: 0,
    },
    {
      title: 'With Insurance',
      titleHi: 'बीमा के साथ',
      scenario: 'Same flood, but insured',
      scenarioHi: 'वही बाढ़, लेकिन बीमाकृत',
      loss: 4000,
      recovery: 3200,
    },
  ];

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('insurance.title')} />

      <main className="p-4 space-y-4">
        {/* Current Status */}
        <Card className={`farm-card ${hasInsurance ? 'bg-success/10 border-success/30' : ''}`}>
          <CardContent className="p-6 text-center">
            {hasInsurance ? (
              <>
                <ShieldCheck className="w-16 h-16 text-success mx-auto mb-3" />
                <h2 className="text-xl font-bold text-success">{t('insurance.insured')}</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  {t('insurance.coverageDesc')}
                </p>
              </>
            ) : (
              <>
                <ShieldX className="w-16 h-16 text-muted-foreground mx-auto mb-3" />
                <h2 className="text-xl font-bold">{t('insurance.notInsured')}</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Protect your crops from weather events
                </p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Purchase Option */}
        {!hasInsurance && (
          <Card className="farm-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="w-4 h-4" />
                {t('insurance.cropInsurance')}
              </CardTitle>
              <CardDescription>{t('insurance.coverageDesc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span>{t('insurance.premium')}</span>
                <KCDisplay amount={premium} size="md" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span>{t('insurance.coverage')}</span>
                <span className="font-semibold">80%</span>
              </div>
              
              {!canAccessInsurance ? (
                <p className="text-sm text-warning text-center">
                  Unlock at Level 3
                </p>
              ) : (
                <Button
                  onClick={handlePurchase}
                  disabled={!canAfford || !currentCrop}
                  className="w-full touch-button"
                >
                  {t('insurance.buyInsurance')}
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* What If Scenarios */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="w-4 h-4" />
              {t('insurance.whatIf')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {scenarios.map((s, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg ${
                  i === 1 ? 'bg-success/10 border border-success/30' : 'bg-destructive/10 border border-destructive/30'
                }`}
              >
                <h4 className="font-semibold mb-1">{s.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{s.scenario}</p>
                <div className="flex justify-between text-sm">
                  <span>Loss: <KCDisplay amount={s.loss} size="sm" /></span>
                  <span className={i === 1 ? 'text-success' : ''}>
                    Recovery: <KCDisplay amount={s.recovery} size="sm" />
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mentor tip */}
        <Card className="farm-card bg-primary/5">
          <CardContent className="p-4">
            <p className="text-sm">
              <span className="font-semibold">💡 {t('mentor.tip')}: </span>
              {t('mentor.insuranceTip')}
            </p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Insurance;
