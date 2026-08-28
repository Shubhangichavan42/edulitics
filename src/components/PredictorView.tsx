import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  PlusCircle, 
  Check, 
  ArrowRight,
  TrendingUp,
  MapPin,
  Sliders
} from 'lucide-react';
import { UserProfile, Category, University, College, CollegeBranch, LikelihoodLevel } from '../types';
import { generateFullPredictions, formatChoiceCode } from '../utils/predictorUtils';

interface PredictorViewProps {
  userProfile: UserProfile;
  onAddBranchToOptionForm: (college: College, branch: CollegeBranch) => void;
  onOpenAICounselorWithPrompt: (prompt: string) => void;
  onSelectCollege: (college: College) => void;
  addedChoiceCodes: Set<string>;
}

export const PredictorView: React.FC<PredictorViewProps> = ({
  userProfile,
  onAddBranchToOptionForm,
  onOpenAICounselorWithPrompt,
  onSelectCollege,
  addedChoiceCodes,
}) => {
  const [percentile, setPercentile] = useState<number>(userProfile.cetPercentile || 98.45);
  const [category, setCategory] = useState<Category>(userProfile.category || 'OPEN');
  const [university, setUniversity] = useState<University>(userProfile.homeUniversity || 'SPPU');
  const [branchFilter, setBranchFilter] = useState<string>('All');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [activeLikelihoodTab, setActiveLikelihoodTab] = useState<LikelihoodLevel | 'All'>('All');

  // Compute approximate state merit rank based on percentile
  const estimatedRank = useMemo(() => {
    const raw = Math.round(((100 - percentile) / 100) * 250000);
    return Math.max(1, raw);
  }, [percentile]);

  const predictions = useMemo(() => {
    return generateFullPredictions(
      percentile,
      category,
      university,
      cityFilter,
      branchFilter
    );
  }, [percentile, category, university, cityFilter, branchFilter]);

  const safeResults = useMemo(() => predictions.filter(p => p.likelihood === 'Safe'), [predictions]);
  const targetResults = useMemo(() => predictions.filter(p => p.likelihood === 'Target'), [predictions]);
  const aspirationalResults = useMemo(() => predictions.filter(p => p.likelihood === 'Aspirational'), [predictions]);

  const displayedResults = useMemo(() => {
    if (activeLikelihoodTab === 'All') return predictions;
    return predictions.filter(p => p.likelihood === activeLikelihoodTab);
  }, [predictions, activeLikelihoodTab]);

  return (
    <div className="flex flex-col w-full pb-28 px-4 sm:px-6 max-w-5xl mx-auto pt-4 animate-fadeIn">
      {/* Top Banner & Title */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-[#000666] text-[#fdc003] flex items-center justify-center shadow-xs">
            <span className="material-symbols-outlined text-[20px]">query_stats</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#000666] tracking-tight">
            MHT-CET Rank & College Predictor
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-600">
          Know your admission chances categorized into <strong>Safe</strong>, <strong>Target</strong>, and <strong>Aspirational</strong> options based on official Maharashtra CAP Round cutoffs.
        </p>
      </div>

      {/* Interactive Controls & Parameters Box */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-gray-200/90 shadow-sm mb-6 flex flex-col gap-4">
        {/* Percentile Slider & Estimated Rank */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>Candidate MHT-CET Percentile</span>
            </label>
            <div className="flex items-baseline gap-2">
              <span className="text-xs text-gray-500 font-medium">Est. Rank: <strong className="text-gray-900">~{estimatedRank.toLocaleString()}</strong></span>
              <div className="bg-[#000666]/10 px-3 py-1 rounded-xl text-lg font-black text-[#000666]">
                {percentile.toFixed(2)} %ile
              </div>
            </div>
          </div>

          <input
            type="range"
            min="60.00"
            max="99.99"
            step="0.05"
            value={percentile}
            onChange={(e) => setPercentile(parseFloat(e.target.value))}
            className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#000666]"
          />
          <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
            <span>60.00%ile (Tier 3)</span>
            <span>85.00%ile</span>
            <span>95.00%ile</span>
            <span>98.00%ile (Top Pune/Mum)</span>
            <span>99.99%ile (COEP/VJTI CS)</span>
          </div>
        </div>

        {/* Category & University Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-gray-100 text-xs">
          <div>
            <label className="text-[11px] font-bold text-gray-500 block mb-1">Candidature Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full bg-gray-50 font-bold text-gray-900 py-2 px-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#000666]/20 focus:outline-none"
            >
              <option value="OPEN">OPEN (General)</option>
              <option value="OBC">OBC (Other Backward)</option>
              <option value="EWS">EWS (10% Economical)</option>
              <option value="TFWS">TFWS (Tuition Waiver)</option>
              <option value="SC">SC (Scheduled Caste)</option>
              <option value="ST">ST (Scheduled Tribe)</option>
              <option value="SEBC">SEBC (Socially & Ed.)</option>
              <option value="VJNT">VJ/NT (Vimukta Jati)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-500 block mb-1">Home University</label>
            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value as University)}
              className="w-full bg-gray-50 font-bold text-gray-900 py-2 px-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#000666]/20 focus:outline-none"
            >
              <option value="SPPU">SPPU (Pune Univ)</option>
              <option value="MU">MU (Mumbai Univ)</option>
              <option value="SU">SU (Shivaji Sangli/Kolhapur)</option>
              <option value="BAMU">BAMU (Aurangabad)</option>
              <option value="RTMNU">RTMNU (Nagpur)</option>
              <option value="DBATU">DBATU (Lonere)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-500 block mb-1">Branch Focus</label>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full bg-gray-50 font-bold text-gray-900 py-2 px-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#000666]/20 focus:outline-none"
            >
              <option value="All">All Disciplines</option>
              <option value="CS">Computer Engg</option>
              <option value="IT">Information Tech</option>
              <option value="AIDS">AI & Data Science</option>
              <option value="AIML">AI & ML</option>
              <option value="ENTC">Electronics & Telecom</option>
              <option value="MECH">Mechanical Engg</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-500 block mb-1">City Filter</label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full bg-gray-50 font-bold text-gray-900 py-2 px-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#000666]/20 focus:outline-none"
            >
              <option value="All">All Maharashtra</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Nagpur">Nagpur</option>
              <option value="Chhatrapati Sambhajinagar">Sambhajinagar</option>
              <option value="Sangli">Sangli</option>
            </select>
          </div>
        </div>
      </div>

      {/* Likelihood Summary Tabs Strip */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <button
          onClick={() => setActiveLikelihoodTab('All')}
          className={`py-2.5 px-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
            activeLikelihoodTab === 'All'
              ? 'bg-[#000666] text-white shadow-sm'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <span className="text-[10px] uppercase font-semibold text-gray-400">Total Matches</span>
          <span className="text-base font-black">{predictions.length}</span>
        </button>

        <button
          onClick={() => setActiveLikelihoodTab('Safe')}
          className={`py-2.5 px-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
            activeLikelihoodTab === 'Safe'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-emerald-800 hover:bg-emerald-50 border border-emerald-200'
          }`}
        >
          <span className="text-[10px] uppercase font-semibold text-emerald-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Safe (&gt;90%)
          </span>
          <span className="text-base font-black">{safeResults.length}</span>
        </button>

        <button
          onClick={() => setActiveLikelihoodTab('Target')}
          className={`py-2.5 px-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
            activeLikelihoodTab === 'Target'
              ? 'bg-amber-700 text-white shadow-sm'
              : 'bg-white text-amber-800 hover:bg-amber-50 border border-amber-200'
          }`}
        >
          <span className="text-[10px] uppercase font-semibold text-amber-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Target (60-85%)
          </span>
          <span className="text-base font-black">{targetResults.length}</span>
        </button>

        <button
          onClick={() => setActiveLikelihoodTab('Aspirational')}
          className={`py-2.5 px-3 rounded-2xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-0.5 ${
            activeLikelihoodTab === 'Aspirational'
              ? 'bg-blue-700 text-white shadow-sm'
              : 'bg-white text-blue-800 hover:bg-blue-50 border border-blue-200'
          }`}
        >
          <span className="text-[10px] uppercase font-semibold text-blue-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Dream Reach
          </span>
          <span className="text-base font-black">{aspirationalResults.length}</span>
        </button>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
        <span>
          Showing <strong>{displayedResults.length}</strong> college choices for <strong>{percentile}%ile ({category})</strong>
        </span>
        <button
          onClick={() => onOpenAICounselorWithPrompt(`Can you recommend the best option form structure for ${percentile}%ile ${category} in ${university}?`)}
          className="text-[#000666] font-bold hover:underline flex items-center gap-1"
        >
          <Sparkles size={12} className="text-[#fdc003]" />
          <span>Ask AI Strategy</span>
        </button>
      </div>

      {/* Prediction Result Cards */}
      <div className="flex flex-col gap-3.5">
        {displayedResults.map((item, idx) => {
          const { college, branch, closingPercentile, likelihood, likelihoodScore, diff, reason } = item;
          const isAdded = addedChoiceCodes.has(branch.choiceCode);

          // Likelihood visual tokens
          let badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-200';
          let gaugeColor = 'bg-emerald-500';
          let diffColor = 'text-emerald-700';

          if (likelihood === 'Target') {
            badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
            gaugeColor = 'bg-amber-500';
            diffColor = 'text-amber-700';
          } else if (likelihood === 'Aspirational') {
            badgeBg = 'bg-blue-50 text-blue-800 border-blue-200';
            gaugeColor = 'bg-blue-500';
            diffColor = 'text-blue-700';
          }

          return (
            <div
              key={`${branch.choiceCode}-${idx}`}
              className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:shadow-md transition-all flex flex-col gap-3"
            >
              {/* Card Top Strip */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                      Choice Code: {formatChoiceCode(branch.choiceCode)}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
                      <MapPin size={12} className="text-gray-400" />
                      {college.city}
                    </span>
                    <span className="text-[10px] font-medium text-gray-500">
                      {college.autonomy.split(' ')[0]}
                    </span>
                  </div>

                  <h3 
                    onClick={() => onSelectCollege(college)}
                    className="text-base font-bold text-gray-900 hover:text-[#000666] cursor-pointer transition-colors leading-snug"
                  >
                    {college.shortName} - <span className="text-[#000666]">{branch.name}</span>
                  </h3>
                </div>

                {/* Match Probability Badge */}
                <div className={`px-3 py-1.5 rounded-xl border text-right shrink-0 flex flex-col items-end ${badgeBg}`}>
                  <div className="flex items-center gap-1 font-extrabold text-xs">
                    <span className="material-symbols-outlined text-[14px]">
                      {likelihood === 'Safe' ? 'verified' : likelihood === 'Target' ? 'trending_up' : 'star'}
                    </span>
                    <span>{likelihood} ({likelihoodScore}%)</span>
                  </div>
                  <span className="text-[10px] font-semibold opacity-80">
                    {diff >= 0 ? `+${diff.toFixed(2)}%ile above cutoff` : `${diff.toFixed(2)}%ile below cutoff`}
                  </span>
                </div>
              </div>

              {/* Percentile Comparison Visual Metric */}
              <div className="bg-[#f8f9fa] rounded-xl p-3 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-gray-400 block text-[10px]">Your Score</span>
                    <strong className="text-gray-900 text-sm">{percentile.toFixed(2)}%ile</strong>
                  </div>
                  <span className="text-gray-300 font-bold text-lg">vs</span>
                  <div>
                    <span className="text-gray-400 block text-[10px]">{category} Round 2 Cutoff</span>
                    <strong className="text-[#000666] text-sm">{closingPercentile.toFixed(2)}%ile</strong>
                  </div>
                  <div className="h-6 w-px bg-gray-200" />
                  <div>
                    <span className="text-gray-400 block text-[10px]">Placement Avg</span>
                    <strong className="text-gray-800">{branch.avgPackageLPA} LPA</strong>
                  </div>
                </div>

                {/* Score Differential Pill */}
                <div className="flex items-center gap-2">
                  <div className="w-24 sm:w-32 bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${gaugeColor}`}
                      style={{ width: `${Math.min(100, Math.max(10, likelihoodScore))}%` }}
                    />
                  </div>
                  <span className={`font-mono font-bold text-xs ${diffColor}`}>
                    {diff >= 0 ? `+${diff.toFixed(2)}` : diff.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Rationale explanation text */}
              <p className="text-xs text-gray-600 bg-white border-l-2 border-[#000666]/30 pl-2.5 py-0.5">
                {reason}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => onOpenAICounselorWithPrompt(`What are the placement and curriculum prospects of ${branch.name} at ${college.shortName}?`)}
                  className="text-xs font-semibold text-[#000666] hover:text-[#1a237e] flex items-center gap-1 transition-colors"
                >
                  <Sparkles size={13} className="text-[#fdc003]" />
                  <span>Ask AI Details</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectCollege(college)}
                    className="text-xs text-gray-600 hover:text-gray-900 font-medium px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    View College
                  </button>

                  <button
                    onClick={() => onAddBranchToOptionForm(college, branch)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 ${
                      isAdded
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-[#000666] text-white hover:bg-[#1a237e] shadow-xs'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check size={13} className="text-emerald-600" />
                        <span>In Option Form</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle size={13} className="text-[#fdc003]" />
                        <span>+ Add to Form</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
