# IN THE HOOD Ad System Documentation

## Overview

The IN THE HOOD ad system provides a complete monetization solution with three ad types (Banner, Interstitial, and Reward ads). The system is built to mimic Google AdMob functionality while being fully customizable for the web platform.

**Key Features:**
- ✅ Three ad types: Banner, Interstitial, and Reward ads
- ✅ Test mode with Google AdMob test IDs (development)
- ✅ Production mode with environment variable configuration
- ✅ Real-time analytics and revenue tracking
- ✅ Monetization toggle for easy on/off control
- ✅ HoodCoins integration for reward ads
- ✅ Fully responsive and accessible components

---

## Architecture

### Core Files

```
lib/
  ads.ts                    # Core ad management system
  hooks/
    useInterstitialAd.ts   # Hook for interstitial ad state
    useRewardAd.ts         # Hook for reward ad state
    useAdAnalytics.ts      # Hook for ad analytics
    index.ts               # Hooks export

components/
  ads/
    BannerAd.tsx           # Banner ad component
    InterstitialAd.tsx     # Interstitial ad component
    RewardAd.tsx           # Reward ad component
    index.ts               # Ad components export
```

### Data Flow

```
User Action
    ↓
Hook (useInterstitialAd, useRewardAd)
    ↓
Ad Component (BannerAd, InterstitialAd, RewardAd)
    ↓
Ad Management System (lib/ads.ts)
    ↓
Analytics & Revenue Tracking (localStorage)
```

---

## Configuration

### Ad Configuration Structure

```typescript
interface AdConfig {
  enabled: boolean;                    // Master toggle for all ads
  testMode: boolean;                   // Use test IDs (development)
  showBannerAds: boolean;              // Enable banner ads
  showInterstitialAds: boolean;        // Enable interstitial ads
  showRewardAds: boolean;              // Enable reward ads
  interstitialFrequency: number;       // Show every N actions (default: 3)
  rewardAmount: number;                // HoodCoins per reward ad (default: 50)
}
```

### Default Configuration

```typescript
{
  enabled: true,
  testMode: true,                      // Uses test IDs in development
  showBannerAds: true,
  showInterstitialAds: true,
  showRewardAds: true,
  interstitialFrequency: 3,            // Show every 3rd action
  rewardAmount: 50                     // 50 HoodCoins per reward
}
```

### Getting & Setting Configuration

```typescript
import { getAdConfig, setAdConfig, toggleMonetization } from '@/lib/ads';

// Get current configuration
const config = getAdConfig();

// Update configuration
setAdConfig({
  ...config,
  rewardAmount: 100,
  interstitialFrequency: 5,
});

// Toggle monetization on/off
toggleMonetization();
```

---

## Google AdMob Test IDs

The system includes official Google AdMob test IDs for development:

```typescript
// Banner Ad
ca-app-pub-3940256099942544/6300978111

// Interstitial Ad
ca-app-pub-3940256099942544/1033173712

// Reward Ad
ca-app-pub-3940256099942544/5224354917
```

These test IDs are used in **test mode** (development). They won't generate real revenue but are perfect for testing ad behavior.

---

## Components

### 1. Banner Ad

**Location:** `components/ads/BannerAd.tsx`

**Purpose:** Horizontal banner displayed at the top or bottom of pages

**Features:**
- Gradient background (blue to purple)
- Close button to dismiss
- Click tracking and impression logging
- Respects monetization toggle
- Responsive design

**Usage:**

```tsx
import { BannerAd } from '@/components/ads';

export function HomePage() {
  return (
    <>
      <BannerAd />
      {/* Page content */}
    </>
  );
}
```

**Props:** None (uses global ad configuration)

**Analytics Events:**
- `impression` - When ad is shown
- `click` - When user clicks the ad
- `close` - When user closes the ad

---

### 2. Interstitial Ad

**Location:** `components/ads/InterstitialAd.tsx`

