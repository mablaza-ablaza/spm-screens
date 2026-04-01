
// FilterBar.tsx
const FilterBar = ({
  showMoreFilters = false,
  statusText,
  toggleLabel = 'All Postures',
}: {
  showMoreFilters?: boolean;
  statusText?: string;
  toggleLabel?: string;
}) => {
  const dropdowns = ['Tenant', 'Platform', 'Identity Type', 'Risk Level', 'Status'];

  return (
    <div className="flex items-center gap-2 px-6 py-3 bg-white border-b border-[#e1e7ea] flex-wrap">
      {/* Toggle group */}
      <div className="flex items-center border border-[#d5dde2] rounded-md overflow-hidden">
        <button className="px-3 py-1.5 text-[12px] font-medium bg-[#f4f6f8] text-[#12151a] border-r border-[#d5dde2]">
          {toggleLabel}
        </button>
        <button className="px-3 py-1.5 text-[12px] text-[#616b75] hover:bg-[#f4f6f8]">
          My Postures
        </button>
      </div>

      {/* Dropdown filters */}
      {dropdowns.map(label => (
        <button
          key={label}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8] transition-colors"
        >
          <span>{label}</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="#6D7382" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      ))}

      {/* More Filters chip */}
      {showMoreFilters && (
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#3733e3] rounded-md text-[12px] text-[#3733e3] bg-[#e8eafd] hover:bg-[#d5d4fa] transition-colors font-medium">
          More Filters (2)
          <span className="text-[#3733e3]">×</span>
        </button>
      )}

      {/* Status text on right */}
      {statusText && (
        <div className="ml-auto text-[11px] text-[#6d7382] italic">
          {statusText}
        </div>
      )}
    </div>
  );
};
