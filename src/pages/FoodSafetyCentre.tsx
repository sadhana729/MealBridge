import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Thermometer, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  HelpCircle, 
  BookOpen, 
  Sparkles,
  Info,
  RotateCcw
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { getChecklistAnswers, saveChecklistAnswers } from '../utils/storage';
import { useToast } from '../components/Toast';

export const FoodSafetyCentre: React.FC = () => {
  const { showToast } = useToast();
  const [checklist, setChecklist] = useState<Record<string, boolean>>(getChecklistAnswers());
  const [activeTab, setActiveTab] = useState<'principles' | 'danger_zone' | 'checklist' | 'when_not_to_donate'>('principles');

  const toggleCheck = (id: string) => {
    const updated = { ...checklist, [id]: !checklist[id] };
    setChecklist(updated);
    saveChecklistAnswers(updated);
  };

  const resetChecklist = () => {
    setChecklist({});
    saveChecklistAnswers({});
    showToast('Checklist state reset.', 'info');
  };

  const checklistItems = [
    {
      id: 'chk-1',
      title: 'Untouched by Consumers',
      desc: 'Food was kept in kitchen back-reserves and never set out on public self-service buffet counters.',
    },
    {
      id: 'chk-2',
      title: 'Holding Temperature Compliance',
      desc: 'Cooked foods were held continuously above 60°C (hot) or quickly chilled below 5°C (cold).',
    },
    {
      id: 'chk-3',
      title: 'Holding Time Within Safe Threshold',
      desc: 'Food has NOT remained between 5°C and 60°C for exceeding 2 hours.',
    },
    {
      id: 'chk-4',
      title: 'Clean Food-Safe Packaging',
      desc: 'Packaged in clean, sanitized food-grade stainless containers, virgin paper, or intact original packaging.',
    },
    {
      id: 'chk-5',
      title: 'Transparent Allergen Information',
      desc: 'Common allergens (dairy, wheat/gluten, nuts, seeds, legumes) are documented and clearly indicated.',
    },
    {
      id: 'chk-6',
      title: 'Verified Transport Equipment Available',
      desc: 'Insulated thermal carriers or ice coolers ready to preserve food temperatures during transit.',
    },
  ];

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const isAllChecked = checkedCount === checklistItems.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 text-forest text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>FSSAI & WHO Aligned Knowledge Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-forest">
          Responsible Food Safety Centre
        </h1>
        <p className="text-charcoal/80 text-base sm:text-lg max-w-3xl leading-relaxed">
          Surplus food redistribution must always be dignified, hygienic, and safe. Explore scientific guidance grounded in FSSAI Surplus Food Regulations and WHO 5 Keys to Safer Food.
        </p>
      </div>

      {/* Navigation Pills */}
      <div className="flex flex-wrap gap-2 border-b border-sand/40 pb-4">
        <button
          onClick={() => setActiveTab('principles')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'principles'
              ? 'bg-forest text-white shadow-xs'
              : 'bg-white text-charcoal/70 hover:bg-cream border border-sand/40'
          }`}
        >
          Core Safety Principles
        </button>
        <button
          onClick={() => setActiveTab('danger_zone')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'danger_zone'
              ? 'bg-forest text-white shadow-xs'
              : 'bg-white text-charcoal/70 hover:bg-cream border border-sand/40'
          }`}
        >
          The Temperature Danger Zone
        </button>
        <button
          onClick={() => setActiveTab('when_not_to_donate')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'when_not_to_donate'
              ? 'bg-forest text-white shadow-xs'
              : 'bg-white text-charcoal/70 hover:bg-cream border border-sand/40'
          }`}
        >
          When NOT to Donate
        </button>
        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'checklist'
              ? 'bg-forest text-white shadow-xs'
              : 'bg-white text-charcoal/70 hover:bg-cream border border-sand/40'
          }`}
        >
          Illustrative Safety Checklist ({checkedCount}/6)
        </button>
      </div>

      {/* TAB CONTENT 1: PRINCIPLES */}
      {activeTab === 'principles' && (
        <div className="space-y-10 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest/10 text-forest flex items-center justify-center font-bold">
                01
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Suitability Assessment
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Not all unconsumed food is fit for redistribution. Only food prepared under controlled culinary supervision, stored under continuous temperature logs, and unexposed to public crowds qualifies.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: FSSAI Surplus Food Guidelines Clause 4.1
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sage/30 text-forest flex items-center justify-center font-bold">
                02
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Personal Hygiene & Handling
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Clean hands save lives. Handlers must wash hands with soap for 20+ seconds, wear clean gloves and hair restraints, and use dedicated stainless transfer ladles rather than bare hands.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: WHO 5 Keys to Safer Food (Key 1: Keep Clean)
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sand/60 text-forest flex items-center justify-center font-bold">
                03
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Cross-Contamination Prevention
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Keep raw meats, raw vegetables, and cooked items completely segregated. Use separate cutting boards and containers to eliminate microbial cross-transfer.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: WHO 5 Keys (Key 2: Separate Raw and Cooked)
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-terracotta/20 text-terracotta flex items-center justify-center font-bold">
                04
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Allergen Disclosure Duty
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Food recipients must be informed of hidden allergens. Never assume baked goods or rich curries are nut-free without head-chef confirmation. Undisclosed allergens can induce fatal anaphylaxis.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: Food Safety & Standards (Labelling) Regs
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-forest/10 text-forest flex items-center justify-center font-bold">
                05
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Packaging Integrity
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Reject bloated, dented, or leaking cans and tetra-packs. Hermetic seal failure exposes food to anaerobes like Clostridium botulinum. Use food-grade virgin paper and stainless containers.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: FSSAI Packaging Standards 2018
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-7 rounded-2xl border border-sand/50 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sage/30 text-forest flex items-center justify-center font-bold">
                06
              </div>
              <h3 className="text-lg font-display font-bold text-forest">
                Safe Transport Logistics
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Vehicles must be clean, dust-free, and temperature-equipped. Never transport perishable dairy or cooked curries in uncooled car trunks during hot tropical afternoons.
              </p>
              <div className="text-[11px] font-mono text-forest/80 pt-2">
                Reference: FSSAI Transport Directives for Surplus
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT 2: DANGER ZONE */}
      {activeTab === 'danger_zone' && (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-sand/50 shadow-sm space-y-8 animate-fade-in">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
              Understanding the Danger Zone (5°C to 60°C)
            </h2>
            <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed">
              Between 5°C and 60°C, foodborne bacteria such as <em>Salmonella</em>, <em>Staphylococcus aureus</em>, and <em>Bacillus cereus</em> can double every 20 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Chilled */}
            <div className="p-6 rounded-2xl bg-sky-50 border border-sky-200 space-y-3">
              <div className="text-sky-800 font-display font-black text-2xl">
                Below 5°C
              </div>
              <div className="font-bold text-sm text-sky-950 uppercase tracking-wider">
                Safe Chilled Holding
              </div>
              <p className="text-xs text-sky-900/80 leading-relaxed">
                Bacterial multiplication is dramatically retarded. Pasteurized dairy, cut fruits, and chilled prepared foods must remain continuously in this zone.
              </p>
            </div>

            {/* Danger Zone */}
            <div className="p-6 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-3 relative">
              <div className="text-amber-700 font-display font-black text-2xl">
                5°C to 60°C
              </div>
              <div className="font-bold text-sm text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>The Danger Zone</span>
              </div>
              <p className="text-xs text-amber-900/80 leading-relaxed">
                Rapid microbial growth. Cooked dishes held here for &gt;2 hours must NOT be offered for redistribution. Heat-stable bacterial toxins cannot be destroyed by boiling.
              </p>
            </div>

            {/* Hot Holding */}
            <div className="p-6 rounded-2xl bg-orange-50 border border-orange-200 space-y-3">
              <div className="text-orange-800 font-display font-black text-2xl">
                Above 60°C
              </div>
              <div className="font-bold text-sm text-orange-950 uppercase tracking-wider">
                Safe Hot Holding
              </div>
              <p className="text-xs text-orange-900/80 leading-relaxed">
                Thermal holding in bain-maries or insulated warmers stops bacterial proliferation. Maintain cooked rice and curries above 60°C until community serving.
              </p>
            </div>
          </div>

          {/* Fallacy debunking box */}
          <div className="p-6 rounded-2xl bg-cream/70 border border-sand/50 space-y-2 text-xs sm:text-sm text-charcoal/80">
            <span className="font-bold text-forest block uppercase tracking-wider text-xs">
              Scientific Fact: The Sensory Fallacy
            </span>
            <p className="leading-relaxed">
              Food that smells fine and tastes delicious can still harbor deadly concentrations of <em>Staphylococcal</em> enterotoxin or <em>Bacillus cereus</em> emetic toxin. Pathogens do not necessarily generate sour smells or visible slime. <strong>Always rely on temperature and time logs, never on smell or taste tests.</strong>
            </p>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: WHEN NOT TO DONATE */}
      {activeTab === 'when_not_to_donate' && (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-sand/50 shadow-sm space-y-8 animate-fade-in">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
              Conservative Guidelines: When Food Must NOT Be Donated
            </h2>
            <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed">
              Vulnerable recipients—children in shelters, elderly residents, and impoverished communities—must never receive compromised leftovers. Decline donation in the following situations:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-red-950 text-sm block">Open Buffet Table Leftovers</strong>
                <p className="text-xs text-red-900/80 mt-1">
                  Food placed out on self-service tables where event guests talked, coughed, sneezed, or used shared tongs is contaminated and prohibited.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-red-950 text-sm block">Uncontrolled Temperature History</strong>
                <p className="text-xs text-red-900/80 mt-1">
                  Cooked gravies, rice, or dairy left at room temperature for over 2 hours without calibrated heating or chilling must be safely discarded.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-red-950 text-sm block">Damaged or Swollen Cans & Tetra-Packs</strong>
                <p className="text-xs text-red-900/80 mt-1">
                  Dented seams, rust, leaking pouches, or bloated cartons indicate commercial sterility breakdown and anaerobic toxin hazard.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-red-950 text-sm block">Unlabelled Mystery Ingredients</strong>
                <p className="text-xs text-red-900/80 mt-1">
                  Baked goods or prepared curries with unidentifiable nut, seed, or allergen content should not be sent to children homes or unvetted shelters.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: ILLUSTRATIVE CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-sand/50 shadow-sm space-y-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-sand/30 gap-4">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-forest">
                Illustrative Food Safety Pre-Donation Checklist
              </h2>
              <p className="text-charcoal/70 text-sm mt-1">
                For educational demonstration and donor planning only. This checklist does NOT issue food safety certification.
              </p>
            </div>
            <button
              onClick={resetChecklist}
              className="text-xs font-semibold text-charcoal/70 hover:text-forest flex items-center gap-1.5 self-start sm:self-auto border border-sand/60 px-3 py-1.5 rounded-lg"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Checklist</span>
            </button>
          </div>

          <div className="space-y-4">
            {checklistItems.map((item) => {
              const isChecked = !!checklist[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isChecked
                      ? 'bg-sage/15 border-forest shadow-2xs'
                      : 'bg-white border-sand/50 hover:bg-cream/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}} // Handled by container onClick
                    className="mt-1 w-5 h-5 rounded-md text-forest focus:ring-forest cursor-pointer"
                  />
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-sm sm:text-base text-forest">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Assessment Result Box */}
          <div className="p-6 rounded-2xl bg-cream/70 border border-sand/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
                Checklist Status: {checkedCount} of 6 criteria confirmed
              </span>
              <p className="text-sm font-semibold text-forest mt-0.5">
                {isAllChecked
                  ? 'All 6 critical safety verification points met for simulated handover.'
                  : 'Critical points remain unchecked. Surplus should be quarantined until safety is verified.'}
              </p>
            </div>
            <div className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${
              isAllChecked ? 'bg-forest text-white' : 'bg-amber-600 text-white'
            }`}>
              {isAllChecked ? 'Screening Passed (Demo)' : 'Pending Verification'}
            </div>
          </div>
        </div>
      )}

      {/* Authoritative Sources Attribution */}
      <div className="p-6 rounded-2xl bg-forest/5 border border-forest/15 space-y-3 text-xs text-charcoal/70">
        <div className="flex items-center gap-2 font-bold text-forest">
          <BookOpen className="w-4 h-4" />
          <span>Authoritative Source Attribution & Verified Guidelines</span>
        </div>
        <p className="leading-relaxed">
          The safety criteria and temperature parameters presented in MealBridge are compiled from official public resources:
        </p>
        <ul className="list-disc list-inside space-y-1 text-charcoal/80">
          <li><strong>Food Safety and Standards Authority of India (FSSAI)</strong> — Food Safety and Standards (Recovery & Distribution of Surplus Food) Regulations, 2019.</li>
          <li><strong>World Health Organization (WHO)</strong> — Five Keys to Safer Food Manual for Food Handlers.</li>
          <li><strong>Codex Alimentarius Commission</strong> — General Principles of Food Hygiene (CXC 1-1969).</li>
        </ul>
      </div>
    </div>
  );
};
