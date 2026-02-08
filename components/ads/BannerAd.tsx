'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { getAdConfig, getAdUnitId, logAdEvent } from '@/lib/ads';

/**
 * Banner Ad Component
 * Displays a horizontal banner ad on the home feed
 * Uses Google AdMob test IDs in development
 * 
 * Features:
 * - Responsive design (full width on mobile, constrained on desktop)
 * - Close button to dismiss ad
 * - Analytics tracking for impressions and clicks
 * - Respects monetization toggle
 */
export function BannerAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    // Check if ads are enabled
    const config = getAdConfig();
    if (!config.enabled || !config.showBannerAds || isClosed) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    // Log impression when ad becomes visible
    const unitId = getAdUnitId('banner');
    logAdEvent({
      type: 'impression',
      adType: 'banner',
      unitId,
    });

    // In production, this is where you'd initialize Google AdMob
    // For now, we're showing a placeholder ad
  }, [isClosed]);

  if (!isVisible || isClosed) return null;

  const handleClose = () => {
    setIsClosed(true);
  };

  const handleAdClick = () => {
    const unitId = getAdUnitId('banner');
    logAdEvent({
      type: 'click',
      adType: 'banner',
      unitId,
    });
  };

  return (
    <Card className="relative w-full bg-gradient-to-r from-blue-600 to-purple-600 p-4 mb-6 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl" />
      </div>

      {/* Ad content */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg mb-1">
            Sponsored: Upgrade Your Hood
          </h3>
          <p className="text-blue-100 text-sm">
            Discover premium features and exclusive deals in your neighborhood
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleAdClick}
          className="bg-white text-blue-600 hover:bg-blue-50 font-semibold whitespace-nowrap"
        >
          Learn More
        </Button>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Close ad"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Ad label (required by AdMob) */}
      <div className="absolute top-1 left-1 bg-black/30 text-white text-xs px-2 py-1 rounded">
        Ad
      </div>
    </Card>
  );
}
