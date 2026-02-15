import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store';
import { depositToSavings, payLoanEmi, advanceSeason, recordCycleHistory } from '@/store/gameSlice';
import { useFinancialHealth } from '@/hooks/useGame';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { PieChart, Home, PiggyBank, RefreshCcw, CreditCard, ArrowRight } from 'lucide-react';

const Allocation = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { kcBalance, loans, currentSeason } = useAppSelector((state) => state.game);
  const { healthScore } = useFinancialHealth();

  // Calculate minimum loan payment
  const totalEmi = loans.reduce((sum, loan) => sum + loan.emiAmount, 0);
  const availableAfterEmi = kcBalance - totalEmi;

  const [allocation, setAllocation] = useState({
    household: 30,
    emergency: 20,
    reinvest: 50,
  });

  // Ensure allocations sum to 100
  const updateAllocation = (key: keyof typeof allocation, value: number) => {
    const others = Object.entries(allocation)
      .filter(([k]) => k !== key)
      .map(([, v]) => v);
    const remaining = 100 - value;
    const ratio = others.reduce((a, b) => a + b, 0) > 0
      ? remaining / others.reduce((a, b) => a + b, 0)
      : 0.5;

    const newAllocation = { ...allocation };
    newAllocation[key] = value;
    
    Object.keys(newAllocation).forEach((k) => {
      if (k !== key) {
        newAllocation[k as keyof typeof allocation] = Math.floor(
          allocation[k as keyof typeof allocation] * ratio
        );
      }
    });

    // Adjust to ensure sum is 100
    const sum = Object.values(newAllocation).reduce((a, b) => a + b, 0);
    if (sum !== 100) {
      const firstOtherKey = Object.keys(newAllocation).find((k) => k !== key) as keyof typeof allocation;
      newAllocation[firstOtherKey] += 100 - sum;
    }

    setAllocation(newAllocation);
  };

  const calculateAmount = (percentage: number) => 
    Math.floor((availableAfterEmi * percentage) / 100);

  const handleConfirm = () => {
    // Pay all EMIs
    loans.forEach((loan) => {
      dispatch(payLoanEmi(loan.id));
    });

    // Deposit emergency savings
    const savingsAmount = calculateAmount(allocation.emergency);
    if (savingsAmount > 0) {
      dispatch(depositToSavings(savingsAmount));
    }

    // Record cycle history
    dispatch(recordCycleHistory({
      season: currentSeason,
      cropType: 'rice', // Simplified
      yield: 100,
      revenue: kcBalance,
      expenses: totalEmi + calculateAmount(allocation.household),
      profit: kcBalance - totalEmi,
      healthScore,
    }));

    // Advance to next season
    dispatch(advanceSeason());

    // Navigate to summary
    navigate('/summary');
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('allocation.title')} />

      <main className="p-4 space-y-4">
        {/* Total Profit */}
        <Card className="farm-card bg-gradient-to-br from-success/10 to-secondary/10">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">{t('allocation.totalProfit')}</p>
            <KCDisplay amount={kcBalance} size="lg" />
          </CardContent>
        </Card>

        {/* Loan Repayment (Fixed) */}
        {totalEmi > 0 && (
          <Card className="farm-card border-destructive/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-destructive" />
                  <span className="font-medium">{t('allocation.loanRepayment')}</span>
                </div>
                <KCDisplay amount={totalEmi} size="md" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Required payment</p>
            </CardContent>
          </Card>
        )}

        {/* Available for Allocation */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <PieChart className="w-4 h-4" />
              Allocate Remaining Funds
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center mb-4">
              <p className="text-sm text-muted-foreground">Available to allocate</p>
              <KCDisplay amount={availableAfterEmi} size="md" />
            </div>

            {/* Household */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  <span className="text-sm font-medium">{t('allocation.household')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{allocation.household}%</span>
                  <KCDisplay amount={calculateAmount(allocation.household)} size="sm" />
                </div>
              </div>
              <Slider
                value={[allocation.household]}
                onValueChange={([val]) => updateAllocation('household', val)}
                max={100}
                step={5}
              />
            </div>

            {/* Emergency Savings */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PiggyBank className="w-4 h-4 text-success" />
                  <span className="text-sm font-medium">{t('allocation.emergency')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{allocation.emergency}%</span>
                  <KCDisplay amount={calculateAmount(allocation.emergency)} size="sm" />
                </div>
              </div>
              <Slider
                value={[allocation.emergency]}
                onValueChange={([val]) => updateAllocation('emergency', val)}
                max={100}
                step={5}
              />
            </div>

            {/* Reinvest */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <RefreshCcw className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{t('allocation.reinvest')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{allocation.reinvest}%</span>
                  <KCDisplay amount={calculateAmount(allocation.reinvest)} size="sm" />
                </div>
              </div>
              <Slider
                value={[allocation.reinvest]}
                onValueChange={([val]) => updateAllocation('reinvest', val)}
                max={100}
                step={5}
              />
            </div>

            {/* Recommendation */}
            <p className="text-sm text-muted-foreground text-center">
              💡 {t('allocation.recommended')}
            </p>
          </CardContent>
        </Card>

        {/* Confirm Button */}
        <Button onClick={handleConfirm} className="w-full touch-button">
          {t('allocation.confirm')}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Allocation;
