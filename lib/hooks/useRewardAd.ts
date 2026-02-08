'use client';

import { useState, useCallback } from 'react';
import { getAdConfig } from '@/lib/ads';

/**
 * Hook for managing reward ad state
 * Handles showing/hiding reward ads and tracking earned rewards
 * 
 * Usage:
 * const { isOpen, showAd, closeAd, earnedReward } = useRewardAd();
 * 
 * // Show reward ad when user wants to earn HoodCoins
 * const handleEarnCoins = () => {
 *   showAd();
 * };
 * 
 * // Handle reward earned
 * const handleRewardEarned = (amount: number) => {
 *   // Add HoodCoins to user wallet
 *   addToWallet(amount);
 * };
 */
export function useRewardAd() {
  const [isOpen, setIsOpen] = useState(false);
  const [earnedReward, setEarnedReward] = useState<number | null>(null);

  /**
   * Show the reward ad
   */
  const showAd = useCallback(() => {
    const config = getAdConfig();
    
    // Check if ads are enabled
    if (!config.enabled || !config.showRewardAds) {
      return;
    }

    setIsOpen(true);
    setEarnedReward(null);
  }, []);

  /**
   * Close the reward ad
   */
  const closeAd = useCallback(() => {
    setIsOpen(false);
  }, []);

  /**
   * Handle reward earned from watching ad
   * @param amount - Amount of HoodCoins earned
   */
  const handleRewardEarned = useCallback((amount: number) => {
    setEarnedReward(amount);
  }, []);

  /**
   * Reset reward state (call after handling the reward)
   */
  const resetReward = useCallback(() => {
    setEarnedReward(null);
  }, []);

  return {
    isOpen,
    showAd,
    closeAd,
    earnedReward,
    handleRewardEarned,
    resetReward,
  };
}
