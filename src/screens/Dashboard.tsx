
// Dashboard.tsx - Screen 3
const PlatformIcons = () => (
  <div className="flex items-center gap-1">
    <div className="w-5 h-5 rounded bg-[#e8eafd] flex items-center justify-center" title="Microsoft">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="0.5" y="0.5" width="5" height="5" fill="#00a4ef"/>
        <rect x="6.5" y="0.5" width="5" height="5" fill="#7fba00"/>
        <rect x="0.5" y="6.5" width="5" height="5" fill="#f25022"/>
        <rect x="6.5" y="6.5" width="5" height="5" fill="#ffb900"/>
      </svg>
    </div>
    <div className="w-5 h-5 rounded bg-[#fdeef1] flex items-center justify-center" title="Google">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 5.1V7H9.1C8.7 8.2 7.4 9 6 9C4.2 9 2.7 7.5 2.7 5.7C2.7 3.9 4.2 2.4 6 2.4C6.8 2.4 7.5 2.7 8.1 3.2L9.5 1.8C8.5 0.9 7.3 0.4 6 0.4C3.1 0.4 0.7 2.8 0.7 5.7C0.7 8.6 3.1 11 6 11C9.2 11 11.3 8.7 11.3 5.7C11.3 5.5 11.3 5.3 11.2 5.1H6Z" fill="#4285F4"/>
      </svg>
    </div>
  </div>
);

const Avatar = ({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) => {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['bg-purple-200 text-purple-800', 'bg-blue-200 text-blue-800', 'bg-green-200 text-green-800', 'bg-orange-200 text-orange-800', 'bg-pink-200 text-pink-800'];
  const color = colors[name.charCodeAt(0) % colors.length];
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-8 h-8 text-xs';
  return (
    <div className={`rounded-full flex items-center justify-center font-semibold flex-shrink-0 ${sizeClass} ${color}`}>
      {initials}
    </div>
  );
};

const dashboardRows = [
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

const Dashboard = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('Overview');

  return (
    <div className="flex h-screen bg-[#f4f6f8] overflow-hidden">
      <SideNav activeScreen="dashboard" onNavigate={onNavigate} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav title="Dashboard" />
        <TabNav tabs={['Overview', 'Identities', 'Posture']} activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Content header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#e1e7ea]">
          <p className="text-[13px] text-[#616b75] max-w-2xl leading-relaxed">
            Abnormal automatically evaluates your environment's settings against a suite of security policies to
            identify posture risks across your identities. Scores are updated in real time as your environment changes.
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
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 4H12M2 7H8M2 10H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Customize
            </button>
          </div>
        </div>

        <FilterBar />

        {/* Main scrollable area */}
        <div className="flex-1 overflow-auto">
          <div className="bg-white mx-6 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-0 bg-[#f8f9fb] border-b border-[#e1e7ea]">
              {['Identity', 'Tenant', 'Granted Platforms', 'Risk Level ↓', 'Identity Type', 'Last Violation ↓', '# of MFA Bypass ↓'].map(col => (
                <div key={col} className="px-4 py-3 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap">
                  {col}
                </div>
              ))}
            </div>

            {/* Rows */}
            {dashboardRows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-0 border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
              >
                <div className="px-4 py-3 flex items-center gap-2">
                  <Avatar name={row.name} />
                  <div>
                    <div className="text-[13px] font-medium text-[#12151a]">{row.name}</div>
                    <div className="text-[11px] text-[#616b75]">{row.email}</div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.tenant}</div>
                <div className="px-4 py-3 flex items-center"><PlatformIcons /></div>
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
