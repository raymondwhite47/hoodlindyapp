'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { getAdConfig, getAdUnitId, logAdEvent } from '@/lib/ads';

interface InterstitialAdProps {
  /**
   * Trigger to show the interstitial ad
   * Typically shown after user performs an action (e.g., viewing an auction)
   */
  isOpen: boolean;
  /**
   * Callback when user closes the ad
   */
  onClose: () => void;
}

/**
 * Interstitial Ad Component
 * Full-screen modal ad shown between user actions
 * Typically displayed before viewing auction details
 * 
 * Features:
 * - Modal dialog that blocks interaction until dismissed
 * - Close button and "Skip" option
 * - Analytics tracking for impressions and interactions
 * - Respects monetization toggle
 */
export function InterstitialAd({ isOpen, onClose }: InterstitialAdProps) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Check if ads are enabled and interstitial ads are allowed
    const config = getAdConfig();
    if (!config.enabled || !config.showInterstitialAds || !isOpen) {
      setShouldShow(false);
      return;
    }

    setShouldShow(true);

    // Log impression when ad is shown
    const unitId = getAdUnitId('interstitial');
    logAdEvent({
      type: 'impression',
      adType: 'interstitial',
      unitId,
    });
  }, [isOpen]);

  const handleClose = () => {
    setShouldShow(false);
    onClose();
  };

  const handleAdClick = () => {
    const unitId = getAdUnitId('interstitial');
    logAdEvent({
      type: 'click',
      adType: 'interstitial',
      unitId,
    });
    // In production, this would open the advertiser's link
  };

  return (
    <Dialog open={shouldShow} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 hover:bg-slate-700 rounded transition-colors"
          aria-label="Close ad"
        >
          <X className="w-5 h-5 text-slate-300" />
        </button>

        <DialogHeader>
          <DialogTitle className="text-white">Featured Offer</DialogTitle>
        </DialogHeader>

        {/* Ad content */}
        <div className="space-y-4">
          {/* Ad visual */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg p-8 text-center">
            <div className="text-white text-4xl font-bold mb-2">🎯</div>
            <h3 className="text-white font-bold text-lg">
              Unlock Premium Features
            </h3>
            <p className="text-slate-100 text-sm mt-2">
              Get exclusive access to advanced auction tools and community features
            </p>
          </div>

          {/* Ad description */}
          <div className="space-y-2">
            <p className="text-slate-300 text-sm">
              ✓ Real-time bid notifications
            </p>
            <p className="text-slate-300 text-sm">
              ✓ Advanced search filters
            </p>
            <p className="text-slate-300 text-sm">
              ✓ Priority seller status
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleAdClick}
              className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold"
            >
              Learn More
            </Button>
            <Button
              onClick={handleClose}
              variant="outline"
              className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Skip
            </Button>
          </div>
        </div>

        {/* Ad label (required by AdMob) */}
        <div className="text-center pt-2">
          <span className="text-xs text-slate-500">Ad</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
