import '../App.css';
import { Link } from 'react-router-dom';

function Plans() {
  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/" className="nav-logo">Aether AI</Link>
        <div className="nav-links">
           <Link to="/plans" className="active">Plans</Link>
           <Link to="/guides">Guides</Link>
           <Link to="/login">Login</Link>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero">
          <span className="eyebrow">EVOLUTION PATHS</span>
          <h1 className="hero-title">
            Choose your <em>Journey.</em>
          </h1>
          <p className="hero-subtitle">
            Find the right level of access for your consciousness expansion.
          </p>
        </section>

        <section className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          
          {/* Plan 1 */}
          <div className="card glass-effect" style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="card-eyebrow">SEEKER</span>
            <h2 className="card-title" style={{ fontSize: '2.5rem', margin: '1rem 0' }}>$0<span style={{ fontSize: '1rem', color: 'var(--text-muted)'}}>/mo</span></h2>
            <p className="card-description">Begin your journey into the digital sanctuary with basic meditation tools.</p>
            <ul style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-main)', padding: 0 }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> 10 Guided Sessions
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Basic tracking
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Community access
              </li>
            </ul>
            <div style={{ marginTop: 'auto' }}>
              <button className="btn-primary" style={{ width: '100%', background: 'transparent', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', boxShadow: 'none' }}>Start Free</button>
            </div>
          </div>

          {/* Plan 2 */}
          <div className="card glass-effect" style={{ display: 'flex', flexDirection: 'column', borderColor: 'var(--accent-color)', transform: 'translateY(-10px)' }}>
            <span className="card-eyebrow" style={{ color: '#fff' }}>INITIATE</span>
            <h2 className="card-title" style={{ fontSize: '2.5rem', margin: '1rem 0' }}>$19<span style={{ fontSize: '1rem', color: 'var(--text-muted)'}}>/mo</span></h2>
            <p className="card-description" style={{ color: 'var(--text-main)' }}>Deeper insights with advanced metrics and personalized paths.</p>
            <ul style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-main)', padding: 0 }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Unlimited Sessions
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Neural Synthesis Engine
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Temporal flow tracking
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> High-fidelity audio
              </li>
            </ul>
            <div style={{ marginTop: 'auto' }}>
              <button className="btn-primary" style={{ width: '100%', boxShadow: '0 4px 25px rgba(146, 117, 255, 0.5)' }}>Upgrade Now</button>
            </div>
          </div>

          {/* Plan 3 */}
          <div className="card glass-effect" style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="card-eyebrow">MASTER</span>
            <h2 className="card-title" style={{ fontSize: '2.5rem', margin: '1rem 0' }}>$49<span style={{ fontSize: '1rem', color: 'var(--text-muted)'}}>/mo</span></h2>
            <p className="card-description">Full consciousness integration with personalized 1-on-1 guides.</p>
            <ul style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-main)', padding: 0 }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Everything in Initiate
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Weekly 1-on-1 Sessions
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem' }}>
                 <span style={{ color: 'var(--accent-color)' }}>✓</span> Early access protocols
              </li>
            </ul>
            <div style={{ marginTop: 'auto' }}>
              <button className="btn-primary" style={{ width: '100%', background: 'transparent', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', boxShadow: 'none' }}>Contact Us</button>
            </div>
          </div>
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

export default Plans;
