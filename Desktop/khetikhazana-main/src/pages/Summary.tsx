import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store';
import { useFinancialHealth } from '@/hooks/useGame';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
import { KCDisplay } from '@/components/game/KCDisplay';
import { HealthScore } from '@/components/game/HealthScore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, TrendingUp, TrendingDown, ArrowRight, Sparkles } from 'lucide-react';

const Summary = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { currentCycle, cycleHistory, level, totalKcEarned, savingsBalance } = useAppSelector(
    (state) => state.game
  );
  const { healthScore } = useFinancialHealth();

  const latestCycle = cycleHistory[cycleHistory.length - 1];
  const previousCycle = cycleHistory[cycleHistory.length - 2];
  
  const healthChange = previousCycle
    ? healthScore - previousCycle.healthScore
    : 0;

  // Level thresholds
  const levelThresholds = [0, 15000, 25000];
  const currentThreshold = levelThresholds[level - 1] || 0;
  const nextThreshold = levelThresholds[level] || totalKcEarned;
  const levelProgress = ((totalKcEarned - currentThreshold) / (nextThreshold - currentThreshold)) * 100;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader showKC={false} showSeason={false} showDay={false} />

      <main className="p-4 space-y-4">
        {/* Celebration Header */}
        <Card className="farm-card bg-gradient-to-br from-kc-gold/20 to-success/10">
          <CardContent className="p-6 text-center">
            <Trophy className="w-16 h-16 text-kc-gold mx-auto mb-3" />
            <h1 className="text-2xl font-bold">
              {t('summary.cycleComplete', { number: currentCycle })}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t(`levels.level${level}`)}
            </p>
          </CardContent>
        </Card>

        {/* Financial Summary */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t('summary.performance')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/50 text-center">
                <p className="text-xs text-muted-foreground">{t('summary.kcEarned')}</p>
                <KCDisplay amount={latestCycle?.revenue || 0} size="sm" />
              </div>
              <div className="p-3 rounded-lg bg-muted/50 text-center">
                <p className="text-xs text-muted-foreground">{t('summary.kcSpent')}</p>
                <KCDisplay amount={latestCycle?.expenses || 0} size="sm" />
              </div>
            </div>
            <div className="p-3 rounded-lg bg-success/10 text-center">
              <p className="text-xs text-muted-foreground">{t('summary.kcSaved')}</p>
              <KCDisplay amount={savingsBalance} size="md" />
            </div>
          </CardContent>
        </Card>

        {/* Health Score Change */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              {t('summary.healthChange')}
              {healthChange > 0 && <TrendingUp className="w-4 h-4 text-success" />}
              {healthChange < 0 && <TrendingDown className="w-4 h-4 text-destructive" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <HealthScore size="lg" showLabel={false} />
              <span className={`text-xl font-bold ${
                healthChange > 0 ? 'text-success' : healthChange < 0 ? 'text-destructive' : ''
              }`}>
                {healthChange > 0 && '+'}{healthChange}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Level Progress */}
        <Card className="farm-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              {t('summary.levelProgress')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>{t(`levels.level${level}`)}</span>
              {level < 3 && <span className="text-muted-foreground">→ {t(`levels.level${level + 1}`)}</span>}
            </div>
            <Progress value={level >= 3 ? 100 : levelProgress} className="h-4" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <KCDisplay amount={currentThreshold} size="sm" />
              {level < 3 && <KCDisplay amount={nextThreshold} size="sm" />}
            </div>
            {level >= 3 && (
              <p className="text-center text-sm text-success">
                🎉 Maximum level reached!
              </p>
            )}
          </CardContent>
        </Card>

        {/* Mentor Feedback */}
        <Card className="farm-card bg-primary/5">
          <CardContent className="p-4">
            <p className="text-sm">
              <span className="font-semibold">👨‍🌾 {t('mentor.name')}: </span>
              {savingsBalance >= 5000
                ? "Great job building your savings! You're becoming a financially smart farmer."
                : savingsBalance >= 2000
                ? "Good progress! Try to save more for emergencies."
                : "Remember to save some money for unexpected expenses!"}
            </p>
          </CardContent>
        </Card>

        {/* Next Cycle Button */}
        <Button onClick={() => navigate('/farm')} className="w-full touch-button">
          {t('summary.nextCycle')}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Summary;
