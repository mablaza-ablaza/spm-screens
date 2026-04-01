
// EvaluationsIdentityDrilldown.tsx - Screen 5
const EvaluationsIdentityDrilldown = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('Identities');

  const mainRows = [
    { name: 'Oliver Cooper', email: 'oliver@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', date: 'Dec 17, 2024', mfa: 12, expanded: true },
    { name: 'Gloria Martinez', email: 'gloria@company.com', tenant: 'Tenant A', risk: 'high', type: 'Human', date: 'Dec 15, 2024', mfa: 9, expanded: false },
    { name: 'Mike Bartlett', email: 'mike@company.com', tenant: 'Tenant B', risk: 'high', type: 'Service', date: 'Dec 14, 2024', mfa: 7, expanded: false },
    { name: 'Olivia White', email: 'olivia@company.com', tenant: 'Tenant A', risk: 'medium', type: 'Human', date: 'Dec 12, 2024', mfa: 5, expanded: false },
  ];

  const subRows = [
    { policy: 'MFA Bypass Detection', platform: 'Microsoft 365', violations: 8, lastViolated: 'Dec 17, 2024', compliance: 'Non-Compliant', workflow: 'In Review' },
    { policy: 'Privileged Access Policy', platform: 'Google Workspace', violations: 3, lastViolated: 'Dec 15, 2024', compliance: 'Non-Compliant', workflow: 'Open' },
    { policy: 'Least Privilege Access', platform: 'Microsoft 365', violations: 1, lastViolated: 'Dec 10, 2024', compliance: 'Compliant', workflow: 'Resolved' },
    { policy: 'Session Management Policy', platform: 'Okta', violations: 1, lastViolated: 'Dec 8, 2024', compliance: 'Non-Compliant', workflow: 'Accepted' },
  ];

  const PlatformBadge = ({ platform }: { platform: string }) => {
    const colors: Record<string, string> = {
      'Microsoft 365': 'bg-[#e8eafd]',
      'Google Workspace': 'bg-red-50',
      'Okta': 'bg-blue-50',
    };
    return (
      <span className={`px-2 py-0.5 rounded text-[11px] text-[#616b75] ${colors[platform] || 'bg-[#f4f6f8]'}`}>
        {platform}
      </span>
    );
  };

  const IdentityAv = ({ name }: { name: string }) => {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const colors = ['bg-violet-200 text-violet-800', 'bg-sky-200 text-sky-800', 'bg-emerald-200 text-emerald-800'];
    const color = colors[name.charCodeAt(0) % colors.length];
    return (
      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 ${color}`}>
        {initials}
      </div>
    );
  };

  const PlatformIcons2 = () => (
    <div className="flex items-center gap-1">
      <div className="w-5 h-5 rounded bg-[#e8eafd]" title="Microsoft" />
      <div className="w-5 h-5 rounded bg-red-50" title="Google" />
    </div>
  );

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
            Abnormal automatically evaluates your environment's settings against a suite of security policies to
            identify posture risks across your identities.
          </p>
          <div className="flex items-center gap-2 ml-4 flex-shrink-0">
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Download Report</button>
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Customize</button>
          </div>
        </div>

        <FilterBar statusText="Next eval in 5h" />

        <div className="flex-1 overflow-auto">
          <div className="bg-white mx-6 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] bg-[#f8f9fb] border-b border-[#e1e7ea]">
              {['Identity', 'Tenant', 'Platforms', 'Risk Level ↓', 'Identity Type', 'Last Violation ↓', '# of MFA Bypass'].map(col => (
                <div key={col} className="px-4 py-3 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap">
                  {col}
                </div>
              ))}
            </div>

            {mainRows.map((row, i) => (
              <React.Fragment key={i}>
                {/* Main row */}
                <div
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-[#e1e7ea] ${
                    row.expanded ? 'bg-[#f8f9fb]' : 'hover:bg-[#fafbfc]'
                  } transition-colors`}
                >
                  <div className="px-4 py-3 flex items-center gap-2">
                    <button className="text-[#6d7382] flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        {row.expanded
                          ? <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          : <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        }
                      </svg>
                    </button>
                    <IdentityAv name={row.name} />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[#12151a] truncate">{row.name}</div>
                      <div className="text-[11px] text-[#616b75] truncate">{row.email}</div>
                    </div>
                  </div>
                  <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.tenant}</div>
                  <div className="px-4 py-3 flex items-center"><PlatformIcons2 /></div>
                  <div className="px-4 py-3 flex items-center">
                    <Tag label={row.risk.charAt(0).toUpperCase() + row.risk.slice(1)} variant={row.risk as any} />
                  </div>
                  <div className="px-4 py-3 flex items-center">
                    <Tag label={row.type} variant="default" />
                  </div>
                  <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.date}</div>
                  <div className="px-4 py-3 flex items-center text-[13px] font-medium text-[#12151a]">{row.mfa}</div>
                </div>

                {/* Expanded sub-section */}
                {row.expanded && (
                  <div className="border-b border-[#e1e7ea] bg-[#f4f6f8]">
                    {/* Sub-header */}
                    <div className="px-8 py-2 bg-[#eef0f4] border-b border-[#e1e7ea]">
                      <span className="text-[12px] font-semibold text-[#12151a]">Policies for Oliver Cooper</span>
                    </div>
                    {/* Sub-table header */}
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] bg-[#f0f2f5] border-b border-[#e1e7ea] px-8">
                      {['Policy', 'Platform', '# of Violations ↓', 'Last Violated ↓', 'Compliance Status', 'Workflow Status ↓'].map(col => (
                        <div key={col} className="py-2.5 pr-4 text-[10px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap">
                          {col}
                        </div>
                      ))}
                    </div>
                    {/* Sub rows */}
                    {subRows.map((sub, j) => (
                      <div
                        key={j}
                        className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] bg-white border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] px-8"
                      >
                        <div className="py-2.5 pr-4 text-[12px] font-medium text-[#12151a]">{sub.policy}</div>
                        <div className="py-2.5 pr-4 flex items-center">
                          <PlatformBadge platform={sub.platform} />
                        </div>
                        <div className="py-2.5 pr-4 flex items-center text-[12px] text-[#12151a] font-medium">{sub.violations}</div>
                        <div className="py-2.5 pr-4 flex items-center text-[12px] text-[#12151a]">{sub.lastViolated}</div>
                        <div className="py-2.5 pr-4 flex items-center">
                          <Tag
                            label={sub.compliance}
                            variant={sub.compliance === 'Compliant' ? 'low' : 'high'}
                          />
                        </div>
                        <div className="py-2.5 pr-4 flex items-center gap-2">
                          <Tag
                            label={sub.workflow}
                            variant={
                              sub.workflow === 'Resolved' ? 'low' :
                              sub.workflow === 'In Review' ? 'blue' :
                              sub.workflow === 'Accepted' ? 'medium' : 'default'
                            }
                          />
                          <button className="text-[#3733e3] hover:underline text-[11px] ml-1">Edit</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </React.Fragment>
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
