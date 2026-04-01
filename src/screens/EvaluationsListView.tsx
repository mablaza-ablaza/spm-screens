
// EvaluationsListView.tsx - Screen 4
const evaluationRows = [
  { name: 'Oliver Cooper', email: 'oliver@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', date: 'Dec 17, 2024', mfa: 12 },
  { name: 'Gloria Martinez', email: 'gloria@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', date: 'Dec 15, 2024', mfa: 9 },
  { name: 'Mike Bartlett', email: 'mike@company.com', tenant: 'Tenant B', risk: 'high', type: 'Service', date: 'Dec 14, 2024', mfa: 7 },
  { name: 'Olivia White', email: 'olivia@company.com', tenant: 'Tenant A', risk: 'medium', type: 'Human', date: 'Dec 12, 2024', mfa: 5 },
  { name: 'Ryan Wood', email: 'ryan@company.com', tenant: 'Tenant C', risk: 'medium', type: 'Human', date: 'Dec 10, 2024', mfa: 4 },
  { name: 'Tim Johnson', email: 'tim@company.com', tenant: 'Tenant B', risk: 'medium', type: 'Machine', date: 'Dec 9, 2024', mfa: 3 },
  { name: 'Emilia Bartlett', email: 'emilia@company.com', tenant: 'Tenant A', risk: 'low', type: 'Human', date: 'Dec 8, 2024', mfa: 2 },
  { name: 'Meredith Birthfield', email: 'meredith@company.com', tenant: 'Tenant C', risk: 'low', type: 'Human', date: 'Dec 7, 2024', mfa: 2 },
  { name: 'Sarah Chow', email: 'sarah@company.com', tenant: 'Tenant B', risk: 'low', type: 'Service', date: 'Dec 5, 2024', mfa: 1 },
  { name: 'Shawn Wood', email: 'shawn@company.com', tenant: 'Tenant A', risk: 'low', type: 'Human', date: 'Dec 3, 2024', mfa: 1 },
];

const PlatformIconsSmall = () => (
  <div className="flex items-center gap-1">
    <div className="w-5 h-5 rounded bg-[#e8eafd] flex items-center justify-center flex-shrink-0" title="Microsoft">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <rect x="0.5" y="0.5" width="4" height="4" fill="#00a4ef"/>
        <rect x="5.5" y="0.5" width="4" height="4" fill="#7fba00"/>
        <rect x="0.5" y="5.5" width="4" height="4" fill="#f25022"/>
        <rect x="5.5" y="5.5" width="4" height="4" fill="#ffb900"/>
      </svg>
    </div>
    <div className="w-5 h-5 rounded bg-red-50 flex items-center justify-center flex-shrink-0" title="Google">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M5 2.5H8.5V4.5H6.5C6.3 5.1 5.7 5.5 5 5.5C4 5.5 3.2 4.7 3.2 3.7S4 1.9 5 1.9C5.4 1.9 5.8 2.1 6.1 2.3L7 1.4C6.4 0.9 5.7 0.6 5 0.6C3.2 0.6 1.7 2.1 1.7 3.9C1.7 5.7 3.2 7.2 5 7.2C7 7.2 8.3 5.7 8.3 3.9C8.3 3.8 8.3 3.6 8.3 3.5H5V2.5Z" fill="#4285F4"/>
      </svg>
    </div>
  </div>
);

const IdentityAvatar = ({ name }: { name: string }) => {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['bg-violet-200 text-violet-800', 'bg-sky-200 text-sky-800', 'bg-emerald-200 text-emerald-800', 'bg-amber-200 text-amber-800'];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 ${color}`}>
      {initials}
    </div>
  );
};

const EvaluationsListView = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('All');

  return (
    <div className="flex h-screen bg-[#f4f6f8] overflow-hidden">
      <SideNav activeScreen="evaluations" onNavigate={onNavigate} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav title="Evaluations" />
        <TabNav
          tabs={['All', 'Identities', 'Policies']}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Description row */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#e1e7ea]">
          <p className="text-[13px] text-[#616b75] max-w-2xl leading-relaxed">
            Abnormal automatically evaluates your environment's settings against a suite of security policies to
            identify posture risks. Scores are updated in real time as your environment changes.
          </p>
          <div className="flex items-center gap-2 ml-4 flex-shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1V9M7 9L4 6M7 9L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 11H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Download Report
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">
              Customize
            </button>
          </div>
        </div>

        <FilterBar statusText="Next eval in 5h · Far far away, behind the word mountains" />

        <div className="flex-1 overflow-auto">
          <div className="bg-white mx-6 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] bg-[#f8f9fb] border-b border-[#e1e7ea]">
              {['Policy', 'Tenant', 'Granted Platforms', 'Risk Level ↓', 'Identity Type', 'Last Violation ↓', '# of MFA Bypass'].map(col => (
                <div key={col} className="px-4 py-3 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap">
                  {col}
                </div>
              ))}
            </div>

            {evaluationRows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
              >
                <div className="px-4 py-3 flex items-center gap-2">
                  <IdentityAvatar name={row.name} />
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[#12151a] truncate">{row.name}</div>
                    <div className="text-[11px] text-[#616b75] truncate">{row.email}</div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.tenant}</div>
                <div className="px-4 py-3 flex items-center"><PlatformIconsSmall /></div>
                <div className="px-4 py-3 flex items-center">
                  <Tag label={row.risk.charAt(0).toUpperCase() + row.risk.slice(1)} variant={row.risk as any} />
                </div>
                <div className="px-4 py-3 flex items-center">
                  <Tag label={row.type} variant="default" />
                </div>
                <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.date}</div>
                <div className="px-4 py-3 flex items-center text-[13px] font-medium text-[#12151a]">{row.mfa}</div>
              </div>
            ))}
          </div>

          <div className="bg-white mx-6 mb-4 rounded-lg border border-[#e1e7ea]">
            <Pagination totalItems={97} currentPage={1} totalPages={10} />
          </div>
        </div>
      </div>
    </div>
  );
};
