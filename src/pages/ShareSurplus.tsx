import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Share2, 
  ShieldAlert, 
  Upload, 
  CheckCircle2, 
  Info, 
  Leaf, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { FoodListing, FoodCategory, QuantityUnit, SourceType } from '../types';
import { saveUserListing } from '../utils/storage';
import { useToast } from '../components/Toast';
import { calculatePortions } from '../utils/calculations';

// Form validation schema with Zod
const shareSurplusSchema = z.object({
  name: z.string().min(3, 'Food title must be at least 3 characters').max(80, 'Title too long'),
  category: z.enum(['prepared_meals', 'fruits_vegetables', 'bakery', 'packaged_food', 'ingredients']),
  description: z.string().min(15, 'Please provide at least 15 characters of descriptive detail').max(600),
  quantity: z.number({ invalid_type_error: 'Quantity must be a valid number' }).positive('Quantity must be greater than 0'),
  unit: z.enum(['portions', 'kg', 'grams', 'packets', 'boxes', 'items']),
  sourceType: z.enum([
    'College Canteen',
    'Restaurant',
    'Caterer',
    'Community Event',
    'Bakery',
    'Grocery Store',
    'Individual / Household'
  ]),
  donorName: z.string().min(2, 'Donor name or department required'),
  location: z.string().min(3, 'Location details required'),
  storageDetails: z.string().min(10, 'Specify storage conditions (e.g. heated, refrigerated, dry ambient)'),
  handlingDetails: z.string().min(10, 'Describe hygiene handling (e.g. clean tongs, gloves, untouched reserves)'),
  allergenInput: z.string().optional(),
  packagingInformation: z.string().min(5, 'Describe packaging containers'),
  preparationOrPackagingDate: z.string().min(1, 'Preparation date and time required'),
  availabilityNotes: z.string().min(5, 'Specify collection urgency window'),
  safetyAcknowledgment: z.boolean().refine(val => val === true, {
    message: 'You must confirm that this food has been handled under responsible hygienic conditions.',
  }),
});

type ShareSurplusFormValues = z.infer<typeof shareSurplusSchema>;

