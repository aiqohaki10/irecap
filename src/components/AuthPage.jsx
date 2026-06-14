import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
    } catch (err) {
      if (err.message.includes('Invalid login credentials')) {
        setError('Email atau password salah.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: 'linear-gradient(135deg, var(--bg2) 0%, var(--bg) 100%)',
    }}>
      <div style={{
        background: 'var(--bg1)',
        padding: '40px 32px',
        borderRadius: '24px',
        boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.6)',
        width: '100%',
        maxWidth: 380,
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          {/* Logo Icon Placeholder (Using the same style as favicon) */}
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'linear-gradient(135deg, var(--cyan) 0%, var(--blue) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            color: 'white',
            fontWeight: 800,
            fontSize: 24,
            fontFamily: 'var(--font-sans)',
            boxShadow: '0 8px 16px -4px var(--blue-b)'
          }}>
            iR
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 28,
            fontWeight: 800,
            color: 'var(--text)',
            letterSpacing: '-0.04em',
            marginBottom: 6
          }}>
            Selamat Datang
          </div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>
            Masuk ke akun iRekap Pro Anda
          </div>
        </div>

        {error && (
          <div style={{
            background: 'var(--red-bg)',
            border: '1px solid var(--red-b)',
            borderRadius: '12px',
            padding: '12px 16px',
            color: 'var(--red)',
            fontSize: 13,
            marginBottom: 24,
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <span style={{ fontSize: 16 }}>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, display: 'block' }}>Email Akses</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email..."
              style={{ 
                fontSize: 14, 
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                width: '100%',
                outline: 'none',
                transition: 'all 0.2s',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--blue)'; e.target.style.boxShadow = '0 0 0 3px var(--blue-b)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
          <div>
            <label style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, display: 'block' }}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ 
                fontSize: 14, 
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                width: '100%',
                outline: 'none',
                transition: 'all 0.2s',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--blue)'; e.target.style.boxShadow = '0 0 0 3px var(--blue-b)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 12,
              padding: '14px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--cyan) 0%, var(--blue) 100%)',
              color: 'white',
              border: 'none',
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: '0.02em',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px -2px var(--blue-b)',
              transition: 'transform 0.1s, box-shadow 0.1s',
            }}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {loading ? 'Memproses...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div style={{ marginTop: 32, textAlign: 'center', fontSize: 12, color: 'var(--text3)' }}>
          Hanya untuk partner iRekap Pro terdaftar.
        </div>
      </div>
    </div>
  );
}
