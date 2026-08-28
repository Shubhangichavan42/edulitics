import React, { useState } from 'react';
import { X, RefreshCw, AlertOctagon, CheckCircle2, ShieldAlert, KeyRound, ArrowLeft } from 'lucide-react';

interface SystemStatesDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type: 'info' | 'success' | 'warning' | 'error') => void;
}

export const SystemStatesDemoModal: React.FC<SystemStatesDemoModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [activeScreen, setActiveScreen] = useState<'menu' | 'empty' | 'error' | 'forgot_password' | 'reset_password'>('menu');
  const [resetEmail, setResetEmail] = useState('shubhangi.p@example.com');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-[#000666] text-white p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            {activeScreen !== 'menu' && (
              <button
                onClick={() => setActiveScreen('menu')}
                className="p-1 rounded-full text-white/80 hover:text-white mr-1"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <h3 className="font-bold text-sm">System States & Mockup Screens</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-white/70 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs">
          {/* MENU */}
          {activeScreen === 'menu' && (
            <div className="flex flex-col gap-4">
              <p className="text-gray-600">
                Test and verify all interactive states and modal layouts requested in the specification:
              </p>

              <div className="flex flex-col gap-2.5">
                <button
                  onClick={() => setActiveScreen('empty')}
                  className="p-3.5 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 text-left font-bold text-gray-800 flex items-center justify-between"
                >
                  <span>1. Empty Search State ("No colleges found")</span>
                  <span className="material-symbols-outlined text-[18px] text-gray-400">chevron_right</span>
                </button>

                <button
                  onClick={() => setActiveScreen('error')}
                  className="p-3.5 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 text-left font-bold text-gray-800 flex items-center justify-between"
                >
                  <span>2. Error State ("Something went wrong")</span>
                  <span className="material-symbols-outlined text-[18px] text-gray-400">chevron_right</span>
                </button>

                <button
                  onClick={() => setActiveScreen('forgot_password')}
                  className="p-3.5 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 text-left font-bold text-gray-800 flex items-center justify-between"
                >
                  <span>3. Forgot Password Screen</span>
                  <span className="material-symbols-outlined text-[18px] text-gray-400">chevron_right</span>
                </button>

                <button
                  onClick={() => setActiveScreen('reset_password')}
                  className="p-3.5 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 text-left font-bold text-gray-800 flex items-center justify-between"
                >
                  <span>4. Reset Password Screen</span>
                  <span className="material-symbols-outlined text-[18px] text-gray-400">chevron_right</span>
                </button>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <h4 className="font-bold text-gray-700 mb-2">Test Live Toasts:</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onShowToast('Syncing candidate data...', 'info')}
                    className="px-3 py-1.5 rounded-xl bg-blue-100 text-blue-900 font-semibold"
                  >
                    Syncing Toast
                  </button>
                  <button
                    onClick={() => onShowToast('Synced successfully with DTE Server', 'success')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 font-semibold"
                  >
                    Synced Toast
                  </button>
                  <button
                    onClick={() => onShowToast('Offline mode active. Using cached data.', 'warning')}
                    className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-semibold"
                  >
                    Offline Toast
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: EMPTY STATE */}
          {activeScreen === 'empty' && (
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-24 h-24 rounded-full bg-[#dee0ff] mb-4 flex items-center justify-center text-[#000666]">
                <span className="material-symbols-outlined text-[44px]">travel_explore</span>
              </div>
              <h3 className="text-lg font-bold text-[#000666] mb-1">No colleges found</h3>
              <p className="text-xs text-gray-500 max-w-xs mb-6">
                We couldn't find any colleges matching your active filters. Try loosening percentile requirements or search terms.
              </p>
              <button
                onClick={() => setActiveScreen('menu')}
                className="bg-[#000666] text-white font-semibold text-xs px-6 py-3 rounded-full shadow-md shadow-[#000666]/15 hover:bg-[#1a237e]"
              >
                Reset Search Filters
              </button>
            </div>
          )}

          {/* SCREEN: ERROR STATE */}
          {activeScreen === 'error' && (
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-24 h-24 rounded-full bg-red-100 mb-4 flex items-center justify-center text-red-600">
                <AlertOctagon size={44} />
              </div>
              <h3 className="text-lg font-bold text-red-900 mb-1">Something went wrong</h3>
              <p className="text-xs text-gray-500 max-w-xs mb-6">
                We encountered an unexpected error while loading CET cutoffs data. Please verify your connection and retry.
              </p>
              <button
                onClick={() => {
                  onShowToast('Retried connection successfully', 'success');
                  setActiveScreen('menu');
                }}
                className="bg-[#000666] text-white font-semibold text-xs px-6 py-3 rounded-full shadow-md flex items-center gap-2"
              >
                <RefreshCw size={14} />
                <span>Retry Connection</span>
              </button>
            </div>
          )}

          {/* SCREEN: FORGOT PASSWORD */}
          {activeScreen === 'forgot_password' && (
            <div className="flex flex-col gap-4 py-2">
              <div className="text-center mb-2">
                <div className="w-16 h-16 rounded-2xl bg-[#000666]/10 text-[#000666] mx-auto flex items-center justify-center mb-3">
                  <KeyRound size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Forgot Password?</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Enter your registered MHT-CET email or Application ID to receive password reset instructions.
                </p>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Registered Email</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none"
                />
              </div>

              <button
                onClick={() => {
                  onShowToast(`Reset instructions sent to ${resetEmail}`, 'success');
                  setActiveScreen('reset_password');
                }}
                className="w-full bg-[#000666] text-white font-bold py-3 rounded-xl hover:bg-[#1a237e] shadow-xs active:scale-95 transition-all"
              >
                Send Reset Link
              </button>
            </div>
          )}

          {/* SCREEN: RESET PASSWORD */}
          {activeScreen === 'reset_password' && (
            <div className="flex flex-col gap-3.5 py-2">
              <div className="text-center mb-2">
                <h3 className="text-lg font-bold text-gray-900">Set New Password</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Choose a secure password for your Edulitics candidate account.
                </p>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none"
                />
              </div>

              <button
                onClick={() => {
                  onShowToast('Password updated successfully!', 'success');
                  setActiveScreen('menu');
                }}
                className="w-full bg-[#000666] text-white font-bold py-3 rounded-xl hover:bg-[#1a237e] shadow-xs active:scale-95 transition-all mt-2"
              >
                Reset Password
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