**Purpose:** Full-screen modal shown between user actions

**Features:**
- Featured offer with visual and description
- "Learn More" and "Skip" buttons
- Frequency-based display (configurable)
- Analytics tracking
- Respects monetization toggle

**Usage:**

```tsx
import { InterstitialAd } from '@/components/ads';
import { useInterstitialAd } from '@/lib/hooks';

export function AuctionPage() {
  const { isOpen, showAd, closeAd } = useInterstitialAd();

  const handleViewAuction = () => {
    // Show ad before navigating
    showAd(() => {
      // Navigate to auction details
      router.push(`/auction/${id}`);
    });
  };

  return (
    <>
      <InterstitialAd isOpen={isOpen} onClose={closeAd} />
      <button onClick={handleViewAuction}>View Auction</button>
    </>
  );
}
```

**Props:**
- `isOpen: boolean` - Whether ad is visible
- `onClose: () => void` - Callback when ad closes

**Frequency Control:**
- Default: Show every 3rd action
- Configurable via `interstitialFrequency` in ad config
- Respects user preferences

**Analytics Events:**
- `impression` - When ad is shown
- `click` - When user clicks "Learn More"
- `close` - When user clicks "Skip"

---

### 3. Reward Ad

**Location:** `components/ads/RewardAd.tsx`

**Purpose:** Video ad that users watch to earn HoodCoins

**Features:**
- Progress bar showing video completion
- Reward amount displayed prominently
- 5-second simulated video playback
- Reward confirmation screen
- HoodCoins integration
- Analytics tracking

**Usage:**

```tsx
import { RewardAd } from '@/components/ads';
import { useRewardAd } from '@/lib/hooks';

export function WalletPage() {
  const { isOpen, showAd, closeAd, handleRewardEarned } = useRewardAd();

  const handleEarnCoins = () => {
    showAd();
  };

  const handleRewardEarned = (amount: number) => {
    // Add HoodCoins to user wallet
    addToWallet(amount);
    
    // Show success notification
    toast.success(`Earned ${amount} HoodCoins!`);
  };

  return (
    <>
      <RewardAd 
        isOpen={isOpen} 
        onClose={closeAd}
        onRewardEarned={handleRewardEarned}
      />
      <button onClick={handleEarnCoins}>Earn HoodCoins</button>
    </>
  );
}
```

**Props:**
- `isOpen: boolean` - Whether ad is visible
- `onClose: () => void` - Callback when ad closes
- `onRewardEarned?: (amount: number) => void` - Callback when reward is earned

**Reward Flow:**
1. User clicks "Watch Ad & Earn"
2. Video plays (5 seconds)
3. Progress bar fills to 100%
4. Reward earned confirmation shown
5. `onRewardEarned` callback triggered with reward amount
6. User clicks "Done" to close

**Analytics Events:**
- `impression` - When ad is shown
- `reward_earned` - When user completes the video

---

## Custom Hooks

### useInterstitialAd

**Purpose:** Manage interstitial ad state and frequency

**Returns:**
```typescript
{
  isOpen: boolean;                    // Whether ad is visible
  showAd: (callback?: () => void) => void;  // Show ad with optional callback
  closeAd: () => void;                // Close the ad
  resetCounter: () => void;           // Reset action counter
  actionCount: number;                // Current action count
}
```

**Example:**

```tsx
const { isOpen, showAd, closeAd } = useInterstitialAd();

// Show ad before important action
const handleAction = () => {
  showAd(() => {
    // This callback runs after ad closes
    performAction();
  });
};
```

**Frequency Logic:**
- Tracks user actions internally
- Shows ad every N actions (configurable)
- Respects monetization toggle
- Automatically skips if ads disabled

---

### useRewardAd

**Purpose:** Manage reward ad state and earned rewards

