import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Tag, 
  Info, 
  Share2, 
  CheckCircle2, 
  Edit3, 
  Trash2,
  Lock,
  Layers,
  Sparkles
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { getListingById, deleteUserListing, updateUserListingStatus, getAllListings, saveUserListing } from '../utils/storage';
import { CATEGORY_LABELS } from '../utils/calculations';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Modal } from '../components/Modal';
import { useToast } from '../components/Toast';

export const FoodListingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [statusConfirmOpen, setStatusConfirmOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editQuantity, setEditQuantity] = useState<number>(0);
  const [editStorage, setEditStorage] = useState('');
  const [editHandling, setEditHandling] = useState('');
  const [editAvailability, setEditAvailability] = useState('');

  if (!id) {
    return <NotFoundListing />;
  }

  const listing = getListingById(id);

  if (!listing) {
    return <NotFoundListing />;
  }

  const isUserOwner = listing.ownerType === 'user';
  const allListings = getAllListings();
  const relatedListings = allListings
    .filter((l) => l.id !== listing.id && l.category === listing.category)
    .slice(0, 3);

  const handleDelete = () => {
    deleteUserListing(listing.id);
    showToast('Listing removed successfully.', 'info');
    navigate('/food-board');
  };

  const handleToggleStatus = () => {
    const nextStatus = listing.status === 'available' ? 'closed' : 'available';
    updateUserListingStatus(listing.id, nextStatus);
    showToast(`Listing status updated to ${nextStatus}.`, 'success');
    setStatusConfirmOpen(false);
  };

  const handleOpenEdit = () => {
    setEditName(listing.name);
    setEditDescription(listing.description);
    setEditQuantity(listing.quantity);
    setEditStorage(listing.storageDetails || '');
    setEditHandling(listing.handlingDetails || '');
    setEditAvailability(listing.availabilityNotes || '');
    setEditModalOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || editQuantity <= 0) {
      showToast('Please provide a valid title and quantity.', 'error');
      return;
    }

    const updatedListing = {
      ...listing,
      name: editName.trim(),
      description: editDescription.trim(),
      quantity: editQuantity,
      storageDetails: editStorage.trim(),
      handlingDetails: editHandling.trim(),
      availabilityNotes: editAvailability.trim(),
    };

    saveUserListing(updatedListing);
    showToast('Listing updated successfully!', 'success');
    setEditModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/food-board"
          className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-forest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Food Rescue Board</span>
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image & Donor Snapshot */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl overflow-hidden border border-sand/50 shadow-md aspect-[16/10] bg-sand/20 relative">
            <SafeImage
              src={listing.image}
              alt={listing.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span
                className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-md ${
                  listing.status === 'available'
                    ? 'bg-forest text-white'
                    : listing.status === 'pending'
                    ? 'bg-amber-600 text-white'
                    : 'bg-charcoal/80 text-white'
                }`}
              >
                {listing.status}
              </span>
              {isUserOwner && (
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-terracotta text-white shadow-md">
                  Your Creation
                </span>
              )}
            </div>
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/95 text-forest shadow-md">
                {CATEGORY_LABELS[listing.category] || listing.category}
              </span>
            </div>
          </div>

          {/* Description Block */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-4">
            <h2 className="text-xl font-display font-bold text-forest">
              Batch Description & Overview
            </h2>
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>

            <div className="pt-4 border-t border-sand/30 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-charcoal/50 block font-medium">Logged Date</span>
                <span className="font-semibold text-charcoal">
                  {new Date(listing.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="text-charcoal/50 block font-medium">Prep/Pack Time</span>
                <span className="font-semibold text-charcoal">
                  {new Date(listing.preparationOrPackagingDate).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                </span>
              </div>
              <div>
                <span className="text-charcoal/50 block font-medium">Est. Portions</span>
                <span className="font-semibold text-forest">
                  ~{listing.estimatedPortions || listing.quantity} portions
                </span>
              </div>
            </div>
          </div>

          {/* Storage & Handling Protocols */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-5">
            <h3 className="text-lg font-display font-bold text-forest flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-forest" />
              <span>Handling, Storage & Integrity Notes</span>
            </h3>

            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-cream/60 border border-sand/40">
                <span className="font-bold text-forest block text-xs uppercase tracking-wider mb-1">
                  Storage Conditions Maintained
                </span>
                <p className="text-charcoal/80 text-xs sm:text-sm">
                  {listing.storageDetails || 'Maintained under standard ambient food safety conditions.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cream/60 border border-sand/40">
                <span className="font-bold text-forest block text-xs uppercase tracking-wider mb-1">
                  Preparation & Handling Protocol
                </span>
                <p className="text-charcoal/80 text-xs sm:text-sm">
                  {listing.handlingDetails || 'Handled with clean equipment by authorized donor staff.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-cream/60 border border-sand/40">
                <span className="font-bold text-forest block text-xs uppercase tracking-wider mb-1">
                  Packaging Specifications
                </span>
                <p className="text-charcoal/80 text-xs sm:text-sm">
                  {listing.packagingInformation || 'Food-safe container or original intact packaging.'}
                </p>
              </div>
            </div>
          </div>

          {/* Allergen Disclosure Card */}
          <div className="bg-sand/20 p-6 rounded-2xl border border-sand/50 space-y-3">
            <h3 className="font-display font-bold text-sm text-forest flex items-center gap-2 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-terracotta" />
              <span>Declared Ingredients & Allergens</span>
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {listing.allergenInformation && listing.allergenInformation.length > 0 ? (
                listing.allergenInformation.map((allergen, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white border border-sand/60 rounded-lg text-xs font-semibold text-charcoal/80 shadow-2xs"
                  >
                    {allergen}
                  </span>
                ))
              ) : (
                <span className="text-xs text-charcoal/60 italic">
                  No specific allergens declared by donor.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Key Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-7 rounded-3xl border border-sand/50 shadow-sm space-y-6 sticky top-24">
            <div>
              <span className="text-xs font-bold text-terracotta uppercase tracking-widest">
                Surplus Batch Record
              </span>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-forest mt-1">
                {listing.name}
              </h1>
              <div className="text-3xl font-black font-display text-forest pt-3">
                {listing.quantity}{' '}
                <span className="text-base font-normal text-charcoal/60">
                  {listing.unit}
                </span>
              </div>
            </div>

            {/* Donor & Location Card */}
            <div className="p-4 rounded-2xl bg-cream/50 border border-sand/40 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-charcoal">
                <span className="font-bold text-forest">Donor Source:</span>
                <span>{listing.donorName} ({listing.sourceType})</span>
              </div>
              <div className="flex items-start gap-2 text-charcoal">
                <MapPin className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span>{listing.location}</span>
              </div>
              <div className="flex items-start gap-2 text-charcoal">
                <Clock className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                <span>{listing.availabilityNotes}</span>
              </div>
            </div>

            {/* Prototype Disclaimer */}
            <div className="p-4 rounded-xl bg-forest/5 border border-forest/15 text-xs text-forest space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-forest" />
                <span>Prototype Demonstration</span>
              </div>
              <p className="text-charcoal/70 leading-relaxed text-[11px]">
                This is a simulated entry for the SSN YRC event. No actual food pickup or logistical transfer is initiated from this button.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <Link
                to="/tracker"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold text-sm shadow-md transition-all active:scale-98"
              >
                <Layers className="w-4 h-4 text-sage" />
                <span>Inspect in Bridge Tracker</span>
              </Link>

              <Link
                to="/partners"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-cream text-forest font-semibold text-sm border border-forest/20 shadow-2xs transition-all"
              >
                <span>Find Matched Partner</span>
              </Link>

              {/* Owner actions if user-created */}
              {isUserOwner && (
                <div className="pt-4 border-t border-sand/40 space-y-2">
                  <div className="text-xs font-bold uppercase text-charcoal/60 mb-2">
                    Manage Your Listing
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={handleOpenEdit}
                      className="py-2.5 px-2 rounded-xl border border-sand/70 text-xs font-semibold text-charcoal/80 hover:bg-cream flex items-center justify-center gap-1 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-forest" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setStatusConfirmOpen(true)}
                      className="py-2.5 px-2 rounded-xl border border-sand/70 text-xs font-semibold text-charcoal/80 hover:bg-cream flex items-center justify-center gap-1 transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5 text-forest" />
                      <span>{listing.status === 'available' ? 'Close' : 'Reopen'}</span>
                    </button>
                    <button
                      onClick={() => setDeleteConfirmOpen(true)}
                      className="py-2.5 px-2 rounded-xl border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center justify-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Related Listings */}
      {relatedListings.length > 0 && (
        <div className="pt-12 border-t border-sand/40 space-y-6">
          <h3 className="font-display font-bold text-2xl text-forest">
            Similar Surplus Batches in {CATEGORY_LABELS[listing.category]}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedListings.map((rel) => (
              <Link
                key={rel.id}
                to={`/food-board/${rel.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs hover:shadow-md transition-all flex flex-col group"
              >
                <div className="aspect-[16/10] bg-sand/20 overflow-hidden">
                  <SafeImage
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <h4 className="font-bold text-forest text-sm group-hover:text-terracotta transition-colors line-clamp-1">
                    {rel.name}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-charcoal/60">
                    <span>{rel.quantity} {rel.unit}</span>
                    <span className="font-medium text-forest">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Edit Listing Modal */}
      {isUserOwner && (
        <Modal
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          title="Edit Surplus Batch Entry"
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleSaveEdit} className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                Food Title *
              </label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                  Quantity ({listing.unit}) *
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  value={editQuantity}
                  onChange={(e) => setEditQuantity(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                  Urgency / Window
                </label>
                <input
                  type="text"
                  value={editAvailability}
                  onChange={(e) => setEditAvailability(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                Storage Method & Temp Notes
              </label>
              <input
                type="text"
                value={editStorage}
                onChange={(e) => setEditStorage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
                Handling / Packaging Notes
              </label>
              <input
                type="text"
                value={editHandling}
                onChange={(e) => setEditHandling(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-sand/30">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-charcoal/70 hover:bg-sand/30"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-forest text-white font-bold text-xs sm:text-sm hover:bg-forest-light"
              >
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title="Delete Surplus Listing"
        message="Are you sure you want to delete this listing from local storage? This action cannot be undone."
        confirmLabel="Yes, Delete Listing"
        isDestructive={true}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmOpen(false)}
      />

      {/* Confirm Status Dialog */}
      <ConfirmDialog
        isOpen={statusConfirmOpen}
        title={listing.status === 'available' ? 'Mark Listing as Closed' : 'Reopen Listing'}
        message={
          listing.status === 'available'
            ? 'Marking this surplus entry as closed simulates that the food has completed its redistribution journey or is no longer available.'
            : 'Reopening this entry will make it visible as available again on the Food Rescue Board.'
        }
        confirmLabel="Confirm Status Change"
        onConfirm={handleToggleStatus}
        onCancel={() => setStatusConfirmOpen(false)}
      />
    </div>
  );
};

const NotFoundListing: React.FC = () => (
  <div className="max-w-md mx-auto py-24 text-center space-y-5">
    <div className="w-16 h-16 rounded-full bg-sand/40 text-forest mx-auto flex items-center justify-center">
      <AlertTriangle className="w-8 h-8 text-terracotta" />
    </div>
    <h2 className="text-2xl font-display font-bold text-forest">
      Listing Not Found
    </h2>
    <p className="text-charcoal/70 text-sm">
      The food rescue listing you requested does not exist or may have been deleted.
    </p>
    <Link
      to="/food-board"
      className="inline-block px-6 py-2.5 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light"
    >
      Return to Food Board
    </Link>
  </div>
);
