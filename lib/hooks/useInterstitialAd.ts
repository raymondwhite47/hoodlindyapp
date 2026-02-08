'use client';

import { useState, useCallback } from 'react';
import { getAdConfig } from '@/lib/ads';

/**
 * Hook for managing interstitial ad state
 * Handles showing/hiding interstitial ads with frequency control
 * 
 * Usage:
 * const { isOpen, showAd, closeAd } = useInterstitialAd();
 * 
 * // Show ad before important action
 * const handleAuctionClick = () => {
 *   showAd(() => {
 *     // Navigate to auction details
 *   });
 * };
 */
export function useInterstitialAd() {
  const [isOpen, setIsOpen] = useState(false);
  const [actionCount, setActionCount] = useState(0);
  const [onComplete, setOnComplete] = useState<(() => void) | null>(null);

  /**
   * Show interstitial ad based on frequency settings
   * @param callback - Function to call after ad is closed
   */
  const showAd = useCallback((callback?: () => void) => {
    const config = getAdConfig();
    
    // Check if ads are enabled
    if (!config.enabled || !config.showInterstitialAds) {
      callback?.();
      return;
    }

    // Check frequency - show every N actions
    const nextCount = actionCount + 1;
    setActionCount(nextCount);

    if (nextCount % config.interstitialFrequency === 0) {
      setOnComplete(() => callback);
      setIsOpen(true);
    } else {
      callback?.();
    }
  }, [actionCount]);

  /**
   * Close the interstitial ad
   */
  const closeAd = useCallback(() => {
    setIsOpen(false);
    onComplete?.();
    setOnComplete(null);
  }, [onComplete]);

  /**
   * Reset action counter (useful for page navigation)
   */
  const resetCounter = useCallback(() => {
    setActionCount(0);
  }, []);

  return {
    isOpen,
    showAd,
    closeAd,
    resetCounter,
    actionCount,
  };
}
