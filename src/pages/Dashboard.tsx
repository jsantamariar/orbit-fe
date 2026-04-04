import AdminLayout from '../components/AdminLayout';

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const InfoIcon = () => (
  <svg className="info-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

function ProgressCard({ title, value, goal, goalPct, color, unit = 'h' }: {
  title: string;
  value: number;
  goal: number;
  goalPct: number;
  color: 'orange' | 'teal';
  unit?: string;
}) {
  const pct = Math.min((value / (goal * 1.4)) * 100, 95);
  const goalPos = (goal / (goal * 1.4)) * 100;

  return (
    <div className="progress-card">
      <div className="progress-card-title">
        {title} <InfoIcon />
      </div>
      <div className="progress-bar-area">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} data-color={color}
            className={`progress-fill ${color}`}>
            <div className="progress-thumb">
              <div className="progress-label-top">{value}{unit}</div>
            </div>
          </div>
          <div className="progress-goal-marker" style={{ left: `${goalPos}%` }}>
            <div className="progress-goal-label" style={{ left: '50%' }}>{goal}{unit}</div>
          </div>
        </div>
      </div>
      <div className="progress-goal-text">
        🏆 Your goal: {goal}{unit}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <AdminLayout title="Dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          <span className="dashboard-title">Performance Overview</span>
          <span className="refresh-badge">
            <RefreshIcon />
            Refreshes daily · Updated 03.04.2026 3:58 AM
          </span>
        </div>
        <button className="date-range-btn">
          <CalendarIcon />
          Mar 1 – Mar 30
        </button>
      </div>

      {/* Active Hours */}
      <div className="section-label">
        Active Hours <InfoIcon />
      </div>
      <div className="progress-cards-grid" style={{ marginBottom: '2rem' }}>
        <ProgressCard title="Active Hours" value={104} goal={80} goalPct={80} color="orange" unit="h" />
        <div className="progress-card">
          <div className="progress-card-title">
            Schedule compilation <InfoIcon />
          </div>
          <div className="progress-bar-area">
            <div className="progress-track">
              <div className="progress-fill teal" style={{ width: '78%' }}>
                <div className="progress-thumb">
                  <div className="progress-label-top">78%</div>
                </div>
              </div>
              <div className="progress-goal-marker" style={{ left: '86%' }}>
                <div className="progress-goal-label" style={{ left: '50%' }}>86%</div>
              </div>
            </div>
          </div>
          <div className="progress-goal-text">
            🏆 Your goal: 95%
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="section-label">
        Key Metrics <InfoIcon />
      </div>
      <div className="metrics-cards-grid" style={{ marginBottom: '2rem' }}>
        {/* CR Free to Paid */}
        <div className="metric-card">
          <div className="metric-card-title">
            CR Free to Paid minute <InfoIcon />
          </div>
          <div className="metric-value">
            0.00<span className="metric-unit">%</span>
          </div>
          <div className="metric-rows">
            <div className="metric-row">
              <span>All trial sessions</span>
              <span>2</span>
            </div>
            <div className="metric-row">
              <span>Converted to paid</span>
              <span>0</span>
            </div>
          </div>
          <div className="metric-goal-circle">
            <span className="goal-label">Your goal:</span>
            <span className="goal-value">16.48%</span>
          </div>
        </div>

        {/* Share of long chat days */}
        <div className="metric-card">
          <div className="metric-card-title">
            Share of long chat days <InfoIcon />
          </div>
          <div className="toggle-bars">
            <div className="toggle-bar-row">
              <div className="toggle-bar-pill orange"></div>
              <span className="toggle-bar-label orange">8%</span>
            </div>
            <div className="toggle-bar-row">
              <div className="toggle-bar-pill teal"></div>
              <span className="toggle-bar-label teal">6%</span>
            </div>
          </div>
          <div className="progress-goal-text" style={{ marginTop: '0.75rem' }}>
            🏆 Your goal: 5%
          </div>
        </div>

        {/* Retained chats duration */}
        <div className="metric-card">
          <div className="metric-card-title">
            Retained chats duration <InfoIcon />
          </div>
          <div className="duration-bar-area">
            <div className="duration-track">
              <div className="duration-fill" style={{ width: '70%' }}>
                <div className="duration-thumb">
                  <div className="duration-label-above">1623min</div>
                </div>
              </div>
              <div className="duration-goal-dot" style={{ left: '40%' }}>
                <div className="duration-goal-label-below">860min</div>
              </div>
            </div>
          </div>
          <div className="progress-goal-text" style={{ marginTop: '1.75rem' }}>
            🏆 Your goal: 950min
          </div>
        </div>
      </div>

      {/* SLA Completion Score */}
      <div className="section-label">
        SLA Completion Score <InfoIcon />
      </div>
      <div className="sla-cards-grid">
        <div className="sla-card">
          <div className="sla-card-title">Response rate</div>
          <div className="sla-card-value green">98.5%</div>
          <div className="sla-card-sub">Your goal: 95%</div>
        </div>
        <div className="sla-card">
          <div className="sla-card-title">Avg. response time</div>
          <div className="sla-card-value orange">4.2min</div>
          <div className="sla-card-sub">Your goal: 3min</div>
        </div>
        <div className="sla-card">
          <div className="sla-card-title">Sessions completed</div>
          <div className="sla-card-value purple">142</div>
          <div className="sla-card-sub">This month</div>
        </div>
        <div className="sla-card">
          <div className="sla-card-title">Missed sessions</div>
          <div className="sla-card-value red">3</div>
          <div className="sla-card-sub">Your goal: 0</div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;
