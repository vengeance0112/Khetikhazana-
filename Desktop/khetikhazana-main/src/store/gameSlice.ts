import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Types
export type Season = 'monsoon' | 'winter' | 'summer' | 'harvest';
export type CropType = 'rice' | 'wheat' | 'cotton' | 'maize' | 'soybean';
export type CropStage = 'seed' | 'sprout' | 'grown' | 'ready';
export type GamePhase = 'planning' | 'cultivation' | 'harvest' | 'allocation';
export type SellingChannel = 'middleman' | 'mandi' | 'direct' | 'government';

export interface Crop {
  type: CropType;
  stage: CropStage;
  health: number; // 0-100
  daysPlanted: number;
  insured: boolean;
  inputQuality: 'budget' | 'premium';
}

export interface Loan {
  id: string;
  type: 'bank' | 'moneylender';
  principal: number;
  interestRate: number; // 9% for bank, 30% for moneylender
  totalAmount: number;
  paidAmount: number;
  emiAmount: number;
  remainingEmis: number;
  takenOnCycle: number;
}

export interface Achievement {
  id: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface CycleHistory {
  cycleNumber: number;
  season: Season;
  cropType: CropType;
  yield: number;
  revenue: number;
  expenses: number;
  profit: number;
  healthScore: number;
}

export interface GameEvent {
  id: string;
  type: 'weather' | 'expense' | 'opportunity';
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  impact: number; // Percentage or KC amount
  resolved: boolean;
  insuranceCoverable: boolean;
}

export interface GameState {
  // Player info
  playerName: string;
  avatarId: number;
  level: number; // 1-3
  totalKcEarned: number;
  
  // Currency
  kcBalance: number;
  savingsBalance: number;
  
  // Current cycle
  currentCycle: number;
  currentSeason: Season;
  currentDay: number; // 1-30
  gamePhase: GamePhase;
  
  // Farm
  currentCrop: Crop | null;
  farmPlots: number; // Number of plots (starts at 1)
  
  // Financial
  loans: Loan[];
  hasInsurance: boolean;
  insurancePremiumPaid: number;
  
  // Events
  activeEvents: GameEvent[];
  resolvedEvents: GameEvent[];
  
  // History
  cycleHistory: CycleHistory[];
  achievements: Achievement[];
  
  // Pending payments (from delayed selling channels)
  pendingPayments: Array<{
    amount: number;
    daysUntilPayment: number;
    source: SellingChannel;
  }>;
  
  // Tutorial & settings
  tutorialCompleted: boolean;
  tutorialStep: number;
  dailyLoginStreak: number;
  lastLoginDate: string | null;
  
