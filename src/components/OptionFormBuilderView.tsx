import React, { useState } from 'react';
import { 
  ArrowUp, 
  ArrowDown, 
  Trash2, 
  Sparkles, 
  Printer, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  RotateCcw,
  Wand2,
  FileCheck,
  Building,
  HelpCircle
} from 'lucide-react';
import { OptionForm, OptionFormItem, UserProfile } from '../types';
import { calculateOptionFormHealth, formatChoiceCode } from '../utils/predictorUtils';
import { MAHARASHTRA_COLLEGES } from '../data/collegesData';
import { NavTab } from './BottomNav';

interface OptionFormBuilderViewProps {
  userProfile: UserProfile;
  optionForms: OptionForm[];
  activeFormId: string;
  onSelectForm: (formId: string) => void;
  onUpdateFormItems: (formId: string, newItems: OptionFormItem[]) => void;
  onAutoGenerateForm: () => void;
  onOpenAICounselorWithPrompt: (prompt: string) => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenExportModal: () => void;
}

export const OptionFormBuilderView: React.FC<OptionFormBuilderViewProps> = ({
  userProfile,
  optionForms,
  activeFormId,
  onSelectForm,
  onUpdateFormItems,
  onAutoGenerateForm,
  onOpenAICounselorWithPrompt,
  onNavigateTab,
  onOpenExportModal,
}) => {
  const currentForm = optionForms.find(f => f.id === activeFormId) || optionForms[0];
  const items = currentForm?.items || [];

  const health = calculateOptionFormHealth(items);

  // Move item up in priority
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...items];
    const temp = newItems[index - 1];
    newItems[index - 1] = newItems[index];
    newItems[index] = temp;

    // Recalculate priorities
    const updated = newItems.map((item, idx) => ({ ...item, priority: idx + 1 }));
    onUpdateFormItems(currentForm.id, updated);
  };

  // Move item down in priority
  const handleMoveDown = (index: number) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[index + 1];
    newItems[index + 1] = newItems[index];
    newItems[index] = temp;

    // Recalculate priorities
    const updated = newItems.map((item, idx) => ({ ...item, priority: idx + 1 }));
    onUpdateFormItems(currentForm.id, updated);
  };

  // Delete item from form
  const handleDeleteItem = (itemId: string) => {
    const newItems = items
      .filter(item => item.id !== itemId)
      .map((item, idx) => ({ ...item, priority: idx + 1 }));
    onUpdateFormItems(currentForm.id, newItems);
  };

  // Clear all choices
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all choices from this option form?')) {
      onUpdateFormItems(currentForm.id, []);
    }
  };

  return (
    <div className="flex flex-col w-full pb-28 px-4 sm:px-6 max-w-5xl mx-auto pt-4 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-[#000666] text-[#fdc003] flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]">description</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#000666] tracking-tight">
              DTE Option Form Builder
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-600">
            Organize & prioritize your MHT-CET CAP round preferences. Order matters critically in state seat allotment!
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExportModal}
            className="bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-xl text-xs font-bold border border-gray-200 shadow-xs flex items-center gap-1.5 active:scale-95 transition-all"
            title="Export / Print Option Form"
          >
            <Printer size={14} className="text-[#000666]" />
            <span>Print / Export</span>
          </button>

          <button
            onClick={onAutoGenerateForm}
            className="bg-gradient-to-r from-[#000666] to-[#1a237e] hover:opacity-95 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md shadow-[#000666]/15 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Wand2 size={14} className="text-[#fdc003]" />
            <span>Smart Auto-Fill</span>
          </button>
        </div>
      </div>

      {/* 1. Form Health Diagnostic Gauge Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200 shadow-sm mb-5 flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${
              health.healthScore >= 80 
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                : 'bg-amber-100 text-amber-900 border border-amber-300'
            }`}>
              {health.healthScore}%
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Form Strategy Health</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  health.healthScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {health.verdict}
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mt-0.5">
                {items.length} choices filled (DTE allows max 300)
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => onOpenAICounselorWithPrompt(`Analyze my current MHT-CET option form containing ${items.length} colleges for candidate ${userProfile.cetPercentile}%ile Open SPPU. Is the sequence safe and optimized?`)}
              className="bg-gray-50 hover:bg-gray-100 text-[#000666] font-bold px-3 py-2 rounded-xl border border-gray-200 flex items-center gap-1.5 transition-all"
            >
              <Sparkles size={13} className="text-[#fdc003]" />
              <span>AI Form Review</span>
            </button>

            {items.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-red-600 hover:text-red-700 font-semibold px-2 py-1 text-xs"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Probability Breakdown Multi-bar */}
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-1.5">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <strong>{health.aspirationalCount} Dream</strong> ({health.aspirationalPercentage}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <strong>{health.targetCount} Target</strong> ({health.targetPercentage}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <strong>{health.safeCount} Safe</strong> ({health.safePercentage}%)
            </span>
          </div>

          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden flex">
            <div style={{ width: `${health.aspirationalPercentage}%` }} className="bg-blue-500 transition-all duration-300" />
            <div style={{ width: `${health.targetPercentage}%` }} className="bg-amber-500 transition-all duration-300" />
            <div style={{ width: `${health.safePercentage}%` }} className="bg-emerald-500 transition-all duration-300" />
          </div>
        </div>

        {/* Real-time Diagnostics Warning / Tips */}
        {health.warnings.length > 0 ? (
          <div className="flex flex-col gap-1 text-xs">
            {health.warnings.map((w, idx) => (
              <div key={idx} className="bg-amber-50 text-amber-900 p-2.5 rounded-xl border border-amber-200/80 flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                <span>{w}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-200/80 flex items-center gap-2 text-xs">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span>{health.advice}</span>
          </div>
        )}
      </div>

      {/* 2. Reorderable Choice List */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#000666] text-[20px]">format_list_numbered</span>
          <h2 className="text-sm font-bold text-gray-900">Your College Preferences (1 to {items.length})</h2>
        </div>
        <button
          onClick={() => onNavigateTab('search')}
          className="text-xs font-bold text-[#000666] hover:underline flex items-center gap-1"
        >
          <Plus size={14} /> Add More Colleges
        </button>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-gray-200 shadow-sm flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#dee0ff] mb-4 flex items-center justify-center text-[#000666]">
            <span className="material-symbols-outlined text-[36px]">list_alt</span>
          </div>
          <h3 className="text-base font-bold text-[#000666] mb-1">Your Option Form is empty</h3>
          <p className="text-xs text-gray-500 max-w-xs mb-6">
            Add colleges from Search or use the AI Smart Auto-Fill to generate a calibrated option form based on your {userProfile.cetPercentile}%ile score.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onAutoGenerateForm}
              className="bg-[#000666] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1a237e] transition-all flex items-center gap-1.5"
            >
              <Wand2 size={14} className="text-[#fdc003]" />
              <span>Smart Auto-Fill Form</span>
            </button>
            <button
              onClick={() => onNavigateTab('search')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              Browse College Directory
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {items.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === items.length - 1;

            let likelihoodBadge = 'bg-emerald-100 text-emerald-900 border-emerald-300';
            if (item.likelihood === 'Target') likelihoodBadge = 'bg-amber-100 text-amber-900 border-amber-300';
            if (item.likelihood === 'Aspirational') likelihoodBadge = 'bg-blue-100 text-blue-900 border-blue-300';

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 p-3.5 sm:p-4 shadow-2xs hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
              >
                {/* Left: Priority Number Pill */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#000666] text-[#fdc003] flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                    #{item.priority}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                        {formatChoiceCode(item.choiceCode)}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${likelihoodBadge}`}>
                        {item.likelihood}
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">
                        {item.city}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 leading-snug">
                      {item.collegeShortName}
                    </h3>
                    <span className="text-xs font-medium text-[#000666]">
                      {item.branchName}
                    </span>
                  </div>
                </div>

                {/* Right: Cutoff Info & Priority Reordering Controls */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-extrabold text-gray-900 block">
                      ₹{(item.feesPerYear).toLocaleString()}/yr
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Cutoff: {item.categoryCutoff}%ile
                    </span>
                  </div>

                  {/* Reordering Up/Down controls */}
                  <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 p-0.5">
                    <button
                      onClick={() => handleMoveUp(index)}
                      disabled={isFirst}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isFirst ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-white hover:shadow-xs active:scale-90'
                      }`}
                      title="Move Up in Priority"
                    >
                      <ArrowUp size={16} />
                    </button>

                    <button
                      onClick={() => handleMoveDown(index)}
                      disabled={isLast}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isLast ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-white hover:shadow-xs active:scale-90'
                      }`}
                      title="Move Down in Priority"
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors active:scale-90"
                    title="Remove choice"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DTE Counseling Best Practices Guidance */}
      <div className="mt-8 bg-gradient-to-br from-[#000666]/5 to-[#785900]/5 border border-[#000666]/10 rounded-2xl p-4 text-xs text-gray-700">
        <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[16px] text-[#785900]">lightbulb</span>
          Crucial MHT-CET Option Form Rules:
        </h4>
        <ul className="list-disc list-inside space-y-1 text-gray-600 ml-1">
          <li><strong>Priority #1 Allotment is Auto-Frozen:</strong> If you are allotted Choice #1 in CAP Round 1, your admission is automatically confirmed. You cannot participate in Round 2! Only put your absolute dream institute as Choice #1.</li>
          <li><strong>Choices #2 to #300:</strong> If allotted choices 2+, you can choose <strong>Betterment (Float)</strong> by paying Rs. 1,000 to retain your seat while trying for higher preferences in Round 2.</li>
          <li>Always keep 2-3 Safe colleges in your bottom preferences to guarantee a backup seat in Round 1.</li>
        </ul>
      </div>
    </div>
  );
};
