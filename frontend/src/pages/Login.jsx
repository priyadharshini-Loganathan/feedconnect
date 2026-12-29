import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80';

const DISH_PREVIEWS = [
  {
    name: 'Veg Biryani',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=75',
  },
  {
    name: 'Idli Sambar',
    image:
      'https://content.jdmagicbox.com/v2/comp/mumbai/k1/022pxx22.xx22.180901030317.w3k1/catalogue/narayanan-idly-vada-stall-kandivali-east-mumbai-restaurants-oj2n23i7kp.jpg',
  },
  {
    name: 'Masala Dosa',
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=300&q=75',
  },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard');
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach the server. It may be waking up—please wait a moment and try again.');
      } else {
        setError(err.response?.data?.message || 'Invalid email or password');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Left Hero Panel */}
      <div style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.glowOrbTop} />
          <div style={styles.glowOrbBottom} />

          <div style={styles.heroContent}>
            <div style={styles.badge}>
              <span style={styles.badgeDot} />
              Fresh Food Rescue Platform
            </div>

            <h1 style={styles.heroTitle}>
              Share surplus meals.
              <br />
              <span style={styles.heroHighlight}>Zero good food wasted.</span>
            </h1>

            <p style={styles.heroSubtitle}>
              Connecting restaurants, households, NGOs, and volunteers in real time to deliver
              fresh meals where they&apos;re needed most.
            </p>

            {/* Quick Feature Pills */}
            <div style={styles.statsRow}>
              <div style={styles.statPill}>
                <span style={styles.statValue}>Real-Time</span>
                <span style={styles.statLabel}>Live Map Tracking</span>
              </div>
              <div style={styles.statPill}>
                <span style={styles.statValue}>Verified</span>
                <span style={styles.statLabel}>NGOs &amp; Donors</span>
              </div>
              <div style={styles.statPill}>
                <span style={styles.statValue}>Fast</span>
                <span style={styles.statLabel}>Pickup Alerts</span>
              </div>
            </div>

            {/* Dish Preview Cards */}
            <div style={styles.photoStrip}>
              {DISH_PREVIEWS.map((dish) => (
                <div key={dish.name} style={styles.dishCard}>
                  <img src={dish.image} alt={dish.name} style={styles.thumb} />
                  <span style={styles.dishName}>{dish.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Sign-In Panel */}
      <div style={styles.formSection}>
        <div style={styles.card}>
          <div style={styles.brandHeader}>
            <div style={styles.logoBox}>🍲</div>
            <div>
              <h2 style={styles.brand}>FeedConnect</h2>
              <p style={styles.brandTag}>Surplus Food Redistribution</p>
            </div>
          </div>

          <h3 style={styles.welcomeTitle}>Welcome back</h3>
          <p style={styles.subtitle}>Sign in to manage or claim surplus food donations.</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} style={styles.form} autoComplete="off">
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('')}
                autoComplete="off"
                disabled={loading}
                required
                style={{
                  ...styles.input,
                  ...(focusedField === 'email' ? styles.inputFocused : {}),
                }}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  autoComplete="new-password"
                  disabled={loading}
                  required
                  style={{
                    ...styles.input,
                    width: '100%',
                    paddingRight: '2.75rem',
                    ...(focusedField === 'password' ? styles.inputFocused : {}),
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={loading}
                  style={styles.eyeButton}
                >
                  {showPassword ? (
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                opacity: loading ? 0.75 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Signing in... (please wait)' : 'Sign In →'}
            </button>
          </form>

          <p style={styles.footer}>
            Don&apos;t have an account?{' '}
            <Link to="/register" style={styles.link}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    background: '#f8fafc',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  },
  hero: {
    backgroundImage: `url("${HERO_IMAGE}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    minHeight: '460px',
    display: 'flex',
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'relative',
    width: '100%',
    background:
      'linear-gradient(145deg, rgba(6, 78, 59, 0.92) 0%, rgba(15, 23, 42, 0.82) 100%)',
    color: '#ffffff',
    padding: '3.5rem 3rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  glowOrbTop: {
    position: 'absolute',
    top: '-80px',
    right: '-80px',
    width: '260px',
    height: '260px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(52, 211, 153, 0.28) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  glowOrbBottom: {
    position: 'absolute',
    bottom: '-100px',
    left: '-60px',
    width: '280px',
    height: '280px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '520px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(255, 255, 255, 0.12)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(167, 243, 208, 0.4)',
    color: '#ecfdf5',
    padding: '0.4rem 0.95rem',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: 600,
    marginBottom: '1.5rem',
    letterSpacing: '0.02em',
  },
  badgeDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#34d399',
    boxShadow: '0 0 8px #34d399',
  },
  heroTitle: {
    fontSize: '2.65rem',
    lineHeight: 1.12,
    fontWeight: 800,
    letterSpacing: '-0.03em',
    marginBottom: '1rem',
  },
  heroHighlight: {
    color: '#6ee7b7',
  },
  heroSubtitle: {
    fontSize: '1rem',
    lineHeight: 1.65,
    color: 'rgba(241, 245, 249, 0.88)',
    marginBottom: '1.75rem',
  },
  statsRow: {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap',
    marginBottom: '2rem',
  },
  statPill: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(6px)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    borderRadius: '12px',
    padding: '0.6rem 0.95rem',
    display: 'flex',
    flexDirection: 'column',
  },
  statValue: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#ffffff',
  },
  statLabel: {
    fontSize: '0.72rem',
    color: 'rgba(226, 232, 240, 0.85)',
  },
  photoStrip: {
    display: 'flex',
    gap: '0.85rem',
    flexWrap: 'wrap',
  },
  dishCard: {
    background: 'rgba(255, 255, 255, 0.12)',
    backdropFilter: 'blur(6px)',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    borderRadius: '12px',
    padding: '0.35rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
  },
  thumb: {
    width: '96px',
    height: '66px',
    objectFit: 'cover',
    borderRadius: '8px',
    display: 'block',
  },
  dishName: {
    fontSize: '0.72rem',
    fontWeight: 600,
    color: '#f8fafc',
    paddingBottom: '0.1rem',
  },
  formSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2.5rem 1.5rem',
    backgroundColor: '#f8fafc',
    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
    backgroundSize: '22px 22px',
  },
  card: {
    background: '#ffffff',
    padding: '2.5rem 2.25rem',
    borderRadius: '20px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 20px 45px rgba(15, 23, 42, 0.08)',
    width: '100%',
    maxWidth: '420px',
  },
  brandHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  logoBox: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)',
  },
  brand: {
    margin: 0,
    fontSize: '1.45rem',
    fontWeight: 800,
    color: '#065f46',
    letterSpacing: '-0.02em',
  },
  brandTag: {
    margin: 0,
    fontSize: '0.75rem',
    color: '#64748b',
    fontWeight: 500,
  },
  welcomeTitle: {
    margin: '0 0 0.25rem 0',
    fontSize: '1.35rem',
    fontWeight: 700,
    color: '#0f172a',
  },
  subtitle: {
    margin: '0 0 1.5rem 0',
    fontSize: '0.88rem',
    color: '#64748b',
    lineHeight: 1.5,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.1rem',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: {
    fontSize: '0.84rem',
    fontWeight: 600,
    color: '#334155',
  },
  passwordWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  input: {
    padding: '0.8rem 0.95rem',
    borderRadius: '10px',
    border: '1.5px solid #cbd5e1',
    fontSize: '0.94rem',
    fontFamily: 'inherit',
    color: '#0f172a',
    background: '#f8fafc',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
  },
  inputFocused: {
    borderColor: '#059669',
    background: '#ffffff',
    boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.16)',
  },
  eyeButton: {
    position: 'absolute',
    right: '0.7rem',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.25rem',
  },
  button: {
    padding: '0.85rem',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: '0.4rem',
    boxShadow: '0 8px 20px rgba(5, 150, 105, 0.28)',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  },
  error: {
    background: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
    padding: '0.7rem 0.9rem',
    borderRadius: '10px',
    fontSize: '0.85rem',
    marginBottom: '1rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.875rem',
    color: '#64748b',
  },
  link: {
    color: '#059669',
    fontWeight: 600,
    textDecoration: 'none',
  },
};