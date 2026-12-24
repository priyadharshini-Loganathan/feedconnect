import { useEffect, useState } from 'react';
import api from '../api/api';

export default function VolunteerDeliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadDeliveries = async () => {
    try {
      const res = await api.get('/deliveries/my');
      setDeliveries(res.data || []);
    } catch {
      setError('Could not load assigned deliveries.');
    }
  };

  useEffect(() => {
    loadDeliveries();
  }, []);

  const updateStatus = async (deliveryId, status) => {
    setMessage('');
    setError('');
    try {
      await api.patch(`/deliveries/${deliveryId}/status?status=${status}`);
      setMessage(`Delivery #${deliveryId} updated to ${status}`);
      loadDeliveries();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update delivery status.');
    }
  };

  const getBadgeStyle = (status) => {
    if (status === 'DELIVERED') {
      return { background: '#d1fae5', color: '#065f46' };
    }
    if (status === 'PICKED_UP') {
      return { background: '#fef3c7', color: '#92400e' };
    }
    return { background: '#e0f2fe', color: '#075985' };
  };

  return (
    <section style={styles.card}>
      <div style={styles.cardHeader}>
        <h2 style={styles.cardTitle}>My Assigned Deliveries ({deliveries.length})</h2>
        <button onClick={loadDeliveries} style={styles.refreshBtn}>Refresh</button>
      </div>

      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      {deliveries.length === 0 ? (
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          No deliveries assigned to you yet.
        </p>
      ) : (
        <div style={styles.list}>
          {deliveries.map((del) => (
            <div key={del.id} style={styles.item}>
              <div style={styles.top}>
                <strong>{del.donationTitle || `Delivery #${del.id}`}</strong>
                <span style={{ ...styles.badge, ...getBadgeStyle(del.status) }}>
                  {del.status}
                </span>
              </div>
              <p style={styles.meta}>Pickup: {del.pickupAddress || 'See NGO details'}</p>
              <p style={styles.meta}>NGO: {del.ngoName || 'Assigned NGO'}</p>

              <div style={styles.actions}>
                {del.status !== 'PICKED_UP' && del.status !== 'DELIVERED' && (
                  <button
                    onClick={() => updateStatus(del.id, 'PICKED_UP')}
                    style={styles.pickupBtn}
                  >
                    Mark Picked Up
                  </button>
                )}
                {del.status !== 'DELIVERED' && (
                  <button
                    onClick={() => updateStatus(del.id, 'DELIVERED')}
                    style={styles.deliverBtn}
                  >
                    Mark Delivered
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

const styles = {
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
    margin: 0,
    fontSize: '1.125rem',
    fontWeight: 700,
    color: '#0f172a',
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
  list: { display: 'flex', flexDirection: 'column', gap: '0.85rem' },
  item: {
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '1rem',
    background: '#f8fafc',
  },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  badge: {
    fontSize: '0.72rem',
    padding: '0.22rem 0.6rem',
    borderRadius: '9999px',
    fontWeight: 700,
  },
  meta: { margin: '0.25rem 0', fontSize: '0.82rem', color: '#64748b' },
  actions: { display: 'flex', gap: '0.5rem', marginTop: '0.65rem' },
  pickupBtn: {
    padding: '0.45rem 0.9rem',
    background: '#d97706',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.85rem',
  },
  deliverBtn: {
    padding: '0.45rem 0.9rem',
    background: '#059669',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.85rem',
  },
  success: {
    background: '#ecfdf5',
    color: '#065f46',
    border: '1px solid #a7f3d0',
    padding: '0.65rem 0.85rem',
    borderRadius: '8px',
    marginBottom: '0.85rem',
    fontSize: '0.875rem',
  },
  error: {
    background: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
    padding: '0.65rem 0.85rem',
    borderRadius: '8px',
    marginBottom: '0.85rem',
    fontSize: '0.875rem',
  },
};