  // Game metadata
  gameStarted: boolean;
  onboardingCompleted: boolean;
}

const initialState: GameState = {
  playerName: '',
  avatarId: 1,
  level: 1,
  totalKcEarned: 0,
  
  kcBalance: 10000, // Starting bonus
  savingsBalance: 0,
  
  currentCycle: 1,
  currentSeason: 'monsoon',
  currentDay: 1,
  gamePhase: 'planning',
  
  currentCrop: null,
  farmPlots: 1,
  
  loans: [],
  hasInsurance: false,
  insurancePremiumPaid: 0,
  
  activeEvents: [],
  resolvedEvents: [],
  
  cycleHistory: [],
  achievements: [
    { id: 'first_harvest', unlocked: false },
    { id: 'emergency_fund', unlocked: false },
    { id: 'debt_free', unlocked: false },
    { id: 'smart_saver', unlocked: false },
    { id: 'insurance_claim', unlocked: false },
    { id: 'level_2', unlocked: false },
    { id: 'level_3', unlocked: false },
    { id: 'perfect_cycle', unlocked: false },
    { id: 'streak_7', unlocked: false },
    { id: 'profit_master', unlocked: false },
  ],
  
  pendingPayments: [],
  
  tutorialCompleted: false,
  tutorialStep: 0,
  dailyLoginStreak: 0,
  lastLoginDate: null,
  
  gameStarted: false,
  onboardingCompleted: false,
};

// Crop data
export const CROP_DATA: Record<CropType, {
  name: string;
  nameHi: string;
  seasons: Season[];
  baseCost: number;
  baseYield: number;
  growthDays: number;
  minLevel: number;
}> = {
  rice: {
    name: 'Rice',
    nameHi: 'चावल',
    seasons: ['monsoon'],
    baseCost: 2000,
    baseYield: 4000,
    growthDays: 25,
    minLevel: 1,
  },
  wheat: {
    name: 'Wheat',
    nameHi: 'गेहूं',
    seasons: ['winter'],
    baseCost: 1800,
    baseYield: 3600,
    growthDays: 28,
    minLevel: 1,
  },
  cotton: {
    name: 'Cotton',
    nameHi: 'कपास',
    seasons: ['monsoon', 'summer'],
    baseCost: 2500,
    baseYield: 5000,
    growthDays: 26,
    minLevel: 2,
  },
  maize: {
    name: 'Maize',
    nameHi: 'मक्का',
    seasons: ['monsoon', 'winter'],
    baseCost: 1500,
    baseYield: 3000,
    growthDays: 22,
    minLevel: 2,
  },
  soybean: {
    name: 'Soybean',
    nameHi: 'सोयाबीन',
    seasons: ['monsoon'],
    baseCost: 2200,
    baseYield: 4800,
    growthDays: 24,
    minLevel: 3,
  },
};

// Selling channel data
export const SELLING_CHANNELS: Record<SellingChannel, {
  name: string;
  nameHi: string;
  priceMultiplier: number;
  paymentDays: number;
  minLevel: number;
  description: string;
  descriptionHi: string;
}> = {
  middleman: {
    name: 'Middleman',
    nameHi: 'बिचौलिया',
    priceMultiplier: 0.6,
    paymentDays: 0,
    minLevel: 1,
    description: 'Instant payment but lowest price',
    descriptionHi: 'तुरंत भुगतान लेकिन सबसे कम कीमत',
  },
  mandi: {
    name: 'Mandi/APMC',
    nameHi: 'मंडी/APMC',
    priceMultiplier: 0.93,
    paymentDays: 3,
    minLevel: 2,
    description: 'Good price, payment in 3 days',
    descriptionHi: 'अच्छी कीमत, 3 दिन में भुगतान',
  },
  direct: {
    name: 'Direct to Consumer',
    nameHi: 'सीधे उपभोक्ता को',
    priceMultiplier: 1.0,
    paymentDays: 0,
    minLevel: 3,
    description: 'Best price with negotiation',
    descriptionHi: 'बातचीत के साथ सर्वोत्तम मूल्य',
  },
  government: {
    name: 'Government (MSP)',
    nameHi: 'सरकार (MSP)',
    priceMultiplier: 0.85,
    paymentDays: 15,
    minLevel: 2,
    description: 'Guaranteed price, 15 day payment',
    descriptionHi: 'गारंटीकृत मूल्य, 15 दिन में भुगतान',
  },
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    // Player setup
    setPlayerName: (state, action: PayloadAction<string>) => {
      state.playerName = action.payload;
    },
    setAvatar: (state, action: PayloadAction<number>) => {
      state.avatarId = action.payload;
    },
    startGame: (state) => {
      state.gameStarted = true;
    },
    completeOnboarding: (state) => {
      state.onboardingCompleted = true;
    },
    
    // Tutorial
    nextTutorialStep: (state) => {
      state.tutorialStep += 1;
    },
    completeTutorial: (state) => {
      state.tutorialCompleted = true;
    },
    
    // Currency management
    addKc: (state, action: PayloadAction<number>) => {
      state.kcBalance += action.payload;
      state.totalKcEarned += action.payload;
    },
    spendKc: (state, action: PayloadAction<number>) => {
      state.kcBalance -= action.payload;
    },
    depositToSavings: (state, action: PayloadAction<number>) => {
      const amount = Math.min(action.payload, state.kcBalance);
      state.kcBalance -= amount;
      state.savingsBalance += amount;
    },
    withdrawFromSavings: (state, action: PayloadAction<number>) => {
      const amount = Math.min(action.payload, state.savingsBalance);
      state.savingsBalance -= amount;
      state.kcBalance += amount;
    },
    applySavingsInterest: (state) => {
      // 5% interest per cycle
      const interest = Math.floor(state.savingsBalance * 0.05);
      state.savingsBalance += interest;
    },
    
    // Crop management
    plantCrop: (state, action: PayloadAction<{ type: CropType; inputQuality: 'budget' | 'premium' }>) => {
      state.currentCrop = {
        type: action.payload.type,
        stage: 'seed',
        health: 100,
        daysPlanted: 0,
        insured: state.hasInsurance,
        inputQuality: action.payload.inputQuality,
      };
      state.gamePhase = 'cultivation';
    },
    advanceDay: (state) => {
      state.currentDay += 1;
      
      // Advance crop growth
      if (state.currentCrop) {
        state.currentCrop.daysPlanted += 1;
        const cropData = CROP_DATA[state.currentCrop.type];
        const progress = state.currentCrop.daysPlanted / cropData.growthDays;
        
        if (progress >= 1) {
          state.currentCrop.stage = 'ready';
        } else if (progress >= 0.66) {
          state.currentCrop.stage = 'grown';
        } else if (progress >= 0.33) {
          state.currentCrop.stage = 'sprout';
        }
      }
      
      // Process pending payments
      state.pendingPayments = state.pendingPayments
        .map(p => ({ ...p, daysUntilPayment: p.daysUntilPayment - 1 }))
        .filter(p => {
          if (p.daysUntilPayment <= 0) {
            state.kcBalance += p.amount;
            return false;
          }
          return true;
        });
    },
    
    // Damage crop from events
    damageCrop: (state, action: PayloadAction<number>) => {
      if (state.currentCrop) {
        state.currentCrop.health = Math.max(0, state.currentCrop.health - action.payload);
      }
    },
    
    // Season & cycle management
    advanceSeason: (state) => {
      const seasons: Season[] = ['monsoon', 'winter', 'summer', 'harvest'];
      const currentIndex = seasons.indexOf(state.currentSeason);
      state.currentSeason = seasons[(currentIndex + 1) % 4];
      state.currentDay = 1;
      
      if (state.currentSeason === 'monsoon') {
        state.currentCycle += 1;
        // Apply 5% savings interest
        const interest = Math.floor(state.savingsBalance * 0.05);
        state.savingsBalance += interest;
      }
    },
    setGamePhase: (state, action: PayloadAction<GamePhase>) => {
      state.gamePhase = action.payload;
    },
    
    // Loans
    takeLoan: (state, action: PayloadAction<{ type: 'bank' | 'moneylender'; amount: number }>) => {
      const interestRate = action.payload.type === 'bank' ? 0.09 : 0.30;
      const totalAmount = Math.floor(action.payload.amount * (1 + interestRate));
      const emiAmount = Math.floor(totalAmount / 4); // 4 EMIs
      
      const loan: Loan = {
        id: `loan_${Date.now()}`,
        type: action.payload.type,
        principal: action.payload.amount,
        interestRate,
        totalAmount,
        paidAmount: 0,
        emiAmount,
        remainingEmis: 4,
        takenOnCycle: state.currentCycle,
      };
      
      state.loans.push(loan);
      state.kcBalance += action.payload.amount;
    },
    payLoanEmi: (state, action: PayloadAction<string>) => {
      const loan = state.loans.find(l => l.id === action.payload);
      if (loan && state.kcBalance >= loan.emiAmount) {
        state.kcBalance -= loan.emiAmount;
        loan.paidAmount += loan.emiAmount;
        loan.remainingEmis -= 1;
        
        if (loan.remainingEmis <= 0) {
          state.loans = state.loans.filter(l => l.id !== action.payload);
        }
      }
    },
    
    // Insurance
    purchaseInsurance: (state, action: PayloadAction<number>) => {
      const premium = action.payload;
      if (state.kcBalance >= premium) {
        state.kcBalance -= premium;
        state.hasInsurance = true;
        state.insurancePremiumPaid = premium;
      }
    },
    claimInsurance: (state, action: PayloadAction<number>) => {
      // 80% coverage
      const claimAmount = Math.floor(action.payload * 0.8);
      state.kcBalance += claimAmount;
      state.hasInsurance = false;
    },
    resetInsurance: (state) => {
      state.hasInsurance = false;
      state.insurancePremiumPaid = 0;
    },
    
    // Events
    addEvent: (state, action: PayloadAction<GameEvent>) => {
      state.activeEvents.push(action.payload);
    },
    resolveEvent: (state, action: PayloadAction<string>) => {
      const event = state.activeEvents.find(e => e.id === action.payload);
      if (event) {
        event.resolved = true;
        state.resolvedEvents.push(event);
        state.activeEvents = state.activeEvents.filter(e => e.id !== action.payload);
      }
    },
    clearEvents: (state) => {
      state.activeEvents = [];
    },
    
    // Selling
    sellCrop: (state, action: PayloadAction<{ channel: SellingChannel; baseValue: number }>) => {
      const channelData = SELLING_CHANNELS[action.payload.channel];
      const finalValue = Math.floor(action.payload.baseValue * channelData.priceMultiplier);
      
      if (channelData.paymentDays === 0) {
        state.kcBalance += finalValue;
      } else {
        state.pendingPayments.push({
          amount: finalValue,
          daysUntilPayment: channelData.paymentDays,
          source: action.payload.channel,
        });
      }
      
      state.currentCrop = null;
    },
    
    // Level progression
    checkLevelUp: (state) => {
      if (state.level === 1 && state.totalKcEarned >= 15000) {
        state.level = 2;
        state.achievements.find(a => a.id === 'level_2')!.unlocked = true;
      } else if (state.level === 2 && state.totalKcEarned >= 25000) {
        state.level = 3;
        state.achievements.find(a => a.id === 'level_3')!.unlocked = true;
      }
    },
    
    // Achievements
    unlockAchievement: (state, action: PayloadAction<string>) => {
      const achievement = state.achievements.find(a => a.id === action.payload);
      if (achievement && !achievement.unlocked) {
        achievement.unlocked = true;
        achievement.unlockedAt = Date.now();
      }
    },
    
    // Daily login
    recordLogin: (state) => {
      const today = new Date().toISOString().split('T')[0];
      if (state.lastLoginDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (state.lastLoginDate === yesterdayStr) {
          state.dailyLoginStreak += 1;
        } else {
          state.dailyLoginStreak = 1;
        }
        
        state.lastLoginDate = today;
        
        // Streak bonus
        const streakBonuses = [500, 750, 1000, 1500, 2000, 3000, 5000];
        const bonusIndex = Math.min(state.dailyLoginStreak - 1, streakBonuses.length - 1);
        state.kcBalance += streakBonuses[bonusIndex];
        
        if (state.dailyLoginStreak >= 7) {
          state.achievements.find(a => a.id === 'streak_7')!.unlocked = true;
        }
      }
    },
    
    // Cycle history
    recordCycleHistory: (state, action: PayloadAction<Omit<CycleHistory, 'cycleNumber'>>) => {
      state.cycleHistory.push({
        ...action.payload,
        cycleNumber: state.currentCycle,
      });
    },
    
    // Reset game
    resetGame: () => initialState,
    
    // Load saved state
    loadState: (state, action: PayloadAction<GameState>) => {
      return action.payload;
    },
  },
});

export const {
  setPlayerName,
  setAvatar,
  startGame,
  completeOnboarding,
  nextTutorialStep,
  completeTutorial,
  addKc,
  spendKc,
  depositToSavings,
  withdrawFromSavings,
  applySavingsInterest,
  plantCrop,
  advanceDay,
  damageCrop,
  advanceSeason,
  setGamePhase,
  takeLoan,
  payLoanEmi,
  purchaseInsurance,
  claimInsurance,
  resetInsurance,
  addEvent,
  resolveEvent,
  clearEvents,
  sellCrop,
  checkLevelUp,
  unlockAchievement,
  recordLogin,
  recordCycleHistory,
  resetGame,
  loadState,
} = gameSlice.actions;

export default gameSlice.reducer;
