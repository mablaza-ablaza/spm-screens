
// DetailsViewWithExceptions.tsx - Screen 7
const DetailsViewWithExceptions = ({ onNavigate }: { onNavigate?: (screen: string) => void }) => {
  const [activeTab, setActiveTab] = React.useState('All');
  const [showFlyout, setShowFlyout] = React.useState(false);

  const exceptionRows = [
    { name: 'Oliver Cooper', email: 'oliver@company.com', reason: 'Approved MFA Exception', approvedBy: 'Admin Team', expiresOn: 'Jan 15, 2025', status: 'Active' },
    { name: 'Gloria Martinez', email: 'gloria@company.com', reason: 'Legacy System Access', approvedBy: 'Security Team', expiresOn: 'Dec 31, 2024', status: 'Expiring' },
    { name: 'Mike Bartlett', email: 'mike@company.com', reason: 'Temporary Dev Access', approvedBy: 'IT Admin', expiresOn: 'Jan 5, 2025', status: 'Active' },
    { name: 'Olivia White', email: 'olivia@company.com', reason: 'Emergency Access', approvedBy: 'CISO', expiresOn: 'Dec 25, 2024', status: 'Expired' },
    { name: 'Ryan Wood', email: 'ryan@company.com', reason: 'Service Account', approvedBy: 'Platform Team', expiresOn: 'Mar 31, 2025', status: 'Active' },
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

  const getStatusVariant = (status: string) => {
    if (status === 'Active') return 'low';
    if (status === 'Expiring') return 'medium';
    if (status === 'Expired') return 'high';
    return 'default';
  };

  return (
    <div className="flex h-screen bg-[#f4f6f8] overflow-hidden">
      <SideNav activeScreen="evaluations" onNavigate={onNavigate} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav breadcrumb={['Evaluations', 'All Postures', 'MFA Bypass Posture']} />
        <TabNav tabs={['All', 'Identities', 'Policies', 'Exceptions']} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex flex-1 overflow-hidden">
          {/* Main Content */}
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex items-start justify-between px-6 py-4 bg-white border-b border-r border-[#e1e7ea]">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-[16px] font-semibold text-[#12151a]">MFA Bypass Posture</h1>
                  <Tag label="Exceptions Active" variant="medium" />
                </div>
                <p className="text-[13px] text-[#616b75] leading-relaxed">
                  This view shows active exception workflows for the MFA Bypass Posture.
                  Exceptions have been reviewed and approved by authorized personnel.
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="px-3 py-1.5 border border-[#d5dde2] rounded-md text-[12px] text-[#616b75] bg-white hover:bg-[#f4f6f8]">
                  Download
                </button>
                <button className="px-3 py-1.5 bg-[#3733e3] text-white text-[12px] font-medium rounded-md hover:bg-[#2e2bc4]">
                  Add Exception
                </button>
              </div>
            </div>

            {/* Exception status bar */}
            <div className="flex items-center gap-4 px-6 py-2.5 bg-[#fef3e6] border-b border-[#f5dbb0] border-r border-r-[#e1e7ea]">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#7c3a00]" />
                <span className="text-[12px] text-[#7c3a00] font-medium">3 Active Exceptions</span>
              </div>
              <div className="w-px h-4 bg-[#f5dbb0]" />
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#9e6a03]" />
                <span className="text-[12px] text-[#7c3a00]">1 Expiring Soon</span>
              </div>
              <div className="w-px h-4 bg-[#f5dbb0]" />
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#69091c]" />
                <span className="text-[12px] text-[#7c3a00]">1 Expired</span>
              </div>
            </div>

            <FilterBar />

            <div className="flex-1 overflow-auto border-r border-[#e1e7ea]">
              {/* Exception workflow table */}
              <div className="bg-white mx-4 my-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#e1e7ea] bg-[#f8f9fb]">
                  <span className="text-[12px] font-semibold text-[#12151a]">Exception Workflow</span>
                  <span className="ml-2 text-[11px] text-[#6d7382]">— Identities with approved exceptions from this posture</span>
                </div>

                <div className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr] bg-[#f8f9fb] border-b border-[#e1e7ea]">
                  {['Identity', 'Exception Reason', 'Approved By', 'Expires On', 'Status'].map(col => (
                    <div key={col} className="px-4 py-2.5 text-[11px] font-semibold text-[#6d7382] uppercase tracking-wide">
                      {col}
                    </div>
                  ))}
                </div>

                {exceptionRows.map((row, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr] border-b border-[#e1e7ea] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
                  >
                    <div className="px-4 py-3 flex items-center gap-2">
                      <IdentityAv name={row.name} />
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-[#12151a] truncate">{row.name}</div>
                        <div className="text-[11px] text-[#616b75] truncate">{row.email}</div>
                      </div>
                    </div>
                    <div className="px-4 py-3 flex items-center text-[13px] text-[#616b75]">{row.reason}</div>
                    <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.approvedBy}</div>
                    <div className="px-4 py-3 flex items-center text-[13px] text-[#12151a]">{row.expiresOn}</div>
                    <div className="px-4 py-3 flex items-center">
                      <Tag label={row.status} variant={getStatusVariant(row.status)} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Regular violations table */}
              <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#e1e7ea] bg-[#f8f9fb]">
                  <span className="text-[12px] font-semibold text-[#12151a]">Active Violations</span>
                  <span className="ml-2 text-[11px] text-[#6d7382]">— Identities still in violation without exceptions</span>
                </div>
                <div className="px-4 py-8 text-center">
                  <div className="text-[13px] text-[#6d7382]">No additional violations beyond exception scope</div>
                  <div className="text-[11px] text-[#616b75] mt-1">All violations have been addressed through exception workflows</div>
                </div>
              </div>

              <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea]">
                <Pagination totalItems={5} currentPage={1} totalPages={1} />
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="w-80 flex-shrink-0 bg-[#f4f6f8] overflow-y-auto border-l border-[#e1e7ea]">
            <div className="bg-white m-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-2">About This Posture</h3>
              <p className="text-[12px] text-[#616b75] leading-relaxed line-clamp-4">
                The MFA Bypass Posture evaluates identities in your environment that may be circumventing
                multi-factor authentication requirements. Exceptions workflow allows authorized override...
              </p>
              <button className="text-[12px] text-[#3733e3] font-medium mt-2 hover:underline">Show More</button>
            </div>

            <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-3">Posture Details</h3>
              <div className="space-y-3">
                {[
                  { label: 'Identities Violated', value: '132', type: 'link' },
                  { label: 'Exceptions Granted', value: '5', type: 'text' },
                  { label: 'Risk Level', value: 'High', type: 'tag', tagVariant: 'high' },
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

            <div className="bg-white mx-4 mb-4 rounded-lg border border-[#e1e7ea] p-4">
              <h3 className="text-[13px] font-semibold text-[#12151a] mb-2">Exception Policy</h3>
              <p className="text-[12px] text-[#616b75] leading-relaxed">
                Exceptions require approval from Security Team or CISO. Maximum duration: 90 days.
                Auto-expiry notifications sent 7 days before expiration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {showFlyout && <CloudPassportFlyout onClose={() => setShowFlyout(false)} />}
    </div>
  );
};
