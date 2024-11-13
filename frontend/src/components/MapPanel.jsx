import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import statesGeoData from '../assets/map.json'; // Updated to reflect correct file name

const stateCoordinates = {
  Alabama: [32.806671, -86.791130],
  Alaska: [61.370716, -149.493686],
  Arizona: [33.729759, -111.431221],
  Arkansas: [34.969704, -92.373123],
  California: [36.116203, -119.681564],
  Colorado: [39.059811, -105.311104],
  Connecticut: [41.597782, -72.755371],
  Delaware: [38.765520, -75.624139],
  Florida: [27.766279, -81.686783],
  Georgia: [33.040619, -83.643074],
  Hawaii: [21.094318, -157.498337],
  Idaho: [44.299782, -114.478828],
  Illinois: [40.298904, -89.472017],
  Indiana: [39.849426, -86.258278],
  Iowa: [42.011539, -93.210526],
  Kansas: [38.526600, -96.726486],
  Kentucky: [36.116203, -86.791130],
  Louisiana: [33.620868, -93.315429],
  Maine: [44.693947, -69.381927],
  Maryland: [39.063946, -76.802101],
  Massachusetts: [42.230171, -71.530106],
  Michigan: [42.016934, -84.620213],
  Minnesota: [46.7296, -94.6859],  // Default to Minnesota
  Mississippi: [32.741646, -89.678696],
  Missouri: [36.716203, -93.829712],
  Montana: [46.870702, -110.454353],
  Nebraska: [41.125370, -98.268082],
  Nevada: [38.313515, -117.055374],
  NewHampshire: [43.452492, -71.563896],
  NewJersey: [40.298904, -74.521011],
  NewMexico: [34.840515, -106.248482],
  NewYork: [40.712776, -74.005974],
  NorthCarolina: [35.630066, -79.806419],
  NorthDakota: [47.528912, -99.784012],
  Ohio: [40.388783, -82.764915],
  Oklahoma: [35.565342, -96.928917],
  Oregon: [44.299782, -120.535410],
  Pennsylvania: [40.590752, -77.209755],
  RhodeIsland: [41.680894, -71.511780],
  SouthCarolina: [33.856892, -80.945007],
  SouthDakota: [44.299782, -99.438828],
  Tennessee: [35.747845, -86.692345],
  Texas: [31.054487, -97.563461],
  Utah: [40.150032, -111.862434],
  Vermont: [44.045876, -72.710686],
  Virginia: [41.947534, -75.456021],
  Washington: [47.400902, -121.490494],
  WestVirginia: [38.491226, -80.954491],
  Wisconsin: [43.784439, -88.787868],
  Wyoming: [42.755966, -107.302490],
};

function MapPanel({ selectedState }) {
  // Default state if no state is selected
  const [defaultState, setDefaultState] = useState('Minnesota');
  // Initialize state for the center of the map
  const [center, setCenter] = useState(stateCoordinates[defaultState.replace(/\s+/g, '')]);
  const zoom = 6;

  // Update map center whenever the selectedState changes
  useEffect(() => {
    if (selectedState) {
      setCenter(stateCoordinates[selectedState.replace(/\s+/g, '')]);
      setDefaultState(selectedState);
      console.log("State Changed");
    }
  }, [selectedState]);

  // Filter the GeoJSON data to highlight only the defaultState
  const geoJSONStyle = (feature) => {
    const isDefaultState = feature.properties.name === defaultState;

    return isDefaultState
      ? {
          color: "#FF0000",  // Red for highlighting
          weight: 2,
          opacity: 1,
          fillColor: "#FF0000",  // Red fill color
          fillOpacity: 0.3,
        }
      : {
          color: "#000000",  // Default color
          weight: 1,
          opacity: 0.5,
          fillColor: "#000000",  // Default fill color
          fillOpacity: 0.1,
        };
  };

  return (
    <div className="w-2/5 bg-gray-100">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full border border-gray-300"
        key={center[0]}  // Add a key based on center coordinates to force re-render
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <GeoJSON
          data={statesGeoData}
          style={geoJSONStyle}
        />
      </MapContainer>
    </div>
  );
}

export default MapPanel;
