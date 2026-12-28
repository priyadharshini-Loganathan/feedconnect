import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const DEFAULT_CENTER = [13.0827, 80.2707]; // Chennai

export default function DonationMap({ donations = [] }) {
  const validDonations = donations.filter(
    (d) =>
      d.latitude !== null &&
      d.latitude !== undefined &&
      d.longitude !== null &&
      d.longitude !== undefined
  );

  const center =
    validDonations.length > 0
      ? [validDonations[0].latitude, validDonations[0].longitude]
      : DEFAULT_CENTER;

  return (
    <div style={styles.wrapper}>
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom={true}
        style={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {validDonations.map((donation) => (
          <Marker
            key={donation.id}
            position={[donation.latitude, donation.longitude]}
          >
            <Popup>
              <div style={{ minWidth: '160px' }}>
                <strong>{donation.foodName || donation.title}</strong>
                <div style={{ fontSize: '0.85rem', marginTop: '4px', color: '#475569' }}>
                  {donation.pickupLocation}
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '4px', color: '#059669', fontWeight: 600 }}>
                  {donation.status}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

const styles = {
  wrapper: {
    width: '100%',
    height: '420px',
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.06)',
  },
  map: {
    width: '100%',
    height: '100%',
  },
};