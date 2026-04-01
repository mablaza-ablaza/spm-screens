
// SideNav.tsx
const SideNav = ({ activeScreen, onNavigate }: { activeScreen?: string; onNavigate?: (screen: string) => void }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  const navSections = [
    {
      label: null,
      items: [{ id: 'home', label: 'Home', icon: '⊞' }],
    },
    {
      label: 'Investigate',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: '◉' },
        { id: 'alerts', label: 'Alerts', icon: '🔔' },
        { id: 'cases', label: 'Cases', icon: '📁' },
        { id: 'threat-log', label: 'Threat Log', icon: '📋' },
      ],
    },
    {
      label: 'Monitor',
      items: [
        { id: 'evaluations', label: 'Evaluations', icon: '✓' },
        { id: 'reports', label: 'Reports', icon: '📊' },
        { id: 'activity', label: 'Activity', icon: '📈' },
      ],
    },
    {
      label: 'Knowledge',
      items: [
        { id: 'identities', label: 'Identities', icon: '👤' },
        { id: 'policies', label: 'Policies', icon: '📜' },
        { id: 'playbooks', label: 'Playbooks', icon: '📖' },
        { id: 'integrations', label: 'Integrations', icon: '🔗' },
        { id: 'intel', label: 'Threat Intel', icon: '🛡️' },
      ],
    },
    {
      label: 'Manage',
      items: [
        { id: 'settings', label: 'Settings', icon: '⚙️' },
        { id: 'users', label: 'Users', icon: '👥' },
        { id: 'billing', label: 'Billing', icon: '💳' },
      ],
    },
  ];

  if (collapsed) {
    return (
      <div className="flex flex-col bg-white border-r border-[#e1e7ea] h-screen w-12 flex-shrink-0">
        <div className="flex items-center justify-center h-16 border-b border-[#e1e7ea]">
          <span className="text-[#3733e3] font-bold text-sm">S</span>
        </div>
        <button
          onClick={() => setCollapsed(false)}
          className="p-2 m-1 hover:bg-[#f4f6f8] rounded text-[#616b75] text-xs"
          title="Expand"
        >
          ▶
        </button>
        <div className="flex flex-col gap-1 px-1 mt-2">
          {navSections.flatMap(s => s.items).map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate && onNavigate(item.id)}
              className="w-full p-2 rounded hover:bg-[#f4f6f8] text-center text-sm"
              title={item.label}
            >
              <span>{item.icon}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white border-r border-[#e1e7ea] h-screen w-[168px] flex-shrink-0 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-[#e1e7ea] flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#3733e3] flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
          <span className="text-[#12151a] font-semibold text-sm">Abnormal</span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="text-[#616b75] hover:text-[#12151a] text-xs p-1 rounded hover:bg-[#f4f6f8]"
          title="Collapse"
        >
          ◀
        </button>
      </div>

      {/* Nav Sections */}
      <nav className="flex flex-col flex-1 py-2">
        {navSections.map((section, si) => (
          <div key={si} className="mb-1">
            {section.label && (
              <div className="px-4 py-1 mt-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6d7382]">
                  {section.label}
                </span>
              </div>
            )}
            {section.items.map(item => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate && onNavigate(item.id)}
                  className={`w-full flex items-center gap-2 px-4 py-2 text-left relative transition-colors ${
                    isActive
                      ? 'bg-[#f0effd] text-[#3733e3] font-medium'
                      : 'text-[#616b75] hover:bg-[#f4f6f8] hover:text-[#12151a]'
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#3733e3] rounded-r" />
                  )}
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-[13px]">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom user area */}
      <div className="border-t border-[#e1e7ea] p-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#3733e3] flex items-center justify-center">
            <span className="text-white text-[10px] font-semibold">NJ</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-[#12151a]">N. Johnson</span>
            <span className="text-[10px] text-[#6d7382]">Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};
