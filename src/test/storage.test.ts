import { describe, it, expect, beforeEach } from 'vitest';
import { 
  getUserListings, 
  saveUserListing, 
  deleteUserListing, 
  updateUserListingStatus, 
  getAllListings,
  resetDemoData,
  recordSimulatorDecision,
  getSimulatorHistory
} from '../utils/storage';
import { FoodListing } from '../types';

describe('Storage Utility & Fault Tolerance', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('retrieves seeded listings when user storage is empty', () => {
    const all = getAllListings();
    expect(all.length).toBeGreaterThanOrEqual(14);
  });

  it('persists a new user listing and merges with seeded listings', () => {
    const newListing: FoodListing = {
      id: 'test-usr-1',
      name: 'Test Dal & Rice',
      category: 'prepared_meals',
      description: 'Test surplus description with sufficient details.',
      quantity: 25,
      unit: 'portions',
      sourceType: 'College Canteen',
      donorName: 'Test Donor',
      location: 'SSN Block A',
      createdAt: new Date().toISOString(),
      status: 'available',
      image: 'test.jpg',
      storageDetails: 'Hot',
      handlingDetails: 'Gloves',
      allergenInformation: ['Lentils'],
      packagingInformation: 'Food grade boxes',
      preparationOrPackagingDate: new Date().toISOString(),
      availabilityNotes: 'Immediate',
      isDemo: false,
      ownerType: 'user',
      estimatedPortions: 25,
    };

    saveUserListing(newListing);
    const userListings = getUserListings();
    expect(userListings.length).toBe(1);
    expect(userListings[0].name).toBe('Test Dal & Rice');

    const combined = getAllListings();
    expect(combined[0].id).toBe('test-usr-1');
  });

  it('updates user listing status correctly', () => {
    const newListing: FoodListing = {
      id: 'test-usr-2',
      name: 'Test Bakery Rolls',
      category: 'bakery',
      description: 'Fresh rolls test description.',
      quantity: 30,
      unit: 'items',
      sourceType: 'Bakery',
      donorName: 'Test Bakery',
      location: 'Campus Store',
      createdAt: new Date().toISOString(),
      status: 'available',
      image: 'test.jpg',
      storageDetails: 'Ambient',
      handlingDetails: 'Tongs',
      allergenInformation: ['Gluten'],
      packagingInformation: 'Paper bags',
      preparationOrPackagingDate: new Date().toISOString(),
      availabilityNotes: 'Today',
      isDemo: false,
      ownerType: 'user',
    };

    saveUserListing(newListing);
    updateUserListingStatus('test-usr-2', 'closed');

    const updated = getUserListings().find(l => l.id === 'test-usr-2');
    expect(updated?.status).toBe('closed');
  });

  it('deletes a user listing successfully', () => {
    const newListing: FoodListing = {
      id: 'test-usr-3',
      name: 'To be deleted',
      category: 'packaged_food',
      description: 'Will be removed soon test.',
      quantity: 10,
      unit: 'packets',
      sourceType: 'Grocery Store',
      donorName: 'Store',
      location: 'Perungudi',
      createdAt: new Date().toISOString(),
      status: 'available',
      image: 'test.jpg',
      storageDetails: 'Dry',
      handlingDetails: 'Sealed',
      allergenInformation: [],
      packagingInformation: 'Boxes',
      preparationOrPackagingDate: new Date().toISOString(),
      availabilityNotes: 'Standard',
      isDemo: false,
      ownerType: 'user',
    };

    saveUserListing(newListing);
    expect(getUserListings().length).toBe(1);

    deleteUserListing('test-usr-3');
    expect(getUserListings().length).toBe(0);
  });

  it('handles corrupted localStorage JSON without crashing', () => {
    localStorage.setItem('mealbridge_user_listings_v1', '{ invalid json syntax ...');
    const listings = getUserListings();
    expect(listings).toEqual([]);
  });

  it('tracks simulator decisions properly', () => {
    recordSimulatorDecision('scen-01', true);
    recordSimulatorDecision('scen-02', false);

    const hist = getSimulatorHistory();
    expect(hist.totalDecisionsMade).toBe(2);
    expect(hist.responsibleDecisionCount).toBe(1);
    expect(hist.completedScenarioIds).toContain('scen-01');
    expect(hist.completedScenarioIds).toContain('scen-02');
  });

  it('resets demo data cleanly', () => {
    recordSimulatorDecision('scen-01', true);
    resetDemoData();
    const hist = getSimulatorHistory();
    expect(hist.totalDecisionsMade).toBe(0);
  });
});
