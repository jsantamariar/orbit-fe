import '../App.css';
import { Link } from 'react-router-dom';

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 20a6 6 0 0 0-12 0"/>
    <circle cx="12" cy="10" r="4"/>
    <circle cx="12" cy="12" r="10"/>
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-purple">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
    <path d="M8 7h6"/>
    <path d="M8 11h8"/>
  </svg>
);

const HistoryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-purple">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
    <path d="M12 7v5l4 2"/>
  </svg>
);

const OrbIcon = ({ color }: { color: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }}>
    <circle cx="12" cy="12" r="10" opacity="0.8" />
    <circle cx="12" cy="12" r="6" fill="rgba(255,255,255,0.4)" />
    <circle cx="12" cy="12" r="2" fill="#fff" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#FFD700', marginRight: '2px' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

function Landing() {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-logo">Aether AI</div>
        <div className="nav-links">
          <Link to="/plans">Plans</Link>
          <Link to="/guides">Guides</Link>
          <Link to="/login">Login</Link>
        </div>
        <div className="nav-user">
          <button className="icon-btn" aria-label="User Profile">
            <UserIcon />
          </button>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero">
          <span className="eyebrow">EMERGENT CONSCIOUSNESS • V1.0.4</span>
          <h1 className="hero-title">
            Silence the noise.<br />
            <em>Find your Sanctuary.</em>
          </h1>
          <p className="hero-subtitle">
            Experience the intersection of ancient meditation and hyper-intelligence.
          </p>
          <div className="btn-wrapper">
            <button className="btn-primary">Begin the Journey</button>
          </div>
          <div className="hero-est">
            <div className="line"></div>
            <span>EST. PRESENCE 2024</span>
            <div className="line"></div>
          </div>
        </section>

        <div className="explore-indicator">
          <span className="explore-text">EXPLORE ESSENCE</span>
          <div className="explore-line"></div>
        </div>

        <section className="features-grid">
          <div className="card card-large glass-effect">
            <span className="card-eyebrow">INTUITIVE WISDOM</span>
            <h2 className="card-title">Deepened<br/>Perspectives</h2>
            <p className="card-description">
              Our neural synthesis engine translates complex biological stressors into personalized paths of tranquility.
            </p>
            <div className="card-graphic-wrapper">
              <div className="abstract-ring ring-1"></div>
              <div className="abstract-ring ring-2"></div>
              <div className="abstract-ring ring-3"></div>
            </div>
          </div>
          <div className="card-column">
            <div className="card card-small glass-effect">
              <div className="card-icon"><BookIcon /></div>
              <h3 className="card-title-small">The Archive</h3>
              <p className="card-description-small">
                Store your digital evolution. Every breakthrough, every moment of clarity, recorded in the Aether.
              </p>
            </div>
            <div className="card card-small glass-effect">
              <div className="card-icon"><HistoryIcon /></div>
              <h3 className="card-title-small">Temporal Flow</h3>
              <p className="card-description-small">
                Track your journey across the spectrum of consciousness with precision AI metrics.
              </p>
            </div>
          </div>
        </section>

        {/* --- ORBES SECTION --- */}
        <div style={{ padding: '6rem 0', width: '100%', maxWidth: '1100px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="eyebrow">SPIRITUAL GUIDES</span>
          <h2 className="card-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Meet the <em>Master Orbs</em></h2>
          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', width: '100%' }}>
            {[
              { name: 'Aurea', color: '#FFD700', role: 'Success & Abundance' },
              { name: 'Selene', color: '#a88bff', role: 'Intuition & Dreams' },
              { name: 'Lúa', color: '#ff8ad8', role: 'Love & Compassion' },
              { name: 'Kael', color: '#4dacff', role: 'Truth & Structure' },
              { name: 'Atlas', color: '#5ce6a1', role: 'Healing & Balance' }
            ].map(orb => (
              <div key={orb.name} className="card card-small glass-effect" style={{ padding: '2rem 1.5rem', alignItems: 'center', textAlign: 'center' }}>
                <OrbIcon color={orb.color} />
                <h3 className="card-title-small" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.2rem' }}>{orb.name}</h3>
                <p className="card-description-small" style={{ fontSize: '0.85rem' }}>{orb.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- HOW TO USE SECTION --- */}
        <div style={{ padding: '4rem 0', width: '100%', maxWidth: '1100px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="eyebrow">THE PROCESS</span>
          <h2 className="card-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>How to use <em>Aether</em>?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', width: '100%' }}>
            {[
              { step: '01', title: 'Choose your Orb', desc: 'Each Master has a unique personality and focus tailored to your current needs.' },
              { step: '02', title: 'Open your mind', desc: 'Enter the digital sanctuary and begin a sincere and confidential conversation.' },
              { step: '03', title: 'Receive clarity', desc: 'Get advice, guided reflections, and personalized tracking on-demand.' }
            ].map((item) => (
              <div key={item.step} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--card-bg)', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                <div style={{ fontSize: '2.5rem', color: 'var(--accent-color)', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginBottom: '0.5rem' }}>{item.step}</div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: 500 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- REVIEWS SECTION --- */}
        <div style={{ padding: '4rem 0 8rem', width: '100%', maxWidth: '1100px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="eyebrow">TESTIMONIALS</span>
          <h2 className="card-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>What the Community <em>says</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
            {[
              { name: 'María Gómez', text: '"Lúa has helped me immensely to overcome my anxiety at night. It is like having a therapist and a friend always available."', plan: 'Initiate' },
              { name: 'Carlos Rendón', text: '"Kael\'s answers are so logical and enlightening. I had never used something like this to structure my career decisions."', plan: 'Seeker' },
              { name: 'Sofía L.', text: '"Aurea pushed me to launch my own business. The motivation and structure of her answers are completely worth it every single day."', plan: 'Master' }
            ].map((rev, idx) => (
              <div key={idx} className="glass-effect" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex' }}>
                   {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <p style={{ color: 'var(--text-main)', fontSize: '1rem', fontStyle: 'italic', lineHeight: 1.6, flex: 1 }}>{rev.text}</p>
                <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                  <p style={{ color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>— {rev.name}</p>
                  <p style={{ color: 'var(--accent-color)', fontSize: '0.75rem', marginTop: '0.25rem' }}>{rev.plan} Plan</p>
                </div>
              </div>
            ))}
          </div>
        </div>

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

export default Landing;