export const ShareSurplus: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ShareSurplusFormValues>({
    resolver: zodResolver(shareSurplusSchema),
    defaultValues: {
      category: 'prepared_meals',
      unit: 'portions',
      sourceType: 'College Canteen',
      safetyAcknowledgment: false,
      preparationOrPackagingDate: new Date().toISOString().slice(0, 16),
    },
  });

  const selectedCategory = watch('category');
  const enteredQuantity = watch('quantity');
  const selectedUnit = watch('unit');

  // Handle local image file preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showToast('Image size exceeds 2MB limit for client preview.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: ShareSurplusFormValues) => {
    setIsSubmitting(true);

    // Fallback category images if user didn't upload
    const categoryDefaultImages: Record<FoodCategory, string> = {
      prepared_meals: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
      fruits_vegetables: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
      bakery: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      packaged_food: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
      ingredients: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    };

    const allergens = data.allergenInput
      ? data.allergenInput.split(',').map((s) => s.trim()).filter(Boolean)
      : ['None declared'];

    const newListing: FoodListing = {
      id: `usr-list-${Date.now()}`,
      name: data.name,
      category: data.category,
      description: data.description,
      quantity: Number(data.quantity),
      unit: data.unit,
      sourceType: data.sourceType,
      donorName: data.donorName,
      location: data.location,
      createdAt: new Date().toISOString(),
      status: 'available',
      image: imagePreview || categoryDefaultImages[data.category],
      storageDetails: data.storageDetails,
      handlingDetails: data.handlingDetails,
      allergenInformation: allergens,
      packagingInformation: data.packagingInformation,
      preparationOrPackagingDate: new Date(data.preparationOrPackagingDate).toISOString(),
      availabilityNotes: data.availabilityNotes,
      isDemo: false,
      ownerType: 'user',
      estimatedPortions: calculatePortions(Number(data.quantity), data.unit),
    };

    const saved = saveUserListing(newListing);

    if (saved) {
      showToast('Surplus batch recorded successfully! Stored in local demo memory.', 'success');
      navigate(`/food-board/${newListing.id}`);
    } else {
      showToast('Failed to save listing locally. Storage may be full.', 'error');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 text-forest text-xs font-semibold">
          <Share2 className="w-3.5 h-3.5" />
          <span>Surplus Intake Simulation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Record Surplus Food
        </h1>
        <p className="text-charcoal/70 text-base leading-relaxed">
          Simulate cataloging a surplus batch from a campus canteen, caterer, or bakery. Your entry will be persisted locally and immediately visible on the Food Rescue Board and Impact Dashboard.
        </p>
      </div>

      {/* Responsibility Advisory Box */}
      <div className="bg-sage/20 border border-sage/50 p-5 rounded-2xl flex items-start gap-4 text-xs sm:text-sm text-forest leading-relaxed">
        <ShieldAlert className="w-6 h-6 text-forest flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-forest uppercase tracking-wider text-xs mb-0.5">
            Responsible Donation Standard
          </span>
          Only unserved surplus food prepared and maintained in hygienic environments should be recorded. Open self-service buffet leftovers and food held in the danger zone (&gt;2 hrs between 5°C and 60°C) must never be shared.
        </div>
      </div>

      {/* Form Container */}
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 sm:p-10 rounded-3xl border border-sand/50 shadow-sm space-y-8">
        
        {/* SECTION 1: CORE DETAILS */}
        <div className="space-y-5">
          <h2 className="text-lg font-display font-bold text-forest border-b border-sand/30 pb-2">
            1. Food Identification & Category
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Food Item Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Steamed Idli & Vegetable Sambar, Whole Wheat Loaves..."
                {...register('name')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.name && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Food Category *
              </label>
              <select
                {...register('category')}
                className="w-full px-3 py-3 rounded-xl border border-sand/60 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              >
                <option value="prepared_meals">Prepared Meals (Cooked dishes)</option>
                <option value="fruits_vegetables">Fruits & Vegetables (Fresh produce)</option>
                <option value="bakery">Bakery (Bread, buns, rolls)</option>
                <option value="packaged_food">Packaged Food (Sealed cartons)</option>
                <option value="ingredients">Raw Ingredients & Staples</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Donor Source Type *
              </label>
              <select
                {...register('sourceType')}
                className="w-full px-3 py-3 rounded-xl border border-sand/60 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              >
                <option value="College Canteen">College Canteen</option>
                <option value="Restaurant">Restaurant</option>
                <option value="Caterer">Event Caterer</option>
                <option value="Community Event">Community Event / Gathering</option>
                <option value="Bakery">Bakery / Bakehouse</option>
                <option value="Grocery Store">Grocery Store / Retail</option>
                <option value="Individual / Household">Individual / Household</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Description & Batch Context *
              </label>
              <textarea
                rows={3}
                placeholder="Describe how the surplus occurred (e.g. prepared for campus seminar dinner, unserved in warming trays)..."
                {...register('description')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.description && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.description.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 2: QUANTITY & TIMING */}
        <div className="space-y-5">
          <h2 className="text-lg font-display font-bold text-forest border-b border-sand/30 pb-2">
            2. Quantity, Volume & Time Log
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Quantity *
              </label>
              <input
                type="number"
                step="any"
                placeholder="e.g. 50"
                {...register('quantity', { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.quantity && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.quantity.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Unit of Measure *
              </label>
              <select
                {...register('unit')}
                className="w-full px-3 py-3 rounded-xl border border-sand/60 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              >
                <option value="portions">Portions / Servings</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="grams">Grams (g)</option>
                <option value="packets">Packets</option>
                <option value="boxes">Boxes</option>
                <option value="items">Items / Units</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Estimated Portions
              </label>
              <div className="px-4 py-3 rounded-xl bg-sand/30 border border-sand/50 text-sm font-semibold text-forest flex items-center justify-between">
                <span>Calculated:</span>
                <span>~{enteredQuantity ? calculatePortions(enteredQuantity, selectedUnit) : 0} portions</span>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Preparation or Packaging Timestamp *
              </label>
              <input
                type="datetime-local"
                {...register('preparationOrPackagingDate')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.preparationOrPackagingDate && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.preparationOrPackagingDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Redistribution Urgency Window *
              </label>
              <input
                type="text"
                placeholder="e.g. Within 2 hours, Today by 6 PM"
                {...register('availabilityNotes')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.availabilityNotes && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.availabilityNotes.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 3: SAFETY & STORAGE PROTOCOLS */}
        <div className="space-y-5">
          <h2 className="text-lg font-display font-bold text-forest border-b border-sand/30 pb-2">
            3. Safety, Storage & Allergen Disclosure
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Storage Method & Temperature *
              </label>
              <input
                type="text"
                placeholder="e.g. Kept hot in insulated urn above 65°C, or chilled at 4°C"
                {...register('storageDetails')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.storageDetails && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.storageDetails.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Hygiene & Handling Note *
              </label>
              <input
                type="text"
                placeholder="e.g. Unserved pan, handled with tongs and gloves"
                {...register('handlingDetails')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.handlingDetails && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.handlingDetails.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Packaging Specifications *
              </label>
              <input
                type="text"
                placeholder="e.g. Food-grade stainless containers, paper wrappers"
                {...register('packagingInformation')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.packagingInformation && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.packagingInformation.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Allergen Disclosure (Comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g. Milk, Wheat, Peanuts, Mustard (or leave blank if none)"
                {...register('allergenInput')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: LOCATION & IMAGE PREVIEW */}
        <div className="space-y-5">
          <h2 className="text-lg font-display font-bold text-forest border-b border-sand/30 pb-2">
            4. Donor Location & Visual Preview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Donor Name / Entity *
              </label>
              <input
                type="text"
                placeholder="e.g. SSN Canteen 1, OMR Banquet Services"
                {...register('donorName')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.donorName && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.donorName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1.5">
                Pickup Location Address *
              </label>
              <input
                type="text"
                placeholder="e.g. SSN College Main Dining Hall, Kalavakkam"
                {...register('location')}
                className="w-full px-4 py-3 rounded-xl border border-sand/60 bg-cream/20 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
              />
              {errors.location && (
                <p className="text-red-600 text-xs mt-1 font-medium">{errors.location.message}</p>
              )}
            </div>

            {/* Optional Image Upload */}
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold uppercase text-charcoal/70">
                Optional Food Batch Photo (Local Prototype Preview)
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border-2 border-dashed border-sand/60 rounded-2xl bg-cream/20">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-xs text-charcoal/70 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-forest file:text-white hover:file:bg-forest-light cursor-pointer"
                />
                <span className="text-[11px] text-charcoal/50">
                  (Temporary local browser preview only; curated stock fallback will be applied if skipped.)
                </span>
              </div>
              {imagePreview && (
                <div className="mt-3 w-36 h-28 rounded-xl overflow-hidden border border-sand/60 relative">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-[10px]"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Safety Acknowledgment */}
        <div className="p-5 rounded-2xl bg-forest/5 border border-forest/20 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register('safetyAcknowledgment')}
              className="mt-1 w-4 h-4 rounded-md text-forest focus:ring-forest border-sand/70"
            />
            <span className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              I acknowledge that this simulated batch represents surplus food handled strictly under responsible hygiene standards (untouched by consumers, temperature-controlled, accurately described).
            </span>
          </label>
          {errors.safetyAcknowledgment && (
            <p className="text-red-600 text-xs font-medium pl-7">
              {errors.safetyAcknowledgment.message}
            </p>
          )}
        </div>

        {/* Submit Action */}
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-sand/40">
          <button
            type="button"
            onClick={() => navigate('/food-board')}
            className="px-5 py-3 rounded-xl text-sm font-semibold text-charcoal/70 hover:bg-sand/30 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-7 py-3 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-sm shadow-md transition-all active:scale-98 disabled:opacity-50"
          >
            {isSubmitting ? 'Recording Batch...' : 'Publish Surplus Batch Entry'}
          </button>
        </div>

      </form>
    </div>
  );
};
