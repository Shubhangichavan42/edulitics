import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';
import { OptionForm, UserProfile } from '../types';
import { formatChoiceCode } from '../utils/predictorUtils';

interface ExportFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  optionForm: OptionForm;
  userProfile: UserProfile;
}

export const ExportFormModal: React.FC<ExportFormModalProps> = ({
  isOpen,
  onClose,
  optionForm,
  userProfile,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    let text = `MAHARASHTRA STATE CET CELL - CENTRALIZED ADMISSION PROCESS (CAP 2026)\n`;
    text += `Candidate: ${userProfile.fullName} (${userProfile.applicationId})\n`;
    text += `Percentile: ${userProfile.cetPercentile}%ile | Category: ${userProfile.category} | University: ${userProfile.homeUniversity}\n\n`;
    text += `OPTION FORM CHOICES (${optionForm.name}):\n`;
    text += `------------------------------------------------------------\n`;
    optionForm.items.forEach((item) => {
      text += `#${item.priority} | Code: ${item.choiceCode} | ${item.collegeShortName} - ${item.branchName} (${item.likelihood})\n`;
    });
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-[#000666] text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[#fdc003]" />
            <h3 className="font-bold text-base">Print / Export DTE Option Form</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Action Controls Bar */}
        <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center justify-between text-xs">
          <span className="text-gray-500 font-medium">{optionForm.items.length} choices listed</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="bg-white hover:bg-gray-100 text-gray-800 px-3 py-1.5 rounded-xl border border-gray-200 flex items-center gap-1 font-semibold transition-all"
            >
              {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              <span>{copied ? 'Copied Choice Codes' : 'Copy All Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="bg-[#000666] text-white px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-xs hover:bg-[#1a237e]"
            >
              <Printer size={14} className="text-[#fdc003]" />
              <span>Print Sheet</span>
            </button>
          </div>
        </div>

        {/* Printable Document Preview Area */}
        <div className="flex-1 p-6 overflow-y-auto bg-white text-xs font-mono">
          <div className="border border-gray-300 rounded-xl p-5 shadow-xs bg-[#fdfdfd]">
            {/* DTE Header banner */}
            <div className="text-center border-b border-gray-300 pb-3 mb-4">
              <h2 className="font-black text-sm text-gray-900 uppercase">State Common Entrance Test Cell, Maharashtra</h2>
              <p className="text-[11px] text-gray-600">Provisional Option Form for Centralized Admission Process (CAP) 2026-27</p>
              <p className="text-[10px] text-gray-500 font-sans mt-1">First Year Engineering & Technology (B.E. / B.Tech)</p>
            </div>

            {/* Candidate Meta */}
            <div className="grid grid-cols-2 gap-2 text-[11px] bg-gray-50 p-3 rounded-lg border border-gray-200 mb-4 font-sans">
              <div>
                <span className="text-gray-500">Candidate Name:</span> <strong className="text-gray-900">{userProfile.fullName}</strong>
              </div>
              <div>
                <span className="text-gray-500">Application ID:</span> <strong className="text-gray-900">{userProfile.applicationId}</strong>
              </div>
              <div>
                <span className="text-gray-500">MHT-CET Percentile:</span> <strong className="text-[#000666]">{userProfile.cetPercentile}%ile</strong>
              </div>
              <div>
                <span className="text-gray-500">Category & Quota:</span> <strong className="text-gray-900">{userProfile.category} ({userProfile.appliedTags.join(', ') || 'GEN'})</strong>
              </div>
            </div>

            {/* Choices Table */}
            <table className="w-full text-left border-collapse border border-gray-300 text-[11px]">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="p-2 border-r border-gray-300 w-12 text-center">Pref</th>
                  <th className="p-2 border-r border-gray-300 w-32">Choice Code</th>
                  <th className="p-2 border-r border-gray-300">Institute Name</th>
                  <th className="p-2 border-r border-gray-300">Course / Branch</th>
                  <th className="p-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {optionForm.items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-2 border-r border-gray-300 text-center font-bold">{item.priority}</td>
                    <td className="p-2 border-r border-gray-300 font-bold">{formatChoiceCode(item.choiceCode)}</td>
                    <td className="p-2 border-r border-gray-300">{item.collegeShortName}</td>
                    <td className="p-2 border-r border-gray-300">{item.branchName}</td>
                    <td className="p-2 text-right font-sans text-[10px] font-bold">
                      <span className={`px-1.5 py-0.5 rounded ${
                        item.likelihood === 'Safe' ? 'bg-emerald-100 text-emerald-800' :
                        item.likelihood === 'Target' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {item.likelihood}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 pt-3 border-t border-gray-300 flex justify-between items-center text-[10px] text-gray-500 font-sans">
              <span>Generated via Edulitics MHT-CET Counselor</span>
              <span>Date: {new Date().toLocaleDateString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
