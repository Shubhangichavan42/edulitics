import React from 'react';
import { Sparkles, Wifi, WifiOff } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  userProfile: UserProfile;
  onOpenAICounselor: () => void;
  onOpenProfile: () => void;
  isOffline: boolean;
  onToggleOffline: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userProfile,
  onOpenAICounselor,
  onOpenProfile,
  isOffline,
  onToggleOffline,
}) => {
  return (
    <header className="fixed top-0 w-full z-40 bg-[#f8f9fa]/90 backdrop-blur-xl pt-safe border-b border-[#000666]/10 shadow-[0_1px_8px_rgba(0,6,102,0.04)]">
      <div className="max-w-5xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#000666] to-[#1a237e] text-white flex items-center justify-center shadow-md shadow-[#000666]/20">
            <span className="material-symbols-outlined text-[22px] text-[#fdc003]">school</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl text-[#000666] tracking-tight">Edulitics</span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#fdc003]/20 text-[#785900] border border-[#fdc003]/40">
                CET '26
              </span>
            </div>
            <span className="text-[11px] text-gray-500 font-medium hidden sm:block">
              Maharashtra MHT-CET Counselling & Predictor
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Offline / Online state toggle button */}
          <button
            onClick={onToggleOffline}
            title={isOffline ? "Switch to Online Mode" : "Switch to Offline Simulation"}
            className={`px-2.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 ${
              isOffline
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}
          >
            {isOffline ? <WifiOff size={14} /> : <Wifi size={14} className="text-emerald-600" />}
            <span className="hidden sm:inline">{isOffline ? 'Offline Mode' : 'Online'}</span>
          </button>

          {/* AI Counselor Floating Trigger */}
          <button
            onClick={onOpenAICounselor}
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#000666] to-[#1a237e] text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md shadow-[#000666]/15 hover:shadow-lg hover:opacity-95 active:scale-95 transition-all"
          >
            <Sparkles size={14} className="text-[#fdc003] animate-pulse" />
            <span>Ask AI</span>
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
            title="Open Student Profile"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#000666] to-[#072189] text-white flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-white">
              {userProfile.fullName ? userProfile.fullName.charAt(0) : 'S'}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
