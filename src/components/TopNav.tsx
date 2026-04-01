
// TopNav.tsx
const TopNav = ({ title, breadcrumb }: { title?: string; breadcrumb?: string[] }) => {
  return (
    <div className="flex items-center justify-between px-6 h-16 bg-white border-b border-[#e1e7ea] flex-shrink-0">
      {/* Left: breadcrumb / title */}
      <div className="flex items-center gap-2">
        {breadcrumb && breadcrumb.length > 0 ? (
          breadcrumb.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="text-[#d5dde2] text-sm">/</span>}
              <span
                className={`text-[13px] ${
                  i === breadcrumb.length - 1
                    ? 'text-[#12151a] font-medium'
                    : 'text-[#616b75] hover:text-[#12151a] cursor-pointer'
                }`}
              >
                {crumb}
              </span>
            </React.Fragment>
          ))
        ) : (
          <span className="text-[15px] font-semibold text-[#12151a]">{title || 'Evaluations'}</span>
        )}
      </div>

      {/* Right: search + avatar */}
      <div className="flex items-center gap-3">
        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#f4f6f8] text-[#616b75]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="#616b75" strokeWidth="1.5"/>
            <path d="M10.5 10.5L13.5 13.5" stroke="#616b75" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#f4f6f8] text-[#616b75]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 8 2 9.5 1.5 10H14.5C14 9.5 12.5 8 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z" stroke="#616b75" strokeWidth="1.5"/>
            <path d="M6.5 10V11C6.5 11.8 7.2 12.5 8 12.5C8.8 12.5 9.5 11.8 9.5 11V10" stroke="#616b75" strokeWidth="1.5"/>
          </svg>
        </button>
        <div className="w-8 h-8 rounded-full bg-[#3733e3] flex items-center justify-center cursor-pointer">
          <span className="text-white text-[11px] font-semibold">NJ</span>
        </div>
      </div>
    </div>
  );
};
