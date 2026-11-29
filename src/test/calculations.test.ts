import { describe, it, expect } from 'vitest';
import { calculatePortions, computeMetrics } from '../utils/calculations';
import { FoodListing } from '../types';

describe('Calculations Utility', () => {
  it('calculates portions correctly across different units', () => {
    expect(calculatePortions(50, 'portions')).toBe(50);
    expect(calculatePortions(10, 'kg')).toBe(30); // 3 portions/kg
    expect(calculatePortions(900, 'grams')).toBe(3); // 300g per portion
    expect(calculatePortions(20, 'packets')).toBe(20);
    expect(calculatePortions(5, 'boxes')).toBe(40); // 8 portions/box
    expect(calculatePortions(15, 'items')).toBe(15);
  });

  it('handles negative or zero quantities gracefully', () => {
    expect(calculatePortions(0, 'portions')).toBe(0);
    expect(calculatePortions(-5, 'kg')).toBe(0);
  });

  it('computes dashboard metrics accurately', () => {
    const mockListings: FoodListing[] = [
      {
        id: '1',
        name: 'Batch A',
        category: 'prepared_meals',
        description: 'Mock',
        quantity: 40,
        unit: 'portions',
        sourceType: 'College Canteen',
        donorName: 'Canteen',
        location: 'Campus',
        createdAt: new Date().toISOString(),
        status: 'available',
        image: '',
        storageDetails: 'Hot',
        handlingDetails: 'Gloves',
        allergenInformation: [],
        packagingInformation: 'Vessels',
        preparationOrPackagingDate: new Date().toISOString(),
        availabilityNotes: 'Urgent',
        isDemo: true,
        ownerType: 'demo',
        estimatedPortions: 40,
      },
      {
        id: '2',
        name: 'Batch B',
        category: 'fruits_vegetables',
        description: 'Mock',
        quantity: 10,
        unit: 'kg',
        sourceType: 'Restaurant',
        donorName: 'Kitchen',
        location: 'City',
        createdAt: new Date().toISOString(),
        status: 'closed',
        image: '',
        storageDetails: 'Ambient',
        handlingDetails: 'Sorted',
        allergenInformation: [],
        packagingInformation: 'Crates',
        preparationOrPackagingDate: new Date().toISOString(),
        availabilityNotes: 'Collected',
        isDemo: true,
        ownerType: 'demo',
        estimatedPortions: 30,
      },
    ];

    const metrics = computeMetrics(mockListings, 5, 2, 1);
    expect(metrics.totalListings).toBe(2);
    expect(metrics.availableListings).toBe(1);
    expect(metrics.closedListings).toBe(1);
    expect(metrics.pendingListings).toBe(0);
    expect(metrics.totalEstimatedPortions).toBe(70);
    expect(metrics.partnerCount).toBe(5);
    expect(metrics.completedJourneys).toBe(2);
    expect(metrics.activeJourneys).toBe(1);
  });
});
