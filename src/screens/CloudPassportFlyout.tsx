
// CloudPassportFlyout.tsx - Screen 2
const CloudPassportFlyout = ({ onClose }: { onClose?: () => void }) => {
  const identities = [
    { name: "Oliver Cooper", email: "oliver@company.com" },
    { name: "Sarah Chen", email: "sarah@company.com" },
    { name: "Mike Bartlett", email: "mike@company.com" },
    { name: "Olivia White", email: "olivia@company.com" },
    { name: "Oliver Cooper", email: "oliver@company.com" },
    { name: "Sarah Chen", email: "sarah@company.com" },
    { name: "Mike Bartlett", email: "mike@company.com" },
    { name: "Olivia White", email: "olivia@company.com" },
    { name: "Oliver Cooper", email: "oliver@company.com" },
    { name: "Mike Bartlett", email: "mike@company.com" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white shadow-2xl w-[650px] rounded-lg p-6 relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-4 flex-shrink-0">
          <h2 className="text-[16px] font-semibold text-[#12151a] pr-4 leading-snug">
            Displaying Top 10 of Privileged Identities Violated
          </h2>
          <button
            onClick={onClose}
            className="text-[#616b75] hover:text-[#12151a] text-lg leading-none flex-shrink-0 mt-0.5"
          >
            ✕
          </button>
        </div>

        {/* Table */}
        <div className="border border-[#d5dde2] rounded-lg overflow-hidden flex-1 overflow-y-auto">
          {/* Table header */}
          <div className="flex items-center px-4 py-2.5 border-b border-[#e1e7ea] bg-[#f8f9fb] sticky top-0">
            <div className="w-[193px] text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide">Identity</div>
            <div className="w-[98px] text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide">Platform</div>
            <div className="w-[148px] text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide flex items-center gap-1">
              Last Violation
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 2V8M5 8L2.5 5.5M5 8L7.5 5.5" stroke="#6d7382" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide">Risk Level</div>
          </div>

          {/* Rows */}
          {identities.map((person, i) => (
            <div key={i} className="flex items-center px-4 py-3 border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc]">
              <div className="w-[193px] flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[11px] font-semibold text-gray-600 flex-shrink-0">
                  {person.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#12151a] truncate">{person.name}</div>
                  <div className="text-[11px] text-[#616b75] truncate">{person.email}</div>
                </div>
              </div>
              <div className="w-[98px] flex items-center gap-1">
                <div className="w-5 h-5 rounded bg-[#e8eafd] flex items-center justify-center" title="Microsoft">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <rect x="0.5" y="0.5" width="4" height="4" fill="#00a4ef"/>
                    <rect x="5.5" y="0.5" width="4" height="4" fill="#7fba00"/>
                    <rect x="0.5" y="5.5" width="4" height="4" fill="#f25022"/>
                    <rect x="5.5" y="5.5" width="4" height="4" fill="#ffb900"/>
                  </svg>
                </div>
                <div className="w-5 h-5 rounded bg-blue-50 flex items-center justify-center" title="Cloud">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M7.5 3.5C7.5 3.5 8.5 3.7 8.5 5C8.5 6.1 7.6 7 6.5 7H2.5C1.4 7 0.5 6.1 0.5 5C0.5 4 1.4 3.2 2.5 3.1C2.8 1.9 3.8 1 5 1C6.4 1 7.5 2.1 7.5 3.5Z" stroke="#4285F4" strokeWidth="1" fill="none"/>
                  </svg>
                </div>
                <div className="w-5 h-5 rounded bg-red-50 flex items-center justify-center" title="Google">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="5" r="4" stroke="#EA4335" strokeWidth="1" fill="none"/>
                    <path d="M5 5H8.5" stroke="#4285F4" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
              <div className="w-[148px] text-[13px] text-[#12151a]">5:30 AM Dec 17, 2024</div>
              <div>
                <Tag label="High" variant="high" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-4 flex-shrink-0">
          <button className="px-4 py-2 text-[13px] font-medium text-[#3733e3] hover:bg-[#f0effd] rounded-md transition-colors">
            View all identities
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#3733e3] text-white text-[13px] font-medium rounded-md hover:bg-[#2e2bc4] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
