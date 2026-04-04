import '../App.css';
import { Link, useNavigate } from 'react-router-dom';

const OrbIcon = ({ color }: { color: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }}>
    <circle cx="12" cy="12" r="10" opacity="0.8" />
    <circle cx="12" cy="12" r="6" fill="rgba(255,255,255,0.4)" />
    <circle cx="12" cy="12" r="2" fill="#fff" />
  </svg>
);

const guidesData = [
  {
    title: 'Aurea (Golden)',
    focus: 'Success & Abundance',
    voice: 'Empowering and direct',
    color: '#FFD700'
  },
  {
    title: 'Selene (Violet)',
    focus: 'Intuition & Dreams',
    voice: 'Poetic and mystical',
    color: '#a88bff'
  },
  {
    title: 'Lúa (Rose)',
    focus: 'Love & Compassion',
    voice: 'Gentle and caring',
    color: '#ff8ad8'
  },
  {
    title: 'Kael (Blue)',
    focus: 'Truth & Structure',
    voice: 'Wise and analytical',
    color: '#4dacff'
  },
  {
    title: 'Atlas (Green)',
    focus: 'Healing & Balance',
    voice: 'Calm and grounding',
    color: '#5ce6a1'
  }
];

function Guides() {
  const navigate = useNavigate();

  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/" className="nav-logo">Aether AI</Link>
        <div className="nav-links">
           <Link to="/plans">Plans</Link>
           <Link to="/guides" className="active">Guides</Link>
           <Link to="/login">Login</Link>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero">
          <span className="eyebrow">AETHER ORBS</span>
          <h1 className="hero-title">
            Choose your <em>Guide.</em>
          </h1>
          <p className="hero-subtitle">
            Aether offers emotional guidance and on-demand clarity. Connect with one of our <strong>5 Master Orbs</strong>.
          </p>
        </section>

        <section className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginTop: '1rem', maxWidth: '1200px' }}>
          {guidesData.map((guide, idx) => (
            <div key={idx} className="card card-small glass-effect" style={{ flex: 'none', height: '100%', transition: 'all 0.4s ease', cursor: 'pointer' }}
                 onMouseEnter={(e) => e.currentTarget.style.borderColor = guide.color}
                 onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
                 onClick={() => navigate('/chat', { state: { orb: guide } })}
            >
              <div className="card-icon" style={{ marginBottom: '1.5rem' }}><OrbIcon color={guide.color} /></div>
              <h3 className="card-title-small" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{guide.title}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p className="card-description-small" style={{ color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {guide.focus}
                </p>
                <p className="card-description-small" style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
                  "{guide.voice}"
                </p>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                 <span style={{ color: guide.color, fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                   Connect <span>→</span>
                 </span>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div className="footer-left">
          <div className="footer-logo">Aether Sanctuary</div>
          <div className="footer-cr">© 2024 DIGITAL PRESENCE LABS</div>
        </div>
        <div className="footer-links">
          <a href="#privacy">PRIVACY</a>
          <a href="#protocol">PROTOCOL</a>
          <a href="#terms">TERMS</a>
        </div>
      </footer>
    </div>
  );
}

export default Guides;
