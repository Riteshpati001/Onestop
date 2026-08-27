import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  RotateCcw, 
  MessageCircle, 
  FileText, 
  ShoppingBag, 
  ShieldCheck,
  Compass,
  Check,
  ChevronRight
} from 'lucide-react';
import { 
  CREATION_PURPOSES, 
  EXPERIENCE_LEVELS, 
  BUDGET_TIERS, 
  getRecommendedGearPackage 
} from '../data/gearFinderRules';
import { BUSINESS_INFO } from '../data/business';
import { PageRoute } from '../types';

interface GearFinderPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEnquiry: (productSlug?: string) => void;
}

export const GearFinderPage: React.FC<GearFinderPageProps> = ({
  onNavigate,
  onOpenEnquiry
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedPurpose, setSelectedPurpose] = useState<string>('weddings');
  const [selectedExperience, setSelectedExperience] = useState<string>('Intermediate');
  const [selectedBudget, setSelectedBudget] = useState<string>('prosumer');

  const recommendation = getRecommendedGearPackage(selectedPurpose, selectedExperience, selectedBudget);

  const activePurposeObj = CREATION_PURPOSES.find(p => p.id === selectedPurpose) || CREATION_PURPOSES[0];
  const activeExpObj = EXPERIENCE_LEVELS.find(e => e.id === selectedExperience) || EXPERIENCE_LEVELS[0];
  const activeBudgetObj = BUDGET_TIERS.find(b => b.id === selectedBudget) || BUDGET_TIERS[0];

  // WhatsApp package query message
  const prefilledWhatsApp = `Hi One Stop Bhubaneswar, I completed your Gear Advisor for *${activePurposeObj.title}* (${activeExpObj.label}). 
I am looking for your package recommendation:
• Camera: ${recommendation.camera.name}
${recommendation.lens ? `• Lens: ${recommendation.lens.name}` : ''}
${recommendation.audioLighting ? `• Audio/Light: ${recommendation.audioLighting.name}` : ''}
${recommendation.accessory ? `• Accessory: ${recommendation.accessory.name}` : ''}

Could you please share availability and total bundle pricing?`;

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(prefilledWhatsApp)}`;

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2C94C]/10 border border-[#F2C94C]/30 text-xs font-mono text-[#F2C94C]">
          <Compass className="w-3.5 h-3.5" />
          <span>SIGNATURE GEAR ADVISOR</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F5F5F0]">
          Find Your Perfect Setup
        </h1>
        <p className="text-sm text-neutral-400">
          Answer 3 quick questions to discover the ideal camera, lens, and accessories tailored to your shooting style and budget.
        </p>
      </div>

      {/* Progress Stepper */}
      <div className="p-4 rounded-2xl bg-[#121212] border border-white/[0.08] max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-xs font-medium mb-3">
          <span className={step >= 1 ? 'text-[#F2C94C] font-semibold' : 'text-neutral-500'}>
            1. Purpose
          </span>
          <span className="text-neutral-600">→</span>
          <span className={step >= 2 ? 'text-[#F2C94C] font-semibold' : 'text-neutral-500'}>
            2. Experience
          </span>
          <span className="text-neutral-600">→</span>
          <span className={step >= 3 ? 'text-[#F2C94C] font-semibold' : 'text-neutral-500'}>
            3. Budget
          </span>
          <span className="text-neutral-600">→</span>
          <span className={step === 4 ? 'text-[#F2C94C] font-bold' : 'text-neutral-500'}>
            4. Recommended Kit
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#F2C94C] to-[#FDD835] transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: What are you creating? */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-1">
            <h2 className="font-display text-2xl font-bold text-white">
              Question 1: What are you creating?
            </h2>
            <p className="text-xs text-neutral-400">
              Select the primary style or medium for your photography and video work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CREATION_PURPOSES.map((purpose) => {
              const isSelected = selectedPurpose === purpose.id;
              return (
                <div
                  key={purpose.id}
                  id={`purpose-opt-${purpose.id}`}
                  onClick={() => setSelectedPurpose(purpose.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-[#181818] border-[#F2C94C] shadow-xl shadow-[#F2C94C]/10 scale-[1.02]'
                      : 'bg-[#121212] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{purpose.icon}</span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#F2C94C] border-[#F2C94C] text-[#0A0A0A]' : 'border-neutral-600'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {purpose.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {purpose.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1">
                    {purpose.primaryNeeds.slice(0, 2).map((need, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-neutral-400">
                        {need}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            <button
              id="step-1-next-btn"
              onClick={() => setStep(2)}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
            >
              <span>Continue to Experience</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: What is your experience? */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-1">
            <h2 className="font-display text-2xl font-bold text-white">
              Question 2: What's your experience level?
            </h2>
            <p className="text-xs text-neutral-400">
              Helps us determine camera ergonomics, complexity, and sensor form factor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXPERIENCE_LEVELS.map((exp) => {
              const isSelected = selectedExperience === exp.id;
              return (
                <div
                  key={exp.id}
                  id={`experience-opt-${exp.id.toLowerCase()}`}
                  onClick={() => setSelectedExperience(exp.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-3 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#181818] border-[#F2C94C] shadow-xl shadow-[#F2C94C]/10 scale-[1.02]'
                      : 'bg-[#121212] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#F2C94C]">
                        {exp.id}
                      </span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#F2C94C] border-[#F2C94C] text-[#0A0A0A]' : 'border-neutral-600'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {exp.label}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/10 text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              id="step-2-next-btn"
              onClick={() => setStep(3)}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
            >
              <span>Continue to Budget</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Budget Range */}
      {step === 3 && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-1">
            <h2 className="font-display text-2xl font-bold text-white">
              Question 3: What is your budget range?
            </h2>
            <p className="text-xs text-neutral-400">
              One Stop provides official GST invoices, brand cashbacks, and store bundle discounts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BUDGET_TIERS.map((tier) => {
              const isSelected = selectedBudget === tier.id;
              return (
                <div
                  key={tier.id}
                  id={`budget-opt-${tier.id}`}
                  onClick={() => setSelectedBudget(tier.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-3 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#181818] border-[#F2C94C] shadow-xl shadow-[#F2C94C]/10 scale-[1.02]'
                      : 'bg-[#121212] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#F2C94C]">
                        {tier.label}
                      </span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#F2C94C] border-[#F2C94C] text-[#0A0A0A]' : 'border-neutral-600'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {tier.rangeDisplay}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {tier.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setStep(2)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/10 text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              id="step-3-see-recommendation-btn"
              onClick={() => setStep(4)}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore Recommended Gear</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: RECOMMENDATION RESULT */}
      {step === 4 && (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
          
          {/* Top Result Banner */}
          <div className="p-8 rounded-3xl bg-[#121212] border border-white/10 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#F2C94C] uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Personalized Recommendation for One Stop Bhubaneswar</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {recommendation.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Designed for: <strong className="text-neutral-200">{recommendation.targetRole}</strong>
                </p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-medium border border-white/10 transition-all self-start sm:self-auto cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Change Preferences</span>
              </button>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {recommendation.description}
            </p>

            {/* Why this setup */}
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
              <h4 className="font-display text-xs font-semibold text-[#F2C94C] uppercase tracking-wider">
                Why this setup excels for your requirements:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {recommendation.whyThisSetup.map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Kit Components Grid */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-white">
              Package Equipment Breakdown ({[recommendation.camera, recommendation.lens, recommendation.audioLighting, recommendation.accessory].filter(Boolean).length} Verified Items)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* 1. Camera Body */}
              <div className="p-4 rounded-2xl bg-[#121212] border border-white/10 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#181818]">
                    <img src={recommendation.camera.heroImage} alt={recommendation.camera.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[10px] font-mono text-[#F2C94C] block uppercase">1. Primary Camera</span>
                  <h4 className="font-bold text-sm text-white line-clamp-1">{recommendation.camera.name}</h4>
                  <p className="text-[11px] text-neutral-400 line-clamp-2">{recommendation.camera.tagline}</p>
                </div>
                <button
                  onClick={() => onNavigate({ page: 'product-detail', productSlug: recommendation.camera.slug })}
                  className="w-full py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-200 text-xs font-medium text-center"
                >
                  View Camera Specs
                </button>
              </div>

              {/* 2. Lens */}
              {recommendation.lens && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-white/10 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#181818]">
                      <img src={recommendation.lens.heroImage} alt={recommendation.lens.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-mono text-[#F2C94C] block uppercase">2. Recommended Optics</span>
                    <h4 className="font-bold text-sm text-white line-clamp-1">{recommendation.lens.name}</h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-2">{recommendation.lens.tagline}</p>
                  </div>
                  <button
                    onClick={() => onNavigate({ page: 'product-detail', productSlug: recommendation.lens!.slug })}
                    className="w-full py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-200 text-xs font-medium text-center"
                  >
                    View Lens Specs
                  </button>
                </div>
              )}

              {/* 3. Audio / Lighting */}
              {recommendation.audioLighting && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-white/10 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#181818]">
                      <img src={recommendation.audioLighting.heroImage} alt={recommendation.audioLighting.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-mono text-[#F2C94C] block uppercase">3. Audio / Studio Light</span>
                    <h4 className="font-bold text-sm text-white line-clamp-1">{recommendation.audioLighting.name}</h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-2">{recommendation.audioLighting.tagline}</p>
                  </div>
                  <button
                    onClick={() => onNavigate({ page: 'product-detail', productSlug: recommendation.audioLighting!.slug })}
                    className="w-full py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-200 text-xs font-medium text-center"
                  >
                    View Audio/Light Specs
                  </button>
                </div>
              )}

              {/* 4. Accessory / Media */}
              {recommendation.accessory && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-white/10 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#181818]">
                      <img src={recommendation.accessory.heroImage} alt={recommendation.accessory.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-mono text-[#F2C94C] block uppercase">4. Pro Field Accessory</span>
                    <h4 className="font-bold text-sm text-white line-clamp-1">{recommendation.accessory.name}</h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-2">{recommendation.accessory.tagline}</p>
                  </div>
                  <button
                    onClick={() => onNavigate({ page: 'product-detail', productSlug: recommendation.accessory!.slug })}
                    className="w-full py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-neutral-200 text-xs font-medium text-center"
                  >
                    View Accessory Specs
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* Action CTAs for Full Package */}
          <div className="p-8 rounded-3xl bg-[#121212] border border-[#F2C94C]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-mono text-[#F2C94C]">READY TO LEVEL UP YOUR PRODUCTION?</span>
              <h3 className="font-display text-2xl font-bold text-white">
                Get an In-Store Package Quotation
              </h3>
              <p className="text-xs text-neutral-400 max-w-md">
                One Stop provides custom bundle pricing, hands-on demo scheduling at Bapuji Nagar, and GST tax invoice assistance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <a
                id="gear-finder-whatsapp-quote-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/30 transition-all text-center"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Send Kit Query on WhatsApp</span>
              </a>

              <button
                id="gear-finder-formal-quote-btn"
                onClick={() => onOpenEnquiry(recommendation.title)}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F2C94C] hover:bg-[#FDD835] text-[#0A0A0A] font-bold text-xs shadow-lg shadow-[#F2C94C]/20 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Request Quotation Form</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
