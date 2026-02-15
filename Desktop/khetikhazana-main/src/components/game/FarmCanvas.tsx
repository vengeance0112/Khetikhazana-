 import { useRef, useEffect, useCallback } from 'react';
 import { cn } from '@/lib/utils';
 
 interface FarmCanvasProps {
   growthProgress: number; // 0-100
   cropHealth: number; // 0-100
   currentDay: number;
   totalDays: number;
   cropType: string;
   className?: string;
 }
 
 // Growth stage thresholds
 const getGrowthStage = (progress: number): 'seed' | 'sprout' | 'growing' | 'mature' | 'ready' => {
   if (progress < 10) return 'seed';
   if (progress < 35) return 'sprout';
   if (progress < 70) return 'growing';
   if (progress < 95) return 'mature';
   return 'ready';
 };
 
 // Color palette based on health
 const getHealthColors = (health: number) => {
   if (health >= 70) {
     return {
       stem: '#2d5a27',
       leaf: '#4ade80',
       leafDark: '#22c55e',
       grain: '#eab308',
     };
   } else if (health >= 40) {
     return {
       stem: '#6b7c3f',
       leaf: '#a3b86c',
       leafDark: '#8fa054',
       grain: '#d4a017',
     };
   } else {
     return {
       stem: '#8b7355',
       leaf: '#c9b97a',
       leafDark: '#a89a5c',
       grain: '#b8860b',
     };
   }
 };
 
 export const FarmCanvas = ({
   growthProgress,
   cropHealth,
   currentDay,
   totalDays,
   cropType,
   className,
 }: FarmCanvasProps) => {
   const canvasRef = useRef<HTMLCanvasElement>(null);
   const animationRef = useRef<number>();
   const targetProgressRef = useRef(growthProgress);
   const currentProgressRef = useRef(growthProgress);
 
   // Animate progress changes smoothly
   useEffect(() => {
     targetProgressRef.current = growthProgress;
   }, [growthProgress]);
 
   const drawSoilPlot = useCallback((
     ctx: CanvasRenderingContext2D,
     x: number,
     y: number,
     width: number,
     height: number
   ) => {
     // Soil base
     ctx.fillStyle = '#8b6914';
     ctx.fillRect(x, y, width, height);
     
     // Soil texture lines
     ctx.strokeStyle = '#6b4f10';
     ctx.lineWidth = 1;
     for (let i = 0; i < 4; i++) {
       const lineY = y + (height / 4) * i + 5;
       ctx.beginPath();
       ctx.moveTo(x + 2, lineY);
       ctx.lineTo(x + width - 2, lineY);
       ctx.stroke();
     }
     
     // Soil border (raised bed look)
     ctx.strokeStyle = '#5a4010';
     ctx.lineWidth = 2;
     ctx.strokeRect(x, y, width, height);
   }, []);
 
   const drawCrop = useCallback((
     ctx: CanvasRenderingContext2D,
     x: number,
     y: number,
     progress: number,
     health: number,
     cropType: string
   ) => {
     const stage = getGrowthStage(progress);
     const colors = getHealthColors(health);
     const baseY = y + 20;
     
     // Sway animation based on health (healthy = more sway)
     const swayAmount = health >= 70 ? Math.sin(Date.now() / 500 + x) * 2 : 0;
     
     switch (stage) {
       case 'seed':
         // Small mound with seed dot
         ctx.fillStyle = '#a87c32';
         ctx.beginPath();
         ctx.ellipse(x, baseY, 8, 4, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Tiny seed/sprout
         if (progress > 5) {
           ctx.fillStyle = colors.leaf;
           ctx.beginPath();
           ctx.ellipse(x + swayAmount, baseY - 3, 2, 3, 0, 0, Math.PI * 2);
           ctx.fill();
         }
         break;
         
       case 'sprout':
         // Small stem
         ctx.strokeStyle = colors.stem;
         ctx.lineWidth = 2;
         ctx.beginPath();
         ctx.moveTo(x, baseY);
         ctx.lineTo(x + swayAmount, baseY - 15);
         ctx.stroke();
         
         // Two small leaves
         ctx.fillStyle = colors.leaf;
         ctx.beginPath();
         ctx.ellipse(x + swayAmount - 5, baseY - 12, 6, 3, -0.3, 0, Math.PI * 2);
         ctx.fill();
         ctx.beginPath();
         ctx.ellipse(x + swayAmount + 5, baseY - 12, 6, 3, 0.3, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 'growing':
         // Taller stem
         ctx.strokeStyle = colors.stem;
         ctx.lineWidth = 3;
         ctx.beginPath();
         ctx.moveTo(x, baseY);
         ctx.quadraticCurveTo(x + swayAmount, baseY - 15, x + swayAmount * 1.2, baseY - 30);
         ctx.stroke();
         
         // Multiple leaves
         ctx.fillStyle = colors.leaf;
         for (let i = 0; i < 3; i++) {
           const leafY = baseY - 10 - i * 8;
           const side = i % 2 === 0 ? -1 : 1;
           ctx.beginPath();
           ctx.ellipse(x + swayAmount + side * 8, leafY, 8, 4, side * 0.4, 0, Math.PI * 2);
           ctx.fill();
         }
         
         // Top tuft
         ctx.fillStyle = colors.leafDark;
         ctx.beginPath();
         ctx.ellipse(x + swayAmount * 1.2, baseY - 32, 5, 4, 0, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 'mature':
       case 'ready':
         const height = stage === 'ready' ? 45 : 40;
         const grainSize = stage === 'ready' ? 6 : 4;
         
         // Thick stem
         ctx.strokeStyle = colors.stem;
         ctx.lineWidth = 4;
         ctx.beginPath();
         ctx.moveTo(x, baseY);
         ctx.quadraticCurveTo(x + swayAmount, baseY - height/2, x + swayAmount * 1.5, baseY - height);
         ctx.stroke();
         
         // Dense leaves
         ctx.fillStyle = colors.leaf;
         for (let i = 0; i < 4; i++) {
           const leafY = baseY - 8 - i * 10;
           const side = i % 2 === 0 ? -1 : 1;
           ctx.beginPath();
           ctx.ellipse(x + swayAmount + side * 10, leafY, 10, 5, side * 0.5, 0, Math.PI * 2);
           ctx.fill();
         }
         
         // Grain/fruit at top (rice/wheat head)
         if (cropType === 'rice' || cropType === 'wheat') {
           ctx.fillStyle = colors.grain;
           for (let i = 0; i < 5; i++) {
             const grainY = baseY - height + 2 + i * 3;
             const offset = Math.sin(i) * 3 + swayAmount * 1.5;
             ctx.beginPath();
             ctx.ellipse(x + offset, grainY, grainSize, 2, 0.2 * i, 0, Math.PI * 2);
             ctx.fill();
           }
         } else if (cropType === 'cotton') {
           // Cotton bolls
           ctx.fillStyle = '#f5f5f5';
           ctx.beginPath();
           ctx.arc(x + swayAmount * 1.5, baseY - height, 8, 0, Math.PI * 2);
           ctx.fill();
           ctx.fillStyle = '#e0e0e0';
           ctx.beginPath();
           ctx.arc(x + swayAmount * 1.5 - 3, baseY - height - 2, 4, 0, Math.PI * 2);
           ctx.fill();
         } else {
           // Generic crop head
           ctx.fillStyle = colors.grain;
           ctx.beginPath();
           ctx.arc(x + swayAmount * 1.5, baseY - height, grainSize, 0, Math.PI * 2);
           ctx.fill();
         }
         
         // Sparkle effect for ready crops
         if (stage === 'ready' && Math.random() > 0.7) {
           ctx.fillStyle = 'rgba(255, 215, 0, 0.8)';
           ctx.beginPath();
           ctx.arc(x + swayAmount * 1.5 + (Math.random() - 0.5) * 10, 
                   baseY - height - 5 + (Math.random() - 0.5) * 10, 
                   2, 0, Math.PI * 2);
           ctx.fill();
         }
         break;
     }
   }, []);
 
   const draw = useCallback(() => {
     const canvas = canvasRef.current;
     if (!canvas) return;
     
     const ctx = canvas.getContext('2d');
     if (!ctx) return;
     
     const width = canvas.width;
     const height = canvas.height;
     
     // Smooth progress animation
     const diff = targetProgressRef.current - currentProgressRef.current;
     if (Math.abs(diff) > 0.1) {
       currentProgressRef.current += diff * 0.08;
     } else {
       currentProgressRef.current = targetProgressRef.current;
     }
     
     // Clear canvas
     ctx.clearRect(0, 0, width, height);
     
     // Sky gradient
     const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.4);
     skyGradient.addColorStop(0, '#87ceeb');
     skyGradient.addColorStop(1, '#e0f4ff');
     ctx.fillStyle = skyGradient;
     ctx.fillRect(0, 0, width, height * 0.4);
     
     // Sun
     ctx.fillStyle = '#fbbf24';
     ctx.beginPath();
     ctx.arc(width - 40, 30, 20, 0, Math.PI * 2);
     ctx.fill();
     
     // Sun rays
     ctx.strokeStyle = '#fcd34d';
     ctx.lineWidth = 2;
     for (let i = 0; i < 8; i++) {
       const angle = (i / 8) * Math.PI * 2;
       ctx.beginPath();
       ctx.moveTo(width - 40 + Math.cos(angle) * 25, 30 + Math.sin(angle) * 25);
       ctx.lineTo(width - 40 + Math.cos(angle) * 32, 30 + Math.sin(angle) * 32);
       ctx.stroke();
     }
     
     // Ground/field gradient
     const groundGradient = ctx.createLinearGradient(0, height * 0.35, 0, height);
     groundGradient.addColorStop(0, '#90a959');
     groundGradient.addColorStop(0.3, '#6b8e23');
     groundGradient.addColorStop(1, '#556b2f');
     ctx.fillStyle = groundGradient;
     ctx.fillRect(0, height * 0.35, width, height * 0.65);
     
     // Draw soil plots in a grid (3x2)
     const plotWidth = (width - 40) / 3;
     const plotHeight = 55;
     const startY = height * 0.45;
     
     for (let row = 0; row < 2; row++) {
       for (let col = 0; col < 3; col++) {
         const plotX = 15 + col * (plotWidth + 5);
         const plotY = startY + row * (plotHeight + 10);
         
         // Draw soil bed
         drawSoilPlot(ctx, plotX, plotY, plotWidth - 5, plotHeight);
         
         // Draw 3 crops per plot
         const cropsPerPlot = 3;
         for (let c = 0; c < cropsPerPlot; c++) {
           const cropX = plotX + 15 + c * ((plotWidth - 30) / (cropsPerPlot - 1));
           const cropY = plotY + plotHeight - 25;
           
           // Add slight variation to each crop
           const variation = (row * 3 + col + c) * 5;
           const adjustedProgress = Math.max(0, Math.min(100, currentProgressRef.current - variation + 10));
           
           drawCrop(ctx, cropX, cropY, adjustedProgress, cropHealth, cropType);
         }
       }
     }
     
     // Health indicator overlay
     if (cropHealth < 50) {
       ctx.fillStyle = `rgba(139, 69, 19, ${(50 - cropHealth) / 200})`;
       ctx.fillRect(0, height * 0.35, width, height * 0.65);
     }
     
     // Continue animation
     animationRef.current = requestAnimationFrame(draw);
   }, [cropHealth, cropType, drawCrop, drawSoilPlot]);
 
   useEffect(() => {
     const canvas = canvasRef.current;
     if (!canvas) return;
     
     // Set canvas size based on container
     const updateSize = () => {
       const container = canvas.parentElement;
       if (container) {
         const rect = container.getBoundingClientRect();
         canvas.width = rect.width * window.devicePixelRatio;
         canvas.height = 180 * window.devicePixelRatio;
         canvas.style.width = `${rect.width}px`;
         canvas.style.height = '180px';
         
         const ctx = canvas.getContext('2d');
         if (ctx) {
           ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
         }
       }
     };
     
     updateSize();
     window.addEventListener('resize', updateSize);
     
     // Start animation loop
     animationRef.current = requestAnimationFrame(draw);
     
     return () => {
       window.removeEventListener('resize', updateSize);
       if (animationRef.current) {
         cancelAnimationFrame(animationRef.current);
       }
     };
   }, [draw]);
 
   return (
     <div className={cn('w-full rounded-xl overflow-hidden border-2 border-soil-brown/30 shadow-lg', className)}>
       <canvas
         ref={canvasRef}
         className="w-full"
         style={{ imageRendering: 'crisp-edges' }}
       />
     </div>
   );
 };