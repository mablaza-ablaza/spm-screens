
// Pagination.tsx
const Pagination = ({
  currentPage = 1,
  totalPages = 10,
  totalItems = 97,
  itemsPerPage = 10,
}: {
  currentPage?: number;
  totalPages?: number;
  totalItems?: number;
  itemsPerPage?: number;
}) => {
  const start = (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between px-6 py-3 border-t border-[#e1e7ea] bg-white">
      <span className="text-[12px] text-[#6d7382]">
        Showing {start}–{end} of {totalItems} results
      </span>
      <div className="flex items-center gap-1">
        <button
          className="w-7 h-7 flex items-center justify-center rounded text-[#616b75] hover:bg-[#f4f6f8] disabled:opacity-40"
          disabled={currentPage === 1}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 10L5 7L9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            className={`w-7 h-7 flex items-center justify-center rounded text-[12px] font-medium ${
              page === currentPage
                ? 'bg-[#3733e3] text-white'
                : 'text-[#616b75] hover:bg-[#f4f6f8]'
            }`}
          >
            {page}
          </button>
        ))}
        {totalPages > 5 && (
          <>
            <span className="text-[#6d7382] text-[12px] px-1">...</span>
            <button className="w-7 h-7 flex items-center justify-center rounded text-[12px] font-medium text-[#616b75] hover:bg-[#f4f6f8]">
              {totalPages}
            </button>
          </>
        )}
        <button
          className="w-7 h-7 flex items-center justify-center rounded text-[#616b75] hover:bg-[#f4f6f8] disabled:opacity-40"
          disabled={currentPage === totalPages}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 4L9 7L5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};
