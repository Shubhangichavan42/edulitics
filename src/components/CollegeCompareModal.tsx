import React from 'react';
import { X, Check, Building2, MapPin } from 'lucide-react';
import { College } from '../types';

interface CollegeCompareModalProps {
  colleges: College[];
  onClose: () => void;
  onSelectCollege: (college: College) => void;
}

export const CollegeCompareModal: React.FC<CollegeCompareModalProps> = ({
  colleges,
  onClose,
  onSelectCollege,
}) => {
  if (colleges.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-[#000666] text-white p-4 sm:p-5 flex items-center justify-between shadow-md">
          <div>
            <h2 className="text-lg font-bold">Side-by-Side College Comparison</h2>
            <p className="text-xs text-white/70">Comparing {colleges.length} Maharashtra institutes</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Comparison Grid Table */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 text-gray-500 font-bold uppercase w-1/4">Feature</th>
                {colleges.map(c => (
                  <th key={c.id} className="p-3 text-[#000666] font-extrabold text-sm w-1/3">
                    {c.shortName}
                    <span className="block text-[10px] text-gray-500 font-mono font-normal">DTE: {c.dteCode}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">City & Location</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-semibold text-gray-900">{c.city}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Autonomy Status</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-semibold text-gray-900">{c.autonomy}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">NIRF & NAAC</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-semibold text-gray-900">
                    NIRF #{c.nirfRank || 'N/A'} • Grade {c.naacGrade}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">CS Round 2 Cutoff (Open)</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-black text-[#000666] text-sm">
                    {c.branches[0].round2Cutoff.OPEN}%ile
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Avg Tech Package</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-black text-emerald-800 text-sm">
                    {c.branches[0].avgPackageLPA} LPA
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Highest Package</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-extrabold text-gray-900">
                    {c.branches[0].highestPackageLPA} LPA
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Annual Tuition Fees</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-bold text-gray-900">
                    ₹{(c.feesPerYear).toLocaleString()}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Hostel Facility</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 font-medium text-gray-800">
                    {c.hostelAvailable ? '✓ Available on-campus' : '✗ Private PG in area'}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-bold text-gray-700 bg-gray-50/50">Top Recruiters</td>
                {colleges.map(c => (
                  <td key={c.id} className="p-3 text-gray-700 text-[11px]">
                    {c.topRecruiters.slice(0, 4).join(', ')}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
