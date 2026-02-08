/**
 * Ad Management System for IN THE HOOD
 * Supports Banner, Interstitial, and Reward ads with test IDs
 * Easily integrates with Google AdMob or other ad networks
 */

// Ad unit IDs - Using Google AdMob test IDs for development
// Replace with real IDs in production
export const AD_UNIT_IDS = {
  // Banner ads - displayed on home feed
  BANNER_HOME: 'ca-app-pub-3940256099942544/6300978111', // Test banner ID
  
  // Interstitial ads - shown before viewing auctions
  INTERSTITIAL_AUCTIONS: 'ca-app-pub-3940256099942544/1033173712', // Test interstitial ID
  
  // Reward ads - for wallet credit bonus
  REWARD_WALLET: 'ca-app-pub-3940256099942544/5224354917', // Test reward ID
};

// Ad configuration
export interface AdConfig {
  enabled: boolean; // Master toggle for all ads
  testMode: boolean; // Use test IDs instead of production
  showBannerAds: boolean;
  showInterstitialAds: boolean;
  showRewardAds: boolean;
  interstitialFrequency: number; // Show interstitial every N auctions viewed
  rewardAmount: number; // HoodCoins earned per reward ad
}

// Default configuration
export const DEFAULT_AD_CONFIG: AdConfig = {
  enabled: true,
  testMode: true, // Always use test mode in development
  showBannerAds: true,
  showInterstitialAds: true,
  showRewardAds: true,
  interstitialFrequency: 3, // Every 3 auctions
  rewardAmount: 50, // 50 HoodCoins per reward ad
};

/**
 * Get current ad configuration from localStorage or use defaults
 */
export function getAdConfig(): AdConfig {
  if (typeof window === 'undefined') return DEFAULT_AD_CONFIG;
  
  try {
    const stored = localStorage.getItem('ith_ad_config');
    return stored ? JSON.parse(stored) : DEFAULT_AD_CONFIG;
  } catch {
    return DEFAULT_AD_CONFIG;
  }
}

/**
 * Update ad configuration and save to localStorage
 */
export function setAdConfig(config: Partial<AdConfig>): AdConfig {
  if (typeof window === 'undefined') return DEFAULT_AD_CONFIG;
  
  const current = getAdConfig();
  const updated = { ...current, ...config };
  localStorage.setItem('ith_ad_config', JSON.stringify(updated));
  return updated;
}

/**
 * Toggle monetization on/off
 */
export function toggleMonetization(enabled: boolean): AdConfig {
  return setAdConfig({ enabled });
}

/**
 * Get the appropriate ad unit ID based on configuration
 */
export function getAdUnitId(adType: 'banner' | 'interstitial' | 'reward'): string {
  const config = getAdConfig();
  
  if (!config.enabled) return '';
  
  // In test mode, use Google's test IDs
  if (config.testMode) {
    switch (adType) {
      case 'banner':
        return AD_UNIT_IDS.BANNER_HOME;
      case 'interstitial':
        return AD_UNIT_IDS.INTERSTITIAL_AUCTIONS;
      case 'reward':
        return AD_UNIT_IDS.REWARD_WALLET;
    }
  }
  
  // In production, use real IDs (set via environment variables)
  switch (adType) {
    case 'banner':
      return process.env.NEXT_PUBLIC_ADMOB_BANNER_ID || AD_UNIT_IDS.BANNER_HOME;
    case 'interstitial':
      return process.env.NEXT_PUBLIC_ADMOB_INTERSTITIAL_ID || AD_UNIT_IDS.INTERSTITIAL_AUCTIONS;
    case 'reward':
      return process.env.NEXT_PUBLIC_ADMOB_REWARD_ID || AD_UNIT_IDS.REWARD_WALLET;
  }
}

/**
 * Track ad impressions and interactions
 */
export interface AdEvent {
  type: 'impression' | 'click' | 'close' | 'reward_earned';
  adType: 'banner' | 'interstitial' | 'reward';
  timestamp: number;
  unitId: string;
}

/**
 * Log ad events for analytics
 */
export function logAdEvent(event: Omit<AdEvent, 'timestamp'>): void {
  if (typeof window === 'undefined') return;
  
  const fullEvent: AdEvent = {
    ...event,
    timestamp: Date.now(),
  };
  
  // Store in localStorage for analytics
  try {
    const events = JSON.parse(localStorage.getItem('ith_ad_events') || '[]');
    events.push(fullEvent);
    // Keep only last 100 events
    if (events.length > 100) events.shift();
    localStorage.setItem('ith_ad_events', JSON.stringify(events));
  } catch {
    console.error('Failed to log ad event');
  }
  
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Ad Event]', fullEvent);
  }
}

/**
 * Get ad events for analytics dashboard
 */
export function getAdEvents(): AdEvent[] {
  if (typeof window === 'undefined') return [];
  
  try {
    return JSON.parse(localStorage.getItem('ith_ad_events') || '[]');
  } catch {
    return [];
  }
}

/**
 * Calculate ad revenue (for analytics)
 */
export function calculateAdRevenue(): {
  impressions: number;
  clicks: number;
  rewards: number;
  estimatedRevenue: number;
} {
  const events = getAdEvents();
  
  const impressions = events.filter(e => e.type === 'impression').length;
  const clicks = events.filter(e => e.type === 'click').length;
  const rewards = events.filter(e => e.type === 'reward_earned').length;
  
  // Rough estimates for analytics
  const estimatedRevenue = (impressions * 0.002) + (clicks * 0.05) + (rewards * 0.1);
  
  return {
    impressions,
    clicks,
    rewards,
    estimatedRevenue,
  };
}
