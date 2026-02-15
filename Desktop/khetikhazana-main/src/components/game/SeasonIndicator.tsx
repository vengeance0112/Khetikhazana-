import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';
import { cn } from '@/lib/utils';
import { CloudRain, Sun, Snowflake, Wheat } from 'lucide-react';
import type { Season } from '@/store/gameSlice';

interface SeasonIndicatorProps {
  season?: Season;
  showDescription?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SeasonIndicator = ({
  season: propSeason,
  showDescription = false,
  size = 'md',
  className,
}: SeasonIndicatorProps) => {
  const { t } = useTranslation();
  const currentSeason = useAppSelector((state) => state.game.currentSeason);
  const season = propSeason || currentSeason;

  const seasonConfig: Record<Season, {
    icon: React.ReactNode;
    bgClass: string;
    textClass: string;
    label: string;
    desc: string;
  }> = {
    monsoon: {
      icon: <CloudRain />,
      bgClass: 'season-monsoon',
      textClass: 'text-monsoon-blue',
      label: t('seasons.monsoon'),
      desc: t('seasons.monsoonDesc'),
    },
    winter: {
      icon: <Snowflake />,
      bgClass: 'season-winter',
      textClass: 'text-winter-gray',
      label: t('seasons.winter'),
      desc: t('seasons.winterDesc'),
    },
    summer: {
      icon: <Sun />,
      bgClass: 'season-summer',
      textClass: 'text-summer-orange',
      label: t('seasons.summer'),
      desc: t('seasons.summerDesc'),
    },
    harvest: {
      icon: <Wheat />,
      bgClass: 'season-harvest',
      textClass: 'text-kc-gold',
      label: t('seasons.harvest'),
      desc: t('seasons.harvestDesc'),
    },
  };

  const config = seasonConfig[season];

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs gap-1',
    md: 'px-3 py-1.5 text-sm gap-1.5',
    lg: 'px-4 py-2 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        config.bgClass,
        config.textClass,
        sizeClasses[size],
        className
      )}
    >
      <span className={iconSizes[size]}>{config.icon}</span>
      <span>{config.label}</span>
      {showDescription && (
        <span className="text-muted-foreground ml-1">({config.desc})</span>
      )}
    </div>
  );
};
