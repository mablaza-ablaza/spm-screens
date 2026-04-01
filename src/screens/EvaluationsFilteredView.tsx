
// EvaluationsFilteredView.tsx - Screen 6
const EvaluationsFilteredView = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('All');

  const rows = [
    { name: 'Oliver Cooper', email: 'oliver@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', violations: 12, date: 'Dec 17, 2024', status: 'Open' },
    { name: 'Gloria Martinez', email: 'gloria@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', violations: 9, date: 'Dec 15, 2024', status: 'In Review' },
    { name: 'Mike Bartlett', email: 'mike@company.com', tenant: 'Tenant B', risk: 'high', type: 'Service', violations: 7, date: 'Dec 14, 2024', status: 'Open' },
    { name: 'Olivia White', email: 'olivia@company.com', tenant: 'Tenant A', risk: 'medium', type: 'Human', violations: 5, date: 'Dec 12, 2024', status: 'Resolved' },
    { name: 'Ryan Wood', email: 'ryan@company.com', tenant: 'Tenant C', risk: 'medium', type: 'Human', violations: 4, date: 'Dec 10, 2024', status: 'Open' },
    { name: 'Tim Johnson', email: 'tim@company.com', tenant: 'Tenant B', risk: 'medium', type: 'Machine', violations: 3, date: 'Dec 9, 2024', status: 'In Review' },
    { name: 'Emilia Bartlett', email: 'emilia@company.com', tenant: 'Tenant A', risk: 'low', type: 'Human', violations: 2, date: 'Dec 8, 2024', status: 'Resolved' },
    { name: 'Meredith Birthfield', email: 'meredith@company.com', tenant: 'Tenant C', risk: 'low', type: 'Human', violations: 2, date: 'Dec 7, 2024', status: 'Accepted' },
    { name: 'Sarah Chow', email: 'sarah@company.com', tenant: 'Tenant B', risk: 'low', type: 'Service', violations: 1, date: 'Dec 5, 2024', status: 'Open' },
    { name: 'Shawn Wood', email: 'shawn@company.com', tenant: 'Tenant A', risk: 'low', type: 'Human', violations: 1, date: 'Dec 3, 2024', status: 'Resolved' },
  ];

  const IdentityAv = ({ name }: { name: string }) => {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const colors = ['bg-violet-200 text-violet-800', 'bg-sky-200 text-sky-800', 'bg-emerald-200 text-emerald-800', 'bg-amber-200 text-amber-800'];
    const color = colors[name.charCodeAt(0) % colors.length];
    return (
      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 ${color}`}>
        {initials}
      </div>
    );
  };

  const PlatformIcons3 = () => (
    <div className="flex items-center gap-1">
      <div className="w-5 h-5 rounded bg-[#e8eafd]" />
      <div className="w-5 h-5 rounded bg-red-50" />
    </div>
  );

  const getStatusVariant = (status: string) => {
    if (status === 'Resolved') return 'low';
    if (status === 'In Review') return 'blue';
    if (status === 'Accepted') return 'medium';
    return 'default';
  };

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

        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#e1e7ea]">
          <p className="text-[13px] text-[#616b75] max-w-2xl leading-relaxed">
            Filtered view: Showing High and Medium risk identities with active violations across selected tenants and platforms.
          </p>
          <div className="flex items-center gap-2 ml-4 flex-shrink-0">
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Download Report</button>
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Customize</button>
          </div>
        </div>

        <FilterBar showMoreFilters={true} statusText="Next eval in 5h" />

        <div className="flex-1 overflow-auto">
          <div className="bg-white mx-6 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr] bg-[#f8f9fb] border-b border-[#e1e7ea]">
              {['Identity', 'Tenant', 'Platforms', 'Risk Level ↓', 'Identity Type', 'Violations', 'Workflow Status', 'Last Violation ↓'].map(col => (
                <div key={col} className="px-3 py-3 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap">
                  {col}
                </div>
              ))}
            </div>

            {rows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
              >
                <div className="px-3 py-3 flex items-center gap-2">
                  <IdentityAv name={row.name} />
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[#12151a] truncate">{row.name}</div>
                    <div className="text-[11px] text-[#616b75] truncate">{row.email}</div>
                  </div>
                </div>
                <div className="px-3 py-3 flex items-center text-[13px] text-[#12151a]">{row.tenant}</div>
                <div className="px-3 py-3 flex items-center"><PlatformIcons3 /></div>
                <div className="px-3 py-3 flex items-center">
                  <Tag label={row.risk.charAt(0).toUpperCase() + row.risk.slice(1)} variant={row.risk as any} />
                </div>
                <div className="px-3 py-3 flex items-center">
                  <Tag label={row.type} variant="default" />
                </div>
                <div className="px-3 py-3 flex items-center text-[13px] font-semibold text-[#12151a]">{row.violations}</div>
                <div className="px-3 py-3 flex items-center">
                  <Tag label={row.status} variant={getStatusVariant(row.status)} />
                </div>
                <div className="px-3 py-3 flex items-center text-[13px] text-[#12151a]">{row.date}</div>
              </div>
            ))}
          </div>

          <div className="bg-white mx-6 mb-4 rounded-lg border border-[#e1e7ea]">
            <Pagination totalItems={43} currentPage={1} totalPages={5} />
          </div>
        </div>
      </div>
    </div>
  );
};
