import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RotateCcw, 
  ArrowRight, 
  ShieldCheck, 
  BookOpen,
  Award
} from 'lucide-react';
import { SIMULATOR_SCENARIOS } from '../data/sampleData';
import { recordSimulatorDecision, getSimulatorHistory } from '../utils/storage';
import { ScenarioOption } from '../types';

export const FoodRescueSimulator: React.FC = () => {
  const scenarios = SIMULATOR_SCENARIOS;
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ScenarioOption | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [history, setHistory] = useState(getSimulatorHistory());

  const currentScenario = scenarios[currentScenarioIndex];

  const handleSelectOption = (option: ScenarioOption) => {
    if (selectedOption) return; // Prevent changing after decision
    setSelectedOption(option);
    recordSimulatorDecision(currentScenario.id, option.isResponsible);
    setHistory(getSimulatorHistory());
  };

  const handleNextScenario = () => {
    setSelectedOption(null);
    if (currentScenarioIndex < scenarios.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentScenarioIndex(0);
    setSelectedOption(null);
    setIsCompleted(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta/15 text-terracotta text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ethical & Practical Decision Lab</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Food Rescue Decision Simulator
        </h1>
        <p className="text-charcoal/70 text-base leading-relaxed">
          Navigate real-world dilemmas faced by food redistribution coordinators, canteens, and volunteers. Every decision carries public health and community dignity consequences.
        </p>
      </div>

      {!isCompleted ? (
        /* ACTIVE SCENARIO CARD */
        <div className="bg-white rounded-3xl border border-sand/50 shadow-sm overflow-hidden space-y-6">
          
          {/* Scenario Top Bar */}
          <div className="bg-sand/25 px-6 py-4 border-b border-sand/40 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-forest">
                Scenario {currentScenarioIndex + 1} of {scenarios.length}
              </span>
              <span className="text-charcoal/30">•</span>
              <span className="text-xs font-semibold text-terracotta">
                {currentScenario.theme}
              </span>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              currentScenario.difficulty === 'Critical Safety'
                ? 'bg-red-100 text-red-800'
                : 'bg-sage/40 text-forest'
            }`}>
              {currentScenario.difficulty}
            </span>
          </div>

          <div className="px-6 sm:px-10 pb-8 space-y-6">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-forest">
                {currentScenario.title}
              </h2>
              <div className="p-4 rounded-2xl bg-cream/70 border border-sand/50 text-xs sm:text-sm text-charcoal/80 leading-relaxed mt-4">
                <strong>Context: </strong> {currentScenario.context}
              </div>
            </div>

            {/* The Dilemma / Question */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                The Practical Decision
              </span>
              <p className="text-base font-display font-bold text-forest">
                {currentScenario.situation}
              </p>
            </div>

            {/* Decision Choices */}
            <div className="space-y-3 pt-2">
              {currentScenario.options.map((opt) => {
                const isSelected = selectedOption?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    disabled={!!selectedOption}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all text-xs sm:text-sm flex items-start gap-3 ${
                      isSelected
                        ? opt.isResponsible
                          ? 'bg-sage/20 border-forest text-forest shadow-xs'
                          : 'bg-red-50 border-red-500 text-red-950 shadow-xs'
                        : selectedOption
                        ? 'border-sand/30 opacity-60 bg-cream/20 text-charcoal/70'
                        : 'border-sand/50 hover:bg-cream/50 text-charcoal/85 hover:border-forest/40'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {opt.id.slice(-1).toUpperCase()}
                    </span>
                    <span className="leading-relaxed font-medium">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {/* REVEALED CONSEQUENCE & FEEDBACK */}
            {selectedOption && (
              <div className={`p-6 rounded-2xl border space-y-4 animate-fade-in ${
                selectedOption.isResponsible
                  ? 'bg-sage/15 border-forest text-forest'
                  : 'bg-amber-50/80 border-amber-300 text-amber-950'
              }`}>
                <div className="flex items-center gap-2">
                  {selectedOption.isResponsible ? (
                    <CheckCircle2 className="w-5 h-5 text-forest flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0" />
                  )}
                  <h3 className="font-display font-bold text-base">
                    {selectedOption.feedbackTitle}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/90">
                  {selectedOption.explanation}
                </p>

                {selectedOption.officialReferenceNote && (
                  <div className="text-xs font-mono text-charcoal/70 border-t border-current/20 pt-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{selectedOption.officialReferenceNote}</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextScenario}
                    className="px-6 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs"
                  >
                    <span>
                      {currentScenarioIndex < scenarios.length - 1 ? 'Next Scenario' : 'View Simulation Summary'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-sage" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      ) : (
        /* SIMULATION COMPLETION SUMMARY */
        <div className="bg-white rounded-3xl border border-sand/50 shadow-md p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-forest text-sage mx-auto flex items-center justify-center shadow-lg">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-display font-black text-forest">
              Simulation Completed!
            </h2>
            <p className="text-charcoal/70 text-sm max-w-lg mx-auto leading-relaxed">
              You have completed all 6 ethical decision scenarios modeled after official FSSAI and WHO food recovery safety standards.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-cream/70 border border-sand/50 max-w-md mx-auto grid grid-cols-2 gap-4 text-center">
            <div>
              <span className="text-3xl font-extrabold font-display text-forest block">
                {history.responsibleDecisionCount}
              </span>
              <span className="text-xs text-charcoal/60 font-semibold uppercase">
                Responsible Choices
              </span>
            </div>
            <div>
              <span className="text-3xl font-extrabold font-display text-terracotta block">
                {history.totalDecisionsMade}
              </span>
              <span className="text-xs text-charcoal/60 font-semibold uppercase">
                Total Decisions Made
              </span>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-3 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-forest-light flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-sage" />
              <span>Restart Simulator</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
