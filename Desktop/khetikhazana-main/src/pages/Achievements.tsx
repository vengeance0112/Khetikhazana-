import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/store';
import { GameHeader } from '@/components/game/GameHeader';
import { BottomNav } from '@/components/game/BottomNav';
 import { Card, CardContent } from '@/components/ui/card';
 import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
 import { Trophy, Lock, Check, Sparkles } from 'lucide-react';

const Achievements = () => {
  const { t } = useTranslation();
   const { achievements, dailyLoginStreak, totalKcEarned, savingsBalance } = useAppSelector((state) => state.game);
   const { language } = useAppSelector((state) => state.settings);

   const achievementDetails = [
     { 
       id: 'first_harvest', 
       icon: '🌾', 
       color: 'from-crop-green/20 to-success/10',
       borderColor: 'border-crop-green',
       requirement: { en: 'Complete 1 farming cycle', hi: '1 खेती चक्र पूरा करें' },
     },
     { 
       id: 'emergency_fund', 
       icon: '💰', 
       color: 'from-success/20 to-primary/10',
       borderColor: 'border-success',
       requirement: { en: 'Save 10,000 KC', hi: '10,000 KC बचाएं' },
       progress: Math.min((savingsBalance / 10000) * 100, 100),
     },
     { 
       id: 'debt_free', 
       icon: '🏆', 
       color: 'from-kc-gold/20 to-warning/10',
       borderColor: 'border-kc-gold',
       requirement: { en: 'Complete cycle debt-free', hi: 'ऋण-मुक्त चक्र पूरा करें' },
     },
     { 
       id: 'smart_saver', 
       icon: '🐷', 
       color: 'from-primary/20 to-info/10',
       borderColor: 'border-primary',
       requirement: { en: 'Save 20% for 3 cycles', hi: '3 चक्रों के लिए 20% बचाएं' },
     },
     { 
       id: 'insurance_claim', 
       icon: '🛡️', 
       color: 'from-info/20 to-primary/10',
       borderColor: 'border-info',
       requirement: { en: 'Claim insurance', hi: 'बीमा दावा करें' },
     },
     { 
       id: 'level_2', 
       icon: '⬆️', 
       color: 'from-primary/20 to-success/10',
       borderColor: 'border-primary',
       requirement: { en: 'Earn 15,000 KC total', hi: 'कुल 15,000 KC कमाएं' },
       progress: Math.min((totalKcEarned / 15000) * 100, 100),
     },
     { 
       id: 'level_3', 
       icon: '⭐', 
       color: 'from-kc-gold/20 to-warning/10',
       borderColor: 'border-kc-gold',
       requirement: { en: 'Earn 25,000 KC total', hi: 'कुल 25,000 KC कमाएं' },
       progress: Math.min((totalKcEarned / 25000) * 100, 100),
     },
     { 
       id: 'perfect_cycle', 
       icon: '✨', 
       color: 'from-success/20 to-crop-green/10',
       borderColor: 'border-success',
       requirement: { en: '100% crop health', hi: '100% फसल स्वास्थ्य' },
     },
     { 
       id: 'streak_7', 
       icon: '🔥', 
       color: 'from-warning/20 to-destructive/10',
       borderColor: 'border-warning',
       requirement: { en: '7-day login streak', hi: '7-दिन लॉगिन स्ट्रीक' },
       progress: Math.min((dailyLoginStreak / 7) * 100, 100),
     },
     { 
       id: 'profit_master', 
       icon: '💎', 
       color: 'from-primary/20 to-kc-gold/10',
       borderColor: 'border-primary',
       requirement: { en: 'Earn 50,000 KC total', hi: 'कुल 50,000 KC कमाएं' },
       progress: Math.min((totalKcEarned / 50000) * 100, 100),
     },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
   const totalProgress = (unlockedCount / achievements.length) * 100;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <GameHeader title={t('achievements.title')} showKC={false} showSeason={false} showDay={false} />

      <main className="p-4 space-y-4">
         {/* Progress Header */}
         <Card className="farm-card bg-gradient-to-br from-kc-gold/20 to-primary/10 overflow-hidden">
           <CardContent className="p-6">
             <div className="flex items-center gap-4">
               <div className="relative">
                 <Trophy className="w-16 h-16 text-kc-gold" />
                 {unlockedCount > 0 && (
                   <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-kc-gold animate-pulse" />
                 )}
               </div>
               <div className="flex-1">
                 <p className="text-3xl font-bold">{unlockedCount}/{achievements.length}</p>
                 <p className="text-sm text-muted-foreground">
                   {language === 'hi' ? 'उपलब्धियां अनलॉक' : 'Achievements Unlocked'}
                 </p>
                 <Progress value={totalProgress} className="h-2 mt-2" />
               </div>
             </div>
          </CardContent>
        </Card>

         {/* Achievement List */}
         <div className="space-y-3">
           {achievementDetails.map((data) => {
             const achievement = achievements.find((a) => a.id === data.id);
            const isUnlocked = achievement?.unlocked;

            return (
              <Card
                 key={data.id}
                className={cn(
                   'farm-card transition-all overflow-hidden',
                   isUnlocked && `border-2 ${data.borderColor}`
                )}
              >
                 <CardContent className={cn(
                   'p-4',
                   isUnlocked && `bg-gradient-to-r ${data.color}`
                 )}>
                   <div className="flex items-center gap-4">
                     {/* Icon */}
                     <div className="relative">
                       <span className={cn(
                         'text-4xl',
                         !isUnlocked && 'grayscale opacity-50'
                       )}>
                         {data.icon}
                       </span>
                       {isUnlocked ? (
                         <Check className="absolute -bottom-1 -right-1 w-5 h-5 text-success bg-background rounded-full p-0.5" />
                       ) : (
                         <Lock className="absolute -bottom-1 -right-1 w-4 h-4 text-muted-foreground" />
                       )}
                     </div>
                     
                     {/* Content */}
                     <div className="flex-1 min-w-0">
                       <p className={cn(
                         'font-semibold',
                         isUnlocked ? 'text-foreground' : 'text-muted-foreground'
                       )}>
                         {t(`achievements.${data.id}`)}
                       </p>
                       <p className="text-xs text-muted-foreground">
                         {language === 'hi' ? data.requirement.hi : data.requirement.en}
                       </p>
                       
                       {/* Progress bar for non-unlocked with progress */}
                       {!isUnlocked && data.progress !== undefined && (
                         <div className="mt-2">
                           <Progress value={data.progress} className="h-1.5" />
                           <p className="text-xs text-muted-foreground mt-0.5">
                             {Math.round(data.progress)}%
                           </p>
                         </div>
                       )}
                     </div>
                     
                     {/* Unlocked indicator */}
                     {isUnlocked && (
                       <Check className="w-6 h-6 text-success" />
                     )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

         {/* Motivational message */}
        <Card className="farm-card bg-primary/5">
          <CardContent className="p-4 text-center">
             <p className="text-sm">
               <span className="font-semibold">💪 </span>
               {language === 'hi' 
                 ? 'खेती करते रहें और उपलब्धियां अनलॉक करें!'
                 : 'Keep farming to unlock more achievements!'
               }
            </p>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Achievements;
