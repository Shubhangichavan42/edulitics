import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  HelpCircle,
  Play
} from 'lucide-react';
import { UserProfile, College, OptionForm } from '../types';
import { MAHARASHTRA_COLLEGES } from '../data/collegesData';
import { NavTab } from './BottomNav';

interface HomeViewProps {
  userProfile: UserProfile;
  activeOptionForm: OptionForm;
  onNavigateTab: (tab: NavTab) => void;
  onOpenAICounselorWithPrompt: (prompt: string) => void;
  onSelectCollege: (college: College) => void;
  onOpenOnboarding: () => void;
  onOpenSystemStatesDemo: () => void;
  onOpenQuickAdd: (college: College) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  userProfile,
  activeOptionForm,
  onNavigateTab,
  onOpenAICounselorWithPrompt,
  onSelectCollege,
  onOpenOnboarding,
  onOpenSystemStatesDemo,
}) => {
  // Compute match count summary
  const safeCount = 14;
  const targetCount = 18;
  const aspirationalCount = 8;

  const topPicks = MAHARASHTRA_COLLEGES.slice(0, 4);

  return (
    <div className="flex flex-col w-full pb-24 animate-fadeIn">
      {/* 1. Hero Candidate Header */}
      <div className="bg-gradient-to-b from-[#000666] via-[#1a237e] to-[#072189] text-white pt-6 pb-8 px-4 sm:px-6 rounded-b-[28px] shadow-lg shadow-[#000666]/15 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#fdc003]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none -ml-16 -mb-16" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[#fdc003] text-xs font-bold uppercase tracking-wider bg-[#fdc003]/20 px-2 py-0.5 rounded-full border border-[#fdc003]/30">
                  Candidate Dashboard
                </span>
                <span className="text-white/60 text-xs font-mono">{userProfile.applicationId}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Namaste, {userProfile.fullName.split(' ')[0]}!
              </h1>
              <p className="text-white/80 text-sm mt-0.5">
                Plan Smart. Choose Better. Get Ahead with Maharashtra DTE Counseling.
              </p>
            </div>

            {/* Scorecard Hero Badge */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 flex items-center justify-between sm:justify-start gap-4 shadow-inner">
              <div className="flex flex-col">
                <span className="text-[11px] text-white/70 font-medium">MHT-CET Percentile</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-black text-[#fdc003]">
                    {userProfile.cetPercentile}
                  </span>
                  <span className="text-xs text-white/80 font-bold">%ile</span>
                </div>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div className="flex flex-col">
                <span className="text-[11px] text-white/70 font-medium">State Merit Rank</span>
                <span className="text-lg font-bold text-white">~{userProfile.cetRank.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Candidate Profile Highlights Strip */}
          <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
            <span className="bg-white/15 px-2.5 py-1 rounded-full text-white/90 font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-[#fdc003]">account_balance</span>
              {userProfile.homeUniversity} (Pune Univ)
            </span>
            <span className="bg-white/15 px-2.5 py-1 rounded-full text-white/90 font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-emerald-300">verified</span>
              {userProfile.category} Category
            </span>
            {userProfile.appliedTags.map((tag) => (
              <span key={tag} className="bg-[#fdc003] text-[#261a00] font-bold px-2.5 py-1 rounded-full">
                {tag} Quota Active
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-6 flex flex-col gap-6 w-full">
        {/* 2. Admission Chance Predictor Overview Cards */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#000666] text-[20px]">query_stats</span>
              <h2 className="text-lg font-bold text-[#191c1d]">Your Admission Chances</h2>
            </div>
            <button 
              onClick={() => onNavigateTab('predict')}
              className="text-xs font-bold text-[#000666] hover:text-[#1a237e] flex items-center gap-1 transition-colors"
            >
              Open Full Predictor <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {/* Safe card */}
            <div 
              onClick={() => onNavigateTab('predict')}
              className="bg-white rounded-2xl p-3.5 border border-emerald-100 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-95"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Safe
                </span>
                <span className="text-emerald-600 group-hover:translate-x-0.5 transition-transform text-xs">
                  <ArrowRight size={12} />
                </span>
              </div>
              <div className="text-2xl font-black text-emerald-900">{safeCount}</div>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">&gt;90% chance in Round 1</p>
            </div>

            {/* Target card */}
            <div 
              onClick={() => onNavigateTab('predict')}
              className="bg-white rounded-2xl p-3.5 border border-amber-100 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-95"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Target
                </span>
                <span className="text-amber-600 group-hover:translate-x-0.5 transition-transform text-xs">
                  <ArrowRight size={12} />
                </span>
              </div>
              <div className="text-2xl font-black text-amber-900">{targetCount}</div>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">60-85% realistic match</p>
            </div>

            {/* Aspirational card */}
            <div 
              onClick={() => onNavigateTab('predict')}
              className="bg-white rounded-2xl p-3.5 border border-blue-100 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-95"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  Dream
                </span>
                <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform text-xs">
                  <ArrowRight size={12} />
                </span>
              </div>
              <div className="text-2xl font-black text-blue-900">{aspirationalCount}</div>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">Top priority reach</p>
            </div>
          </div>
        </section>

        {/* 3. CAP Round 1 Urgent Action & Option Form Status */}
        <section className="bg-gradient-to-r from-[#edeeef] to-[#f3f4f5] border border-[#000666]/10 rounded-2xl p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#000666] text-[#fdc003] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                <Clock size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#785900] bg-[#fdc003]/25 px-2 py-0.5 rounded-md">
                    LIVE DTE ACTIVITY
                  </span>
                  <span className="text-xs text-gray-500 font-medium">CAP Round 1 Choice Filling</span>
                </div>
                <h3 className="text-sm font-bold text-[#191c1d] mt-1">
                  Draft Option Form: <span className="text-[#000666] font-extrabold">{activeOptionForm.items.length} choices</span> configured
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">
                  Form Health: <strong className="text-emerald-700">95% Balanced</strong> (4 Dream, 3 Target, 3 Safe).
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNavigateTab('forms')}
                className="w-full sm:w-auto bg-[#000666] text-white hover:bg-[#1a237e] px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-[#000666]/15 flex items-center justify-center gap-1.5 active:scale-95 transition-all"
              >
                <FileText size={14} className="text-[#fdc003]" />
                <span>Review & Order Form</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. Ask Edulitics AI Counselor (Interactive Prompts) */}
        <section className="bg-gradient-to-br from-[#000666]/5 via-[#1a237e]/5 to-transparent border border-[#000666]/15 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#000666] text-white flex items-center justify-center">
                <Sparkles size={14} className="text-[#fdc003]" />
              </div>
              <h2 className="text-sm font-bold text-[#000666]">Edulitics AI Counselor</h2>
            </div>
            <span className="text-[11px] text-gray-500 font-medium">Gemini 3.7 Flash Powered</span>
          </div>

          <p className="text-xs text-gray-600 mb-3">
            Ask complex queries regarding Maharashtra college cutoffs, TFWS seats, and option form rank strategies:
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              "Can I get PICT Computer Engineering with 98.45%ile?",
              "Compare COEP Tech E&TC vs VJTI IT",
              "How does TFWS seat allocation work in CAP Round 1?",
              "Give me top 5 colleges in Pune for AI & Data Science",
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onOpenAICounselorWithPrompt(prompt)}
                className="text-xs bg-white text-[#000666] hover:bg-[#000666] hover:text-white px-3 py-2 rounded-xl border border-[#000666]/15 shadow-xs font-medium text-left transition-all active:scale-95 flex items-center gap-1.5"
              >
                <HelpCircle size={13} className="text-[#785900] shrink-0" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 5. Top Recommended Maharashtra Colleges */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#000666] text-[20px]">recommend</span>
              <h2 className="text-base font-bold text-[#191c1d]">Top Matches for {userProfile.cetPercentile}%ile</h2>
            </div>
            <button 
              onClick={() => onNavigateTab('search')}
              className="text-xs font-bold text-[#000666] hover:text-[#1a237e] flex items-center gap-1"
            >
              View All 12 Colleges <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {topPicks.map((college) => {
              const topBranch = college.branches[0];
              const cutoff = topBranch.round2Cutoff.OPEN;
              const isSafe = userProfile.cetPercentile >= cutoff;

              return (
                <div
                  key={college.id}
                  className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                          DTE: {college.dteCode}
                        </span>
                        <span className="text-[11px] font-semibold text-gray-500">
                          {college.city}
                        </span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSafe ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {isSafe ? 'Safe Match' : 'Dream Target'}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2">
                      {college.name}
                    </h3>

                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-600">
                      <div>
                        <span className="text-gray-400 block text-[10px]">Avg Package</span>
                        <span className="font-bold text-gray-800">{college.branches[0].avgPackageLPA} LPA</span>
                      </div>
                      <div className="h-4 w-px bg-gray-200" />
                      <div>
                        <span className="text-gray-400 block text-[10px]">CS Round 2 Cutoff</span>
                        <span className="font-bold text-[#000666]">{cutoff}%ile</span>
                      </div>
                      <div className="h-4 w-px bg-gray-200" />
                      <div>
                        <span className="text-gray-400 block text-[10px]">Autonomy</span>
                        <span className="font-medium text-gray-700 line-clamp-1">{college.autonomy.split(' ')[0]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => onSelectCollege(college)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded-xl text-xs font-semibold transition-colors text-center"
                    >
                      View Details & Cutoffs
                    </button>
                    <button
                      onClick={() => onNavigateTab('predict')}
                      className="bg-[#000666] text-white hover:bg-[#1a237e] px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-colors"
                      title="Analyze with Predictor"
                    >
                      Predict
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Document Verification Tracker Mini Strip */}
        <section className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600 text-[20px]">fact_check</span>
              <h2 className="text-sm font-bold text-gray-900">CAP Documents Verification</h2>
            </div>
            <button 
              onClick={() => onNavigateTab('profile')}
              className="text-xs font-bold text-[#000666] hover:underline"
            >
              Open Checklist
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-200/60 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold block">CET Scorecard</span>
                <span className="text-[10px] text-emerald-700">Verified at FC</span>
              </div>
            </div>

            <div className="bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-200/60 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold block">Domicile / Birth</span>
                <span className="text-[10px] text-emerald-700">Verified</span>
              </div>
            </div>

            <div className="bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-200/60 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold block">10th & 12th HSC</span>
                <span className="text-[10px] text-emerald-700">Verified</span>
              </div>
            </div>

            <div className="bg-amber-50 text-amber-900 p-2.5 rounded-xl border border-amber-200/60 flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-600 shrink-0" />
              <div>
                <span className="font-bold block">EWS / Income</span>
                <span className="text-[10px] text-amber-700">Uploaded (Pending)</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Reusable Demo Launchers (Onboarding & Mockup System States) */}
        <section className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
          <button
            onClick={onOpenOnboarding}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
          >
            <Play size={13} className="text-[#000666]" />
            <span>Replay 3-Step Onboarding</span>
          </button>

          <button
            onClick={onOpenSystemStatesDemo}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-[15px] text-[#785900]">layers</span>
            <span>View Reusable System States & Toasts</span>
          </button>
        </section>
      </div>
    </div>
  );
};
