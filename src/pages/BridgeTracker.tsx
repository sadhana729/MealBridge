import React, { useState } from 'react';
import { 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  ChevronRight, 
  RotateCcw,
  Sparkles,
  Info,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { getTrackingRecords, updateTrackingStage } from '../utils/storage';
import { TrackingRecord, TrackerStageId } from '../types';
import { useToast } from '../components/Toast';

export const BridgeTracker: React.FC = () => {
  const { showToast } = useToast();
  const records = getTrackingRecords();

  const [selectedRecordId, setSelectedRecordId] = useState<string>(records[0]?.id || '');
  const [activeStageDetail, setActiveStageDetail] = useState<number | null>(null);

  const selectedRecord = records.find((r) => r.id === selectedRecordId) || records[0];

  const handleAdvanceStage = (stageId: TrackerStageId) => {
    if (!selectedRecord) return;
    updateTrackingStage(selectedRecord.id, stageId);
    showToast(`Simulation updated: Advanced to Stage ${stageId}`, 'success');
  };

  const handleResetJourney = () => {
    if (!selectedRecord) return;
    updateTrackingStage(selectedRecord.id, 1);
    showToast(`Simulation reset to Stage 1 for ${selectedRecord.id}`, 'info');
  };

  if (!selectedRecord) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <h2 className="text-xl font-bold font-display text-forest">No Tracking Records Found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand/50 text-forest text-xs font-semibold">
          <Truck className="w-3.5 h-3.5" />
          <span>Interactive Redistribution Workflow</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Bridge Tracker
        </h1>
        <p className="text-charcoal/70 text-base max-w-3xl leading-relaxed">
          Follow how surplus food moves through critical safety checks, verified custody handover, and community kitchen distribution. Select a simulated shipment to explore each stage.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Shipment Selector */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-sand/50 shadow-xs space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
              Select Simulated Dispatch
            </h2>
            <div className="space-y-2">
              {records.map((rec) => {
                const isSelected = rec.id === selectedRecord.id;
                return (
                  <button
                    key={rec.id}
                    onClick={() => {
                      setSelectedRecordId(rec.id);
                      setActiveStageDetail(null);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-sage/20 border-forest text-forest shadow-xs'
                        : 'border-sand/40 hover:bg-cream text-charcoal/80'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold">{rec.id}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        rec.status === 'completed'
                          ? 'bg-forest text-white'
                          : 'bg-amber-600 text-white'
                      }`}>
                        {rec.status === 'completed' ? 'Completed' : `Stage ${rec.currentStage} of 5`}
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm text-forest truncate">
                      {rec.itemName}
                    </div>
                    <div className="text-[11px] text-charcoal/60 flex items-center justify-between pt-1">
                      <span>{rec.quantity} {rec.unit}</span>
                      <span>→ {rec.destinationPartner}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prototype Notice Box */}
          <div className="p-4 rounded-xl bg-forest/5 border border-forest/15 text-xs text-charcoal/70 space-y-2">
            <div className="flex items-center gap-2 font-bold text-forest">
              <Info className="w-4 h-4" />
              <span>Simulated Logistics Pipeline</span>
            </div>
            <p className="leading-relaxed">
              Timestamps, stages, and driver signatures are illustrative models built to demonstrate operational accountability in surplus food redistribution.
            </p>
          </div>
        </div>

        {/* Right Column: Tracking Journey View */}
        <div className="lg:col-span-8 space-y-6">
          {/* Dispatch Banner */}
          <div className="bg-white p-7 rounded-3xl border border-sand/50 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-sand/30 gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-terracotta">
                  TRACKING MANIFEST: {selectedRecord.id}
                </span>
                <h2 className="text-2xl font-display font-black text-forest mt-0.5">
                  {selectedRecord.itemName}
                </h2>
                <div className="text-xs text-charcoal/60 mt-1">
                  Volume: <strong className="text-forest">{selectedRecord.quantity} {selectedRecord.unit}</strong>
                </div>
              </div>

              {/* Reset simulation button */}
              <button
                onClick={handleResetJourney}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-charcoal/70 border border-sand/60 hover:bg-cream rounded-lg transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Stage 1</span>
              </button>
            </div>

            {/* Route Transfer Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-cream/40 p-4 rounded-2xl border border-sand/40">
              <div>
                <span className="text-charcoal/50 block font-medium">Origin Donor Source</span>
                <span className="font-bold text-forest text-sm">{selectedRecord.source}</span>
              </div>
              <div>
                <span className="text-charcoal/50 block font-medium">Recipient Community Initiative</span>
                <span className="font-bold text-terracotta text-sm">{selectedRecord.destinationPartner}</span>
              </div>
            </div>

            {/* Interactive Progress Bar */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-forest">Redistribution Progress</span>
                <span className="text-forest">{Math.round((selectedRecord.currentStage / 5) * 100)}% Complete</span>
              </div>
              <div className="w-full h-3 bg-sand/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-forest transition-all duration-500 rounded-full"
                  style={{ width: `${(selectedRecord.currentStage / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Stages Timeline */}
          <div className="bg-white p-7 rounded-3xl border border-sand/50 shadow-sm space-y-6">
            <h3 className="text-lg font-display font-bold text-forest border-b border-sand/30 pb-3">
              Journey Stages & Inspection Logs
            </h3>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-sand/60 before:z-0">
              {selectedRecord.stages.map((stage) => {
                const isCompleted = stage.id < selectedRecord.currentStage || (selectedRecord.currentStage === 5 && stage.id === 5);
                const isCurrent = stage.id === selectedRecord.currentStage && selectedRecord.currentStage !== 5;
                const isPending = stage.id > selectedRecord.currentStage;

                return (
                  <div
                    key={stage.id}
                    className={`relative z-10 flex items-start gap-4 p-4 rounded-2xl transition-all border ${
                      isCurrent
                        ? 'bg-sage/15 border-forest shadow-xs'
                        : isCompleted
                        ? 'bg-white border-sand/40'
                        : 'bg-white/60 border-transparent opacity-60'
                    }`}
                  >
                    {/* Stage Icon Node */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-xs ${
                        isCompleted
                          ? 'bg-forest text-cream'
                          : isCurrent
                          ? 'bg-terracotta text-white animate-pulse'
                          : 'bg-sand/40 text-charcoal/50'
                      }`}
                    >
                      {isCompleted ? '✓' : stage.id}
                    </div>

                    {/* Stage Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className="font-display font-bold text-base text-forest">
                          Stage {stage.id}: {stage.title}
                        </h4>
                        {stage.timestamp && (
                          <span className="text-[11px] font-mono text-charcoal/60 bg-sand/30 px-2 py-0.5 rounded">
                            {stage.timestamp}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                        {stage.description}
                      </p>

                      {stage.notes && (
                        <div className="p-3 rounded-xl bg-cream/70 border border-sand/40 text-xs text-charcoal/80">
                          <strong className="text-forest">Inspection Note: </strong>
                          {stage.notes}
                        </div>
                      )}

                      {/* Advance Button (Interactive simulation control) */}
                      {isCurrent && stage.id < 5 && (
                        <div className="pt-2">
                          <button
                            onClick={() => handleAdvanceStage((stage.id + 1) as TrackerStageId)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest hover:bg-forest-light text-white text-xs font-semibold shadow-xs transition-colors"
                          >
                            <span>Simulate Verification & Advance to Stage {stage.id + 1}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-sage" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
