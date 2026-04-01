
// TabNav.tsx
const TabNav = ({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: string[];
  activeTab: string;
  onTabChange?: (tab: string) => void;
}) => {
  return (
    <div className="flex items-end border-b border-[#e1e7ea] bg-white px-6">
      {tabs.map(tab => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange && onTabChange(tab)}
            className={`relative px-4 py-3 text-[13px] font-medium transition-colors ${
              isActive
                ? 'text-[#3733e3] border-b-2 border-[#3733e3]'
                : 'text-[#616b75] hover:text-[#12151a]'
            }`}
            style={{ marginBottom: isActive ? '-1px' : '0' }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};
