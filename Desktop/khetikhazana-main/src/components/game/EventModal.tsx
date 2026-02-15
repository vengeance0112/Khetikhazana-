 import { useTranslation } from 'react-i18next';
 import { useAppDispatch, useAppSelector } from '@/store';
 import { spendKc, addKc, resolveEvent, claimInsurance, damageCrop, type GameEvent } from '@/store/gameSlice';
 import { Button } from '@/components/ui/button';
 import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
 import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 import { KCDisplay } from './KCDisplay';
 import { 
   AlertTriangle, Cloud, Bug, Sparkles, Gift,
   GraduationCap, Stethoscope, PartyPopper,
   Shield, Coins, X
 } from 'lucide-react';
 
 interface EventModalProps {
   event: GameEvent;
   onClose: () => void;
 }
 
 // Extended event types for calendar events
 export const CALENDAR_EVENTS: Omit<GameEvent, 'id' | 'resolved'>[] = [
   {
     type: 'expense',
     title: 'Diwali Festival',
     titleHi: 'दिवाली त्योहार',
     description: 'Festival celebrations require household expenses.',
     descriptionHi: 'त्योहार समारोह के लिए घरेलू खर्च की आवश्यकता है।',
     impact: 2000,
     insuranceCoverable: false,
   },
   {
     type: 'expense',
     title: 'School Fees Due',
     titleHi: 'स्कूल की फीस',
     description: 'Children\'s education requires payment.',
     descriptionHi: 'बच्चों की शिक्षा के लिए भुगतान की आवश्यकता है।',
     impact: 1500,
     insuranceCoverable: false,
   },
   {
     type: 'expense',
     title: 'Medical Emergency',
     titleHi: 'चिकित्सा आपातकाल',
     description: 'Family member needs medical attention.',
     descriptionHi: 'परिवार के सदस्य को चिकित्सा देखभाल की जरूरत है।',
     impact: 3000,
     insuranceCoverable: false,
   },
   {
     type: 'opportunity',
     title: 'PM-KISAN Scheme',
     titleHi: 'पीएम-किसान योजना',
     description: 'You are eligible for government agricultural subsidy!',
     descriptionHi: 'आप सरकारी कृषि सब्सिडी के लिए पात्र हैं!',
     impact: 2000,
     insuranceCoverable: false,
   },
   {
     type: 'opportunity',
     title: 'Market Price Peak',
     titleHi: 'बाजार मूल्य शिखर',
     description: 'High demand! Prices increased by 20%.',
     descriptionHi: 'उच्च मांग! कीमतें 20% बढ़ गईं।',
     impact: 20,
     insuranceCoverable: false,
   },
   {
     type: 'opportunity',
     title: 'Cooperative Discount',
     titleHi: 'सहकारी छूट',
     description: 'Cooperative society offers 15% discount on inputs.',
     descriptionHi: 'सहकारी समिति इनपुट पर 15% छूट देती है।',
     impact: 15,
     insuranceCoverable: false,
   },
 ];
 
 export const EventModal = ({ event, onClose }: EventModalProps) => {
   const { t } = useTranslation();
   const dispatch = useAppDispatch();
   const { kcBalance, hasInsurance, savingsBalance, currentCrop } = useAppSelector((state) => state.game);
   const { language } = useAppSelector((state) => state.settings);
   
   const getEventIcon = () => {
     switch (event.type) {
       case 'weather':
         if (event.title.includes('Drought')) return <Cloud className="w-8 h-8 text-warning" />;
         if (event.title.includes('Flood')) return <Cloud className="w-8 h-8 text-info" />;
         if (event.title.includes('Pest')) return <Bug className="w-8 h-8 text-destructive" />;
         return <AlertTriangle className="w-8 h-8 text-warning" />;
       case 'expense':
         if (event.title.includes('Diwali')) return <PartyPopper className="w-8 h-8 text-kc-gold" />;
         if (event.title.includes('School')) return <GraduationCap className="w-8 h-8 text-primary" />;
         if (event.title.includes('Medical')) return <Stethoscope className="w-8 h-8 text-destructive" />;
         return <Coins className="w-8 h-8 text-warning" />;
       case 'opportunity':
         return <Gift className="w-8 h-8 text-success" />;
       default:
         return <Sparkles className="w-8 h-8 text-kc-gold" />;
     }
   };
   
   const handleResolve = (useInsurance: boolean = false, useSavings: boolean = false) => {
     if (event.type === 'weather') {
       if (useInsurance && hasInsurance && currentCrop) {
         // Claim insurance - 80% coverage
         const cropValue = 4000; // Simplified
         const claimAmount = Math.floor(cropValue * (event.impact / 100) * 0.8);
         dispatch(claimInsurance(claimAmount));
       } else {
         // Apply damage to crop
         dispatch(damageCrop(event.impact));
       }
     } else if (event.type === 'expense') {
       if (useSavings && savingsBalance >= event.impact) {
         // Deduct from savings (handled differently)
         dispatch(spendKc(event.impact));
       } else if (kcBalance >= event.impact) {
         dispatch(spendKc(event.impact));
       }
       // If can't pay, nothing happens (debt trap scenario)
     } else if (event.type === 'opportunity') {
       // Add bonus KC
       dispatch(addKc(event.impact));
     }
     
     dispatch(resolveEvent(event.id));
     onClose();
   };
   
   const canPayExpense = kcBalance >= event.impact || savingsBalance >= event.impact;
   
   return (
     <Dialog open={true} onOpenChange={onClose}>
       <DialogContent className="max-w-sm">
         <DialogHeader>
           <div className="flex items-center gap-3">
             {getEventIcon()}
             <DialogTitle>
               {language === 'hi' ? event.titleHi : event.title}
             </DialogTitle>
           </div>
           <DialogDescription className="text-left pt-2">
             {language === 'hi' ? event.descriptionHi : event.description}
           </DialogDescription>
         </DialogHeader>
         
         {/* Impact Display */}
         <div className="py-4">
           {event.type === 'weather' && (
             <div className="text-center p-4 rounded-lg bg-destructive/10">
               <p className="text-sm text-muted-foreground mb-1">
                 {language === 'hi' ? 'फसल प्रभाव' : 'Crop Impact'}
               </p>
               <p className="text-2xl font-bold text-destructive">-{event.impact}%</p>
             </div>
           )}
           
           {event.type === 'expense' && (
             <div className="text-center p-4 rounded-lg bg-warning/10">
               <p className="text-sm text-muted-foreground mb-1">
                 {language === 'hi' ? 'आवश्यक राशि' : 'Amount Required'}
               </p>
               <KCDisplay amount={event.impact} size="lg" />
             </div>
           )}
           
           {event.type === 'opportunity' && (
             <div className="text-center p-4 rounded-lg bg-success/10">
               <p className="text-sm text-muted-foreground mb-1">
                 {language === 'hi' ? 'आपको मिलेंगे' : 'You Receive'}
               </p>
               <div className="flex items-center justify-center gap-2 text-success">
                 <Coins className="w-6 h-6" />
                 <span className="text-2xl font-bold">+{event.impact.toLocaleString()} KC</span>
               </div>
             </div>
           )}
         </div>
         
         <DialogFooter className="flex-col gap-2">
           {/* Weather event with insurance option */}
           {event.type === 'weather' && event.insuranceCoverable && hasInsurance && (
             <Button 
               onClick={() => handleResolve(true)}
               className="w-full"
               variant="outline"
             >
               <Shield className="w-5 h-5 text-success" />
               {language === 'hi' ? 'बीमा दावा करें' : 'Claim Insurance'}
             </Button>
           )}
           
           {/* Expense event - pay options */}
           {event.type === 'expense' && (
             <>
               <Button 
                 onClick={() => handleResolve(false, false)}
                 disabled={kcBalance < event.impact}
                 className="w-full"
               >
                 {language === 'hi' ? 'बैलेंस से भुगतान करें' : 'Pay from Balance'}
               </Button>
               {savingsBalance > 0 && (
                 <Button 
                   onClick={() => handleResolve(false, true)}
                   disabled={savingsBalance < event.impact}
                   variant="outline"
                   className="w-full"
                 >
                   {language === 'hi' ? 'बचत से भुगतान करें' : 'Pay from Savings'}
                 </Button>
               )}
               {!canPayExpense && (
                 <p className="text-sm text-destructive text-center">
                   {language === 'hi' 
                     ? 'पर्याप्त धन नहीं! आपको ऋण लेना पड़ सकता है।'
                     : 'Not enough funds! You may need to take a loan.'
                   }
                 </p>
               )}
             </>
           )}
           
           {/* Default accept button */}
           <Button onClick={() => handleResolve()} className="w-full touch-button">
             {event.type === 'opportunity' 
               ? (language === 'hi' ? 'स्वीकार करें!' : 'Accept!')
               : t('common.ok')
             }
           </Button>
         </DialogFooter>
       </DialogContent>
     </Dialog>
   );
 };