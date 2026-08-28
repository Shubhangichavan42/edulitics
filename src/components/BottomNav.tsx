import React from 'react';

export type NavTab = 'home' | 'search' | 'predict' | 'forms' | 'profile';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  savedFormsCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  savedFormsCount = 0,
}) => {
  const tabs = [
    { id: 'home' as NavTab, label: 'Home', icon: 'home' },
    { id: 'search' as NavTab, label: 'Search', icon: 'search' },
    { id: 'predict' as NavTab, label: 'Predict', icon: 'query_stats' },
    { id: 'forms' as NavTab, label: 'Forms', icon: 'description', badge: savedFormsCount },
    { id: 'profile' as NavTab, label: 'Profile', icon: 'account_circle' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-40 bg-[#f8f9fa]/95 backdrop-blur-xl pb-safe border-t border-[#000666]/10 shadow-[0_-1px_12px_rgba(0,6,102,0.06)]">
      <div className="max-w-lg mx-auto flex justify-around items-center h-16 px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 flex-1 py-1.5 transition-all duration-200 active:scale-95 relative ${
                isActive ? 'text-[#785900]' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <span
                  className={`material-symbols-outlined text-[24px] transition-transform ${
                    isActive ? 'scale-110 font-bold' : ''
                  }`}
                  style={{
                    fontVariationSettings: isActive ? "'FILL' 1, 'wght' 600" : "'FILL' 0, 'wght' 400",
                  }}
                >
                  {tab.icon}
                </span>
                {Boolean(tab.badge && tab.badge > 0) && (
                  <span className="absolute -top-1 -right-2 bg-[#000666] text-[#fdc003] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] font-medium tracking-tight ${isActive ? 'font-bold text-[#785900]' : ''}`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="w-4 h-0.5 bg-[#785900] rounded-full mt-0.5 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
