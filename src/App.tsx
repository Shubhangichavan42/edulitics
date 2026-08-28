import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { BottomNav, NavTab } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { PredictorView } from './components/PredictorView';
import { OptionFormBuilderView } from './components/OptionFormBuilderView';
import { ProfileView } from './components/ProfileView';
import { AICounselorModal } from './components/AICounselorModal';
import { CollegeDetailModal } from './components/CollegeDetailModal';
import { CollegeCompareModal } from './components/CollegeCompareModal';
import { ExportFormModal } from './components/ExportFormModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SystemStatesDemoModal } from './components/SystemStatesDemoModal';
import { UserProfile, OptionForm, OptionFormItem, College, CollegeBranch } from './types';
import { INITIAL_USER_PROFILE, INITIAL_OPTION_FORM } from './data/mockData';
import { MAHARASHTRA_COLLEGES } from './data/collegesData';
import { predictAdmissionChance, generateFullPredictions } from './utils/predictorUtils';
import { WifiOff, CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function App() {
  // 1. User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('edulitics_user_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_USER_PROFILE;
  });

  // 2. Option Forms State
  const [optionForms, setOptionForms] = useState<OptionForm[]>(() => {
    const saved = localStorage.getItem('edulitics_option_forms');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [INITIAL_OPTION_FORM];
  });

  const [activeFormId, setActiveFormId] = useState<string>(INITIAL_OPTION_FORM.id);
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  // 3. System States (Offline Simulation, Modals, Toasts)
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [selectedCollegeDetail, setSelectedCollegeDetail] = useState<College | null>(null);
  const [comparingColleges, setComparingColleges] = useState<College[]>([]);
  const [isAICounselorOpen, setIsAICounselorOpen] = useState<boolean>(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>('');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isSystemStatesDemoOpen, setIsSystemStatesDemoOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  
  // Toast notifications
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'warning' | 'error' } | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('edulitics_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('edulitics_option_forms', JSON.stringify(optionForms));
  }, [optionForms]);

  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const activeOptionForm = useMemo(() => {
    return optionForms.find(f => f.id === activeFormId) || optionForms[0];
  }, [optionForms, activeFormId]);

  const addedChoiceCodes = useMemo(() => {
    return new Set(activeOptionForm?.items.map(item => item.choiceCode) || []);
  }, [activeOptionForm]);

  // Handle adding branch to active option form
  const handleAddBranchToOptionForm = (college: College, branch: CollegeBranch) => {
    const currentItems = activeOptionForm.items;
    
    // Check if already in form
    const exists = currentItems.some(i => i.choiceCode === branch.choiceCode);
    if (exists) {
      // Remove it
      const updated = currentItems
        .filter(i => i.choiceCode !== branch.choiceCode)
        .map((item, idx) => ({ ...item, priority: idx + 1 }));
      
      setOptionForms(prev => prev.map(f => f.id === activeFormId ? { ...f, items: updated } : f));
      showToast(`Removed ${branch.shortCode} (${college.shortName}) from Option Form`, 'info');
      return;
    }

    if (currentItems.length >= 300) {
      showToast('DTE Limit Reached: Maximum 300 choices permitted in Option Form.', 'warning');
      return;
    }

    const prediction = predictAdmissionChance(userProfile.cetPercentile, userProfile.category, branch, college, userProfile.homeUniversity);

    const newItem: OptionFormItem = {
      id: `${branch.choiceCode}-${Date.now()}`,
      choiceCode: branch.choiceCode,
      collegeId: college.id,
      collegeName: college.name,
      collegeShortName: college.shortName,
      branchName: branch.name,
      branchShortCode: branch.shortCode,
      city: college.city,
      autonomy: college.autonomy,
      feesPerYear: college.feesPerYear,
      categoryCutoff: prediction.closingPercentile,
      likelihood: prediction.likelihood,
      priority: currentItems.length + 1,
    };

    const updatedItems = [...currentItems, newItem];
    setOptionForms(prev => prev.map(f => f.id === activeFormId ? { ...f, items: updatedItems } : f));
    showToast(`Added #${newItem.priority} ${branch.shortCode} at ${college.shortName} (${prediction.likelihood})`, 'success');
  };

  // Handle auto-generating smart option form
  const handleAutoGenerateForm = () => {
    const allPredictions = generateFullPredictions(userProfile.cetPercentile, userProfile.category, userProfile.homeUniversity);
    
    const dreamChoices = allPredictions.filter(p => p.likelihood === 'Aspirational').slice(0, 4);
    const targetChoices = allPredictions.filter(p => p.likelihood === 'Target').slice(0, 4);
    const safeChoices = allPredictions.filter(p => p.likelihood === 'Safe').slice(0, 4);

    const combined = [...dreamChoices, ...targetChoices, ...safeChoices];

    const generatedItems: OptionFormItem[] = combined.map((p, idx) => ({
      id: `smart-${p.branch.choiceCode}-${idx}`,
      choiceCode: p.branch.choiceCode,
      collegeId: p.college.id,
      collegeName: p.college.name,
      collegeShortName: p.college.shortName,
      branchName: p.branch.name,
      branchShortCode: p.branch.shortCode,
      city: p.college.city,
      autonomy: p.college.autonomy,
      feesPerYear: p.college.feesPerYear,
      categoryCutoff: p.closingPercentile,
      likelihood: p.likelihood,
      priority: idx + 1,
    }));

    setOptionForms(prev => prev.map(f => f.id === activeFormId ? { ...f, items: generatedItems } : f));
    showToast(`Generated smart balanced option form with ${generatedItems.length} choices!`, 'success');
  };

  // Handle bookmarking / saving college
  const handleToggleSaveCollege = (collegeId: string) => {
    const isSaved = userProfile.savedCollegeIds.includes(collegeId);
    let updated: string[];
    if (isSaved) {
      updated = userProfile.savedCollegeIds.filter(id => id !== collegeId);
      showToast('Removed from Saved Colleges', 'info');
    } else {
      updated = [...userProfile.savedCollegeIds, collegeId];
      showToast('Saved to Profile Bookmarks', 'success');
    }
    setUserProfile(prev => ({ ...prev, savedCollegeIds: updated }));
  };

  const handleOpenAICounselorWithPrompt = (prompt: string) => {
    setAiInitialPrompt(prompt);
    setIsAICounselorOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans flex flex-col selection:bg-[#000666] selection:text-white">
      {/* Top Header */}
      <Header
        userProfile={userProfile}
        onOpenAICounselor={() => {
          setAiInitialPrompt('');
          setIsAICounselorOpen(true);
        }}
        onOpenProfile={() => setActiveTab('profile')}
        isOffline={isOffline}
        onToggleOffline={() => {
          const next = !isOffline;
          setIsOffline(next);
          showToast(next ? 'Simulating Offline Mode (Showing cached data)' : 'Switched back to Online Mode', next ? 'warning' : 'success');
        }}
      />

      {/* Offline Mode Banner from mockup */}
      {isOffline && (
        <div className="fixed top-16 w-full z-30 bg-[#424754] text-white px-4 py-2 flex items-center justify-between text-xs font-semibold shadow-md animate-fadeIn">
          <div className="max-w-4xl mx-auto flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <WifiOff size={16} className="text-amber-300 shrink-0" />
              <span>You're offline. Showing saved information.</span>
            </div>
            <button
              onClick={() => {
                setIsOffline(false);
                showToast('Back online! Syncing latest cutoffs.', 'success');
              }}
              className="text-amber-300 hover:text-white underline text-[11px] ml-4"
            >
              Reconnect
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 w-full ${isOffline ? 'pt-24' : 'pt-16'}`}>
        {activeTab === 'home' && (
          <HomeView
            userProfile={userProfile}
            activeOptionForm={activeOptionForm}
            onNavigateTab={setActiveTab}
            onOpenAICounselorWithPrompt={handleOpenAICounselorWithPrompt}
            onSelectCollege={setSelectedCollegeDetail}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
            onOpenSystemStatesDemo={() => setIsSystemStatesDemoOpen(true)}
            onOpenQuickAdd={setSelectedCollegeDetail}
          />
        )}

        {activeTab === 'search' && (
          <SearchView
            userProfile={userProfile}
            onSelectCollege={setSelectedCollegeDetail}
            onToggleSaveCollege={handleToggleSaveCollege}
            onAddBranchToOptionForm={handleAddBranchToOptionForm}
            onOpenCompare={(colleges) => setComparingColleges(colleges)}
            addedChoiceCodes={addedChoiceCodes}
          />
        )}

        {activeTab === 'predict' && (
          <PredictorView
            userProfile={userProfile}
            onAddBranchToOptionForm={handleAddBranchToOptionForm}
            onOpenAICounselorWithPrompt={handleOpenAICounselorWithPrompt}
            onSelectCollege={setSelectedCollegeDetail}
            addedChoiceCodes={addedChoiceCodes}
          />
        )}

        {activeTab === 'forms' && (
          <OptionFormBuilderView
            userProfile={userProfile}
            optionForms={optionForms}
            activeFormId={activeFormId}
            onSelectForm={setActiveFormId}
            onUpdateFormItems={(formId, items) => {
              setOptionForms(prev => prev.map(f => f.id === formId ? { ...f, items } : f));
            }}
            onAutoGenerateForm={handleAutoGenerateForm}
            onOpenAICounselorWithPrompt={handleOpenAICounselorWithPrompt}
            onNavigateTab={setActiveTab}
            onOpenExportModal={() => setIsExportModalOpen(true)}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userProfile={userProfile}
            onUpdateProfile={(updated) => {
              setUserProfile(updated);
              showToast('Profile and CET score updated successfully!', 'success');
            }}
            onNavigateTab={setActiveTab}
            onSelectCollege={setSelectedCollegeDetail}
          />
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedFormsCount={activeOptionForm?.items.length || 0}
      />

      {/* Modals */}
      <AICounselorModal
        isOpen={isAICounselorOpen}
        onClose={() => setIsAICounselorOpen(false)}
        userProfile={userProfile}
        activeOptionForm={activeOptionForm}
        initialPrompt={aiInitialPrompt}
      />

      <CollegeDetailModal
        college={selectedCollegeDetail}
        onClose={() => setSelectedCollegeDetail(null)}
        userProfile={userProfile}
        onAddBranchToOptionForm={handleAddBranchToOptionForm}
        onOpenAICounselorWithPrompt={handleOpenAICounselorWithPrompt}
        addedChoiceCodes={addedChoiceCodes}
      />

      <CollegeCompareModal
        colleges={comparingColleges}
        onClose={() => setComparingColleges([])}
        onSelectCollege={setSelectedCollegeDetail}
      />

      <ExportFormModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        optionForm={activeOptionForm}
        userProfile={userProfile}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onFinish={() => {
          setIsOnboardingOpen(false);
          setActiveTab('predict');
          showToast('Welcome to Edulitics! Start predicting your college chances.', 'success');
        }}
      />

      <SystemStatesDemoModal
        isOpen={isSystemStatesDemoOpen}
        onClose={() => setIsSystemStatesDemoOpen(false)}
        onShowToast={showToast}
      />

      {/* Floating Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-short">
          <div className={`px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border ${
            toast.type === 'success' ? 'bg-emerald-900 text-white border-emerald-700' :
            toast.type === 'warning' ? 'bg-amber-900 text-white border-amber-700' :
            toast.type === 'error' ? 'bg-red-900 text-white border-red-700' :
            'bg-[#000666] text-white border-[#1a237e]'
          }`}>
            {toast.type === 'success' && <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />}
            {toast.type === 'warning' && <AlertCircle size={16} className="text-amber-400 shrink-0" />}
            {toast.type === 'info' && <Info size={16} className="text-[#fdc003] shrink-0" />}
            <span>{toast.message}</span>
            <button onClick={() => setToast(null)} className="opacity-70 hover:opacity-100 ml-1">
              <X size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
