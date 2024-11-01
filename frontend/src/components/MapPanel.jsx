import React from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import minnesotaGeoData from '../assets/map.json'; // Ensure you have a GeoJSON file for Minnesota

function MapPanel() {
  return (
    <div className="w-1/3 bg-gray-100 p-4">
      <MapContainer
        center={[46.7296, -94.6859]} // Center coordinates for Minnesota
        zoom={6}
        className="h-full w-full border border-gray-300"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <GeoJSON data={minnesotaGeoData} />
      </MapContainer>
    </div>
  );
}

export default MapPanel;
