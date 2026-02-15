import { Coins } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KCDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animate?: boolean;
  className?: string;
}

export const KCDisplay = ({
  amount,
  size = 'md',
  showLabel = false,
  animate = false,
  className,
}: KCDisplayProps) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 24,
  };

  const formattedAmount = new Intl.NumberFormat('en-IN').format(amount);

  return (
    <div
      className={cn(
        'kc-coin inline-flex items-center gap-1.5 font-bold',
        sizeClasses[size],
        animate && 'animate-coin-bounce',
        className
      )}
    >
      <Coins size={iconSizes[size]} className="text-kc-gold" />
      <span>{formattedAmount}</span>
      {showLabel && <span className="text-muted-foreground font-normal">KC</span>}
    </div>
  );
};
