import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import DonationMap from '../components/DonationMap';
import FoodGallery from '../components/FoodGallery';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    foodType: 'COOKED',
    quantityServings: 10,
    pickupAddress: '',
    expiryTime: '',
    latitude: 12.9349,
    longitude: 80.2137,
  });

  const loadAvailableDonations = async () => {
    try {
      const res = await api.get('/donations/public/available');
      setDonations(res.data || []);
    } catch {
      setError('Could not load donations from backend.');
    }
  };

  useEffect(() => {
    loadAvailableDonations();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateDonation = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const payload = {
        ...form,
        quantityServings: Number(form.quantityServings),
        expiryTime: form.expiryTime.length === 16 ? `${form.expiryTime}:00` : form.expiryTime,
      };
      await api.post('/donations', payload);
      setMessage('Donation posted successfully!');
      setForm({
        title: '',
        description: '',
        foodType: 'COOKED',
        quantityServings: 10,
        pickupAddress: '',
        expiryTime: '',
        latitude: 12.9349,
        longitude: 80.2137,
      });
      loadAvailableDonations();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create donation.');
    }
  };

  const handleClaim = async (donationId) => {
    setMessage('');
    setError('');
    try {
      await api.post(`/donations/${donationId}/claim?notes=Claimed%20via%20FeedConnect%20UI`);
      setMessage(`Claimed donation #${donationId} successfully!`);
      loadAvailableDonations();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not claim donation.');
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.brand}>FeedConnect</h1>
          <span style={styles.sub}>
            {user?.name} | <strong>{user?.role}</strong> | {user?.email}
          </span>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </header>

      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.grid}>
        {user?.role === 'DONOR' && (
          <section style={styles.card}>
            <h2 style={styles.cardTitle}>Post Surplus Food Donation</h2>
            <form onSubmit={handleCreateDonation} style={styles.form}>
              <input
                placeholder="Title (e.g., Fresh Vegetable Biryani)"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                style={styles.input}
              />
              <textarea
                placeholder="Description (packaging, freshness, notes)"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={2}
                style={styles.input}
              />
              <select
                value={form.foodType}
                onChange={(e) => setForm({ ...form, foodType: e.target.value })}
                style={styles.input}
              >
                <option value="COOKED">Cooked Food</option>
                <option value="RAW">Raw Ingredients</option>
                <option value="PACKAGED">Packaged Food</option>
                <option value="BAKERY">Bakery Items</option>
              </select>
              <input
                type="number"
                min="1"
                placeholder="Servings"
                value={form.quantityServings}
                onChange={(e) => setForm({ ...form, quantityServings: e.target.value })}
                required
                style={styles.input}
              />
              <input
                placeholder="Pickup Address"
                value={form.pickupAddress}
                onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
                required
                style={styles.input}
              />
              <label style={styles.label}>
                Best Before / Expiry Time:
                <input
                  type="datetime-local"
                  value={form.expiryTime}
                  onChange={(e) => setForm({ ...form, expiryTime: e.target.value })}
                  required
                  style={{ ...styles.input, width: '100%', marginTop: '0.3rem', boxSizing: 'border-box' }}
                />
              </label>
              <button type="submit" style={styles.primaryBtn}>Post Donation</button>
            </form>
          </section>
        )}

        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={{ ...styles.cardTitle, marginBottom: 0 }}>
              Available Donations ({donations.length})
            </h2>
            <button onClick={loadAvailableDonations} style={styles.refreshBtn}>Refresh</button>
          </div>

          <DonationMap donations={donations} />

          {donations.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No available donations right now.</p>
          ) : (
            <div style={styles.list}>
              {donations.map((d) => (
                <div key={d.id} style={styles.donationItem}>
                  <div style={styles.donationTop}>
                    <strong>{d.title}</strong>
                    <span style={styles.badge}>{d.status}</span>
                  </div>
                  <p style={styles.desc}>{d.description}</p>
                  <p style={styles.meta}>
                    {d.foodType} | {d.quantityServings} servings | By {d.donorName}
                  </p>
                  <p style={styles.meta}>Pickup: {d.pickupAddress}</p>
                  {user?.role === 'NGO' && (
                    <button onClick={() => handleClaim(d.id)} style={styles.claimBtn}>
                      Claim Donation
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <FoodGallery />
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f8fafc',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    padding: '1.75rem',
    color: '#0f172a',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#ffffff',
    padding: '1.1rem 1.75rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
    marginBottom: '1.5rem',
  },
  brand: {
    margin: 0,
    fontSize: '1.45rem',
    fontWeight: 700,
    color: '#059669',
    letterSpacing: '-0.02em',
  },
  sub: {
    fontSize: '0.875rem',
    color: '#64748b',
    fontWeight: 500,
  },
  logoutBtn: {
    padding: '0.55rem 1.1rem',
    background: '#fef2f2',
    color: '#dc2626',
    border: '1px solid #fecaca',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.875rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    background: '#ffffff',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  cardTitle: {
    margin: '0 0 1rem 0',
    fontSize: '1.125rem',
    fontWeight: 700,
    color: '#0f172a',
    letterSpacing: '-0.01em',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  label: {
    fontSize: '0.85rem',
    color: '#475569',
    fontWeight: 500,
  },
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
  primaryBtn: {
    padding: '0.75rem 1rem',
    background: '#059669',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: '0.25rem',
  },
  refreshBtn: {
    padding: '0.4rem 0.85rem',
    background: '#f1f5f9',
    color: '#334155',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.85rem',
  },
  claimBtn: {
    marginTop: '0.6rem',
    padding: '0.5rem 1rem',
    background: '#0284c7',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.875rem',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  donationItem: {
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '1rem',
    background: '#f8fafc',
  },
  donationTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.975rem',
  },
  badge: {
    fontSize: '0.72rem',
    background: '#d1fae5',
    color: '#065f46',
    padding: '0.22rem 0.6rem',
    borderRadius: '9999px',
    fontWeight: 700,
    letterSpacing: '0.02em',
  },
  desc: {
    margin: '0.4rem 0',
    fontSize: '0.875rem',
    color: '#475569',
    lineHeight: 1.45,
  },
  meta: {
    margin: '0.2rem 0',
    fontSize: '0.8rem',
    color: '#64748b',
    fontWeight: 500,
  },
  success: {
    background: '#ecfdf5',
    color: '#065f46',
    border: '1px solid #a7f3d0',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontWeight: 500,
    fontSize: '0.9rem',
  },
  error: {
    background: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontWeight: 500,
    fontSize: '0.9rem',
  },
};