**Returns:**
```typescript
{
  isOpen: boolean;                    // Whether ad is visible
  showAd: () => void;                 // Show the reward ad
  closeAd: () => void;                // Close the ad
  earnedReward: number | null;        // Amount earned (null if not earned)
  handleRewardEarned: (amount: number) => void;  // Handle reward earned
  resetReward: () => void;            // Reset reward state
}
```

**Example:**

```tsx
const { isOpen, showAd, closeAd, earnedReward, handleRewardEarned } = useRewardAd();

const handleRewardEarned = (amount: number) => {
  // Add to wallet
  updateWallet(amount);
  
  // Show notification
  toast.success(`+${amount} HoodCoins`);
};
```

---

### useAdAnalytics

**Purpose:** Access ad performance metrics and revenue data

**Returns:**
```typescript
{
  // Raw data
  events: AdEvent[];                  // All ad events
  revenue: number;                    // Estimated revenue

  // Metrics
  impressions: number;                // Total impressions
  clicks: number;                     // Total clicks
  closes: number;                     // Total closes
  rewardsEarned: number;              // Total rewards earned
  ctr: number;                        // Click-through rate (%)
  rewardConversion: number;           // Reward conversion rate (%)

  // Helper functions
  getEventCount: (type: AdEvent['type']) => number;
  getAdTypeCount: (adType: AdEvent['adType']) => number;
  getClickThroughRate: () => number;
  getRewardConversionRate: () => number;
}
```

**Example:**

```tsx
import { useAdAnalytics } from '@/lib/hooks';

export function AdDashboard() {
  const { impressions, clicks, revenue, ctr, rewardConversion } = useAdAnalytics();

  return (
    <div>
      <p>Impressions: {impressions}</p>
      <p>Clicks: {clicks}</p>
      <p>CTR: {ctr.toFixed(2)}%</p>
      <p>Revenue: ${revenue.toFixed(2)}</p>
      <p>Reward Conversion: {rewardConversion.toFixed(2)}%</p>
    </div>
  );
}
```

**Auto-Refresh:** Analytics refresh every 5 seconds automatically

---

## Analytics & Revenue Tracking

### Event Types

```typescript
type AdEventType = 'impression' | 'click' | 'close' | 'reward_earned';

interface AdEvent {
  type: AdEventType;
  adType: 'banner' | 'interstitial' | 'reward';
  unitId: string;
  timestamp: number;
}
```

### Revenue Calculation

Revenue is estimated based on industry-standard CPM (Cost Per Mille) rates:

```typescript
// Default rates
const REVENUE_RATES = {
  impression: 0.50,      // $0.50 per 1000 impressions
  click: 2.00,           // $2.00 per click
  reward_earned: 1.00,   // $1.00 per reward earned
};
```

**Example Calculation:**
- 1000 impressions = $0.50
- 10 clicks = $20.00
- 5 rewards earned = $5.00
- **Total: $25.50**

### Accessing Analytics

```typescript
import { getAdEvents, calculateAdRevenue } from '@/lib/ads';

// Get all events
const events = getAdEvents();

// Calculate total revenue
const revenue = calculateAdRevenue(events);

// Filter events by type
const impressions = events.filter(e => e.type === 'impression');
const clicks = events.filter(e => e.type === 'click');
```

### Storage

Analytics are stored in browser localStorage:
- **Key:** `ith_ad_events`
- **Format:** JSON array of AdEvent objects
- **Persistence:** Survives page refreshes
- **Clearing:** Use browser DevTools or `localStorage.removeItem('ith_ad_events')`

---

## Environment Variables

### Development (Test Mode)

No environment variables needed. System uses Google AdMob test IDs automatically.

### Production (Real Ads)

Create `.env.local` with your actual AdMob unit IDs:

```bash
# .env.local
NEXT_PUBLIC_ADMOB_BANNER_ID=ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx
NEXT_PUBLIC_ADMOB_INTERSTITIAL_ID=ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx
NEXT_PUBLIC_ADMOB_REWARD_ID=ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx
```

