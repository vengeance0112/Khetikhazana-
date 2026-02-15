import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { depositToSavings, withdrawFromSavings } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { PiggyBank, ArrowDown, ArrowUp, Target, Sparkles } from 'lucide-react';

const Savings = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { kcBalance, savingsBalance } = useAppSelector((state) => state.game);

  const [mode, setMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [amount, setAmount] = useState(1000);

  const maxAmount = mode === 'deposit' ? kcBalance : savingsBalance;
  const emergencyFundGoal = 10000;
  const goalProgress = Math.min((savingsBalance / emergencyFundGoal) * 100, 100);

  // Preview interest (5% per cycle)
  const projectedInterest = Math.floor(
    (savingsBalance + (mode === 'deposit' ? amount : -amount)) * 0.05
  );

  const handleTransaction = () => {
    if (mode === 'deposit') {
      dispatch(depositToSavings(amount));
    } else {
      dispatch(withdrawFromSavings(amount));
    }
    setAmount(1000);
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('savings.title')} />

      <main className="p-4 space-y-4">
        {/* Current Savings */}
        <Card className="farm-card bg-gradient-to-br from-success/10 to-primary/10">
          <CardContent className="p-6 text-center">
            <PiggyBank className="w-12 h-12 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-1">{t('savings.currentBalance')}</p>
            <KCDisplay amount={savingsBalance} size="lg" />
            <p className="text-xs text-success mt-2">
              <Sparkles className="w-3 h-3 inline" /> {t('savings.interestRate')}
            </p>
          </CardContent>
        </Card>

        {/* Emergency Fund Goal */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4" />
              {t('savings.emergencyFund')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={goalProgress} className="h-4" />
            <div className="flex justify-between text-sm">
              <span>
                <KCDisplay amount={savingsBalance} size="sm" />
              </span>
              <span className="text-muted-foreground">{t('savings.target')}</span>
            </div>
            {goalProgress >= 100 && (
              <p className="text-sm text-success flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                Goal reached! Great financial security!
              </p>
            )}
          </CardContent>
        </Card>

        {/* Deposit/Withdraw Toggle */}
        <div className="flex gap-2">
          <Button
            variant={mode === 'deposit' ? 'default' : 'outline'}
            onClick={() => setMode('deposit')}
            className="flex-1"
          >
            <ArrowDown className="w-4 h-4" />
            {t('savings.deposit')}
          </Button>
          <Button
            variant={mode === 'withdraw' ? 'default' : 'outline'}
            onClick={() => setMode('withdraw')}
            className="flex-1"
          >
            <ArrowUp className="w-4 h-4" />
            {t('savings.withdraw')}
          </Button>
        </div>

        {/* Amount Selector */}
        <Card className="farm-card">
          <CardContent className="p-4 space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {mode === 'deposit' ? 'Deposit Amount' : 'Withdraw Amount'}
              </p>
              <KCDisplay amount={amount} size="lg" />
            </div>
            <Slider
              value={[amount]}
              onValueChange={([val]) => setAmount(val)}
              min={100}
              max={maxAmount || 100}
              step={100}
              className="py-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>100 KC</span>
              <span><KCDisplay amount={maxAmount} size="sm" /></span>
            </div>

            {/* Interest Preview */}
            {mode === 'deposit' && projectedInterest > 0 && (
              <div className="p-3 rounded-lg bg-success/10 text-center">
                <p className="text-sm">
                  Projected interest next cycle:{' '}
                  <span className="font-semibold text-success">
                    +<KCDisplay amount={projectedInterest} size="sm" />
                  </span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Transaction Button */}
        <Button
          onClick={handleTransaction}
          disabled={amount === 0 || maxAmount === 0}
          className="w-full touch-button"
        >
          {mode === 'deposit' ? t('savings.deposit') : t('savings.withdraw')}
        </Button>

        {/* Mentor tip */}
        <Card className="farm-card bg-primary/5">
          <CardContent className="p-4">
            <p className="text-sm">
              <span className="font-semibold">💡 {t('mentor.tip')}: </span>
              {t('mentor.savingsTip')}
            </p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Savings;
