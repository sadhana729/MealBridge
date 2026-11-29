export type FoodCategory = 
  | 'prepared_meals'
  | 'fruits_vegetables'
  | 'bakery'
  | 'packaged_food'
  | 'ingredients';

export type QuantityUnit = 
  | 'portions'
  | 'kg'
  | 'grams'
  | 'packets'
  | 'boxes'
  | 'items';

export type ListingStatus = 
  | 'available'
  | 'pending'
  | 'closed';

export type SourceType = 
  | 'College Canteen'
  | 'Restaurant'
  | 'Caterer'
  | 'Community Event'
  | 'Bakery'
  | 'Grocery Store'
  | 'Individual / Household';

export interface FoodListing {
  id: string;
  name: string;
  category: FoodCategory;
  description: string;
  quantity: number;
  unit: QuantityUnit;
  sourceType: SourceType;
  donorName: string;
  location: string;
  createdAt: string; // ISO string
  status: ListingStatus;
  image: string;
  storageDetails: string;
  handlingDetails: string;
  allergenInformation: string[];
  packagingInformation: string;
  preparationOrPackagingDate: string;
  availabilityNotes: string;
  isDemo: boolean;
  ownerType: 'demo' | 'user';
  estimatedPortions?: number;
}

export type OrgCategory = 
  | 'community_kitchen'
  | 'food_bank'
  | 'charitable_org'
  | 'community_centre'
  | 'food_support_initiative';

export interface CommunityPartner {
  id: string;
  name: string;
  category: OrgCategory;
  shortDescription: string;
  fullDescription: string;
  image: string;
  illustrativeArea: string;
  focus: string;
  capacityDescription: string;
  illustrativeContact: {
    email: string;
    phone: string;
    operatingHours: string;
  };
  acceptedCategories: FoodCategory[];
  verifiedDemoBadge: boolean;
  isDemo: true;
}

export type TrackerStageId = 1 | 2 | 3 | 4 | 5;

export interface TrackerStage {
  id: TrackerStageId;
  title: string;
  description: string;
  timestamp?: string;
  completed: boolean;
  active: boolean;
  notes?: string;
}

export interface TrackingRecord {
  id: string;
  listingId: string;
  itemName: string;
  quantity: number;
  unit: QuantityUnit;
  source: string;
  destinationPartner: string;
  currentStage: TrackerStageId;
  stages: TrackerStage[];
  createdAt: string;
  updatedAt: string;
  status: 'in_progress' | 'completed' | 'cancelled';
  isDemo: boolean;
}

export interface ScenarioOption {
  id: string;
  text: string;
  isResponsible: boolean;
  consequence: string;
  feedbackTitle: string;
  explanation: string;
  officialReferenceNote?: string;
  nextStepPrompt?: string;
}

export interface SimulatorScenario {
  id: string;
  title: string;
  theme: string;
  difficulty: 'Foundational' | 'Moderate' | 'Critical Safety';
  context: string;
  situation: string;
  options: ScenarioOption[];
  learningTakeaway: string;
  guidelineReference: string;
}

export interface PartnerRequest {
  id: string;
  partnerId: string;
  partnerName: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  interestCategory: 'donation' | 'volunteer' | 'inquiry';
  message: string;
  submittedAt: string;
}
