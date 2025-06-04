import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { BACKEND_LOGIN_USERNAME, BACKEND_LOGIN_PASSWORD } from '../utils/constants';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import statesGeoData from '../assets/map.json';

// State coordinates and abbreviations for the map
const stateCoordinates = {
  'Alabama': [32.806671, -86.791130],
  'Alaska': [61.370716, -149.493686],
  'Arizona': [33.729759, -111.431221],
  'Arkansas': [34.969704, -92.373123],
  'California': [36.116203, -119.681564],
  'Colorado': [39.059811, -105.311104],
  'Connecticut': [41.597782, -72.755371],
  'Delaware': [38.765520, -75.624139],
  'Florida': [27.766279, -81.686783],
  'Georgia': [33.040619, -83.643074],
  'Hawaii': [21.094318, -157.498337],
  'Idaho': [44.299782, -114.478828],
  'Illinois': [40.298904, -89.472017],
  'Indiana': [39.849426, -86.258278],
  'Iowa': [42.011539, -93.210526],
  'Kansas': [38.526600, -96.726486],
  'Kentucky': [36.116203, -86.791130],
  'Louisiana': [33.620868, -93.315429],
  'Maine': [44.693947, -69.381927],
  'Maryland': [39.063946, -76.802101],
  'Massachusetts': [42.230171, -71.530106],
  'Michigan': [42.016934, -84.620213],
  'Minnesota': [46.7296, -94.6859],
  'Mississippi': [32.741646, -89.678696],
  'Missouri': [36.716203, -93.829712],
  'Montana': [46.870702, -110.454353],
  'Nebraska': [41.125370, -98.268082],
  'Nevada': [38.313515, -117.055374],
  'New Hampshire': [43.452492, -71.563896],
  'New Jersey': [40.298904, -74.521011],
  'New Mexico': [34.840515, -106.248482],
  'New York': [40.712776, -74.005974],
  'North Carolina': [35.630066, -79.806419],
  'North Dakota': [47.528912, -99.784012],
  'Ohio': [40.388783, -82.764915],
  'Oklahoma': [35.565342, -96.928917],
  'Oregon': [44.299782, -120.535410],
  'Pennsylvania': [40.590752, -77.209755],
  'Rhode Island': [41.680894, -71.511780],
  'South Carolina': [33.856892, -80.945007],
  'South Dakota': [44.299782, -99.438828],
  'Tennessee': [35.747845, -86.692345],
  'Texas': [31.054487, -97.563461],
  'Utah': [40.150032, -111.862434],
  'Vermont': [44.045876, -72.710686],
  'Virginia': [41.947534, -75.456021],
  'Washington': [47.400902, -121.490494],
  'West Virginia': [38.491226, -80.954491],
  'Wisconsin': [43.784439, -88.787868],
  'Wyoming': [42.755966, -107.302490],
};

const stateAbbreviations = {
  'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA',
  'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE', 'Florida': 'FL', 'Georgia': 'GA',
  'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA',
  'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
  'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS', 'Missouri': 'MO',
  'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ',
  'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH',
  'Oklahoma': 'OK', 'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
  'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT',
  'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY'
};

