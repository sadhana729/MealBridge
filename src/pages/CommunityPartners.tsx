import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Search, 
  Filter, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  HeartHandshake,
  Info,
  Sparkles
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { Modal } from '../components/Modal';
import { SAMPLE_COMMUNITY_PARTNERS } from '../data/sampleData';
import { CommunityPartner, OrgCategory, PartnerRequest } from '../types';
import { savePartnerRequest } from '../utils/storage';
import { useToast } from '../components/Toast';

export const CommunityPartners: React.FC = () => {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modal states
  const [selectedPartner, setSelectedPartner] = useState<CommunityPartner | null>(null);
  const [connectModalOpen, setConnectModalOpen] = useState(false);
  const [partnerForRequest, setPartnerForRequest] = useState<CommunityPartner | null>(null);

  // Request Form States
  const [requesterName, setRequesterName] = useState('');
  const [requesterEmail, setRequesterEmail] = useState('');
  const [interestType, setInterestType] = useState<'donation' | 'volunteer' | 'inquiry'>('donation');
  const [message, setMessage] = useState('');

  const partners = SAMPLE_COMMUNITY_PARTNERS;

  const filteredPartners = useMemo(() => {
    return partners.filter((p) => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        p.name.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.illustrativeArea.toLowerCase().includes(query) ||
        p.focus.toLowerCase().includes(query);

      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [partners, searchTerm, selectedCategory]);

  const handleOpenConnect = (partner: CommunityPartner) => {
    setPartnerForRequest(partner);
    setConnectModalOpen(true);
  };

  const handleSubmitSimulatedRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForRequest) return;

    if (!requesterName.trim() || !requesterEmail.trim() || !message.trim()) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const requestRecord: PartnerRequest = {
      id: `req-${Date.now()}`,
      partnerId: partnerForRequest.id,
      partnerName: partnerForRequest.name,
      userName: requesterName.trim(),
      userEmail: requesterEmail.trim(),
      interestCategory: interestType,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    savePartnerRequest(requestRecord);
    showToast(`Simulated request logged for ${partnerForRequest.name}!`, 'success');
    
    // Reset and close
    setRequesterName('');
    setRequesterEmail('');
    setMessage('');
    setConnectModalOpen(false);
  };

  const categoryOptions = [
    { id: 'all', label: 'All Organizations' },
    { id: 'community_kitchen', label: 'Community Kitchens' },
    { id: 'food_bank', label: 'Food Banks' },
    { id: 'charitable_org', label: 'Shelters & Youth Homes' },
    { id: 'community_centre', label: 'Community Centres' },
    { id: 'food_support_initiative', label: 'Relief Collectives' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/20 text-forest text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5" />
          <span>Verified Grassroots Network</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Community Partners Directory
        </h1>
        <p className="text-charcoal/70 text-base max-w-3xl leading-relaxed">
          Explore fictional partner organizations equipped to receive and distribute surplus food responsibly. Learn their absorption capacity, dietary focus, and simulated operating profiles.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/40" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, area, or dietary focus..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-sand/60 bg-cream/30 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="text-xs font-bold text-charcoal/60 uppercase hidden sm:inline">
            Category:
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto px-3 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-forest"
          >
            {categoryOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPartners.map((partner) => (
          <div
            key={partner.id}
            className="bg-white rounded-2xl overflow-hidden border border-sand/50 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[16/9] relative bg-sand/20 overflow-hidden">
                <SafeImage
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-white/95 text-forest shadow-xs">
                    {partner.illustrativeArea}
                  </span>
                </div>
                {partner.verifiedDemoBadge && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 rounded-md text-[10px] font-semibold bg-forest text-white flex items-center gap-1 shadow-xs">
                      <ShieldCheck className="w-3 h-3 text-sage" />
                      <span>Verified Profile</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-display font-bold text-xl text-forest group-hover:text-terracotta transition-colors">
                  {partner.name}
                </h3>
                <p className="text-xs text-charcoal/70 line-clamp-3 leading-relaxed">
                  {partner.shortDescription}
                </p>

                <div className="pt-2 space-y-1.5 text-xs">
                  <div className="text-forest font-semibold">
                    Core Focus: <span className="font-normal text-charcoal/80">{partner.focus}</span>
                  </div>
                  <div className="text-charcoal/60">
                    Capacity: <span className="text-charcoal/80">{partner.capacityDescription}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-sand/30 flex items-center justify-between gap-3 text-xs mt-4">
              <button
                type="button"
                onClick={() => setSelectedPartner(partner)}
                className="font-bold text-forest hover:text-terracotta transition-colors"
              >
                View Profile Details
              </button>

              <button
                type="button"
                onClick={() => handleOpenConnect(partner)}
                className="px-3.5 py-2 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold flex items-center gap-1.5 transition-colors"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-sage" />
                <span>Express Interest</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PARTNER FULL PROFILE MODAL */}
      <Modal
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        title={selectedPartner?.name || 'Partner Profile'}
        maxWidth="max-w-2xl"
      >
        {selectedPartner && (
          <div className="space-y-5">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-sand/20">
              <SafeImage
                src={selectedPartner.image}
                alt={selectedPartner.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <span className="text-xs font-bold text-terracotta uppercase tracking-wider">
                {selectedPartner.illustrativeArea} • Illustrative Entity
              </span>
              <p className="text-sm text-charcoal/80 leading-relaxed mt-2">
                {selectedPartner.fullDescription}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-cream/60 border border-sand/40 space-y-2 text-xs">
              <div className="font-bold text-forest uppercase tracking-wider">
                Absorption & Storage Capacity
              </div>
              <p className="text-charcoal/80">
                {selectedPartner.capacityDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="p-3 rounded-xl border border-sand/50">
                <span className="font-bold text-forest block mb-1">Illustrative Operating Hours</span>
                <span className="text-charcoal/70">{selectedPartner.illustrativeContact.operatingHours}</span>
              </div>
              <div className="p-3 rounded-xl border border-sand/50">
                <span className="font-bold text-forest block mb-1">Illustrative Contact</span>
                <span className="text-charcoal/70">{selectedPartner.illustrativeContact.email}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-sand/30">
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-charcoal/70 hover:bg-sand/30"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = selectedPartner;
                  setSelectedPartner(null);
                  handleOpenConnect(p);
                }}
                className="px-5 py-2 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light"
              >
                Simulate Contact Request
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* SIMULATED CONTACT REQUEST MODAL */}
      <Modal
        isOpen={connectModalOpen}
        onClose={() => setConnectModalOpen(false)}
        title={`Simulated Contact: ${partnerForRequest?.name}`}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmitSimulatedRequest} className="space-y-4 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-forest/5 border border-forest/15 text-xs text-forest">
            <span className="font-bold block">Prototype Demonstration Notice:</span>
            This form records a simulated contact request in local client storage. No real emails or messages are transmitted.
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. S. Karthik, Campus Dining Coordinator"
              value={requesterName}
              onChange={(e) => setRequesterName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
              Your Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. coordinator@example.edu"
              value={requesterEmail}
              onChange={(e) => setRequesterEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
              Nature of Contact *
            </label>
            <select
              value={interestType}
              onChange={(e) => setInterestType(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 bg-white text-sm focus:ring-2 focus:ring-forest"
            >
              <option value="donation">Surplus Food Donation Intake</option>
              <option value="volunteer">Volunteer Logistics Support</option>
              <option value="inquiry">General Facility Inquiry</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/70 mb-1">
              Message or Proposal Details *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe surplus quantities, timing, or inquiry details..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-sand/60 focus:ring-2 focus:ring-forest text-sm"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-sand/30">
            <button
              type="button"
              onClick={() => setConnectModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-charcoal/70 hover:bg-sand/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-forest text-white font-bold text-xs sm:text-sm hover:bg-forest-light flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Simulated Request</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
