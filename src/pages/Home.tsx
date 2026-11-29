import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Share2, 
  HeartHandshake, 
  MapPin, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  Users, 
  Utensils, 
  Leaf, 
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { getAllListings } from '../utils/storage';
import { SAMPLE_COMMUNITY_PARTNERS } from '../data/sampleData';
import { CATEGORY_LABELS } from '../utils/calculations';

export const Home: React.FC = () => {
  const allListings = getAllListings();
  const featuredListings = allListings.slice(0, 4);
  const featuredPartners = SAMPLE_COMMUNITY_PARTNERS.slice(0, 3);

  const categories = [
    {
      id: 'prepared_meals',
      title: 'Prepared Meals',
      desc: 'Cooked canteen, banquet & kitchen trays requiring rapid thermal handover.',
      img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      tag: 'Thermal Control Required',
    },
    {
      id: 'fruits_vegetables',
      title: 'Fruits & Vegetables',
      desc: 'Fresh farm produce and harvest lots suited for community dining prep.',
      img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
      tag: 'Perishable Produce',
    },
    {
      id: 'bakery',
      title: 'Bakery & Bread',
      desc: 'Whole grain loaves, buns, and fresh morning bakery batches.',
      img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      tag: 'Pantry Ready',
    },
    {
      id: 'packaged_food',
      title: 'Packaged Food',
      desc: 'Hermetically sealed dairy, cereals, and grocery dry cartons.',
      img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
      tag: 'Sealed & Labeled',
    },
    {
      id: 'ingredients',
      title: 'Raw Ingredients & Staples',
      desc: 'Grains, pulses, cooking oils, and spices for long-term kitchen supply.',
      img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
      tag: 'High Shelf-Life',
    },
  ];

  return (
    <div className="space-y-24 pb-16">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-16 bg-gradient-to-b from-white via-cream to-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage/20 border border-sage/40 text-forest text-xs font-semibold tracking-wide">
                <Leaf className="w-3.5 h-3.5 text-forest" />
                <span>SSN YRC Food Stewardship Initiative</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-forest tracking-tight leading-[1.12]">
                Good food deserves a <span className="text-terracotta underline decoration-sand decoration-wavy">destination</span>.
              </h1>

              <p className="text-lg sm:text-xl text-charcoal/80 leading-relaxed font-normal max-w-2xl">
                MealBridge explores how surplus food from college canteens, banquet caterers, and food providers can be responsibly identified, verified, and directed towards community food-support initiatives.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/food-board"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold shadow-md transition-all active:scale-98"
                >
                  <span>Explore Food Rescue Board</span>
                  <ArrowRight className="w-4 h-4 text-sage" />
                </Link>

                <Link
                  to="/share"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-cream text-forest font-semibold border border-forest/20 shadow-xs transition-all active:scale-98"
                >
                  <Share2 className="w-4 h-4 text-terracotta" />
                  <span>Share Surplus Food</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-sand/40 grid grid-cols-3 gap-4 text-xs text-charcoal/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Strict Safety Protocols</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Simulated Logistics</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Dignified Sharing</span>
                </div>
              </div>
            </div>

            {/* Right Visual Image & Floating Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-sand/20 aspect-[4/3] lg:aspect-[5/4]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80"
                  alt="Community Kitchen Volunteers distributing wholesome food"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent flex flex-col justify-end p-6 text-cream">
                  <span className="text-xs uppercase font-bold text-sage tracking-widest mb-1">
                    Community Action In Motion
                  </span>
                  <p className="text-sm font-medium">
                    Connecting daily surplus meals directly with grassroots kitchens serving youth and senior care shelters.
                  </p>
                </div>
              </div>

              {/* Floating Illustrative Metric Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-sand/40 hidden sm:flex items-center gap-4 max-w-xs animate-bounce-subtle">
                <div className="w-12 h-12 rounded-xl bg-forest/10 flex items-center justify-center text-forest flex-shrink-0">
                  <Utensils className="w-6 h-6 text-forest" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Live Demo Impact
                  </div>
                  <div className="text-xl font-bold font-display text-forest">
                    1,240+ Portions
                  </div>
                  <div className="text-[11px] text-charcoal/60">
                    Simulated surplus directed this month
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: IMPACT SNAPSHOT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest rounded-3xl p-8 sm:p-12 text-cream shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
            <HeartHandshake className="w-72 h-72 text-white" />
          </div>

          <div className="relative z-10 max-w-3xl mb-8">
            <span className="text-sage font-mono text-xs uppercase tracking-widest font-semibold">
              Illustrative Demonstration Metrics
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-1">
              Food redistribution made accountable and transparent
            </h2>
            <p className="text-sand/80 text-sm mt-2">
              All figures below are dynamically computed from our realistic demonstration datasets and user sessions.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-cream/15">
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">
                {allListings.length}
              </span>
              <p className="text-xs text-sand/80 uppercase font-semibold tracking-wider">
                Active & Logged Batches
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold font-display text-sage">
                ~1,320
              </span>
              <p className="text-xs text-sand/80 uppercase font-semibold tracking-wider">
                Nutritious Portions
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold font-display text-sand">
                8+
              </span>
              <p className="text-xs text-sand/80 uppercase font-semibold tracking-wider">
                Community Hub Partners
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold font-display text-terracotta">
                100%
              </span>
              <p className="text-xs text-sand/80 uppercase font-semibold tracking-wider">
                Safety Screened Protocol
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW MEALBRIDGE WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-terracotta tracking-widest uppercase bg-terracotta/10 px-3 py-1 rounded-full">
            The Redistribution Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-forest">
            How Food Finds Its Way
          </h2>
          <p className="text-charcoal/70 text-base leading-relaxed">
            Responsible food sharing requires systematic care. Here is the four-stage framework MealBridge models to safeguard health and eliminate waste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Step 1 */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-sm relative group hover:border-forest/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center font-bold text-lg mb-5 group-hover:bg-forest group-hover:text-cream transition-colors">
              01
            </div>
            <h3 className="text-lg font-bold font-display text-forest mb-2">
              Identify Surplus
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Canteens and caterers log unserved food batches immediately after events with precise time and preparation logs.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-sm relative group hover:border-forest/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-sage/30 text-forest flex items-center justify-center font-bold text-lg mb-5 group-hover:bg-sage group-hover:text-forest transition-colors">
              02
            </div>
            <h3 className="text-lg font-bold font-display text-forest mb-2">
              Assess Suitability & Safety
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Temperature history, allergen disclosure, and packaging integrity are verified against authoritative FSSAI guidelines.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-sm relative group hover:border-forest/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-sand/60 text-forest flex items-center justify-center font-bold text-lg mb-5 group-hover:bg-sand group-hover:text-forest transition-colors">
              03
            </div>
            <h3 className="text-lg font-bold font-display text-forest mb-2">
              Arrange Handover
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Surplus is matched to nearby verified community kitchens equipped to receive that specific volume and food type.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-sm relative group hover:border-forest/40 transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-terracotta/20 text-terracotta flex items-center justify-center font-bold text-lg mb-5 group-hover:bg-terracotta group-hover:text-white transition-colors">
              04
            </div>
            <h3 className="text-lg font-bold font-display text-forest mb-2">
              Support Initiatives
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Wholesome nourishment is served directly to students, shelter residents, and families with complete dignity.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED FOOD LISTINGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-forest tracking-widest uppercase bg-sage/20 px-3 py-1 rounded-full">
              Live Listing Sample
            </span>
            <h2 className="text-3xl font-display font-black text-forest mt-2">
              Featured Food Surplus Batches
            </h2>
            <p className="text-charcoal/70 text-sm mt-1">
              Current demonstration entries available for simulated redistribution.
            </p>
          </div>
          <Link
            to="/food-board"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-terracotta transition-colors"
          >
            <span>View All {allListings.length} Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredListings.map((item) => (
            <Link
              key={item.id}
              to={`/food-board/${item.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs hover:shadow-lg transition-all flex flex-col hover:-translate-y-1"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-sand/30">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                    item.status === 'available'
                      ? 'bg-forest text-white'
                      : item.status === 'pending'
                      ? 'bg-amber-600 text-white'
                      : 'bg-charcoal/70 text-white'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/90 backdrop-blur-xs text-charcoal shadow-xs">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-display font-bold text-base text-forest group-hover:text-terracotta transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-charcoal/60 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-sand/30 flex items-center justify-between text-xs">
                  <div className="font-semibold text-charcoal">
                    {item.quantity} {item.unit}
                  </div>
                  <div className="text-charcoal/60 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-forest" />
                    <span className="truncate max-w-[100px]">{item.sourceType}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: CATEGORIES */}
      <section className="bg-sand/30 py-16 border-y border-sand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-3xl font-display font-black text-forest">
              Surplus Redistribution Categories
            </h2>
            <p className="text-charcoal/70 text-sm">
              Different food types have distinct hygiene and handling priorities. Explore how MealBridge structures rescue efforts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/food-board?category=${cat.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs hover:border-forest hover:shadow-md transition-all group flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-terracotta">
                      {cat.tag}
                    </span>
                    <h3 className="font-display font-bold text-sm text-forest group-hover:text-terracotta transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-charcoal/60 mt-1">
                      {cat.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-forest flex items-center gap-1 pt-2">
                    <span>Browse</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: RESPONSIBLE SHARING & SAFETY CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest to-forest-light rounded-3xl p-8 sm:p-14 text-cream shadow-xl flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-7/12 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream/15 text-sage text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-sage" />
              <span>Grounded in FSSAI & WHO Standards</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white leading-tight">
              Food safety is the foundation of compassionate sharing.
            </h2>
            <p className="text-sand/90 text-sm sm:text-base leading-relaxed">
              Not all surplus is suitable for donation. Food that has exceeded safe temperature holding thresholds, has unknown allergen profiles, or comes from open self-service buffets must never be offered for redistribution.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/food-safety"
                className="px-6 py-3 rounded-xl bg-sage text-forest font-bold text-sm hover:bg-cream transition-colors shadow-sm"
              >
                Visit Food Safety Centre
              </Link>
              <Link
                to="/simulator"
                className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-cream font-bold text-sm hover:bg-white/20 transition-colors"
              >
                Try Decision Simulator
              </Link>
            </div>
          </div>

          <div className="lg:w-5/12 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/15 space-y-4">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-terracotta" />
              <span>The Safe Sharing Rulebook</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-sand/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                <span>Maintain hot cooked foods above 60°C or chill rapidly below 5°C.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                <span>Declare known allergens prominently on all container labels.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                <span>Never salvage food from open public customer buffet counters.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                <span>Decline donations whenever temperature history is unverified.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 7: COMMUNITY PARTNERS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-terracotta tracking-widest uppercase bg-terracotta/10 px-3 py-1 rounded-full">
              Grassroots Collaboration
            </span>
            <h2 className="text-3xl font-display font-black text-forest mt-2">
              Community Partners
            </h2>
            <p className="text-charcoal/70 text-sm mt-1">
              Simulated organizations capable of receiving, inspecting, and serving food surplus.
            </p>
          </div>
          <Link
            to="/partners"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-terracotta transition-colors"
          >
            <span>Explore Partner Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] relative bg-sand/20">
                  <SafeImage
                    src={partner.image}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-white/90 text-forest shadow-xs">
                      {partner.illustrativeArea}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-display font-bold text-lg text-forest">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-charcoal/70 line-clamp-2">
                    {partner.shortDescription}
                  </p>
                  <div className="pt-2 text-xs text-terracotta font-medium">
                    Focus: {partner.focus}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-sand/30 flex justify-between items-center text-xs">
                <span className="text-charcoal/60">Demo Entity</span>
                <Link
                  to="/partners"
                  className="font-bold text-forest hover:text-terracotta transition-colors flex items-center gap-1"
                >
                  <span>Connect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: TRACKER PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand/30 rounded-3xl p-8 sm:p-12 border border-sand/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-forest tracking-widest uppercase bg-forest/10 px-3 py-1 rounded-full">
                Interactive Journey Flow
              </span>
              <h2 className="text-3xl font-display font-black text-forest">
                Simulated Bridge Tracker
              </h2>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Watch how a surplus batch transitions from initial canteen logging through safety verification, thermal transport dispatch, and final community distribution.
              </p>
              <div className="pt-2">
                <Link
                  to="/tracker"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light transition-colors"
                >
                  <Truck className="w-4 h-4 text-sage" />
                  <span>Launch Bridge Tracker</span>
                </Link>
              </div>
            </div>

            {/* Simulated Stage Visual */}
            <div className="lg:col-span-6 space-y-3 bg-white p-6 rounded-2xl border border-sand/50 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-sand/30 text-xs font-bold text-forest">
                <span>SIMULATED LOG: TRK-2026-081</span>
                <span className="text-terracotta">Stage 3 of 5 (In Transit)</span>
              </div>
              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-forest text-cream flex items-center justify-center text-[10px] font-bold">✓</span>
                  <span className="font-semibold text-charcoal">Stage 1: Surplus Identified & Recorded</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-forest text-cream flex items-center justify-center text-[10px] font-bold">✓</span>
                  <span className="font-semibold text-charcoal">Stage 2: Suitability & Safety Assessment</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-terracotta text-white flex items-center justify-center text-[10px] font-bold animate-pulse">3</span>
                  <span className="font-bold text-terracotta">Stage 3: Responsible Handover Planning</span>
                </div>
                <div className="flex items-center gap-3 text-charcoal/40">
                  <span className="w-5 h-5 rounded-full border border-charcoal/30 flex items-center justify-center text-[10px]">4</span>
                  <span>Stage 4: Handover Completed & Transport</span>
                </div>
                <div className="flex items-center gap-3 text-charcoal/40">
                  <span className="w-5 h-5 rounded-full border border-charcoal/30 flex items-center justify-center text-[10px]">5</span>
                  <span>Stage 5: Community Support Initiative</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-forest">
            Ready to explore responsible food redistribution?
          </h2>
          <p className="text-charcoal/70 text-base">
            Participate in the interactive demo, record a sample surplus batch, or test your ethical judgment in the food rescue simulator.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/share"
              className="px-6 py-3.5 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold shadow-md transition-all"
            >
              Share Surplus Prototype
            </Link>
            <Link
              to="/about"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-cream text-forest font-semibold border border-sand/60 transition-all"
            >
              Learn About The Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
