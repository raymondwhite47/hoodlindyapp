'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Gift, X } from 'lucide-react';
import { getAdConfig, getAdUnitId, logAdEvent } from '@/lib/ads';

interface RewardAdProps {
  /**
   * Trigger to show the reward ad
   * Typically shown when user wants to earn bonus HoodCoins
   */
  isOpen: boolean;
  /**
   * Callback when user closes the ad
   */
  onClose: () => void;
  /**
   * Callback when user completes the reward ad
   * Called with the reward amount earned
   */
  onRewardEarned?: (amount: number) => void;
}

/**
 * Reward Ad Component
 * Video ad that users can watch to earn HoodCoins
 * Incentivizes engagement while generating ad revenue
 * 
 * Features:
 * - Progress bar showing video completion
 * - Reward amount displayed prominently
 * - Analytics tracking for impressions and rewards
 * - Respects monetization toggle
 * - Simulates video playback with progress animation
 */
export function RewardAd({ isOpen, onClose, onRewardEarned }: RewardAdProps) {
  const [shouldShow, setShouldShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isWatching, setIsWatching] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(false);

  // Simulate video playback
  useEffect(() => {
    if (!isWatching) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Video completed - reward earned
          handleRewardEarned();
          return 100;
        }
        return prev + 2; // Increment by 2% every 100ms = 5 second video
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isWatching]);

  useEffect(() => {
    // Check if ads are enabled and reward ads are allowed
    const config = getAdConfig();
    if (!config.enabled || !config.showRewardAds || !isOpen) {
      setShouldShow(false);
      return;
    }

    setShouldShow(true);
    setProgress(0);
    setIsWatching(false);
    setRewardEarned(false);

    // Log impression when ad is shown
    const unitId = getAdUnitId('reward');
    logAdEvent({
      type: 'impression',
      adType: 'reward',
      unitId,
    });
  }, [isOpen]);

  const handleRewardEarned = () => {
    const config = getAdConfig();
    const unitId = getAdUnitId('reward');

    // Log reward earned event
    logAdEvent({
      type: 'reward_earned',
      adType: 'reward',
      unitId,
    });

    setRewardEarned(true);

    // Call callback with reward amount
    if (onRewardEarned) {
      onRewardEarned(config.rewardAmount);
    }
  };

  const handleClose = () => {
    setShouldShow(false);
    setProgress(0);
    setIsWatching(false);
    setRewardEarned(false);
    onClose();
  };

  const handleWatchAd = () => {
    setIsWatching(true);
  };

  const handleSkip = () => {
    // Only allow skip if video hasn't started or is less than 5 seconds in
    if (progress < 10) {
      handleClose();
    }
  };

  return (
    <Dialog open={shouldShow} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        {/* Close button */}
        {!isWatching && (
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1 hover:bg-slate-700 rounded transition-colors"
            aria-label="Close ad"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>
        )}

        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-yellow-400" />
            Earn HoodCoins
          </DialogTitle>
        </DialogHeader>

        {/* Ad content */}
        <div className="space-y-4">
          {!isWatching && !rewardEarned && (
            <>
              {/* Reward offer */}
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg p-6 text-center">
                <div className="text-white text-5xl font-bold mb-2">
                  {getAdConfig().rewardAmount}
                </div>
                <p className="text-white font-semibold">HoodCoins</p>
                <p className="text-yellow-100 text-sm mt-2">
                  Watch a 5-second ad to earn bonus currency
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-2 bg-slate-800 rounded-lg p-4">
                <p className="text-slate-300 text-sm font-semibold">Use HoodCoins to:</p>
                <p className="text-slate-400 text-sm">
                  • Boost your auction listings
                </p>
                <p className="text-slate-400 text-sm">
                  • Unlock premium features
                </p>
                <p className="text-slate-400 text-sm">
                  • Support community projects
                </p>
              </div>

              {/* CTA button */}
              <Button
                onClick={handleWatchAd}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-6 text-lg"
              >
                Watch Ad & Earn
              </Button>
            </>
          )}

          {isWatching && !rewardEarned && (
            <>
              {/* Video placeholder */}
              <div className="bg-black rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="text-white text-4xl mb-2">▶️</div>
                  <p className="text-slate-400 text-sm">
                    {Math.round(progress)}% Complete
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-slate-400 text-xs text-center">
                  Watch the full video to earn your reward
                </p>
              </div>

              {/* Skip button (only available early) */}
              {progress < 10 && (
                <Button
                  onClick={handleSkip}
                  variant="outline"
                  className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Skip
                </Button>
              )}
            </>
          )}

          {rewardEarned && (
            <>
              {/* Reward earned confirmation */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-6 text-center">
                <div className="text-white text-5xl font-bold mb-2">✓</div>
                <h3 className="text-white font-bold text-lg">Reward Earned!</h3>
                <p className="text-green-100 text-sm mt-2">
                  +{getAdConfig().rewardAmount} HoodCoins added to your wallet
                </p>
              </div>

              {/* Close button */}
              <Button
                onClick={handleClose}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold"
              >
                Done
              </Button>
            </>
          )}
        </div>

        {/* Ad label (required by AdMob) */}
        <div className="text-center pt-2">
          <span className="text-xs text-slate-500">Ad</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
