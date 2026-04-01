
// App.tsx - Main navigation wrapper
const screens = [
  { id: 'dashboard', label: 'Dashboard', component: 'Dashboard' },
  { id: 'details', label: 'Details View', component: 'DetailsView' },
  { id: 'flyout', label: 'Cloud Passport Flyout', component: 'CloudPassportFlyout' },
  { id: 'evaluations-list', label: 'Evaluations List', component: 'EvaluationsListView' },
  { id: 'evaluations-drilldown', label: 'Identity Drilldown', component: 'EvaluationsIdentityDrilldown' },
  { id: 'evaluations-filtered', label: 'Filtered View', component: 'EvaluationsFilteredView' },
  { id: 'details-exceptions', label: 'Details + Exceptions', component: 'DetailsViewWithExceptions' },
  { id: 'policy-table', label: 'Policy Table', component: 'EvaluationsPolicyTable' },
  { id: 'policy-table-accepted', label: 'Policy + Accepted', component: 'EvaluationsPolicyTableWithAccepted' },
];

const App = () => {
  const [current, setCurrent] = React.useState('dashboard');
  const [flyoutVisible, setFlyoutVisible] = React.useState(false);

  const navigateTo = (screenId: string) => {
    setCurrent(screenId);
  };

  const renderScreen = () => {
    const props = { onNavigate: navigateTo };
    switch (current) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'details': return <DetailsView {...props} />;
      case 'flyout': return (
        <div className="flex h-screen bg-[#f4f6f8] items-center justify-center">
          <CloudPassportFlyout onClose={() => setCurrent('evaluations-list')} />
        </div>
      );
      case 'evaluations-list': return <EvaluationsListView {...props} />;
      case 'evaluations-drilldown': return <EvaluationsIdentityDrilldown {...props} />;
      case 'evaluations-filtered': return <EvaluationsFilteredView {...props} />;
      case 'details-exceptions': return <DetailsViewWithExceptions {...props} />;
      case 'policy-table': return <EvaluationsPolicyTable {...props} />;
      case 'policy-table-accepted': return <EvaluationsPolicyTableWithAccepted {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="font-roboto">
      {/* Screen switcher nav */}
      <div className="fixed top-0 left-0 right-0 z-[100] bg-[#1a1a2e] flex items-center gap-0 overflow-x-auto shadow-lg" style={{ height: '40px' }}>
        <div className="flex items-center px-3 flex-shrink-0">
          <span className="text-white text-[11px] font-bold tracking-widest uppercase opacity-60">SPM Screens</span>
          <div className="w-px h-4 bg-white opacity-20 ml-3" />
        </div>
        {screens.map((screen, i) => (
          <button
            key={screen.id}
            onClick={() => navigateTo(screen.id)}
            className={`px-3 h-full text-[11px] font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
              current === screen.id
                ? 'bg-[#3733e3] text-white'
                : 'text-white text-opacity-70 hover:bg-white hover:bg-opacity-10'
            }`}
            style={{ opacity: current === screen.id ? 1 : 0.75 }}
          >
            {i + 1}. {screen.label}
          </button>
        ))}
      </div>

      {/* Screen content, offset by the nav bar */}
      <div style={{ paddingTop: '40px', height: '100vh', overflow: 'hidden' }}>
        <div style={{ height: 'calc(100vh - 40px)', overflow: 'hidden' }}>
          {renderScreen()}
        </div>
      </div>
    </div>
  );
};
