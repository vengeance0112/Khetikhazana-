import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';
import { cn } from '@/lib/utils';
import { KCDisplay } from './KCDisplay';
import { SeasonIndicator } from './SeasonIndicator';

interface GameHeaderProps {
  title?: string;
  showKC?: boolean;
  showSeason?: boolean;
  showDay?: boolean;
  className?: string;
}

export const GameHeader = ({
  title,
  showKC = true,
  showSeason = true,
  showDay = true,
  className,
}: GameHeaderProps) => {
  const { t } = useTranslation();
  const { kcBalance, currentDay, currentSeason } = useAppSelector(
    (state) => state.game
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-card/95 backdrop-blur-sm safe-area-inset-top',
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left: Title or Season */}
        <div className="flex items-center gap-3">
          {title ? (
            <h1 className="text-lg font-bold">{title}</h1>
          ) : showSeason ? (
            <SeasonIndicator season={currentSeason} size="sm" />
          ) : null}
        </div>

        {/* Right: KC and Day */}
        <div className="flex items-center gap-3">
          {showDay && (
            <div className="text-sm font-medium text-muted-foreground">
              {t('common.day')} {currentDay}/30
            </div>
          )}
          {showKC && <KCDisplay amount={kcBalance} size="md" />}
        </div>
      </div>
    </header>
  );
};
