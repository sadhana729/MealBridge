import { FoodListing } from '../types';

export interface DashboardMetrics {
  totalListings: number;
  availableListings: number;
  pendingListings: number;
  closedListings: number;
  totalEstimatedPortions: number;
  totalKgEquiv: number;
  partnerCount: number;
  completedJourneys: number;
  activeJourneys: number;
}

/**
 * Standard, transparent portion estimation logic:
 * - 'portions': exact quantity
 * - 'kg': approx 3 portions per kg of prepared/produce dish
 * - 'items': 1 bread/baked item = 1 portion
 * - 'packets': 1 packet (snack/milk) = 1 portion
 * - 'boxes': 1 box = approx 10 portions
 * - 'grams': 300g per portion
 */
export function calculatePortions(quantity: number, unit: FoodListing['unit']): number {
  if (quantity <= 0) return 0;
  switch (unit) {
    case 'portions':
      return Math.round(quantity);
    case 'kg':
      return Math.round(quantity * 3);
    case 'grams':
      return Math.round(quantity / 300);
    case 'items':
      return Math.round(quantity);
    case 'packets':
      return Math.round(quantity);
    case 'boxes':
      return Math.round(quantity * 8);
    default:
      return Math.round(quantity);
  }
}

export function computeMetrics(listings: FoodListing[], partnerCount: number, journeysCompleted: number, journeysActive: number): DashboardMetrics {
  let available = 0;
  let pending = 0;
  let closed = 0;
  let totalPortions = 0;
  let totalKg = 0;

  for (const item of listings) {
    if (item.status === 'available') available++;
    else if (item.status === 'pending') pending++;
    else if (item.status === 'closed') closed++;

    const portions = item.estimatedPortions ?? calculatePortions(item.quantity, item.unit);
    totalPortions += portions;

    if (item.unit === 'kg') {
      totalKg += item.quantity;
    } else if (item.unit === 'grams') {
      totalKg += item.quantity / 1000;
    } else {
      // Estimated 0.35kg per cooked/prepared portion
      totalKg += portions * 0.35;
    }
  }

  return {
    totalListings: listings.length,
    availableListings: available,
    pendingListings: pending,
    closedListings: closed,
    totalEstimatedPortions: totalPortions,
    totalKgEquiv: Math.round(totalKg),
    partnerCount,
    completedJourneys: journeysCompleted,
    activeJourneys: journeysActive,
  };
}

export const CATEGORY_LABELS: Record<string, string> = {
  prepared_meals: 'Prepared Meals',
  fruits_vegetables: 'Fruits & Vegetables',
  bakery: 'Bakery',
  packaged_food: 'Packaged Food',
  ingredients: 'Raw Ingredients',
};

export const UNIT_LABELS: Record<string, string> = {
  portions: 'Portions',
  kg: 'Kilograms (kg)',
  grams: 'Grams (g)',
  packets: 'Packets',
  boxes: 'Boxes',
  items: 'Items / Units',
};
