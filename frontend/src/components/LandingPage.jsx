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
  const [currentStep, setCurrentStep] = useState('login'); // 'login', 'stateSelect', 'planSelect'
  const [token, setToken] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [hoveredState, setHoveredState] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  // Plan options
  const planOptions = [
    {
      id: 'congressional',
      title: '2022 Congressional District Plan',
      description: ''
    },
    {
      id: 'senate',
      title: '2022 State Senate Plan',
      description: ''
    },
    {
      id: 'house',
      title: '2022 State House Plan',
      description: ''
    }
  ];

  // Add CSS for state labels
  useEffect(() => {
    if (currentStep === 'stateSelect') {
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
  }, [currentStep]);

  // Check if already authenticated with a valid token
  useEffect(() => {
    const storedToken = localStorage.getItem('jwt');
    const loginTime = localStorage.getItem('loginTime');
    
    if (storedToken && loginTime) {
      const elapsed = Date.now() - parseInt(loginTime, 10);
      if (elapsed < 2 * 60 * 1000) {
        setToken(storedToken);
        setCurrentStep('stateSelect');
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
      localStorage.setItem('jwt', newToken);
      localStorage.setItem('loginTime', Date.now().toString());
      
      setToken(newToken);
      setCurrentStep('stateSelect');
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  const handleStateSelect = (state) => {
    setSelectedState(state);
    setCurrentStep('planSelect');
  };

  const handlePlanSelect = (planId) => {
    // Pass the token, selected state, and plan to the parent component
    onSignIn(token, selectedState, planId);
  };

  const handleBackToStates = () => {
    setCurrentStep('stateSelect');
    setSelectedState('');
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
      if (feature.geometry.type === 'MultiPolygon') {
        let largestPolygon = feature.geometry.coordinates[0];
        let maxSize = 0;
        
        feature.geometry.coordinates.forEach(polygon => {
          const size = polygon[0].length;
          if (size > maxSize) {
            maxSize = size;
            largestPolygon = polygon;
          }
        });
        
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
      else if (feature.geometry.type === 'Polygon') {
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
        layer.setStyle({
          weight: 3,
          color: '#2563EB',
          fillOpacity: 0.7,
          fillColor: '#3B82F6'
        });
      },
      mouseout: () => {
        setHoveredState(null);
        layer.setStyle(geoJSONStyle(feature));
      },
      click: () => {
        layer.setStyle({
          weight: 4,
          color: '#2563EB',
          fillOpacity: 0.8,
          fillColor: '#3B82F6'
        });
        
        setTimeout(() => {
          handleStateSelect(feature.properties.name);
        }, 300);
      }
    });
  };

  // Login form
  if (currentStep === 'login') {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded shadow-md w-96">
          <h1 className="text-3xl font-bold justify-center mb-6">
            <span className="text-blue-700">Poli</span>
            <span className="text-red-600">tech</span>
          </h1>
          <h2 className="text-2xl font-bold mb-4">Sign In</h2>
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

  // State selection map
  if (currentStep === 'stateSelect') {
    return (
      <div className="h-screen w-screen">
        <div className="absolute top-0 left-0 right-0 z-50 bg-white shadow-md flex justify-between items-center p-4">
          <h1 className="text-3xl font-bold text-blue-600">Politech</h1>
          <h2 className="text-2xl font-bold">
            <span className="text-red-600">Poli</span>
            <span className="text-blue-600">Tech</span>
            <span className="text-gray-700"> Labs</span>
          </h2>
        </div>
        
        <div className="absolute top-16 left-4 z-40 bg-white bg-opacity-90 p-2 rounded-lg shadow-sm">
          <p className="text-gray-700">Click on any state to explore election data</p>
        </div>
        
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
        
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white bg-opacity-90 p-6 rounded-xl shadow-xl text-center max-w-lg z-40">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-red-600">Poli</span>
            <span className="text-blue-600">Tech</span>
          </h1>
          <p className="text-xl text-gray-700">Click on any state to explore election and demographic data</p>
        </div>
        
        {hoveredState && (
          <div className="absolute bottom-8 left-0 right-0 flex justify-center">
            <div className="bg-white bg-opacity-90 px-6 py-3 rounded-lg shadow-lg text-center">
              <p className="text-lg font-semibold">{hoveredState}</p>
              <p className="text-sm text-gray-600">Click to view details</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Plan selection page
  if (currentStep === 'planSelect') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleBackToStates}
                  className="text-blue-600 hover:text-blue-800 flex items-center space-x-2"
                >
                  <span>←</span>
                  <span>Back to States</span>
                </button>
                <div className="text-gray-300">|</div>
                <h1 className="text-2xl font-bold">
                  <span className="text-red-600">Poli</span>
                  <span className="text-blue-600">Tech</span>
                </h1>
              </div>
              <div className="text-lg font-semibold text-gray-700">
                {selectedState}
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Select a Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from the available redistricting plans for {selectedState} to analyze
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {planOptions.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  hoveredPlan === plan.id ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                }`}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                onMouseLeave={() => setHoveredPlan(null)}
                onClick={() => handlePlanSelect(plan.id)}
              >
                {/* Map Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center relative overflow-hidden">
                  {/* Simple state shape representation */}
                  <div className="w-32 h-24 bg-blue-300 rounded-lg opacity-60 transform rotate-12"></div>
                  <div className="w-28 h-20 bg-blue-400 rounded-lg opacity-80 absolute transform -rotate-6"></div>
                  <div className="w-24 h-16 bg-blue-500 rounded-lg absolute"></div>
                  
                  {/* Hover overlay */}
                  {hoveredPlan === plan.id && (
                    <div className="absolute inset-0 bg-blue-600 bg-opacity-90 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="text-2xl font-bold mb-2">Explore This Plan</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {plan.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {plan.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return null;
}

export default LandingPage;