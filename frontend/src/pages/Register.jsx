import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'DONOR',
    organizationName: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.brand}>FeedConnect</h1>
        <p style={styles.subtitle}>Create your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required disabled={loading} style={styles.input} />
          <input name="email" type="email" placeholder="Email address" value={formData.email} onChange={handleChange} required disabled={loading} style={styles.input} />
          <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required disabled={loading} style={styles.input} />
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required disabled={loading} style={styles.input} />
          <select name="role" value={formData.role} onChange={handleChange} disabled={loading} style={styles.input}>
            <option value="DONOR">Donor (Restaurant / Event / Individual)</option>
            <option value="NGO">NGO / Food Bank</option>
            <option value="VOLUNTEER">Volunteer</option>
          </select>
          {formData.role === 'NGO' && (
            <input name="organizationName" placeholder="Organization Name" value={formData.organizationName} onChange={handleChange} required disabled={loading} style={styles.input} />
          )}
          <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required disabled={loading} style={styles.input} />
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
          >
            {loading ? 'Creating account... (please wait)' : 'Create Account'}
          </button>
        </form>
        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f8fafc',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    padding: '1.5rem 1rem',
  },
  card: {
    background: '#ffffff',
    padding: '2.25rem',
    borderRadius: '14px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
    width: '100%',
    maxWidth: '410px',
  },
  brand: {
    textAlign: 'center',
    margin: '0 0 0.35rem 0',
    fontSize: '1.65rem',
    fontWeight: 700,
    color: '#059669',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    textAlign: 'center',
    margin: '0 0 1.5rem 0',
    fontSize: '0.875rem',
    color: '#64748b',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  input: {
    padding: '0.7rem 0.85rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.925rem',
    fontFamily: 'inherit',
    color: '#0f172a',
    background: '#ffffff',
    outline: 'none',
  },
  button: {
    padding: '0.75rem',
    borderRadius: '8px',
    border: 'none',
    background: '#059669',
    color: '#ffffff',
    fontSize: '0.95rem',
    cursor: 'pointer',
    fontWeight: 600,
    marginTop: '0.25rem',
  },
  buttonDisabled: {
    opacity: 0.65,
    cursor: 'not-allowed',
  },
  error: {
    background: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
    padding: '0.65rem 0.85rem',
    borderRadius: '8px',
    textAlign: 'center',
    marginBottom: '1rem',
    fontSize: '0.875rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.25rem',
    fontSize: '0.875rem',
    color: '#64748b',
  },
  link: { color: '#059669', fontWeight: 600, textDecoration: 'none' },
};