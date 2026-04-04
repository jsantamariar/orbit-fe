import { useState, useEffect } from 'react';

export default function Gateway({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  // En Vite, las variables de entorno DEBEN tener el prefijo VITE_ para exponerlas en el frontend
  const isActive = import.meta.env.VITE_GATEWAY_ACTIVE === 'true';
  const rawTargetPassword = import.meta.env.VITE_GATEWAY_PASSWORD || '';
  // Se remueven por precaución las comillas extra que Vite/Dotenv pueda haber añadido
  const correctPassword = rawTargetPassword.replace(/^['"]|['"]$/g, '');
  
  console.log("Configured Pass:", correctPassword);

  useEffect(() => {
    // Mantener la sesión activa si ya introdujo la contraseña
    if (sessionStorage.getItem('gateway_auth') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  if (!isActive) {
    return <>{children}</>;
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === correctPassword) {
      sessionStorage.setItem('gateway_auth', 'true');
      setIsAuthenticated(true);
    } else {
      setError(true);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', color: 'var(--text-main)' }}>
      <form onSubmit={handleSubmit} className="glass-effect" style={{ padding: '3rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '400px', textAlign: 'center', border: '1px solid var(--card-border)' }}>
        <h2 className="card-title-small" style={{ fontSize: '1.5rem', margin: 0 }}>Aether Gateway</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>This environment is restricted. Please enter the gateway password to proceed.</p>
        
        <input 
          type="password" 
          value={password}
          onChange={(e) => { setPassword(e.target.value); setError(false); }}
          placeholder="Password"
          style={{ 
            padding: '1rem', 
            borderRadius: '8px', 
            border: error ? '1px solid #ff4d4f' : '1px solid rgba(255,255,255,0.1)', 
            background: 'rgba(255, 255, 255, 0.03)', 
            color: '#fff', 
            outline: 'none',
            fontSize: '1rem'
          }}
        />
        {error && <span style={{ color: '#ff4d4f', fontSize: '0.85rem' }}>Incorrect password. Please try again.</span>}
        
        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}>
          Access
        </button>
      </form>
    </div>
  );
}
