'use client';

import { useState, useEffect, useCallback } from 'react';
import { getAdEvents, calculateAdRevenue } from '@/lib/ads';
import type { AdEvent } from '@/lib/ads';

/**
 * Hook for accessing ad analytics and metrics
 * Provides real-time data on ad performance and revenue
 * 
 * Usage:
 * const { events, revenue, impressions, clicks, rewards } = useAdAnalytics();
 * 
 * // Display analytics in dashboard
 * <div>
 *   <p>Total Impressions: {impressions}</p>
 *   <p>Total Clicks: {clicks}</p>
 *   <p>Estimated Revenue: ${revenue.toFixed(2)}</p>
 * </div>
 */
export function useAdAnalytics() {
  const [events, setEvents] = useState<AdEvent[]>([]);
  const [revenue, setRevenue] = useState(0);

  // Fetch analytics data on mount and when events change
  useEffect(() => {
    const fetchAnalytics = () => {
      const adEvents = getAdEvents();
      setEvents(adEvents);
      
      // Calculate revenue from events
      const totalRevenue = calculateAdRevenue(adEvents);
      setRevenue(totalRevenue);
    };

    fetchAnalytics();

    // Set up interval to refresh analytics every 5 seconds
    const interval = setInterval(fetchAnalytics, 5000);

    return () => clearInterval(interval);
  }, []);

  /**
   * Get count of events by type
   */
  const getEventCount = useCallback((type: AdEvent['type']) => {
    return events.filter((event) => event.type === type).length;
  }, [events]);

  /**
   * Get count of events by ad type
   */
  const getAdTypeCount = useCallback((adType: AdEvent['adType']) => {
    return events.filter((event) => event.adType === adType).length;
  }, [events]);

  /**
   * Get click-through rate (CTR)
   * CTR = (clicks / impressions) * 100
   */
  const getClickThroughRate = useCallback(() => {
    const impressions = getEventCount('impression');
    const clicks = getEventCount('click');
    
    if (impressions === 0) return 0;
    return (clicks / impressions) * 100;
  }, [getEventCount]);

  /**
   * Get conversion rate for reward ads
   * Conversion = (rewards earned / impressions) * 100
   */
  const getRewardConversionRate = useCallback(() => {
    const impressions = getAdTypeCount('reward');
    const rewards = getEventCount('reward_earned');
    
    if (impressions === 0) return 0;
    return (rewards / impressions) * 100;
  }, [getEventCount, getAdTypeCount]);

  // Calculate metrics
  const impressions = getEventCount('impression');
  const clicks = getEventCount('click');
  const closes = getEventCount('close');
  const rewardsEarned = getEventCount('reward_earned');
  const ctr = getClickThroughRate();
  const rewardConversion = getRewardConversionRate();

  return {
    // Raw data
    events,
    revenue,

    // Metrics
    impressions,
    clicks,
    closes,
    rewardsEarned,
    ctr,
    rewardConversion,

    // Helper functions
    getEventCount,
    getAdTypeCount,
    getClickThroughRate,
    getRewardConversionRate,
  };
}
