import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import React from 'react';

// Fix default marker icon issue in Leaflet with Webpack/Vite
const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  shadowSize: [41, 41],
});

export interface SimpleMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  popupText?: string;
  className?: string;
}

export const SimpleMap: React.FC<SimpleMapProps> = ({ lat, lng, zoom = 13, popupText = '', className = '' }) => (
  <MapContainer center={[lat, lng]} zoom={zoom} scrollWheelZoom={false} className={className} style={{ height: '100%', width: '100%' }}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={[lat, lng]} icon={markerIcon}>
      {popupText && <Popup>{popupText}</Popup>}
    </Marker>
  </MapContainer>
);
