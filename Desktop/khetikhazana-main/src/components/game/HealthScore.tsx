import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useFinancialHealth } from '@/hooks/useGame';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface HealthScoreProps {
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const HealthScore = ({
  size = 'md',
  showLabel = true,
  className,
}: HealthScoreProps) => {
  const { t } = useTranslation();
  const { healthScore, healthLevel } = useFinancialHealth();

  const levelColors = {
    excellent: 'text-success bg-success/10',
    good: 'text-crop-green bg-crop-green/10',
    fair: 'text-warning bg-warning/10',
    poor: 'text-summer-orange bg-summer-orange/10',
    critical: 'text-destructive bg-destructive/10',
  };

  const levelIcons = {
    excellent: <TrendingUp className="w-4 h-4" />,
    good: <TrendingUp className="w-4 h-4" />,
    fair: <Minus className="w-4 h-4" />,
    poor: <TrendingDown className="w-4 h-4" />,
    critical: <TrendingDown className="w-4 h-4" />,
  };

  const sizeClasses = {
    sm: 'text-sm px-2 py-1',
    md: 'text-base px-3 py-1.5',
    lg: 'text-lg px-4 py-2',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-lg font-semibold',
        levelColors[healthLevel],
        sizeClasses[size],
        className
      )}
    >
      {levelIcons[healthLevel]}
      <span>{healthScore}</span>
      {showLabel && (
        <span className="font-normal opacity-80">
          {t('finance.healthScore')}
        </span>
      )}
    </div>
  );
};
