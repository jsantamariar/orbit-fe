import '../App.css';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/" className="nav-logo">Aether AI</Link>
        <div className="nav-links">
           <Link to="/plans">Plans</Link>
           <Link to="/guides">Guides</Link>
           <Link to="/login" className="active">Login</Link>
        </div>
      </nav>

      <main className="main-content" style={{ justifyContent: 'center', flex: 1, paddingBottom: '10rem', marginTop: '2rem' }}>
        <div className="glass-effect" style={{ width: '100%', maxWidth: '440px', padding: '3.5rem 3rem' }}>
          <h2 className="card-title" style={{ fontSize: '2.2rem', marginBottom: '0.5rem', textAlign: 'center' }}>Welcome Back</h2>
          <p className="card-description" style={{ textAlign: 'center', marginBottom: '2.5rem', marginInline: 'auto' }}>Enter your credentials to access the sanctuary.</p>
          
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email Profile</label>
              <input type="email" style={{ 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--card-border)', 
                padding: '1rem 1.25rem', 
                borderRadius: '12px', 
                color: 'var(--text-main)',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '1rem',
                transition: 'border-color 0.3s ease'
              }} 
              placeholder="you@example.com" 
              onFocus={(e) => e.target.style.borderColor = 'rgba(146, 117, 255, 0.5)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Security Key</label>
              <input type="password" style={{ 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--card-border)', 
                padding: '1rem 1.25rem', 
                borderRadius: '12px', 
                color: 'var(--text-main)',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '1rem',
                transition: 'border-color 0.3s ease'
              }} 
              placeholder="••••••••" 
              onFocus={(e) => e.target.style.borderColor = 'rgba(146, 117, 255, 0.5)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
              />
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} type="button">Initiate Session</button>
          </form>
          
          <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
            Lost your key? <a href="#" style={{ color: 'var(--accent-color)' }}>Recover</a>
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

export default Login;
