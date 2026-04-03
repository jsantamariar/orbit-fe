import './App.css';

// SVG Icons as simple React components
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

function App() {
  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-logo">Aether AI</div>
        <div className="nav-links">
          <a href="#wisdom">Wisdom</a>
          <a href="#meditate">Meditate</a>
          <a href="#essence" className="active">Essence</a>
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
          {/* Left Large Card */}
          <div className="card card-large glass-effect">
            <span className="card-eyebrow">INTUITIVE WISDOM</span>
            <h2 className="card-title">Deepened<br/>Perspectives</h2>
            <p className="card-description">
              Our neural synthesis engine translates complex biological stressors into personalized paths of tranquility.
            </p>
            <div className="card-graphic-wrapper">
              {/* Abstract CSS shapes to mimic the visual */}
              <div className="abstract-ring ring-1"></div>
              <div className="abstract-ring ring-2"></div>
              <div className="abstract-ring ring-3"></div>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="card-column">
            <div className="card card-small glass-effect">
              <div className="card-icon">
                <BookIcon />
              </div>
              <h3 className="card-title-small">The Archive</h3>
              <p className="card-description-small">
                Store your digital evolution. Every breakthrough, every moment of clarity, recorded in the Aether.
              </p>
            </div>
            
            <div className="card card-small glass-effect">
              <div className="card-icon">
                <HistoryIcon />
              </div>
              <h3 className="card-title-small">Temporal Flow</h3>
              <p className="card-description-small">
                Track your journey across the spectrum of consciousness with precision AI metrics.
              </p>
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

export default App;
