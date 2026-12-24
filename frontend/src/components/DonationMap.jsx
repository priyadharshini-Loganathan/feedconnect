import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function DonationMap({ donations }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([13.0827, 80.2707], 11);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    donations.forEach((d) => {
      if (d.latitude != null && d.longitude != null) {
        const marker = L.circleMarker([d.latitude, d.longitude], {
          radius: 9,
          fillColor: '#059669',
          color: '#065f46',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.85,
        })
          .addTo(map)
          .bindPopup(
            `<strong>${d.title}</strong><br/>` +
            `${d.quantityServings} servings (${d.foodType})<br/>` +
            `Pickup: ${d.pickupAddress}`
          );
        markersRef.current.push(marker);
      }
    });

    if (markersRef.current.length > 0) {
      const group = L.featureGroup(markersRef.current);
      map.fitBounds(group.getBounds().pad(0.25));
    }
  }, [donations]);

  return (
    <div
      ref={mapContainerRef}
      style={{
        height: '320px',
        width: '100%',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        marginBottom: '1rem',
      }}
    />
  );
}