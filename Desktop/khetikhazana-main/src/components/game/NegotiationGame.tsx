 import { useState, useEffect, useCallback } from 'react';
 import { useTranslation } from 'react-i18next';
 import { useAppSelector } from '@/store';
 import { Button } from '@/components/ui/button';
 import { Card, CardContent } from '@/components/ui/card';
 import { Progress } from '@/components/ui/progress';
 import { KCDisplay } from './KCDisplay';
 import { cn } from '@/lib/utils';
 import { HandshakeIcon, TrendingUp, TrendingDown, Check, X } from 'lucide-react';
 
 interface NegotiationGameProps {
   basePrice: number;
   onComplete: (finalPrice: number) => void;
   onCancel: () => void;
 }
 
 export const NegotiationGame = ({ basePrice, onComplete, onCancel }: NegotiationGameProps) => {
   const { t } = useTranslation();
   const { language } = useAppSelector((state) => state.settings);
   
   const [buyerOffer, setBuyerOffer] = useState(Math.floor(basePrice * 0.7));
   const [playerOffer, setPlayerOffer] = useState(basePrice);
   const [round, setRound] = useState(1);
   const [negotiationPower, setNegotiationPower] = useState(50);
   const [message, setMessage] = useState('');
   const [isPlayerTurn, setIsPlayerTurn] = useState(true);
   const [gameOver, setGameOver] = useState(false);
   const [finalPrice, setFinalPrice] = useState(0);
   const [tapCount, setTapCount] = useState(0);
   const [tapPhase, setTapPhase] = useState(false);
   const [tapTimer, setTapTimer] = useState<number | null>(null);
   
   const maxRounds = 5;
   
   const buyerMessages = [
     { en: "This price is too high!", hi: "यह कीमत बहुत ज्यादा है!" },
     { en: "I can get cheaper elsewhere", hi: "मुझे कहीं और सस्ता मिल सकता है" },
     { en: "Be reasonable, friend", hi: "उचित बनो, दोस्त" },
     { en: "Hmm, let me think...", hi: "हम्म, मुझे सोचने दो..." },
     { en: "That's a bit better", hi: "यह थोड़ा बेहतर है" },
   ];
   
   const playerMessages = [
     { en: "Quality crops cost more!", hi: "गुणवत्ता वाली फसलों की कीमत अधिक होती है!" },
     { en: "This is the best price", hi: "यह सबसे अच्छी कीमत है" },
     { en: "Meet me in the middle?", hi: "बीच में मिलते हैं?" },
   ];
   
   // Start tap phase for negotiation power
   const startTapPhase = () => {
     setTapPhase(true);
     setTapCount(0);
     setNegotiationPower(50);
     
     // 3 second window to tap
     const timer = window.setTimeout(() => {
       endTapPhase();
     }, 3000);
     setTapTimer(timer);
   };
   
   const handleTap = () => {
     if (tapPhase) {
       setTapCount(prev => prev + 1);
       setNegotiationPower(prev => Math.min(100, prev + 5));
     }
   };
   
   const endTapPhase = useCallback(() => {
     setTapPhase(false);
     if (tapTimer) {
       clearTimeout(tapTimer);
       setTapTimer(null);
     }
     
     // Calculate negotiation bonus based on taps
     const bonus = Math.floor((negotiationPower - 50) / 10);
     
     // Buyer responds
     setIsPlayerTurn(false);
     const randomMsg = buyerMessages[Math.floor(Math.random() * buyerMessages.length)];
     setMessage(language === 'hi' ? randomMsg.hi : randomMsg.en);
     
     // Buyer adjusts offer based on player's negotiation power
     setTimeout(() => {
       const increase = Math.floor(basePrice * 0.05 * (1 + bonus * 0.1));
       const newBuyerOffer = Math.min(buyerOffer + increase, playerOffer);
       setBuyerOffer(newBuyerOffer);
       setRound(prev => prev + 1);
       
       // Check if deal is close enough to auto-accept
       if (newBuyerOffer >= playerOffer * 0.95 || round >= maxRounds - 1) {
         const agreedPrice = Math.floor((newBuyerOffer + playerOffer) / 2);
         setFinalPrice(agreedPrice);
         setGameOver(true);
       } else {
         setIsPlayerTurn(true);
       }
     }, 1500);
   }, [tapTimer, negotiationPower, buyerOffer, playerOffer, round, basePrice, language, buyerMessages]);
   
   useEffect(() => {
     return () => {
       if (tapTimer) clearTimeout(tapTimer);
     };
   }, [tapTimer]);
   
   const handleCounterOffer = () => {
     // Lower player's asking price slightly
     const reduction = Math.floor(basePrice * 0.05);
     const newPlayerOffer = Math.max(playerOffer - reduction, buyerOffer);
     setPlayerOffer(newPlayerOffer);
     
     const randomMsg = playerMessages[Math.floor(Math.random() * playerMessages.length)];
     setMessage(language === 'hi' ? randomMsg.hi : randomMsg.en);
     
     // Start tap phase
     setTimeout(() => {
       startTapPhase();
     }, 1000);
   };
   
   const handleAccept = () => {
     setFinalPrice(buyerOffer);
     setGameOver(true);
   };
   
   if (gameOver) {
     return (
       <Card className="farm-card">
         <CardContent className="p-6 text-center space-y-4">
           <HandshakeIcon className="w-16 h-16 text-success mx-auto" />
           <h3 className="text-xl font-bold">
             {language === 'hi' ? 'सौदा पक्का!' : 'Deal Made!'}
           </h3>
           <KCDisplay amount={finalPrice} size="lg" />
           <p className="text-sm text-muted-foreground">
             {language === 'hi' 
               ? `आपने ${Math.round((finalPrice / basePrice) * 100)}% कीमत पाई!`
               : `You got ${Math.round((finalPrice / basePrice) * 100)}% of asking price!`
             }
           </p>
           <Button onClick={() => onComplete(finalPrice)} className="w-full touch-button">
             <Check className="w-5 h-5" />
             {t('common.confirm')}
           </Button>
         </CardContent>
       </Card>
     );
   }
   
   return (
     <Card className="farm-card">
       <CardContent className="p-4 space-y-4">
         {/* Header */}
         <div className="text-center">
           <h3 className="font-bold text-lg">
             {language === 'hi' ? 'मोलभाव करें!' : 'Negotiate!'}
           </h3>
           <p className="text-sm text-muted-foreground">
             {language === 'hi' ? `दौर ${round}/${maxRounds}` : `Round ${round}/${maxRounds}`}
           </p>
         </div>
         
         {/* Offers Display */}
         <div className="grid grid-cols-2 gap-4">
           <div className="text-center p-3 rounded-lg bg-muted/50">
             <p className="text-xs text-muted-foreground mb-1">
               {language === 'hi' ? 'खरीदार की पेशकश' : 'Buyer Offers'}
             </p>
             <KCDisplay amount={buyerOffer} size="md" />
           </div>
           <div className="text-center p-3 rounded-lg bg-primary/10">
             <p className="text-xs text-muted-foreground mb-1">
               {language === 'hi' ? 'आपकी कीमत' : 'Your Price'}
             </p>
             <KCDisplay amount={playerOffer} size="md" />
           </div>
         </div>
         
         {/* Message Bubble */}
         {message && (
           <div className={cn(
             "p-3 rounded-lg text-sm animate-fade-in",
             isPlayerTurn ? "bg-primary/10 ml-8" : "bg-muted/50 mr-8"
           )}>
             <span className="text-2xl mr-2">{isPlayerTurn ? '👨‍🌾' : '🧑‍💼'}</span>
             {message}
           </div>
         )}
         
         {/* Tap Phase */}
         {tapPhase && (
           <div className="space-y-3 animate-fade-in">
             <div className="text-center">
               <p className="font-bold text-lg animate-pulse">
                 {language === 'hi' ? 'तेज़ टैप करें!' : 'TAP FAST!'}
               </p>
               <p className="text-sm text-muted-foreground">
                 {language === 'hi' ? 'बेहतर सौदे के लिए' : 'For a better deal'}
               </p>
             </div>
             
             <button
               onClick={handleTap}
               className="w-full h-24 rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-bold text-xl active:scale-95 transition-transform"
             >
               👆 {tapCount}
             </button>
             
             <Progress value={negotiationPower} className="h-3" />
             <div className="flex justify-between text-xs text-muted-foreground">
               <span>{language === 'hi' ? 'कमज़ोर' : 'Weak'}</span>
               <span>{language === 'hi' ? 'मजबूत' : 'Strong'}</span>
             </div>
           </div>
         )}
         
         {/* Action Buttons */}
         {isPlayerTurn && !tapPhase && (
           <div className="space-y-2">
             <Button
               onClick={handleCounterOffer}
               className="w-full touch-button"
               disabled={round >= maxRounds}
             >
               <TrendingUp className="w-5 h-5" />
               {language === 'hi' ? 'जवाबी पेशकश' : 'Counter Offer'}
             </Button>
             <Button
               onClick={handleAccept}
               variant="outline"
               className="w-full touch-button"
             >
               <Check className="w-5 h-5" />
               {language === 'hi' ? `${buyerOffer} KC स्वीकार करें` : `Accept ${buyerOffer} KC`}
             </Button>
             <Button
               onClick={onCancel}
               variant="ghost"
               className="w-full"
             >
               <X className="w-5 h-5" />
               {t('common.cancel')}
             </Button>
           </div>
         )}
         
         {/* Waiting for buyer */}
         {!isPlayerTurn && !tapPhase && (
           <div className="text-center py-4">
             <p className="text-muted-foreground animate-pulse">
               {language === 'hi' ? 'खरीदार सोच रहा है...' : 'Buyer is thinking...'}
             </p>
           </div>
         )}
       </CardContent>
     </Card>
   );
 };