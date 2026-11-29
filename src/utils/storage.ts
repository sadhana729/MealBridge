import { FoodListing, TrackingRecord, PartnerRequest } from '../types';
import { SAMPLE_FOOD_LISTINGS, SAMPLE_TRACKING_RECORDS } from '../data/sampleData';

const USER_LISTINGS_KEY = 'mealbridge_user_listings_v1';
const TRACKING_RECORDS_KEY = 'mealbridge_tracking_records_v1';
const PARTNER_REQUESTS_KEY = 'mealbridge_partner_requests_v1';
const CHECKLIST_STATE_KEY = 'mealbridge_safety_checklist_v1';
const SIMULATOR_STATE_KEY = 'mealbridge_simulator_progress_v1';

// Safe parse JSON helper
function safeGetItem<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (err) {
    console.warn(`[MealBridge Storage] Corrupted or invalid JSON for key ${key}. Using default fallback.`, err);
    return defaultValue;
  }
}

function safeSetItem<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`[MealBridge Storage] Failed to write key ${key} to localStorage. Quota exceeded or disabled.`, err);
    return false;
  }
}

// User Listings Management
export function getUserListings(): FoodListing[] {
  return safeGetItem<FoodListing[]>(USER_LISTINGS_KEY, []);
}

export function getAllListings(): FoodListing[] {
  const userListings = getUserListings();
  return [...userListings, ...SAMPLE_FOOD_LISTINGS];
}

export function getListingById(id: string): FoodListing | undefined {
  return getAllListings().find(l => l.id === id);
}

export function saveUserListing(listing: FoodListing): boolean {
  const current = getUserListings();
  const existingIndex = current.findIndex(l => l.id === listing.id);
  let updated: FoodListing[];
  if (existingIndex >= 0) {
    updated = [...current];
    updated[existingIndex] = listing;
  } else {
    updated = [listing, ...current];
  }
  return safeSetItem(USER_LISTINGS_KEY, updated);
}

export function deleteUserListing(id: string): boolean {
  const current = getUserListings();
  const filtered = current.filter(l => l.id !== id);
  return safeSetItem(USER_LISTINGS_KEY, filtered);
}

export function updateUserListingStatus(id: string, status: FoodListing['status']): boolean {
  const current = getUserListings();
  const target = current.find(l => l.id === id);
  if (target) {
    target.status = status;
    return safeSetItem(USER_LISTINGS_KEY, current);
  }
  return false;
}

// Tracking Records Management
export function getTrackingRecords(): TrackingRecord[] {
  const custom = safeGetItem<TrackingRecord[]>(TRACKING_RECORDS_KEY, []);
  return [...custom, ...SAMPLE_TRACKING_RECORDS];
}

export function getTrackingRecordById(id: string): TrackingRecord | undefined {
  return getTrackingRecords().find(r => r.id === id);
}

export function saveTrackingRecord(record: TrackingRecord): boolean {
  const custom = safeGetItem<TrackingRecord[]>(TRACKING_RECORDS_KEY, []);
  const existingIdx = custom.findIndex(r => r.id === record.id);
  let updated: TrackingRecord[];
  if (existingIdx >= 0) {
    updated = [...custom];
    updated[existingIdx] = record;
  } else {
    updated = [record, ...custom];
  }
  return safeSetItem(TRACKING_RECORDS_KEY, updated);
}

export function updateTrackingStage(id: string, stageId: number): boolean {
  const allRecords = getTrackingRecords();
  const target = allRecords.find(r => r.id === id);
  if (!target) return false;

  const updatedStages = target.stages.map(st => {
    if (st.id < stageId) {
      return { ...st, completed: true, active: false };
    } else if (st.id === stageId) {
      return { ...st, completed: false, active: true };
    } else {
      return { ...st, completed: false, active: false };
    }
  });

  const updatedRecord: TrackingRecord = {
    ...target,
    currentStage: stageId as any,
    stages: updatedStages,
    status: stageId === 5 ? 'completed' : 'in_progress',
    updatedAt: new Date().toISOString(),
  };

  return saveTrackingRecord(updatedRecord);
}

// Partner Simulated Requests
export function getPartnerRequests(): PartnerRequest[] {
  return safeGetItem<PartnerRequest[]>(PARTNER_REQUESTS_KEY, []);
}

export function savePartnerRequest(request: PartnerRequest): boolean {
  const current = getPartnerRequests();
  return safeSetItem(PARTNER_REQUESTS_KEY, [request, ...current]);
}

// Checklist State
export function getChecklistAnswers(): Record<string, boolean> {
  return safeGetItem<Record<string, boolean>>(CHECKLIST_STATE_KEY, {});
}

export function saveChecklistAnswers(answers: Record<string, boolean>): boolean {
  return safeSetItem(CHECKLIST_STATE_KEY, answers);
}

// Simulator Progress
export interface SimulatorHistory {
  completedScenarioIds: string[];
  responsibleDecisionCount: number;
  totalDecisionsMade: number;
}

export function getSimulatorHistory(): SimulatorHistory {
  return safeGetItem<SimulatorHistory>(SIMULATOR_STATE_KEY, {
    completedScenarioIds: [],
    responsibleDecisionCount: 0,
    totalDecisionsMade: 0,
  });
}

export function recordSimulatorDecision(scenarioId: string, isResponsible: boolean): boolean {
  const history = getSimulatorHistory();
  const alreadyCompleted = history.completedScenarioIds.includes(scenarioId);
  const updatedCompleted = alreadyCompleted ? history.completedScenarioIds : [...history.completedScenarioIds, scenarioId];

  const updated: SimulatorHistory = {
    completedScenarioIds: updatedCompleted,
    responsibleDecisionCount: history.responsibleDecisionCount + (isResponsible ? 1 : 0),
    totalDecisionsMade: history.totalDecisionsMade + 1,
  };
  return safeSetItem(SIMULATOR_STATE_KEY, updated);
}

export function resetDemoData(): void {
  try {
    localStorage.removeItem(USER_LISTINGS_KEY);
    localStorage.removeItem(TRACKING_RECORDS_KEY);
    localStorage.removeItem(PARTNER_REQUESTS_KEY);
    localStorage.removeItem(CHECKLIST_STATE_KEY);
    localStorage.removeItem(SIMULATOR_STATE_KEY);
  } catch (err) {
    console.error('Failed to clear storage:', err);
  }
}
