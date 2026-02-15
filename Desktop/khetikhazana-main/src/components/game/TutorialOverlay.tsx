 import { useState } from 'react';
 import { useTranslation } from 'react-i18next';
 import { useAppDispatch, useAppSelector } from '@/store';
 import { nextTutorialStep, completeTutorial, addKc } from '@/store/gameSlice';
 import { Button } from '@/components/ui/button';
 import { Card, CardContent } from '@/components/ui/card';
 import { Progress } from '@/components/ui/progress';
 import { cn } from '@/lib/utils';
 import { 
   Sprout, Coins, PiggyBank, Shield, Landmark, 
   ArrowRight, Check, X, Sparkles 
 } from 'lucide-react';
 
 interface TutorialOverlayProps {
   onComplete?: () => void;
 }
 
 export const TutorialOverlay = ({ onComplete }: TutorialOverlayProps) => {
   const { t } = useTranslation();
   const dispatch = useAppDispatch();
   const { tutorialStep } = useAppSelector((state) => state.game);
   const { language } = useAppSelector((state) => state.settings);
   
   const steps = [
     {
       icon: <span className="text-5xl">👨‍🌾</span>,
       title: { en: 'Welcome, Farmer!', hi: 'स्वागत है, किसान!' },
       text: { 
         en: "I am Ramesh Uncle. I will guide you through your farming journey. Let's learn together!",
         hi: "मैं रमेश चाचा हूं। मैं आपकी खेती की यात्रा में आपका मार्गदर्शन करूंगा। चलो साथ में सीखते हैं!"
       },
     },
     {
       icon: <Sprout className="w-16 h-16 text-crop-green" />,
       title: { en: 'Your Farm', hi: 'आपका खेत' },
       text: {
         en: "This is your farm. Plant crops, watch them grow, and harvest when ready. The season affects which crops you can grow.",
         hi: "यह आपका खेत है। फसल लगाएं, उन्हें बढ़ते देखें, और तैयार होने पर काटें। मौसम प्रभावित करता है कि आप कौन सी फसल उगा सकते हैं।"
       },
     },
     {
       icon: <Coins className="w-16 h-16 text-kc-gold" />,
       title: { en: 'Khazana Coins (KC)', hi: 'खज़ाना सिक्के (KC)' },
       text: {
         en: "KC is your farm currency. You start with 10,000 KC. Use it wisely for seeds, fertilizer, and other expenses.",
         hi: "KC आपकी खेती की मुद्रा है। आप 10,000 KC से शुरू करते हैं। इसे बीज, उर्वरक और अन्य खर्चों के लिए बुद्धिमानी से उपयोग करें।"
       },
     },
     {
       icon: <div className="flex gap-2">
         <PiggyBank className="w-12 h-12 text-success" />
         <Landmark className="w-12 h-12 text-primary" />
         <Shield className="w-12 h-12 text-info" />
       </div>,
       title: { en: 'Financial Tools', hi: 'वित्तीय उपकरण' },
       text: {
         en: "Save money for emergencies, compare bank loans vs moneylenders, and protect crops with insurance. Smart money management is key!",
         hi: "आपातकाल के लिए पैसे बचाएं, बैंक ऋण बनाम साहूकार की तुलना करें, और बीमा से फसलों की रक्षा करें। स्मार्ट धन प्रबंधन महत्वपूर्ण है!"
       },
     },
     {
       icon: <Sparkles className="w-16 h-16 text-kc-gold" />,
       title: { en: 'Ready to Farm!', hi: 'खेती के लिए तैयार!' },
       text: {
         en: "You've learned the basics! Complete farming cycles to level up and unlock new features. Here's a 2,000 KC bonus to start!",
         hi: "आपने मूल बातें सीख लीं! नई सुविधाएं अनलॉक करने के लिए खेती चक्र पूरे करें। शुरू करने के लिए 2,000 KC बोनस है!"
       },
       bonus: 2000,
     },
   ];
   
   const currentStep = steps[tutorialStep] || steps[0];
   const progress = ((tutorialStep + 1) / steps.length) * 100;
   
   const handleNext = () => {
     if (tutorialStep >= steps.length - 1) {
       // Give completion bonus
       if (currentStep.bonus) {
         dispatch(addKc(currentStep.bonus));
       }
       dispatch(completeTutorial());
       onComplete?.();
     } else {
       dispatch(nextTutorialStep());
     }
   };
   
   const handleSkip = () => {
     dispatch(completeTutorial());
     onComplete?.();
   };
   
   return (
     <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
       <Card className="w-full max-w-sm farm-card animate-scale-in">
         <CardContent className="p-6 space-y-6">
           {/* Progress */}
           <div className="space-y-2">
             <div className="flex justify-between text-sm text-muted-foreground">
               <span>{language === 'hi' ? 'ट्यूटोरियल' : 'Tutorial'}</span>
               <span>{tutorialStep + 1}/{steps.length}</span>
             </div>
             <Progress value={progress} className="h-2" />
           </div>
           
           {/* Content */}
           <div className="text-center space-y-4">
             <div className="flex justify-center">
               {currentStep.icon}
             </div>
             <h2 className="text-2xl font-bold">
               {language === 'hi' ? currentStep.title.hi : currentStep.title.en}
             </h2>
             <p className="text-muted-foreground">
               {language === 'hi' ? currentStep.text.hi : currentStep.text.en}
             </p>
             
             {/* Bonus display */}
             {currentStep.bonus && (
               <div className="flex items-center justify-center gap-2 text-kc-gold font-bold text-xl animate-coin-bounce">
                 <Coins className="w-6 h-6" />
                 +{currentStep.bonus.toLocaleString()} KC
               </div>
             )}
           </div>
           
           {/* Actions */}
           <div className="space-y-2">
             <Button onClick={handleNext} className="w-full touch-button">
               {tutorialStep >= steps.length - 1 ? (
                 <>
                   <Check className="w-5 h-5" />
                   {language === 'hi' ? 'खेती शुरू करें!' : 'Start Farming!'}
                 </>
               ) : (
                 <>
                   {language === 'hi' ? 'समझ गया!' : 'Got it!'}
                   <ArrowRight className="w-5 h-5" />
                 </>
               )}
             </Button>
             
             {tutorialStep < steps.length - 1 && (
               <Button variant="ghost" onClick={handleSkip} className="w-full">
                 {language === 'hi' ? 'ट्यूटोरियल छोड़ें' : 'Skip Tutorial'}
               </Button>
             )}
           </div>
         </CardContent>
       </Card>
     </div>
   );
 };