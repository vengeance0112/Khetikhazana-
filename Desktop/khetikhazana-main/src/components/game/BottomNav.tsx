import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  Home, 
  PiggyBank, 
  Store, 
  Landmark, 
  Shield, 
  Settings as SettingsIcon 
} from 'lucide-react';

interface BottomNavProps {
  className?: string;
}

export const BottomNav = ({ className }: BottomNavProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/farm', icon: Home, label: t('nav.farm') },
    { path: '/finance', icon: PiggyBank, label: t('nav.finance') },
    { path: '/market', icon: Store, label: t('nav.market') },
    { path: '/bank', icon: Landmark, label: t('nav.bank') },
    { path: '/insurance', icon: Shield, label: t('nav.insurance') },
    { path: '/settings', icon: SettingsIcon, label: t('nav.settings') },
  ];

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur-sm safe-area-inset-bottom',
        className
      )}
    >
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={cn(
                'nav-icon flex flex-col items-center justify-center gap-0.5 rounded-lg px-3 py-2 transition-colors min-w-[60px]',
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
