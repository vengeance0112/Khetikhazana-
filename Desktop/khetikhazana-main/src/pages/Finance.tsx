import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';
import { useFinancialHealth } from '@/hooks/useGame';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { HealthScore } from '@/components/game/HealthScore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Wallet, PiggyBank, CreditCard, TrendingUp } from 'lucide-react';

const Finance = () => {
  const { t } = useTranslation();
  const { kcBalance, savingsBalance, loans, totalKcEarned } = useAppSelector(
    (state) => state.game
  );
  const { healthScore, netWorth, totalDebt } = useFinancialHealth();

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('finance.title')} showKC={false} />

      <main className="p-4 space-y-4">
        {/* Main Balance */}
        <Card className="farm-card bg-gradient-to-br from-primary/10 to-secondary/10">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">{t('finance.balance')}</p>
            <KCDisplay amount={kcBalance} size="lg" />
          </CardContent>
        </Card>

        {/* Financial Overview Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Savings */}
          <Card className="farm-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <PiggyBank className="w-4 h-4 text-success" />
                <span className="text-sm font-medium">{t('finance.savings')}</span>
              </div>
              <KCDisplay amount={savingsBalance} size="md" />
              <p className="text-xs text-muted-foreground mt-1">5% {t('savings.interestRate')}</p>
            </CardContent>
          </Card>

          {/* Loans */}
          <Card className="farm-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-4 h-4 text-destructive" />
                <span className="text-sm font-medium">{t('finance.loans')}</span>
              </div>
              {loans.length > 0 ? (
                <>
                  <KCDisplay amount={totalDebt} size="md" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {loans.length} {loans.length === 1 ? 'loan' : 'loans'}
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">{t('finance.noLoans')}</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Financial Health */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-4 h-4" />
              {t('finance.healthScore')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <HealthScore size="lg" showLabel={false} />
              <span className="text-2xl font-bold">{healthScore}/100</span>
            </div>
            <Progress 
              value={healthScore} 
              className={`h-4 ${
                healthScore >= 60 ? '[&>div]:bg-success' :
                healthScore >= 40 ? '[&>div]:bg-warning' : '[&>div]:bg-destructive'
              }`}
            />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('finance.netWorth')}</span>
              <KCDisplay amount={netWorth} size="sm" />
            </div>
          </CardContent>
        </Card>

        {/* Loan Details */}
        {loans.length > 0 && (
          <Card className="farm-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{t('finance.loans')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {loans.map((loan) => (
                <div 
                  key={loan.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium">
                      {loan.type === 'bank' ? t('bank.bankLoan') : t('bank.moneylender')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {loan.remainingEmis} EMIs @ {loan.interestRate * 100}%
                    </p>
                  </div>
                  <div className="text-right">
                    <KCDisplay amount={loan.totalAmount - loan.paidAmount} size="sm" />
                    <p className="text-xs text-muted-foreground">
                      EMI: <KCDisplay amount={loan.emiAmount} size="sm" />
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Finance;
