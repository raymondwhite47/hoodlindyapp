/**
 * Platform Fee Configuration
 * 
 * Tiered fee structure:
 * - $0-50: 5% fee
 * - $50-200: 4% fee
 * - $200+: 3% fee
 * 
 * This encourages higher-value auctions while maintaining fair fees for smaller items
 */

export interface FeeTier {
  min: number;
  max: number;
  percentage: number;
}

export const FEE_CONFIG = {
  type: 'tiered' as const,
  tiers: [
    { min: 0, max: 50, percentage: 5 },
    { min: 50, max: 200, percentage: 4 },
    { min: 200, max: Infinity, percentage: 3 },
  ] as FeeTier[],
};

/**
 * Calculate platform fee based on tiered structure
 * 
 * @param bidAmount - The winning bid amount
 * @returns Object containing fee amount and percentage applied
 * 
 * Example:
 * - $30 bid → 5% fee = $1.50 fee, seller gets $28.50
 * - $100 bid → 4% fee = $4.00 fee, seller gets $96.00
 * - $500 bid → 3% fee = $15.00 fee, seller gets $485.00
 */
export function calculatePlatformFee(bidAmount: number): {
  fee: number;
  percentage: number;
  sellerNetAmount: number;
} {
  // Find the applicable tier based on bid amount
  const tier = FEE_CONFIG.tiers.find(
    (t) => bidAmount >= t.min && bidAmount < t.max
  );

  if (!tier) {
    throw new Error(`No fee tier found for bid amount: ${bidAmount}`);
  }

  // Calculate fee amount
  const feeAmount = Number((bidAmount * (tier.percentage / 100)).toFixed(2));

  // Calculate seller net amount (what seller receives after fee)
  const sellerNetAmount = Number((bidAmount - feeAmount).toFixed(2));

  return {
    fee: feeAmount,
    percentage: tier.percentage,
    sellerNetAmount,
  };
}

/**
 * Get fee tier information for display to users
 * Shows what fee percentage applies to a given bid amount
 */
export function getFeeTierInfo(bidAmount: number): FeeTier | null {
  return FEE_CONFIG.tiers.find(
    (t) => bidAmount >= t.min && bidAmount < t.max
  ) || null;
}

/**
 * Format fee information for display
 * 
 * @param bidAmount - The winning bid amount
 * @returns Formatted string for UI display
 * 
 * Example output: "Platform fee: $1.50 (5%)"
 */
export function formatFeeDisplay(bidAmount: number): string {
  const { fee, percentage } = calculatePlatformFee(bidAmount);
  return `Platform fee: $${fee.toFixed(2)} (${percentage}%)`;
}

/**
 * Format seller net amount for display
 * 
 * @param bidAmount - The winning bid amount
 * @returns Formatted string for UI display
 * 
 * Example output: "You'll receive: $28.50 after fees"
 */
export function formatSellerNetDisplay(bidAmount: number): string {
  const { sellerNetAmount } = calculatePlatformFee(bidAmount);
  return `You'll receive: $${sellerNetAmount.toFixed(2)} after fees`;
}
