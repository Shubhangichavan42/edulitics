import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  MapPin, 
  Sparkles, 
  Briefcase, 
  DollarSign, 
  PlusCircle, 
  Check, 
  ExternalLink,
  GraduationCap,
  Award,
  Users
} from 'lucide-react';
import { College, CollegeBranch, Category, UserProfile } from '../types';
import { formatChoiceCode } from '../utils/predictorUtils';

interface CollegeDetailModalProps {
  college: College | null;
  onClose: () => void;
  userProfile: UserProfile;
  onAddBranchToOptionForm: (college: College, branch: CollegeBranch) => void;
  onOpenAICounselorWithPrompt: (prompt: string) => void;
  addedChoiceCodes: Set<string>;
}

export const CollegeDetailModal: React.FC<CollegeDetailModalProps> = ({
  college,
  onClose,
  userProfile,
  onAddBranchToOptionForm,
  onOpenAICounselorWithPrompt,
  addedChoiceCodes,
}) => {
  const [activeTab, setActiveTab] = useState<'cutoffs' | 'placements' | 'overview' | 'fees'>('cutoffs');
  const [selectedCategory, setSelectedCategory] = useState<Category>(userProfile.category || 'OPEN');

  if (!college) return null;

  const categories: Category[] = ['OPEN', 'OBC', 'EWS', 'TFWS', 'SC', 'ST', 'SEBC', 'VJNT'];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200">
        {/* Header Strip */}
        <div className="bg-gradient-to-r from-[#000666] via-[#1a237e] to-[#072189] text-white p-5 flex flex-col gap-2 relative shadow-md">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white/20 text-[#fdc003]">
              DTE Code: {college.dteCode}
            </span>
            <span className="text-xs text-white/80 flex items-center gap-1 font-medium">
              <MapPin size={13} className="text-[#fdc003]" />
              {college.city} • {college.university}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 border border-emerald-400/40">
              NAAC {college.naacGrade}
            </span>
            {college.nirfRank && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-200 border border-amber-400/40">
                NIRF #{college.nirfRank}
              </span>
            )}
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug pr-8">
            {college.name}
          </h2>

          <p className="text-xs text-white/80 line-clamp-1">
            {college.autonomy} • Established in {college.estYear}
          </p>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-2 gap-2 text-xs font-bold overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('cutoffs')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'cutoffs'
                ? 'border-[#000666] text-[#000666]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <GraduationCap size={15} />
            <span>Cutoffs Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('placements')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'placements'
                ? 'border-[#000666] text-[#000666]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Briefcase size={15} />
            <span>Placements & Packages</span>
          </button>

          <button
            onClick={() => setActiveTab('fees')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'fees'
                ? 'border-[#000666] text-[#000666]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <DollarSign size={15} />
            <span>Fees & Seats</span>
          </button>

          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'border-[#000666] text-[#000666]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Building2 size={15} />
            <span>Campus Overview</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-white text-xs">
          {/* TAB 1: CUTOFF MATRIX */}
          {activeTab === 'cutoffs' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#f8f9fa] p-3 rounded-2xl border border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 font-bold">Category View:</span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as Category)}
                    className="bg-white font-bold text-[#000666] py-1 px-2.5 rounded-lg border border-gray-200 shadow-2xs"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => onOpenAICounselorWithPrompt(`What are my chances for ${college.shortName} at ${userProfile.cetPercentile}%ile (${selectedCategory})?`)}
                  className="text-xs text-[#000666] font-bold hover:underline flex items-center gap-1"
                >
                  <Sparkles size={13} className="text-[#fdc003]" />
                  <span>Analyze with AI Counselor</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-gray-200 rounded-2xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-[11px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      <th className="p-3">Branch & Choice Code</th>
                      <th className="p-3 text-center">Round 1</th>
                      <th className="p-3 text-center">Round 2</th>
                      <th className="p-3 text-center">Round 3</th>
                      <th className="p-3 text-right">Option Form</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {college.branches.map((branch) => {
                      const r1 = branch.round1Cutoff[selectedCategory] || branch.round1Cutoff.OPEN;
                      const r2 = branch.round2Cutoff[selectedCategory] || branch.round2Cutoff.OPEN;
                      const r3 = branch.round3Cutoff[selectedCategory] || branch.round3Cutoff.OPEN;
                      const isAdded = addedChoiceCodes.has(branch.choiceCode);

                      return (
                        <tr key={branch.choiceCode} className="hover:bg-gray-50/80 transition-colors">
                          <td className="p-3">
                            <span className="font-bold text-gray-900 block">{branch.name}</span>
                            <span className="text-[11px] font-mono text-gray-500">
                              {formatChoiceCode(branch.choiceCode)} ({branch.totalSeats} seats)
                            </span>
                          </td>
                          <td className="p-3 text-center font-bold text-gray-800">{r1.toFixed(2)}%</td>
                          <td className="p-3 text-center font-bold text-[#000666] bg-[#000666]/5">{r2.toFixed(2)}%</td>
                          <td className="p-3 text-center font-bold text-gray-800">{r3.toFixed(2)}%</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => onAddBranchToOptionForm(college, branch)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                                isAdded
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : 'bg-[#000666] text-white hover:bg-[#1a237e]'
                              }`}
                            >
                              {isAdded ? 'In Form' : '+ Add'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: PLACEMENTS */}
          {activeTab === 'placements' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <span className="text-emerald-700 font-bold block text-[11px]">Highest Package</span>
                  <span className="text-2xl font-black text-emerald-950">{college.branches[0].highestPackageLPA} LPA</span>
                  <span className="text-[10px] text-emerald-600 block mt-0.5">Offered by Tier 1 Product MNC</span>
                </div>

                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200">
                  <span className="text-blue-700 font-bold block text-[11px]">Average Package</span>
                  <span className="text-2xl font-black text-blue-950">{college.branches[0].avgPackageLPA} LPA</span>
                  <span className="text-[10px] text-blue-600 block mt-0.5">Across CS / IT / Tech branches</span>
                </div>

                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 col-span-2 sm:col-span-1">
                  <span className="text-amber-700 font-bold block text-[11px]">Placement Rate</span>
                  <span className="text-2xl font-black text-amber-950">92%+</span>
                  <span className="text-[10px] text-amber-600 block mt-0.5">Eligible registered students</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Top Hiring Partners & Recruiters:</h3>
                <div className="flex flex-wrap gap-2">
                  {college.topRecruiters.map((r, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-gray-100 text-gray-800 font-semibold border border-gray-200 shadow-2xs"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FEES & SEATS */}
          {activeTab === 'fees' && (
            <div className="flex flex-col gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex flex-col gap-2">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">Open / General Annual Tuition Fees:</span>
                  <strong className="text-base text-gray-900">₹{(college.feesPerYear).toLocaleString()} / year</strong>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">OBC / EBC (50% Concession):</span>
                  <strong className="text-emerald-700">₹{(college.feesPerYear * 0.5).toLocaleString()} / year</strong>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">TFWS (100% Tuition Fee Waiver):</span>
                  <strong className="text-emerald-700">₹15,000 / year (Dev Fee Only)</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">SC / ST / VJNT Concession:</span>
                  <strong className="text-emerald-700">100% Tuition + Exam Fee Waiver</strong>
                </div>
              </div>

              <div className="bg-emerald-50 text-emerald-950 p-3 rounded-2xl border border-emerald-200">
                <strong className="block mb-1">Hostel & Accommodation:</strong>
                <p className="text-emerald-800">
                  {college.hostelAvailable 
                    ? `On-campus hostel available for both Boys and Girls with mess facilities (~₹45,000/yr). Merit-based allotment via college portal.`
                    : `Day scholar institute. Abundant private PG and hostel accommodation available within 1 km radius.`}
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Key Highlights:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {college.highlights.map((h, i) => (
                    <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-200 font-medium text-gray-800 flex items-center gap-2">
                      <Award size={15} className="text-[#000666] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <a
                  href={`https://${college.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#000666] font-bold hover:underline flex items-center gap-1"
                >
                  <span>Visit Official Institute Website ({college.website})</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
