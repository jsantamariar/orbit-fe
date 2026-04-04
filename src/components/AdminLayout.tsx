import '../admin.css';

interface AdminLayoutProps {
  title: string;
  children: React.ReactNode;
}

const HamburgerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const WarningIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5,3 19,12 5,21"/>
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

function AdminLayout({ title, children }: AdminLayoutProps) {
  return (
    <div className="admin-wrapper">
      <header className="admin-topbar">
        <div className="topbar-left">
          <button className="topbar-icon-btn" aria-label="Menu">
            <HamburgerIcon />
          </button>
          <h1 className="topbar-title">{title}</h1>
        </div>

        <div className="topbar-right">
          <button className="topbar-report-btn">
            <WarningIcon />
            Report issue
          </button>

          <button className="topbar-busy-btn">
            <PlayIcon />
            Busy
          </button>

          <button className="topbar-bell-btn" aria-label="Notifications">
            <BellIcon />
          </button>

          <div className="topbar-user">
            <div className="topbar-avatar">JR</div>
            <div className="topbar-user-info">
              <span className="topbar-user-name">Jesus Rafael Rubio Fermin</span>
              <span className="topbar-user-role">Expert · $256.87</span>
            </div>
            <span className="topbar-chevron">
              <ChevronDownIcon />
            </span>
          </div>
        </div>
      </header>

      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
