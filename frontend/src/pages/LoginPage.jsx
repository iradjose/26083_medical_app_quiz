import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Signup states
  const [isSignup, setIsSignup] = useState(false);
  const [signName, setSignName] = useState('');
  const [signEmail, setSignEmail] = useState('');
  const [signUsername, setSignUsername] = useState('');
  const [signPassword, setSignPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        const userData = await res.json();
        onLogin(userData);
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Server connection failed');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/auth/signup/patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: signName,
          email: signEmail,
          username: signUsername,
          password: signPassword
        })
      });
      if (res.ok) {
        const userData = await res.json();
        onLogin(userData);
      } else {
        setError('Signup failed. Username might be taken.');
      }
    } catch (err) {
      setError('Server connection failed');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-box" style={{margin: '0 auto', textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1rem'}}>
          <Stethoscope size={48} color="#1877F2" />
        </div>
        <h2 style={{border: 'none', margin: '0 0 1.5rem 0'}}>Hospital Portal</h2>
        
        {!isSignup ? (
          <form onSubmit={handleLogin} style={{textAlign: 'left'}}>
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="submit-btn full-width" style={{marginTop: '1rem'}}>Sign In</button>
            
            <div className="divider"></div>
            
            <div className="text-center">
              <p style={{color: '#65676B', marginBottom: '1rem'}}>Don't have an account?</p>
              <button type="button" className="neutral-btn full-width" onClick={() => setIsSignup(true)}>
                Register as Patient
              </button>
            </div>
            
            <div style={{marginTop: '2rem', padding: '1rem', backgroundColor: '#eef2ff', borderRadius: '8px', fontSize: '0.85rem'}}>
              <strong>🧪 Test Credentials:</strong>
              <ul style={{listStyleType: 'none', padding: 0, margin: '0.5rem 0 0 0'}}>
                <li><strong>Admin:</strong> admin / admin</li>
                <li><strong>Doctor:</strong> doctor1 / doc123</li>
                <li><strong>Patient:</strong> patient1 / pat123</li>
              </ul>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup} style={{textAlign: 'left'}}>
            <h3 className="text-center" style={{marginTop: 0, color: '#050505'}}>Patient Registration</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={signName} onChange={(e) => setSignName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={signEmail} onChange={(e) => setSignEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input type="text" value={signUsername} onChange={(e) => setSignUsername(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={signPassword} onChange={(e) => setSignPassword(e.target.value)} required />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="submit-btn full-width" style={{marginTop: '1rem'}}>Create Account</button>
            
            <div className="text-center mt-4">
              <button type="button" className="neutral-btn full-width" onClick={() => { setIsSignup(false); setError(''); }}>
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
