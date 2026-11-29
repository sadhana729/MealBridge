import React from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  ExternalLink, 
  Target, 
  Users, 
  AlertTriangle, 
  BookOpen,
  Sparkles,
  Leaf
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 text-forest text-xs font-semibold">
          <HeartHandshake className="w-3.5 h-3.5" />
          {/* !<span>SSN YRC Mega Online Activity Event 2026</span> */}
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-black text-forest tracking-tight">
          About MealBridge
        </h1>
        <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed">
          Exploring the systemic and ethical dimensions of surplus food recovery, dignified sharing, and community nutrition support.
        </p>
      </div>

      {/* CORE MISSION & PROBLEM STATEMENT */}
      <section className="bg-white p-8 sm:p-12 rounded-3xl border border-sand/50 shadow-sm space-y-6">
        <h2 className="text-2xl font-display font-extrabold text-forest">
          The Problem We Explore
        </h2>
        <div className="text-charcoal/80 text-sm sm:text-base leading-relaxed space-y-4">
          <p>
            Globally, according to the <strong>UNEP Food Waste Index (2024)</strong>, over 1.05 billion tonnes of food are wasted annually across food service, retail, and households. Concurrently, millions of individuals in urban and semi-urban clusters face nutritional vulnerability and food insecurity.
          </p>
          <p>
            In institutional settings—such as college canteens, corporate banquets, wedding halls, and event caterers—significant batches of high-quality unserved food are prepared daily. Too frequently, safe surplus is discarded simply because there is no structured, verified mechanism to identify absorption capacity among nearby social service initiatives.
          </p>
          <p>
            <strong>MealBridge</strong> was conceptualized to demonstrate how a transparent, safety-grounded frontend platform can model the responsible transition of edible surplus into verified community meals.
          </p>
        </div>
      </section>

      {/* CONNECTION TO YRC & SOCIAL SERVICE THEME */}
      <section className="bg-gradient-to-r from-forest to-forest-light rounded-3xl p-8 sm:p-12 text-cream shadow-md space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sage text-xs font-semibold">
          <Leaf className="w-3.5 h-3.5" />
          <span>Youth Red Cross (YRC) Alignment</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
          Social Service & Youth Red Cross Principles
        </h2>
        <div className="text-sand/90 text-sm sm:text-base leading-relaxed space-y-4">
          <p>
            The Youth Red Cross movement champions humanitarian relief, community health preservation, and compassionate volunteer stewardship. MealBridge embodies these core tenets:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
              <strong className="text-white block text-sm font-display">Preserving Human Dignity</strong>
              <p className="text-xs text-sand/80 leading-relaxed">
                Food recipients are respected partners in community nutrition, deserving wholesome, clean, uncompromised food.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
              <strong className="text-white block text-sm font-display">Public Health Priority</strong>
              <p className="text-xs text-sand/80 leading-relaxed">
                Charity never excuses food poisoning. Strict temperature control and allergen transparency protect vulnerable lives.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
              <strong className="text-white block text-sm font-display">Accountable Logistics</strong>
              <p className="text-xs text-sand/80 leading-relaxed">
                Modeling multi-stage custody handover ensures donated food arrives safely and reaches verified destinations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROTOTYPE REALITY BOUNDARY */}
      <section className="bg-sand/30 p-8 sm:p-10 rounded-3xl border border-sand/60 space-y-4">
        <div className="flex items-center gap-2 text-forest font-bold text-lg">
          <AlertTriangle className="w-5 h-5 text-terracotta" />
          <span>Academic Demonstration Boundary & Disclaimer</span>
        </div>
        <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
          MealBridge is an academic demonstration developed specifically for the <strong>SSN YRC Mega Online Activity Event 2026</strong>.
        </p>
        <ul className="text-xs sm:text-sm text-charcoal/80 list-disc list-inside space-y-1.5 pt-1">
          <li>All food listings, partner organizations, and phone numbers are illustrative and fictional.</li>
          <li>The application runs client-side in React with localStorage persistence. No real food pickups or deliveries are executed.</li>
          <li>MealBridge does not certify food safety for real consumption or provide legal liability immunity.</li>
          <li>No monetary transactions or sensitive personal records are collected or processed.</li>
        </ul>
      </section>

      {/* AUTHORITATIVE REFERENCES */}
      <section className="bg-white p-8 sm:p-10 rounded-3xl border border-sand/50 shadow-sm space-y-6">
        <h2 className="text-xl font-display font-bold text-forest flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-forest" />
          <span>Research References & Statutory Sources</span>
        </h2>
        <div className="space-y-4 text-xs sm:text-sm text-charcoal/80">
          <div className="p-4 rounded-xl bg-cream/40 border border-sand/40">
            <strong className="text-forest block font-semibold mb-1">
              Food Safety and Standards Authority of India (FSSAI)
            </strong>
            <p className="leading-relaxed">
              <em>Food Safety and Standards (Recovery and Distribution of Surplus Food) Regulations, 2019</em> — Sets statutory temperature rules, prohibition of open buffet table reclamation, and donor hygiene duties.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-cream/40 border border-sand/40">
            <strong className="text-forest block font-semibold mb-1">
              World Health Organization (WHO)
            </strong>
            <p className="leading-relaxed">
              <em>Five Keys to Safer Food Manual</em> — Foundational temperature danger zone thresholds (5°C to 60°C) and cross-contamination guidelines.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-cream/40 border border-sand/40">
            <strong className="text-forest block font-semibold mb-1">
              United Nations Environment Programme (UNEP)
            </strong>
            <p className="leading-relaxed">
              <em>UNEP Food Waste Index Report 2024</em> — Data on food service surplus generation, institutional waste prevention, and circular food flows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
