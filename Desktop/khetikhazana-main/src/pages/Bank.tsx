import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/store';
import { takeLoan, payLoanEmi } from '@/store/gameSlice';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Landmark, UserX, AlertTriangle, Check } from 'lucide-react';

const Bank = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { kcBalance, loans, level } = useAppSelector((state) => state.game);

  const [loanAmount, setLoanAmount] = useState(5000);
  const [selectedType, setSelectedType] = useState<'bank' | 'moneylender' | null>(null);

  const bankInterest = 0.09;
  const moneylenderInterest = 0.30;
  const canAccessBank = level >= 2;

  const calculateLoan = (amount: number, rate: number) => {
    const total = Math.floor(amount * (1 + rate));
    const emi = Math.floor(total / 4);
    return { total, emi };
  };

  const bankLoan = calculateLoan(loanAmount, bankInterest);
  const moneylenderLoan = calculateLoan(loanAmount, moneylenderInterest);

  const handleTakeLoan = () => {
    if (selectedType) {
      dispatch(takeLoan({ type: selectedType, amount: loanAmount }));
      setSelectedType(null);
    }
  };

  const handlePayEmi = (loanId: string) => {
    dispatch(payLoanEmi(loanId));
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('bank.title')} />

      <main className="p-4 space-y-4">
        {/* Active Loans */}
        {loans.length > 0 && (
          <Card className="farm-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{t('finance.loans')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {loans.map((loan) => (
                <div
                  key={loan.id}
                  className="p-3 rounded-lg bg-muted/50 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">
                      {loan.type === 'bank' ? t('bank.bankLoan') : t('bank.moneylender')}
                    </span>
                    <KCDisplay amount={loan.totalAmount - loan.paidAmount} size="sm" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{loan.remainingEmis} EMIs remaining</span>
                    <span>EMI: <KCDisplay amount={loan.emiAmount} size="sm" /></span>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handlePayEmi(loan.id)}
                    disabled={kcBalance < loan.emiAmount}
                    className="w-full"
                  >
                    {t('bank.payEmi')}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Loan Amount Selector */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('bank.loanAmount')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <KCDisplay amount={loanAmount} size="lg" />
            </div>
            <Slider
              value={[loanAmount]}
              onValueChange={([val]) => setLoanAmount(val)}
              min={1000}
              max={20000}
              step={500}
              className="py-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>1,000 KC</span>
              <span>20,000 KC</span>
            </div>
          </CardContent>
        </Card>

        {/* Loan Options Comparison */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('bank.comparison')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Bank Loan */}
            <button
              onClick={() => canAccessBank && setSelectedType('bank')}
              disabled={!canAccessBank}
              className={cn(
                'w-full p-4 rounded-xl border-2 text-left transition-all',
                selectedType === 'bank'
                  ? 'border-primary bg-primary/10'
                  : 'border-muted hover:border-primary/50',
                !canAccessBank && 'opacity-50 cursor-not-allowed'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{t('bank.bankLoan')}</span>
                </div>
                {selectedType === 'bank' && <Check className="w-5 h-5 text-primary" />}
              </div>
              <p className="text-sm text-muted-foreground mb-2">{t('bank.bankLoanDesc')}</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Interest: </span>
                  <span className="font-medium text-success">9%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Total: </span>
                  <KCDisplay amount={bankLoan.total} size="sm" />
                </div>
              </div>
              {!canAccessBank && (
                <p className="text-xs text-warning mt-2">Unlock at Level 2</p>
              )}
            </button>

            {/* Moneylender */}
            <button
              onClick={() => setSelectedType('moneylender')}
              className={cn(
                'w-full p-4 rounded-xl border-2 text-left transition-all',
                selectedType === 'moneylender'
                  ? 'border-destructive bg-destructive/10'
                  : 'border-muted hover:border-destructive/50'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <UserX className="w-5 h-5 text-destructive" />
                  <span className="font-semibold">{t('bank.moneylender')}</span>
                </div>
                {selectedType === 'moneylender' && <Check className="w-5 h-5 text-destructive" />}
              </div>
              <p className="text-sm text-muted-foreground mb-2">{t('bank.moneylenderDesc')}</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Interest: </span>
                  <span className="font-medium text-destructive">30%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Total: </span>
                  <KCDisplay amount={moneylenderLoan.total} size="sm" />
                </div>
              </div>
            </button>
          </CardContent>
        </Card>

        {/* Warning */}
        <Card className="farm-card bg-warning/10 border-warning/30">
          <CardContent className="p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
            <p className="text-sm">{t('bank.warning')}</p>
          </CardContent>
        </Card>

        {/* Take Loan Button */}
        <Button
          onClick={handleTakeLoan}
          disabled={!selectedType}
          className="w-full touch-button"
        >
          {t('bank.takeLoan')}
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Bank;
