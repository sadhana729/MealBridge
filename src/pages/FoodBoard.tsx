import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MapPin, 
  ArrowUpDown, 
  RotateCcw, 
  Clock, 
  Sparkles,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  Info
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { getAllListings } from '../utils/storage';
import { FoodCategory, ListingStatus, SourceType } from '../types';
import { CATEGORY_LABELS, UNIT_LABELS } from '../utils/calculations';

export const FoodBoard: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const allListings = getAllListings();

  const initialCategory = searchParams.get('category') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name'>('newest');

  // Filter and Sort Logic
  const filteredListings = useMemo(() => {
    return allListings
      .filter((item) => {
        // Search filter
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.sourceType.toLowerCase().includes(query) ||
          item.donorName.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query);

        // Category filter
        const matchesCategory =
          selectedCategory === 'all' || item.category === selectedCategory;

        // Status filter
        const matchesStatus =
          selectedStatus === 'all' || item.status === selectedStatus;

        // Source filter
        const matchesSource =
          selectedSource === 'all' || item.sourceType === selectedSource;

        return matchesSearch && matchesCategory && matchesStatus && matchesSource;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        } else if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [allListings, searchTerm, selectedCategory, selectedStatus, selectedSource, sortBy]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedStatus('all');
    setSelectedSource('all');
    setSortBy('newest');
    setSearchParams({});
  };

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'prepared_meals', label: 'Prepared Meals' },
    { id: 'fruits_vegetables', label: 'Fruits & Veg' },
    { id: 'bakery', label: 'Bakery' },
    { id: 'packaged_food', label: 'Packaged Food' },
    { id: 'ingredients', label: 'Raw Ingredients' },
  ];

  const sourceTypes: SourceType[] = [
    'College Canteen',
    'Restaurant',
    'Caterer',
    'Community Event',
    'Bakery',
    'Grocery Store',
    'Individual / Household'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/25 text-forest text-xs font-semibold">
          <span>Surplus Food Discovery</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Food Rescue Board
        </h1>
        <p className="text-charcoal/70 text-base max-w-2xl leading-relaxed">
          Browse surplus food batches recorded by college canteens, caterers, bakeries, and community donors. All entries are simulated prototype records.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by food title, description, canteen, caterer, or location..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-sand/60 bg-cream/30 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-forest text-sm placeholder:text-charcoal/40"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-charcoal/50 hover:text-charcoal"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/60 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSearchParams(e.target.value === 'all' ? {} : { category: e.target.value });
              }}
              className="w-full px-3 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:ring-2 focus:ring-forest focus:outline-hidden"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/60 mb-1">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:ring-2 focus:ring-forest focus:outline-hidden"
            >
              <option value="all">All Statuses</option>
              <option value="available">Available</option>
              <option value="pending">Pending Handover</option>
              <option value="closed">Closed / Distributed</option>
            </select>
          </div>

          {/* Source Type Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/60 mb-1">
              Donor Source
            </label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:ring-2 focus:ring-forest focus:outline-hidden"
            >
              <option value="all">All Sources</option>
              {sourceTypes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/60 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:ring-2 focus:ring-forest focus:outline-hidden"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Active Filters Summary & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-sand/30 text-xs text-charcoal/60">
          <div>
            Showing <strong className="text-forest">{filteredListings.length}</strong> of{' '}
            {allListings.length} listings
          </div>
          {(searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all' || selectedSource !== 'all' || sortBy !== 'newest') && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1.5 text-forest font-semibold hover:text-terracotta transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset all filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((item) => (
            <Link
              key={item.id}
              to={`/food-board/${item.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs hover:shadow-lg transition-all flex flex-col hover:-translate-y-1"
            >
              {/* Image & Badges */}
              <div className="aspect-[4/3] relative overflow-hidden bg-sand/20">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider shadow-xs ${
                      item.status === 'available'
                        ? 'bg-forest text-white'
                        : item.status === 'pending'
                        ? 'bg-amber-600 text-white'
                        : 'bg-charcoal/80 text-white'
                    }`}
                  >
                    {item.status}
                  </span>
                  {item.ownerType === 'user' && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-terracotta text-white shadow-xs">
                      User Created
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 rounded-md text-[10px] font-semibold bg-white/90 backdrop-blur-xs text-charcoal shadow-xs">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-forest group-hover:text-terracotta transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-charcoal/70 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-sand/30 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-forest text-sm">
                      {item.quantity} {item.unit}
                    </span>
                    <span className="text-charcoal/50 text-[11px]">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-charcoal/70">
                    <MapPin className="w-3.5 h-3.5 text-forest flex-shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-charcoal/60 pt-1">
                    <span>Source: {item.sourceType}</span>
                    <span className="font-semibold text-forest group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-sand/60 p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-full bg-sand/40 text-forest mx-auto flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-xl text-forest">
            No matching food listings
          </h3>
          <p className="text-charcoal/70 text-sm">
            We couldn't find any listings matching your search or filter combinations.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-light transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