function LandingPage({ onSignIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showStateSelector, setShowStateSelector] = useState(false);
  const [token, setToken] = useState('');
  const [hoveredState, setHoveredState] = useState(null);

  // Add CSS for state labels
  useEffect(() => {
    if (showStateSelector) {
      const style = document.createElement('style');
      style.textContent = `
        .state-label {
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
          font-weight: bold;
          font-size: 10px;
          color: #333;
          text-shadow: 1px 1px 1px white, -1px -1px 1px white, 1px -1px 1px white, -1px 1px 1px white;
          text-align: center;
          width: auto !important;
        }
        
        .leaflet-tooltip-top.state-label, 
        .leaflet-tooltip-bottom.state-label,
        .leaflet-tooltip-left.state-label,
        .leaflet-tooltip-right.state-label {
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
      `;
      document.head.appendChild(style);
      
      return () => {
        document.head.removeChild(style);
      };
    }
  }, [showStateSelector]);

  // Check if already authenticated with a valid token
  useEffect(() => {
    const storedToken = localStorage.getItem('jwt');
    const loginTime = localStorage.getItem('loginTime');
    
    if (storedToken && loginTime) {
      const elapsed = Date.now() - parseInt(loginTime, 10);
      // If token is still valid (within your session duration), show the state selector
      if (elapsed < 2 * 60 * 1000) { // Assuming 2 minutes as in your original code
        setToken(storedToken);
        setShowStateSelector(true);
      }
    }
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/signin', {
        usernameOrEmail: username || BACKEND_LOGIN_USERNAME,
        password: password || BACKEND_LOGIN_PASSWORD,
      });

      const newToken = response.data.jwt;
      // Store token & current login time
      localStorage.setItem('jwt', newToken);
      localStorage.setItem('loginTime', Date.now().toString());
      
      // Save token and show state selector
      setToken(newToken);
      setShowStateSelector(true);
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  const handleStateSelect = (state) => {
    // Pass both the token and selected state to the parent component
    onSignIn(token, state);
  };

  // Styling for GeoJSON states
  const geoJSONStyle = (feature) => {
    const stateName = feature.properties.name;
    const isHovered = stateName === hoveredState;
    
    return {
      color: "#000000",
      weight: isHovered ? 2 : 1,
      opacity: 1,
      fillColor: isHovered ? "#3B82F6" : "#E5E7EB",
      fillOpacity: isHovered ? 0.6 : 0.3,
      transition: 'all 0.2s ease-in-out'
    };
  };

  // Event handlers for the GeoJSON states
  const onEachFeature = (feature, layer) => {
    const stateName = feature.properties.name;
    
    // Add state abbreviation labels
    try {
      // For states with MultiPolygon geometry
      if (feature.geometry.type === 'MultiPolygon') {
        // Use the largest polygon for label placement
        let largestPolygon = feature.geometry.coordinates[0];
        let maxSize = 0;
        
        feature.geometry.coordinates.forEach(polygon => {
          const size = polygon[0].length;
          if (size > maxSize) {
            maxSize = size;
            largestPolygon = polygon;
          }
        });
        
        // Add state abbreviation
        const stateAbbr = stateAbbreviations[stateName];
        if (stateAbbr) {
          const tooltip = L.tooltip({
            permanent: true,
            direction: 'center',
            className: 'state-label',
            offset: [0, 0]
          });
          
          tooltip.setContent(stateAbbr);
          layer.bindTooltip(tooltip).openTooltip();
        }
      } 
      // For states with Polygon geometry
      else if (feature.geometry.type === 'Polygon') {
        // Add state abbreviation
        const stateAbbr = stateAbbreviations[stateName];
        if (stateAbbr) {
          const tooltip = L.tooltip({
            permanent: true,
            direction: 'center',
            className: 'state-label',
            offset: [0, 0]
          });
          
          tooltip.setContent(stateAbbr);
          layer.bindTooltip(tooltip).openTooltip();
        }
      }
    } catch (e) {
      console.error("Error adding label for state:", stateName, e);
    }
    
    // Add hover effects
    layer.on({
      mouseover: () => {
        setHoveredState(feature.properties.name);
        
        // Visual feedback on hover
        layer.setStyle({
          weight: 3,
          color: '#2563EB',
          fillOpacity: 0.7,
          fillColor: '#3B82F6'
        });
      },
      mouseout: () => {
        setHoveredState(null);
        
        // Reset style
        layer.setStyle(geoJSONStyle(feature));
      },
      click: () => {
        // Visual feedback on click
        layer.setStyle({
          weight: 4,
          color: '#2563EB',
          fillOpacity: 0.8,
          fillColor: '#3B82F6'
        });
        
        // Wait a moment for visual feedback before transitioning
        setTimeout(() => {
          handleStateSelect(feature.properties.name);
        }, 300);
      }
    });
  };

  // If not authenticated, show login form
  if (!showStateSelector) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded shadow-md w-96">
          <h1 className="text-3xl font-bold justify-center">
            <span className="text-blue-700">Poli</span>
            <span className="text-red-600">tech</span>
          </h1>
          <h1 className="text-2xl font-bold mb-4">Sign In</h1>
          {error && <div className="text-red-500 mb-4">{error}</div>}
          <form onSubmit={handleSignIn}>
            <div className="mb-4">
              <label className="block text-gray-700">Username</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                className="w-full p-2 border rounded"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Show the state selection map after authentication
  return (
    <div className="h-screen w-screen">
      {/* Fixed header at the top */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-white shadow-md flex justify-between items-center p-4">
        <h1 className="text-3xl font-bold text-blue-600">Politech</h1>
        <h2 className="text-2xl font-bold">
          <span className="text-red-600">Poli</span>
          <span className="text-blue-600">Tech</span>
          <span className="text-gray-700"> Labs</span>
        </h2>
      </div>
      
      {/* Helper text */}
      <div className="absolute top-16 left-4 z-40 bg-white bg-opacity-90 p-2 rounded-lg shadow-sm">
        <p className="text-gray-700">Click on any state to explore election data</p>
      </div>
      
      {/* US Map */}
      <div className="h-full w-full">
        <MapContainer 
          center={[39.5, -98.35]} 
          zoom={3.8} 
          className="h-full w-full" 
          zoomControl={false}
          doubleClickZoom={false}
          scrollWheelZoom={false}
          touchZoom={false}
          boxZoom={false}
          keyboard={false}
          dragging={false}
          style={{ height: '100%', width: '100%' }}
          maxBounds={[[-90, -180], [90, 180]]}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            noWrap={true}
          />
          <GeoJSON
            data={statesGeoData}
            style={geoJSONStyle}
            onEachFeature={onEachFeature}
          />
        </MapContainer>
      </div>
      
      {/* Welcome message in the center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white bg-opacity-90 p-6 rounded-xl shadow-xl text-center max-w-lg z-40">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-red-600">Poli</span>
          <span className="text-blue-600">Tech</span>
        </h1>
        <p className="text-xl text-gray-700">Click on any state to explore election and demographic data for the 2016 election</p>
      </div>
      
      {/* State tooltip on hover */}
      {hoveredState && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div 
            className="bg-white bg-opacity-90 px-6 py-3 rounded-lg shadow-lg text-center"
            style={{
              transform: 'translateY(0)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
          >
            <p className="text-lg font-semibold">{hoveredState}</p>
            <p className="text-sm text-gray-600">Click to view details</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;