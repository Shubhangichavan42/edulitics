import React, { useState } from 'react';
import { X, ArrowRight, Check, Search, TrendingUp, FileText } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinish: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onFinish,
}) => {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: 'Find the Right College',
      description: 'Search top Maharashtra engineering institutes, explore past year cutoffs, check NAAC/NIRF ratings, and compare placements.',
      icon: 'school',
      accentColor: 'from-[#000666] to-[#1a237e]',
      badge: 'Step 1 of 3',
    },
    {
      title: 'Know Your Admission Chances',
      description: 'Input your MHT-CET percentile & reservation category to instantly view Safe, Target, and Dream college options calibrated to state CAP rounds.',
      icon: 'query_stats',
      accentColor: 'from-[#785900] to-[#fdc003]',
      badge: 'Step 2 of 3',
    },
    {
      title: 'Build Your Option Form',
      description: 'Assemble your DTE CAP preference list, analyze strategic balance with AI, prevent auto-freeze traps, and export verified choice codes.',
      icon: 'description',
      accentColor: 'from-[#000666] to-[#072189]',
      badge: 'Step 3 of 3',
    },
  ];

  const currentSlide = slides[step];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
        {/* Close / Skip button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xs font-semibold p-1"
        >
          Skip
        </button>

        {/* Hero Visual Icon Box */}
        <div className={`w-28 h-28 rounded-3xl bg-gradient-to-tr ${currentSlide.accentColor} text-white flex items-center justify-center shadow-lg mb-6 mt-4`}>
          <span className="material-symbols-outlined text-[54px] text-white">
            {currentSlide.icon}
          </span>
        </div>

        {/* Step Badge */}
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#785900] bg-[#fdc003]/20 px-3 py-1 rounded-full mb-3">
          {currentSlide.badge}
        </span>

        {/* Title & Description */}
        <h2 className="text-xl font-extrabold text-[#000666] mb-2 leading-snug">
          {currentSlide.title}
        </h2>
        <p className="text-xs text-gray-600 leading-relaxed mb-6">
          {currentSlide.description}
        </p>

        {/* Carousel Progress Indicators */}
        <div className="flex items-center gap-2 mb-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all ${
                step === i ? 'w-8 bg-[#000666]' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Next / Get Started Button */}
        <button
          onClick={handleNext}
          className="w-full bg-[#000666] hover:bg-[#1a237e] text-white font-bold py-3 px-6 rounded-2xl shadow-md shadow-[#000666]/15 flex items-center justify-center gap-2 text-sm active:scale-95 transition-all"
        >
          <span>{step === slides.length - 1 ? 'Start Counselling Plan' : 'Next Step'}</span>
          <ArrowRight size={16} className="text-[#fdc003]" />
        </button>
      </div>
    </div>
  );
};
