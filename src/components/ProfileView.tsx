import React, { useState } from 'react';
import { 
  User, 
  School, 
  Bookmark, 
  FileText, 
  ChevronRight, 
  Edit3, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Save, 
  ShieldCheck,
  Building,
  Upload
} from 'lucide-react';
import { UserProfile, Category, University, CAPDocumentItem, College } from '../types';
import { INITIAL_CAP_DOCUMENTS } from '../data/mockData';
import { MAHARASHTRA_COLLEGES } from '../data/collegesData';
import { NavTab } from './BottomNav';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onNavigateTab: (tab: NavTab) => void;
  onSelectCollege: (college: College) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  onUpdateProfile,
  onNavigateTab,
  onSelectCollege,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSavedCollegesModalOpen, setIsSavedCollegesModalOpen] = useState(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);
  
  const [documents, setDocuments] = useState<CAPDocumentItem[]>(INITIAL_CAP_DOCUMENTS);

  // Form states for profile editing
  const [formData, setFormData] = useState({
    fullName: userProfile.fullName,
    email: userProfile.email,
    mobile: userProfile.mobile,
    gender: userProfile.gender,
    cetPercentile: userProfile.cetPercentile,
    category: userProfile.category,
    homeUniversity: userProfile.homeUniversity,
    quota: userProfile.quota,
    tfws: userProfile.appliedTags.includes('TFWS'),
    ews: userProfile.appliedTags.includes('EWS'),
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const tags: string[] = [];
    if (formData.tfws) tags.push('TFWS');
    if (formData.ews) tags.push('EWS');

    const updated: UserProfile = {
      ...userProfile,
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      gender: formData.gender as any,
      cetPercentile: formData.cetPercentile,
      cetRank: Math.max(1, Math.round(((100 - formData.cetPercentile) / 100) * 250000)),
      category: formData.category,
      homeUniversity: formData.homeUniversity,
      quota: formData.quota as any,
      appliedTags: tags,
    };

    onUpdateProfile(updated);
    setIsEditModalOpen(false);
  };

  const handleToggleDocStatus = (docId: string) => {
    setDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        const nextStatus = doc.status === 'Verified' ? 'Uploaded' : doc.status === 'Uploaded' ? 'Pending' : 'Verified';
        return { ...doc, status: nextStatus };
      }
      return doc;
    }));
  };

  const savedColleges = MAHARASHTRA_COLLEGES.filter(c => userProfile.savedCollegeIds.includes(c.id));

  return (
    <div className="flex flex-col w-full pb-28 animate-fadeIn">
      {/* Top Header matching mockup */}
      <div className="px-4 sm:px-6 py-4 flex justify-between items-center max-w-lg mx-auto w-full">
        <h1 className="text-2xl font-extrabold text-[#191c1d] tracking-tight">Profile</h1>
        <button
          onClick={() => setIsEditModalOpen(true)}
          className="w-11 h-11 rounded-full flex items-center justify-center bg-[#e7e8e9] text-[#191c1d] hover:bg-[#e1e3e4] transition-colors active:scale-95 shadow-2xs"
          title="Edit Candidate Details"
        >
          <span className="material-symbols-outlined text-[22px]">edit</span>
        </button>
      </div>

      <div className="max-w-lg mx-auto w-full px-4 sm:px-6 flex flex-col gap-5">
        {/* Profile Avatar & Hero Information */}
        <div className="flex flex-col items-center pb-2">
          <div className="relative mb-3">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md bg-gradient-to-tr from-[#000666] to-[#1a237e] flex items-center justify-center text-white text-3xl font-black">
              {userProfile.fullName ? userProfile.fullName.charAt(0) : 'S'}
            </div>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#000666] text-white shadow-lg flex items-center justify-center transform translate-x-1/4 translate-y-1/4 hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined text-[16px]">edit</span>
            </button>
          </div>

          <h2 className="text-xl font-bold text-[#191c1d]">{userProfile.fullName}</h2>
          <p className="text-xs font-mono font-semibold text-gray-500 mb-4">{userProfile.applicationId}</p>

          {/* Profile Completion Bar */}
          <div className="w-full bg-[#f3f4f5] rounded-2xl p-4 shadow-[0_4px_15px_rgba(0,6,102,0.06)] border border-[#000666]/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-[#191c1d]">Profile Completion</span>
              <span className="text-xs font-extrabold text-[#000666]">{userProfile.profileCompletion}%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#000666] to-[#1a237e] rounded-full relative"
                style={{ width: `${userProfile.profileCompletion}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            <p className="text-[11px] text-gray-500 mt-2 text-center">
              Complete your document verification to lock admission chances in CAP 2026.
            </p>
          </div>
        </div>

        {/* Section 1: Personal Details */}
        <section className="bg-[#edeeef]/70 rounded-2xl p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,6,102,0.04)] border border-gray-200/60">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-[#191c1d] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#000666] text-[20px]">person_check</span>
              Personal Details
            </h3>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="text-[11px] font-bold text-[#000666] hover:underline"
            >
              Edit
            </button>
          </div>

          <div className="flex flex-col divide-y divide-gray-200/60 text-xs">
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Full Name</span>
              <span className="font-bold text-gray-900">{userProfile.fullName}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Email</span>
              <span className="font-semibold text-gray-900">{userProfile.email}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Mobile</span>
              <span className="font-semibold text-gray-900">{userProfile.mobile}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Gender</span>
              <span className="font-semibold text-gray-900">{userProfile.gender}</span>
            </div>
          </div>
        </section>

        {/* Section 2: Academic Details */}
        <section className="bg-[#edeeef]/70 rounded-2xl p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,6,102,0.04)] border border-gray-200/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-28 h-28 bg-[#000666]/5 rounded-bl-full pointer-events-none" />

          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-[#191c1d] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#785900] text-[20px]">school</span>
              Academic & Counseling Details
            </h3>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="text-[11px] font-bold text-[#000666] hover:underline"
            >
              Change Score
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-white p-3 rounded-xl shadow-xs border border-gray-200/50">
              <span className="text-[11px] text-gray-500 block mb-0.5 font-medium">CET Percentile</span>
              <span className="text-xl font-black text-[#000666] block">{userProfile.cetPercentile}%ile</span>
            </div>

            <div className="bg-white p-3 rounded-xl shadow-xs border border-gray-200/50">
              <span className="text-[11px] text-gray-500 block mb-0.5 font-medium">Category</span>
              <span className="text-xl font-black text-[#785900] block">{userProfile.category}</span>
            </div>
          </div>

          <div className="flex flex-col divide-y divide-gray-200/60 text-xs">
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Home University</span>
              <span className="font-bold text-gray-900">Pune University ({userProfile.homeUniversity})</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Quota Classification</span>
              <span className="font-semibold text-gray-900">{userProfile.quota}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="text-gray-500">Applied Scheme Tags</span>
              <div className="flex flex-wrap gap-1.5 justify-end">
                {userProfile.appliedTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-[#dee0ff] text-[#00105c] font-bold text-[10px] flex items-center gap-1 shadow-2xs"
                  >
                    <span className="material-symbols-outlined text-[13px] text-emerald-600">check_circle</span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Shortcuts matching mockup */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-4">
          <div className="p-3.5 bg-gray-50 border-b border-gray-200">
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#000666]">explore</span>
              Candidate Shortcuts
            </h3>
          </div>

          <ul className="divide-y divide-gray-100 text-xs">
            <li>
              <button
                onClick={() => setIsSavedCollegesModalOpen(true)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#000666]/10 text-[#000666] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">bookmark</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">Saved Colleges</span>
                    <span className="text-[11px] text-gray-500">{userProfile.savedCollegeIds.length} bookmarks saved</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            </li>

            <li>
              <button
                onClick={() => onNavigateTab('forms')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#785900]/10 text-[#785900] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">list_alt</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">Saved Option Forms</span>
                    <span className="text-[11px] text-gray-500">CAP Round 1 Draft list active</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            </li>

            <li>
              <button
                onClick={() => setIsDocsModalOpen(true)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">fact_check</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">CAP Document Checklist</span>
                    <span className="text-[11px] text-gray-500">6 of 7 documents verified</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            </li>
          </ul>
        </section>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="text-lg font-bold text-[#000666] flex items-center gap-2">
                <Edit3 size={18} className="text-[#fdc003]" />
                Edit Candidate Profile
              </h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-3.5 text-xs">
              <div>
                <label className="text-gray-700 font-bold block mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#000666]/20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-700 font-bold block mb-1">CET Percentile</label>
                  <input
                    type="number"
                    step="0.01"
                    min="50"
                    max="100"
                    value={formData.cetPercentile}
                    onChange={(e) => setFormData({ ...formData, cetPercentile: parseFloat(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-extrabold text-[#000666] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-700 font-bold block mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-bold text-gray-900 focus:outline-none"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="OBC">OBC</option>
                    <option value="EWS">EWS</option>
                    <option value="TFWS">TFWS</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="SEBC">SEBC</option>
                    <option value="VJNT">VJ/NT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-700 font-bold block mb-1">Home University</label>
                  <select
                    value={formData.homeUniversity}
                    onChange={(e) => setFormData({ ...formData, homeUniversity: e.target.value as University })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-medium text-gray-900 focus:outline-none"
                  >
                    <option value="SPPU">Pune Univ (SPPU)</option>
                    <option value="MU">Mumbai Univ (MU)</option>
                    <option value="SU">Shivaji Univ (SU)</option>
                    <option value="BAMU">BAMU (Aurangabad)</option>
                    <option value="RTMNU">RTMNU (Nagpur)</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-700 font-bold block mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-medium text-gray-900 focus:outline-none"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <label className="text-gray-700 font-bold block mb-2">Applied Quota Schemes</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.tfws}
                      onChange={(e) => setFormData({ ...formData, tfws: e.target.checked })}
                      className="rounded text-[#000666]"
                    />
                    <span className="font-bold">TFWS (Tuition Fee Waiver)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.ews}
                      onChange={(e) => setFormData({ ...formData, ews: e.target.checked })}
                      className="rounded text-[#000666]"
                    />
                    <span className="font-bold">EWS (10% Reservation)</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100 mt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#000666] text-white font-bold hover:bg-[#1a237e] shadow-xs active:scale-95"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Saved Colleges Modal */}
      {isSavedCollegesModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-2">
                <Bookmark className="text-[#fdc003]" size={20} />
                <h3 className="text-base font-bold text-gray-900">Saved Colleges ({savedColleges.length})</h3>
              </div>
              <button 
                onClick={() => setIsSavedCollegesModalOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            {savedColleges.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-6">
                No colleges bookmarked yet. Browse colleges from Search and tap the bookmark icon to save.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {savedColleges.map((college) => (
                  <div
                    key={college.id}
                    className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-gray-900 block">{college.shortName}</span>
                      <span className="text-[11px] text-gray-500">{college.city} • Cutoff ~{college.branches[0].round2Cutoff.OPEN}%ile</span>
                    </div>
                    <button
                      onClick={() => {
                        setIsSavedCollegesModalOpen(false);
                        onSelectCollege(college);
                      }}
                      className="bg-[#000666] text-white px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CAP Document Verification Checklist Modal */}
      {isDocsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-emerald-600" size={20} />
                <h3 className="text-base font-bold text-gray-900">CAP 2026 Document Verification</h3>
              </div>
              <button 
                onClick={() => setIsDocsModalOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-600 mb-4">
              These original documents are checked at the Facilitation Center (FC) during E-Scrutiny. Tap any status badge to update verification state:
            </p>

            <div className="flex flex-col gap-2.5">
              {documents.map((doc) => {
                let badgeStyle = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                if (doc.status === 'Uploaded') badgeStyle = 'bg-blue-100 text-blue-800 border-blue-300';
                if (doc.status === 'Pending') badgeStyle = 'bg-amber-100 text-amber-800 border-amber-300';
                if (doc.status === 'Missing') badgeStyle = 'bg-red-100 text-red-800 border-red-300';

                return (
                  <div
                    key={doc.id}
                    className="p-3 rounded-xl border border-gray-200 bg-gray-50/50 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-gray-900">{doc.name}</span>
                        {doc.mandatory && (
                          <span className="text-[10px] text-red-600 font-bold">*Mandatory</span>
                        )}
                      </div>
                      <span className="text-[11px] text-gray-500 mt-0.5">{doc.description}</span>
                      <span className="text-[10px] text-gray-400 mt-0.5">Authority: {doc.issuingAuthority}</span>
                    </div>

                    <button
                      onClick={() => handleToggleDocStatus(doc.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all shrink-0 active:scale-95 ${badgeStyle}`}
                      title="Tap to toggle verification state"
                    >
                      {doc.status}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