**How to get your AdMob IDs:**

1. Go to [Google AdMob Console](https://admob.google.com)
2. Sign in with your Google account
3. Create an app (if not already created)
4. Create ad units for each type (Banner, Interstitial, Reward)
5. Copy the unit IDs and add to `.env.local`

**Switching from Test to Production:**

```typescript
// In lib/ads.ts, change:
const config = getAdConfig();
config.testMode = false;  // Use production IDs from env vars
setAdConfig(config);
```

---

## Integration Examples

### Example 1: Marketplace with Interstitial Ads

```tsx
// pages/marketplace.tsx
import { InterstitialAd } from '@/components/ads';
import { useInterstitialAd } from '@/lib/hooks';

export function MarketplacePage() {
  const { isOpen, showAd, closeAd } = useInterstitialAd();
  const router = useRouter();

  const handleAuctionClick = (auctionId: string) => {
    // Show ad before navigating to auction details
    showAd(() => {
      router.push(`/auction/${auctionId}`);
    });
  };

  return (
    <>
      <InterstitialAd isOpen={isOpen} onClose={closeAd} />
      
      <div className="grid grid-cols-3 gap-4">
        {auctions.map(auction => (
          <AuctionCard
            key={auction.id}
            auction={auction}
            onClick={() => handleAuctionClick(auction.id)}
          />
        ))}
      </div>
    </>
  );
}
```

### Example 2: Wallet with Reward Ads

```tsx
// pages/wallet.tsx
import { RewardAd } from '@/components/ads';
import { useRewardAd } from '@/lib/hooks';

export function WalletPage() {
  const { isOpen, showAd, closeAd } = useRewardAd();
  const [balance, setBalance] = useState(0);

  const handleEarnCoins = () => {
    showAd();
  };

  const handleRewardEarned = (amount: number) => {
    // Add to wallet
    setBalance(prev => prev + amount);
    
    // Show notification
    toast.success(`Earned ${amount} HoodCoins!`);
  };

  return (
    <>
      <RewardAd 
        isOpen={isOpen} 
        onClose={closeAd}
        onRewardEarned={handleRewardEarned}
      />
      
      <div className="space-y-4">
        <div className="text-3xl font-bold">
          Balance: {balance} HoodCoins
        </div>
        <button onClick={handleEarnCoins}>
          Watch Ad & Earn 50 HoodCoins
        </button>
      </div>
    </>
  );
}
```

### Example 3: Admin Dashboard with Analytics

```tsx
// pages/admin/ads.tsx
import { useAdAnalytics } from '@/lib/hooks';
import { getAdConfig, setAdConfig } from '@/lib/ads';

export function AdDashboard() {
  const { impressions, clicks, revenue, ctr, rewardConversion } = useAdAnalytics();
  const [config, setConfig] = useState(getAdConfig());

  const handleToggleMonetization = () => {
    const newConfig = { ...config, enabled: !config.enabled };
    setAdConfig(newConfig);
    setConfig(newConfig);
  };

  return (
    <div className="space-y-6">
      {/* Monetization Toggle */}
      <div className="flex items-center gap-4">
        <label>Monetization Enabled</label>
        <input
          type="checkbox"
          checked={config.enabled}
          onChange={handleToggleMonetization}
        />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <p className="text-sm text-gray-500">Impressions</p>
          <p className="text-3xl font-bold">{impressions}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Clicks</p>
          <p className="text-3xl font-bold">{clicks}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">CTR</p>
          <p className="text-3xl font-bold">{ctr.toFixed(2)}%</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-3xl font-bold">${revenue.toFixed(2)}</p>
        </Card>
      </div>

      {/* Configuration */}
      <div className="space-y-2">
        <label>Reward Amount (HoodCoins)</label>
        <input
          type="number"
          value={config.rewardAmount}
          onChange={(e) => {
            const newConfig = { ...config, rewardAmount: parseInt(e.target.value) };
            setAdConfig(newConfig);
            setConfig(newConfig);
          }}
        />
      </div>
    </div>
  );
}
```

---

## Best Practices

### 1. Frequency Control

Don't show ads too frequently - it hurts user experience:

```typescript
// Good: Show every 3-5 actions
interstitialFrequency: 3

// Bad: Show every action
interstitialFrequency: 1
```

### 2. Placement Strategy

**Banner Ads:**
- Top of page (header)
- Bottom of page (footer)
- Between content sections

**Interstitial Ads:**
- Before viewing auction details
- After completing an action
- Between page transitions

**Reward Ads:**
- Wallet/earnings section
- After completing a task
- Optional engagement booster

### 3. User Experience

- Always provide a way to close ads
- Don't force users to watch ads
- Reward ads should be optional
- Respect user preferences

### 4. Analytics Monitoring

Regularly check metrics:

```typescript
const { impressions, clicks, ctr, revenue } = useAdAnalytics();

// Monitor CTR - should be 2-5% for good performance
if (ctr < 1) {
  // Consider adjusting ad placement or content
}

// Monitor revenue - ensure it's worth the user experience impact
if (revenue < expectedRevenue) {
  // Consider adjusting ad frequency or types
}
```

### 5. Testing

Always test in test mode first:

```typescript
// Development
testMode: true  // Uses Google AdMob test IDs

// Production
testMode: false  // Uses real AdMob IDs from env vars
```

---

## Troubleshooting

### Ads Not Showing

**Check:**
1. Is monetization enabled? `getAdConfig().enabled === true`
2. Is the specific ad type enabled? `getAdConfig().showBannerAds === true`
3. Are components properly imported?
4. Check browser console for errors

### Analytics Not Tracking

**Check:**
1. Open DevTools → Application → Local Storage
2. Look for `ith_ad_events` key
3. Verify events are being logged
4. Clear localStorage and test again: `localStorage.removeItem('ith_ad_events')`

### Revenue Calculation Issues

**Check:**
1. Verify event types are correct
2. Check revenue rates in `lib/ads.ts`
3. Use `calculateAdRevenue()` function directly
4. Review event timestamps

### Environment Variables Not Loading

**Check:**
1. Restart dev server after adding `.env.local`
2. Prefix with `NEXT_PUBLIC_` for client-side access
3. Verify file is in project root (not in subdirectory)
4. Check for typos in variable names

---

## Migration from Test to Production

### Step 1: Get AdMob Unit IDs

1. Go to [Google AdMob Console](https://admob.google.com)
2. Create app and ad units
3. Copy unit IDs

### Step 2: Update Environment Variables

```bash
# .env.local
NEXT_PUBLIC_ADMOB_BANNER_ID=your_banner_id
NEXT_PUBLIC_ADMOB_INTERSTITIAL_ID=your_interstitial_id
NEXT_PUBLIC_ADMOB_REWARD_ID=your_reward_id
```

### Step 3: Disable Test Mode

```typescript
// lib/ads.ts
const defaultConfig: AdConfig = {
  enabled: true,
  testMode: false,  // Change from true to false
  // ... rest of config
};
```

### Step 4: Test Thoroughly

1. Verify ads load with real IDs
2. Check analytics tracking
3. Monitor revenue
4. Test on different devices

### Step 5: Deploy

Deploy to production with confidence!

---

## Support & Resources

- **Google AdMob Documentation:** https://support.google.com/admob
- **AdMob Test IDs:** https://support.google.com/admob/answer/3052816
- **Ad Unit IDs:** https://support.google.com/admob/answer/7356431
- **Revenue Optimization:** https://support.google.com/admob/answer/9884467

---

## License

This ad system is part of the IN THE HOOD application and follows the same license terms.

---

**Last Updated:** February 2026
**Version:** 1.0.0
