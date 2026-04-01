
// EvaluationsPolicyTable.tsx - Screen 8
const EvaluationsPolicyTable = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('Policies');

  const policyRows = [
    {
      policy: 'MFA Bypass Detection',
      tenant: 'Tenant A',
      platform: 'Microsoft 365',
      priority: 'Critical',
      workflowStatus: 'In Review',
      evalStatus: 'Evaluated',
      identitiesViolated: 132,
      lastEvaluated: 'Dec 17, 2024',
      scoreImpact: '-23 pts',
      maxScoreImpact: '-35 pts',
    },
    {
      policy: 'Privileged Access Policy',
      tenant: 'Tenant A',
      platform: 'Google Workspace',
      priority: 'High',
      workflowStatus: 'Open',
      evalStatus: 'Evaluated',
      identitiesViolated: 87,
      lastEvaluated: 'Dec 17, 2024',
      scoreImpact: '-15 pts',
      maxScoreImpact: '-20 pts',
    },
    {
      policy: 'Least Privilege Access',
      tenant: 'Tenant B',
      platform: 'Microsoft 365',
      priority: 'Medium',
      workflowStatus: 'Resolved',
      evalStatus: 'Evaluated',
      identitiesViolated: 44,
      lastEvaluated: 'Dec 15, 2024',
      scoreImpact: '-8 pts',
      maxScoreImpact: '-12 pts',
    },
  ];

  const getPriorityVariant = (p: string) => {
    if (p === 'Critical') return 'high';
    if (p === 'High') return 'medium';
    return 'default';
  };

  const getWorkflowVariant = (s: string) => {
    if (s === 'Resolved') return 'low';
    if (s === 'In Review') return 'blue';
    return 'default';
  };

  const PlatformBadge = ({ platform }: { platform: string }) => {
    const icons: Record<string, JSX.Element> = {
      'Microsoft 365': (
        <div className="w-4 h-4 flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="0.5" y="0.5" width="6" height="6" fill="#00a4ef"/>
            <rect x="7.5" y="0.5" width="6" height="6" fill="#7fba00"/>
            <rect x="0.5" y="7.5" width="6" height="6" fill="#f25022"/>
            <rect x="7.5" y="7.5" width="6" height="6" fill="#ffb900"/>
          </svg>
        </div>
      ),
      'Google Workspace': (
        <div className="w-4 h-4 rounded bg-red-50 flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <circle cx="5" cy="5" r="4" stroke="#EA4335" strokeWidth="0.8" fill="none"/>
          </svg>
        </div>
      ),
    };
    return (
      <div className="flex items-center gap-1.5">
        {icons[platform] || <div className="w-4 h-4 rounded bg-[#f4f6f8] flex-shrink-0" />}
        <span className="text-[12px] text-[#12151a]">{platform}</span>
      </div>
    );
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
            Policy-level evaluation results. Each policy is evaluated against your environment to measure
            compliance posture and identify areas of risk.
          </p>
          <div className="flex items-center gap-2 ml-4 flex-shrink-0">
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Download Report</button>
            <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">Customize</button>
          </div>
        </div>

        <FilterBar showMoreFilters={true} statusText="Next eval in 5h · 3 policies evaluated" />

        <div className="flex-1 overflow-auto">
          <div className="bg-white mx-6 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
            {/* Scrollable table wrapper */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px]">
                <thead>
                  <tr className="bg-[#f8f9fb] border-b border-[#e1e7ea]">
                    {[
                      { label: 'Policy', w: '220px' },
                      { label: 'Tenant', w: '100px' },
                      { label: 'Platform', w: '160px' },
                      { label: 'Priority ↓', w: '90px' },
                      { label: 'Workflow Status', w: '120px' },
                      { label: 'Evaluation Status', w: '120px' },
                      { label: 'Identities Violated', w: '130px' },
                      { label: 'Last Evaluated ↓', w: '120px' },
                      { label: 'Score Impact ↓', w: '110px' },
                      { label: 'Max Score Impact ↓', w: '130px' },
                    ].map(col => (
                      <th
                        key={col.label}
                        className="px-4 py-3 text-left text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide whitespace-nowrap"
                        style={{ width: col.w }}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {policyRows.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div className="text-[13px] font-medium text-[#12151a]">{row.policy}</div>
                      </td>
                      <td className="px-4 py-4 text-[13px] text-[#12151a] whitespace-nowrap">{row.tenant}</td>
                      <td className="px-4 py-4">
                        <PlatformBadge platform={row.platform} />
                      </td>
                      <td className="px-4 py-4">
                        <Tag label={row.priority} variant={getPriorityVariant(row.priority)} />
                      </td>
                      <td className="px-4 py-4">
                        <Tag label={row.workflowStatus} variant={getWorkflowVariant(row.workflowStatus)} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                          <span className="text-[12px] text-[#12151a]">{row.evalStatus}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-[13px] font-semibold text-[#3733e3] cursor-pointer hover:underline">
                          {row.identitiesViolated}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-[13px] text-[#12151a] whitespace-nowrap">{row.lastEvaluated}</td>
                      <td className="px-4 py-4">
                        <span className="text-[13px] font-medium text-[#69091c]">{row.scoreImpact}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-[13px] text-[#616b75]">{row.maxScoreImpact}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white mx-6 mb-4 rounded-lg border border-[#e1e7ea]">
            <Pagination totalItems={3} currentPage={1} totalPages={1} itemsPerPage={10} />
          </div>
        </div>
      </div>
    </div>
  );
};
