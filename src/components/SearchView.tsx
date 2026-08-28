import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  Bookmark, 
  BookmarkCheck, 
  PlusCircle, 
  Check, 
  ExternalLink,
  ChevronDown,
  Building2,
  MapPin,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { College, CollegeBranch, Category, UserProfile } from '../types';
import { MAHARASHTRA_COLLEGES } from '../data/collegesData';
import { getBranchCutoffForCategory } from '../utils/predictorUtils';

interface SearchViewProps {
  userProfile: UserProfile;
  onSelectCollege: (college: College) => void;
  onToggleSaveCollege: (collegeId: string) => void;
  onAddBranchToOptionForm: (college: College, branch: CollegeBranch) => void;
  onOpenCompare: (selectedColleges: College[]) => void;
  addedChoiceCodes: Set<string>;
}

export const SearchView: React.FC<SearchViewProps> = ({
  userProfile,
  onSelectCollege,
  onToggleSaveCollege,
  onAddBranchToOptionForm,
  onOpenCompare,
  addedChoiceCodes,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedBranch, setSelectedBranch] = useState<string>('All');
  const [selectedAutonomy, setSelectedAutonomy] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<Category>(userProfile.category);
  const [selectedRound, setSelectedRound] = useState<1 | 2 | 3>(2);
  const [maxFees, setMaxFees] = useState<number>(250000);
  const [sortBy, setSortBy] = useState<'cutoff' | 'nirf' | 'package' | 'fees'>('cutoff');
  const [expandedCollegeId, setExpandedCollegeId] = useState<string | null>(MAHARASHTRA_COLLEGES[0]?.id || null);
  
  // Compare colleges selection (max 3)
  const [compareList, setCompareList] = useState<string[]>([]);

  const cities = ['All', 'Pune', 'Mumbai', 'Nagpur', 'Chhatrapati Sambhajinagar', 'Sangli'];
  const branchCodes = ['All', 'CS', 'IT', 'AIDS', 'AIML', 'ENTC', 'MECH'];
  const autonomies = ['All', 'Government Autonomous', 'Private Autonomous', 'Government Aided'];
  const categories: Category[] = ['OPEN', 'OBC', 'EWS', 'TFWS', 'SC', 'ST', 'SEBC', 'VJNT'];

  const filteredColleges = useMemo(() => {
    return MAHARASHTRA_COLLEGES.filter((college) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = college.name.toLowerCase().includes(q) || college.shortName.toLowerCase().includes(q);
        const matchesCode = college.dteCode.includes(q);
        const matchesCity = college.city.toLowerCase().includes(q);
        const matchesBranch = college.branches.some(b => b.name.toLowerCase().includes(q) || b.shortCode.toLowerCase().includes(q));
        if (!matchesName && !matchesCode && !matchesCity && !matchesBranch) return false;
      }

      // 2. City
      if (selectedCity !== 'All' && college.city !== selectedCity) {
        return false;
      }

      // 3. Autonomy
      if (selectedAutonomy !== 'All' && !college.autonomy.includes(selectedAutonomy)) {
        return false;
      }

      // 4. Branch Filter
      if (selectedBranch !== 'All') {
        const hasBranch = college.branches.some(b => b.shortCode.toUpperCase() === selectedBranch.toUpperCase());
        if (!hasBranch) return false;
      }

      // 5. Fees Filter
      if (college.feesPerYear > maxFees) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'cutoff') {
        const cutoffA = getBranchCutoffForCategory(a.branches[0], selectedCategory, selectedRound);
        const cutoffB = getBranchCutoffForCategory(b.branches[0], selectedCategory, selectedRound);
        return cutoffB - cutoffA;
      }
      if (sortBy === 'nirf') {
        return (a.nirfRank || 999) - (b.nirfRank || 999);
      }
      if (sortBy === 'package') {
        return b.branches[0].avgPackageLPA - a.branches[0].avgPackageLPA;
      }
      if (sortBy === 'fees') {
        return a.feesPerYear - b.feesPerYear;
      }
      return 0;
    });
  }, [searchQuery, selectedCity, selectedBranch, selectedAutonomy, maxFees, sortBy, selectedCategory, selectedRound]);

  const handleToggleCompare = (collegeId: string) => {
    if (compareList.includes(collegeId)) {
      setCompareList(compareList.filter(id => id !== collegeId));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 colleges simultaneously.');
        return;
      }
      setCompareList([...compareList, collegeId]);
    }
  };

  const handleLaunchCompare = () => {
    const colleges = MAHARASHTRA_COLLEGES.filter(c => compareList.includes(c.id));
    onOpenCompare(colleges);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCity('All');
    setSelectedBranch('All');
    setSelectedAutonomy('All');
    setMaxFees(250000);
    setSortBy('cutoff');
  };

  return (
    <div className="flex flex-col w-full pb-28 px-4 sm:px-6 max-w-5xl mx-auto pt-4 animate-fadeIn">
      {/* Header Title */}
      <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#000666] tracking-tight">
          Maharashtra College Directory
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          Search DTE engineering institutes, historical CAP cutoffs, seat matrices, and fees structure.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by college name, DTE code (e.g. 6006), city, or branch..."
          className="w-full bg-white text-gray-900 rounded-2xl py-3 pl-11 pr-10 text-sm border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#000666]/20 transition-all placeholder:text-gray-400"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        )}
      </div>

      {/* Filter Chips Strips */}
      <div className="flex flex-col gap-2.5 mb-4 bg-[#f8f9fa] p-3 rounded-2xl border border-gray-200/80 shadow-xs">
        {/* City Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <MapPin size={12} className="text-[#000666]" /> City:
          </span>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all active:scale-95 ${
                selectedCity === city
                  ? 'bg-[#000666] text-white shadow-xs font-semibold'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Branch Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Building2 size={12} className="text-[#785900]" /> Branch:
          </span>
          {branchCodes.map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBranch(b)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all active:scale-95 ${
                selectedBranch === b
                  ? 'bg-[#785900] text-white shadow-xs font-semibold'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Category & Round Selector Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-200 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-medium">Cutoff Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category)}
              className="bg-white font-bold text-[#000666] py-1 px-2.5 rounded-lg border border-gray-200 focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-medium">CAP Round:</span>
            <div className="inline-flex rounded-lg bg-gray-100 p-0.5 border border-gray-200">
              {([1, 2, 3] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setSelectedRound(r)}
                  className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all ${
                    selectedRound === r
                      ? 'bg-[#000666] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Round {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-gray-500 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white font-semibold text-gray-800 py-1 px-2 rounded-lg border border-gray-200 focus:outline-none"
            >
              <option value="cutoff">Highest Cutoff</option>
              <option value="nirf">NIRF Ranking</option>
              <option value="package">Average Package</option>
              <option value="fees">Lowest Fees</option>
            </select>
          </div>
        </div>
      </div>

      {/* Floating Compare Action Bar if colleges selected */}
      {compareList.length > 0 && (
        <div className="sticky top-20 z-30 bg-[#000666] text-white p-3 rounded-2xl shadow-lg flex items-center justify-between mb-4 animate-bounce-short">
          <div className="flex items-center gap-2">
            <span className="bg-[#fdc003] text-[#261a00] text-xs font-bold px-2 py-0.5 rounded-full">
              {compareList.length}/3
            </span>
            <span className="text-xs font-medium">Colleges selected for side-by-side comparison</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCompareList([])}
              className="text-xs text-white/70 hover:text-white underline px-2 py-1"
            >
              Clear
            </button>
            <button
              onClick={handleLaunchCompare}
              className="bg-[#fdc003] text-[#261a00] hover:bg-[#fabd00] font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-xs transition-all active:scale-95"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* Results Count Strip */}
      <div className="flex items-center justify-between mb-3 text-xs text-gray-500 font-medium">
        <span>Showing <strong>{filteredColleges.length}</strong> institutes matching criteria</span>
        {(selectedCity !== 'All' || selectedBranch !== 'All' || searchQuery) && (
          <button
            onClick={resetFilters}
            className="text-[#000666] font-bold hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* 2. Colleges List */}
      {filteredColleges.length === 0 ? (
        /* Empty State Matching Mockup */
        <div className="bg-white rounded-3xl p-8 sm:p-12 flex flex-col items-center text-center border border-gray-200 shadow-sm mt-4">
          <div className="w-24 h-24 rounded-full bg-[#dee0ff] mb-4 flex items-center justify-center text-[#000666]">
            <span className="material-symbols-outlined text-[44px]">travel_explore</span>
          </div>
          <h3 className="text-lg font-bold text-[#000666] mb-1">No colleges found</h3>
          <p className="text-xs text-gray-500 max-w-xs mb-6">
            We couldn't find any matches for your current search criteria. Try loosening your filters or resetting search parameters.
          </p>
          <button
            onClick={resetFilters}
            className="bg-[#000666] text-white font-semibold text-xs px-6 py-3 rounded-full shadow-md shadow-[#000666]/15 hover:bg-[#1a237e] active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">filter_alt_off</span>
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredColleges.map((college) => {
            const isSaved = userProfile.savedCollegeIds.includes(college.id);
            const isExpanded = expandedCollegeId === college.id;
            const isComparing = compareList.includes(college.id);

            return (
              <div
                key={college.id}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                {/* College Header Card */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-[#000666]/10 text-[#000666]">
                          DTE: {college.dteCode}
                        </span>
                        <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                          <MapPin size={12} className="text-gray-400" />
                          {college.city} ({college.university})
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                          {college.autonomy}
                        </span>
                        {college.nirfRank && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                            NIRF #{college.nirfRank}
                          </span>
                        )}
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          NAAC {college.naacGrade}
                        </span>
                      </div>

                      <h2 
                        onClick={() => onSelectCollege(college)}
                        className="text-base sm:text-lg font-bold text-gray-900 hover:text-[#000666] cursor-pointer transition-colors leading-snug"
                      >
                        {college.name}
                      </h2>

                      {/* Quick Meta Strip */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-600">
                        <div>
                          <span className="text-gray-400">Fees/Year: </span>
                          <strong className="text-gray-800">₹{(college.feesPerYear).toLocaleString()}</strong>
                        </div>
                        <div>
                          <span className="text-gray-400">Est. Year: </span>
                          <strong className="text-gray-800">{college.estYear}</strong>
                        </div>
                        <div>
                          <span className="text-gray-400">Hostel: </span>
                          <strong className="text-emerald-700">{college.hostelAvailable ? 'Available' : 'Day Scholar'}</strong>
                        </div>
                        <div>
                          <span className="text-gray-400">Rating: </span>
                          <strong className="text-[#785900]">★ {college.rating}</strong> ({college.reviewCount})
                        </div>
                      </div>
                    </div>

                    {/* Bookmark & Compare action buttons */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        onClick={() => onToggleSaveCollege(college.id)}
                        className={`p-2 rounded-xl border transition-all active:scale-90 ${
                          isSaved
                            ? 'bg-[#000666] text-[#fdc003] border-[#000666]'
                            : 'bg-gray-50 text-gray-400 border-gray-200 hover:text-gray-700'
                        }`}
                        title={isSaved ? "Saved in Profile" : "Save to Favorites"}
                      >
                        {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                      </button>

                      <label className="flex items-center gap-1 text-[11px] text-gray-600 cursor-pointer font-medium select-none">
                        <input
                          type="checkbox"
                          checked={isComparing}
                          onChange={() => handleToggleCompare(college.id)}
                          className="rounded text-[#000666] focus:ring-0"
                        />
                        <span>Compare</span>
                      </label>
                    </div>
                  </div>

                  {/* Highlights pills */}
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-100">
                    {college.highlights.map((h, i) => (
                      <span key={i} className="text-[11px] bg-gray-50 text-gray-700 px-2 py-0.5 rounded-md border border-gray-100">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Branches Expansion Toggle */}
                  <div className="flex items-center justify-between mt-4">
                    <button
                      onClick={() => setExpandedCollegeId(isExpanded ? null : college.id)}
                      className="text-xs font-bold text-[#000666] hover:text-[#1a237e] flex items-center gap-1"
                    >
                      <span>{college.branches.length} Engineering Disciplines</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <button
                      onClick={() => onSelectCollege(college)}
                      className="text-xs text-gray-600 hover:text-[#000666] font-semibold flex items-center gap-1"
                    >
                      <span>Full Cutoff & Placement Report</span>
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>

                {/* Expanded Branch List & Choice Codes */}
                {isExpanded && (
                  <div className="bg-[#f8f9fa] border-t border-gray-200 p-4 flex flex-col gap-2.5 animate-fadeIn">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-wider px-1">
                      <span>Branch & DTE Choice Code</span>
                      <div className="flex items-center gap-6">
                        <span>{selectedCategory} (R{selectedRound}) Cutoff</span>
                        <span>Avg Package</span>
                        <span className="w-24 text-right">Option Form</span>
                      </div>
                    </div>

                    {college.branches.map((branch) => {
                      const cutoff = getBranchCutoffForCategory(branch, selectedCategory, selectedRound);
                      const isAdded = addedChoiceCodes.has(branch.choiceCode);
                      const isSafe = userProfile.cetPercentile >= cutoff;

                      return (
                        <div
                          key={branch.choiceCode}
                          className="bg-white p-3 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs hover:border-[#000666]/30 transition-all"
                        >
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-gray-900">{branch.name}</span>
                              <span className="text-[10px] font-mono font-semibold bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                {branch.shortCode}
                              </span>
                            </div>
                            <span className="text-[11px] text-gray-500 font-mono mt-0.5">
                              Choice Code: <strong className="text-gray-700">{branch.choiceCode}</strong> ({branch.totalSeats} seats)
                            </span>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                            {/* Cutoff Tag */}
                            <div className="text-right">
                              <div className="flex items-center gap-1">
                                <span className={`text-xs font-extrabold ${isSafe ? 'text-emerald-700' : 'text-[#000666]'}`}>
                                  {cutoff.toFixed(2)}%ile
                                </span>
                              </div>
                              <span className="text-[10px] text-gray-400 block">{selectedCategory} Quota</span>
                            </div>

                            {/* Average Placement */}
                            <div className="text-right min-w-[70px]">
                              <span className="text-xs font-bold text-gray-800">{branch.avgPackageLPA} LPA</span>
                              <span className="text-[10px] text-gray-400 block">Highest {branch.highestPackageLPA}L</span>
                            </div>

                            {/* Add To Form Action */}
                            <button
                              onClick={() => onAddBranchToOptionForm(college, branch)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 w-28 justify-center ${
                                isAdded
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : 'bg-[#000666] text-white hover:bg-[#1a237e] shadow-xs'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check size={13} className="text-emerald-600" />
                                  <span>In Form</span>
                                </>
                              ) : (
                                <>
                                  <PlusCircle size={13} className="text-[#fdc003]" />
                                  <span>+ Add Choice</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
