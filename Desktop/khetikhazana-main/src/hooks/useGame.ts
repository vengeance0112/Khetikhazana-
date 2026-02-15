import { useEffect } from 'react';
import { useAppDispatch, useAppSelector, loadPersistedState } from '@/store';
import { loadState } from '@/store/gameSlice';
import { loadSettings } from '@/store/settingsSlice';

export const useGamePersistence = () => {
  const dispatch = useAppDispatch();
  const gameState = useAppSelector((state) => state.game);
  const settingsState = useAppSelector((state) => state.settings);

  // Load persisted state on mount
  useEffect(() => {
    const loadState = async () => {
      const { game, settings } = await loadPersistedState();
      if (game) {
        dispatch({ type: 'game/loadState', payload: game });
      }
      if (settings) {
        dispatch({ type: 'settings/loadSettings', payload: settings });
      }
    };
    loadState();
  }, [dispatch]);

  return { gameState, settingsState };
};

export const useFinancialHealth = () => {
  const { kcBalance, savingsBalance, loans, totalKcEarned } = useAppSelector(
    (state) => state.game
  );

  // Calculate financial health score (0-100)
  const calculateHealthScore = () => {
    let score = 50; // Base score

    // Savings contribution (max +30)
    const savingsRatio = savingsBalance / Math.max(totalKcEarned, 10000);
    score += Math.min(savingsRatio * 100, 30);

    // Debt penalty (max -30)
    const totalDebt = loans.reduce((sum, loan) => sum + (loan.totalAmount - loan.paidAmount), 0);
    const debtRatio = totalDebt / Math.max(kcBalance + savingsBalance, 1);
    score -= Math.min(debtRatio * 30, 30);

    // Liquidity bonus (max +20)
    if (kcBalance >= 5000) score += 10;
    if (kcBalance >= 10000) score += 10;

    return Math.max(0, Math.min(100, Math.round(score)));
  };

  const healthScore = calculateHealthScore();
  
  const getHealthLevel = () => {
    if (healthScore >= 80) return 'excellent';
    if (healthScore >= 60) return 'good';
    if (healthScore >= 40) return 'fair';
    if (healthScore >= 20) return 'poor';
    return 'critical';
  };

  return {
    healthScore,
    healthLevel: getHealthLevel(),
    totalDebt: loans.reduce((sum, loan) => sum + (loan.totalAmount - loan.paidAmount), 0),
    netWorth: kcBalance + savingsBalance - loans.reduce((sum, loan) => sum + (loan.totalAmount - loan.paidAmount), 0),
  };
};
