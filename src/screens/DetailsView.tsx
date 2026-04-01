
// DetailsView.tsx - Screen 1
const DetailsView = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('All');
  const [showFlyout, setShowFlyout] = React.useState(false);

  const tableRows = [
    { name: 'Oliver Cooper', email: 'oliver@company.com', tenant: 'Tenant A', platform: 'MS/GCP', risk: 'high', date: 'Dec 17, 2024' },
    { name: 'Gloria Martinez', email: 'gloria@company.com', tenant: 'Tenant A', platform: 'MS/GCP', risk: 'high', date: 'Dec 15, 2024' },
    { name: 'Mike Bartlett', email: 'mike@company.com', tenant: 'Tenant B', platform: 'MS', risk: 'high', date: 'Dec 14, 2024' },
    { name: 'Olivia White', email: 'olivia@company.com', tenant: 'Tenant A', platform: 'MS/GCP', risk: 'medium', date: 'Dec 12, 2024' },
    { name: 'Ryan Wood', email: 'ryan@company.com', tenant: 'Tenant C', platform: 'GCP', risk: 'medium', date: 'Dec 10, 2024' },
  ];

  return (
    <div className="flex h-screen bg-[#f4f6f8] overflow-hidden">
      <SideNav activeScreen="evaluations" onNavigate={onNavigate} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav breadcrumb={['Evaluations', 'All Postures', 'MFA Bypass Posture']} />
        <TabNav tabs={['All', 'Identities', 'Policies']} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex flex-1 overflow-hidden">
          {/* Main Content (left) */}
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Description + Actions */}
            <div className="flex items-start justify-between px-6 py-4 bg-white border-b border-r border-[#e1e7ea]">
              <div className="flex-1 pr-4">
                <h1 className="text-[16px] font-semibold text-[#12151a] mb-1">MFA Bypass Posture</h1>
                <p className="text-[13px] text-[#616b75] leading-relaxed">
                  Identities that have bypassed multi-factor authentication are a significant security risk.
                  This posture evaluates your environment for identities that may be circumventing MFA requirements.
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">
                  Download
                </button>
                <button className="px-3 py-1.5 bg-[#3733e3] text-white text-[12px] font-medium rounded-md hover:bg-[#2e2bc4]">
                  Take Action
                </button>
              </div>
            </div>

            <FilterBar />

            {/* Table */}
            <div className="flex-1 overflow-auto border-r border-[#e1e7ea]">
              <div className="bg-white mx-4 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] bg-[#f8f9fb] border-b border-[#e1e7ea]">
                  {['Identity', 'Tenant', 'Platform', 'Risk Level ↓', 'Last Violation ↓'].map(col => (
                    <div key={col} className="px-4 py-3 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide">
                      {col}
                    </div>
                  ))}
                </div>
                {tableRows.map((row, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] cursor-pointer"
                    onClick={() => setShowFlyout(true)}
                  >
                    <div className="px-4 py-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-purple-200 flex items-center justify-center text-[10px] font-semibold text-purple-800 flex-shrink-0">
                        {row.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-[13px] font-medium text-[#12151a]">{row.name}</div>
                        <div className="text-[11px] text-[#616b75]">{row.email}</div>
                      </div>
                    </div>
                    <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.tenant}</div>
                    <div className="px-4 py-3 flex items-center">
                      <div className="flex gap-1">
                        <div className="w-5 h-5 rounded bg-[#e8eafd]" title="MS" />
                        <div className="w-5 h-5 rounded bg-red-50" title="GCP" />
                      </div>
                    </div>
                    <div className="px-4 py-3 flex items-center">
                      <Tag label={row.risk.charAt(0).toUpperCase() + row.risk.slice(1)} variant={row.risk as any} />
                    </div>
                    <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.date}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea]">
                <Pagination totalItems={132} currentPage={1} totalPages={14} />
              </div>
            </div>
          </div>

          {/* Side Panel (right, 320px) */}
          <div className="w-80 flex-shrink-0 bg-[#f4f6f8] overflow-y-auto border-l border-[#e1e7ea]">
            {/* Card 1: Description */}
            <div className="bg-white m-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-2">About This Posture</h3>
              <p className="text-[12px] text-[#616b75] leading-relaxed line-clamp-4">
                The MFA Bypass Posture evaluates identities in your environment that may be circumventing
                multi-factor authentication requirements. Identities that bypass MFA represent a critical
                security gap that attackers can exploit...
              </p>
              <button className="text-[12px] text-[#3733e3] font-medium mt-2 hover:underline">Show More</button>
            </div>

            {/* Card 2: Key-value stats */}
            <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-3">Posture Details</h3>
              <div className="space-y-3">
                {[
                  { label: 'Identities Violated', value: '132', type: 'link' },
                  { label: 'Risk Level', value: 'High', type: 'tag', tagVariant: 'high' },
                  { label: 'Priority', value: 'Critical', type: 'tag', tagVariant: 'high' },
                  { label: 'Platform', value: 'Microsoft 365', type: 'text' },
                  { label: 'Workflow Status', value: 'In Review', type: 'tag', tagVariant: 'blue' },
                  { label: 'Last Evaluated', value: 'Dec 17, 2024', type: 'text' },
                  { label: 'Next Evaluation', value: 'In ~5 hours', type: 'text' },
                  { label: 'Score Impact', value: '-23 pts', type: 'text' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between gap-2">
                    <span className="text-[12px] text-[#616b75] flex-shrink-0">{item.label}</span>
                    {item.type === 'link' ? (
                      <button
                        className="text-[12px] font-semibold text-[#3733e3] hover:underline"
                        onClick={() => setShowFlyout(true)}
                      >
                        {item.value}
                      </button>
                    ) : item.type === 'tag' ? (
                      <Tag label={item.value} variant={item.tagVariant as any} />
                    ) : (
                      <span className="text-[12px] font-medium text-[#12151a]">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Compliance info */}
            <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-2">Compliance Frameworks</h3>
              <div className="flex flex-wrap gap-1.5">
                {['SOC 2', 'ISO 27001', 'NIST CSF', 'CIS Controls'].map(f => (
                  <Tag key={f} label={f} variant="default" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flyout overlay */}
      {showFlyout && <CloudPassportFlyout onClose={() => setShowFlyout(false)} />}
    </div>
  );
};
