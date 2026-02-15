 import { useTranslation } from 'react-i18next';
 import { useAppDispatch, useAppSelector } from '@/store';
 import { recordLogin, addKc } from '@/store/gameSlice';
 import { Button } from '@/components/ui/button';
 import { Card, CardContent } from '@/components/ui/card';
 import { cn } from '@/lib/utils';
 import { Gift, Coins, Calendar, Sparkles, Check } from 'lucide-react';
 
 interface DailyRewardModalProps {
   onClose: () => void;
 }
 
 const DAILY_REWARDS = [
   { day: 1, kc: 500, bonus: '🌱', bonusText: { en: 'Free pesticide', hi: 'मुफ्त कीटनाशक' } },
   { day: 2, kc: 700, bonus: '🌤️', bonusText: { en: '3-day forecast', hi: '3-दिन का पूर्वानुमान' } },
   { day: 3, kc: 1000, bonus: '📊', bonusText: { en: 'Market alert', hi: 'बाजार अलर्ट' } },
   { day: 4, kc: 1500, bonus: '🛡️', bonusText: { en: '10% insurance off', hi: '10% बीमा छूट' } },
   { day: 5, kc: 2000, bonus: '👨‍🌾', bonusText: { en: 'Mentor token', hi: 'मेंटर टोकन' } },
   { day: 6, kc: 2500, bonus: '🌾', bonusText: { en: 'Premium seeds', hi: 'प्रीमियम बीज' } },
   { day: 7, kc: 5000, bonus: '🏆', bonusText: { en: 'Special badge!', hi: 'विशेष बैज!' } },
 ];
 
 export const DailyRewardModal = ({ onClose }: DailyRewardModalProps) => {
   const { t } = useTranslation();
   const dispatch = useAppDispatch();
   const { dailyLoginStreak, lastLoginDate } = useAppSelector((state) => state.game);
   const { language } = useAppSelector((state) => state.settings);
   
   const today = new Date().toISOString().split('T')[0];
   const hasClaimedToday = lastLoginDate === today;
   const currentDay = Math.min(dailyLoginStreak + 1, 7);
   const todayReward = DAILY_REWARDS[currentDay - 1];
   
   const handleClaim = () => {
     dispatch(recordLogin());
     dispatch(addKc(todayReward.kc));
     onClose();
   };
   
   if (hasClaimedToday) {
     return null;
   }
   
   return (
     <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
       <Card className="w-full max-w-sm farm-card animate-scale-in overflow-hidden">
         {/* Header */}
         <div className="bg-gradient-to-br from-kc-gold/20 to-primary/10 p-6 text-center">
           <Gift className="w-16 h-16 text-kc-gold mx-auto mb-2 animate-coin-bounce" />
           <h2 className="text-2xl font-bold">
             {language === 'hi' ? 'दैनिक पुरस्कार!' : 'Daily Reward!'}
           </h2>
           <p className="text-sm text-muted-foreground">
             {language === 'hi' 
               ? `दिन ${currentDay} की स्ट्रीक 🔥`
               : `Day ${currentDay} Streak 🔥`
             }
           </p>
         </div>
         
         <CardContent className="p-4 space-y-4">
           {/* Weekly Progress */}
           <div className="grid grid-cols-7 gap-1">
             {DAILY_REWARDS.map((reward, i) => {
               const isPast = i < currentDay - 1;
               const isCurrent = i === currentDay - 1;
               const isFuture = i >= currentDay;
               
               return (
                 <div
                   key={reward.day}
                   className={cn(
                     'aspect-square rounded-lg flex flex-col items-center justify-center text-xs',
                     isPast && 'bg-success/20 text-success',
                     isCurrent && 'bg-kc-gold/20 border-2 border-kc-gold',
                     isFuture && 'bg-muted/50 text-muted-foreground'
                   )}
                 >
                   {isPast ? (
                     <Check className="w-4 h-4" />
                   ) : (
                     <>
                       <span className="text-lg">{reward.bonus}</span>
                       <span className="text-[10px]">{reward.day}</span>
                     </>
                   )}
                 </div>
               );
             })}
           </div>
           
           {/* Today's Reward */}
           <div className="text-center space-y-3 py-4">
             <div className="text-6xl">{todayReward.bonus}</div>
             <div className="flex items-center justify-center gap-2 text-kc-gold">
               <Coins className="w-6 h-6" />
               <span className="text-2xl font-bold">+{todayReward.kc.toLocaleString()} KC</span>
             </div>
             <p className="text-sm text-muted-foreground">
               {language === 'hi' ? todayReward.bonusText.hi : todayReward.bonusText.en}
             </p>
           </div>
           
           {/* Claim Button */}
           <Button onClick={handleClaim} className="w-full touch-button">
             <Sparkles className="w-5 h-5" />
             {language === 'hi' ? 'पुरस्कार लें!' : 'Claim Reward!'}
           </Button>
           
           {/* Streak Warning */}
           {dailyLoginStreak > 0 && (
             <p className="text-xs text-center text-muted-foreground">
               {language === 'hi' 
                 ? 'कल वापस आएं स्ट्रीक जारी रखने के लिए!'
                 : 'Come back tomorrow to keep your streak!'
               }
             </p>
           )}
         </CardContent>
       </Card>
     </div>
   );
 };