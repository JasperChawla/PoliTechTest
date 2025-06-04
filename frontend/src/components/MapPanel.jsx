import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import statesGeoData from '../assets/map.json';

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
  'Alabama': 'AL',
  'Alaska': 'AK',
  'Arizona': 'AZ',
  'Arkansas': 'AR',
  'California': 'CA',
  'Colorado': 'CO',
  'Connecticut': 'CT',
  'Delaware': 'DE',
  'Florida': 'FL',
  'Georgia': 'GA',
  'Hawaii': 'HI',
  'Idaho': 'ID',
  'Illinois': 'IL',
  'Indiana': 'IN',
  'Iowa': 'IA',
  'Kansas': 'KS',
  'Kentucky': 'KY',
  'Louisiana': 'LA',
  'Maine': 'ME',
  'Maryland': 'MD',
  'Massachusetts': 'MA',
  'Michigan': 'MI',
  'Minnesota': 'MN',
  'Mississippi': 'MS',
  'Missouri': 'MO',
  'Montana': 'MT',
  'Nebraska': 'NE',
  'Nevada': 'NV',
  'New Hampshire': 'NH',
  'New Jersey': 'NJ',
  'New Mexico': 'NM',
  'New York': 'NY',
  'North Carolina': 'NC',
  'North Dakota': 'ND',
  'Ohio': 'OH',
  'Oklahoma': 'OK',
  'Oregon': 'OR',
  'Pennsylvania': 'PA',
  'Rhode Island': 'RI',
  'South Carolina': 'SC',
  'South Dakota': 'SD',
  'Tennessee': 'TN',
  'Texas': 'TX',
  'Utah': 'UT',
  'Vermont': 'VT',
  'Virginia': 'VA',
  'Washington': 'WA',
  'West Virginia': 'WV',
  'Wisconsin': 'WI',
  'Wyoming': 'WY'
};

function MapPanel({ selectedState, onStateSelect, mapView, heatMapType }) {
  // Get the initial center and zoom based on the selected state
  const getInitialCenter = () => {
    return selectedState && stateCoordinates[selectedState] 
      ? stateCoordinates[selectedState] 
      : [39.5, -98.35];  // US center when no state is selected
  };
  
  const getInitialZoom = () => {
    return selectedState ? 5.5 : 3.5; // Slightly reduced zoom for better fit
  };
  
  const [center, setCenter] = useState(getInitialCenter());
  const [zoom, setZoom] = useState(getInitialZoom());
  const [districts, setDistricts] = useState(null);
  const [precincts, setPrecincts] = useState(null);
  const [hoveredState, setHoveredState] = useState(null);
  const [mapKey, setMapKey] = useState(selectedState || 'us'); // Unique key for the MapContainer
  
  // Check if we're in "select state" mode (no state selected)
  const isSelectingState = !selectedState;

  // Add CSS for state labels when in selection mode
  useEffect(() => {
    if (isSelectingState) {
      const style = document.createElement('style');
      style.textContent = `
        .state-label {
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
          font-weight: bold;
          font-size: 9px; /* Reduced font size for better fit */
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
  }, [isSelectingState]);

  useEffect(() => {
    if (selectedState) {
      // If a state is selected, zoom to it and load its boundaries
      setDistricts(null);
      setPrecincts(null);
      setCenter(stateCoordinates[selectedState] || stateCoordinates["Minnesota"]);
      setZoom(5.5); // Slightly reduced zoom for better fit
      
      // Update the map key to force remounting when state changes
      setMapKey(selectedState);
      
      const stateAbbr = stateAbbreviations[selectedState];
      if (!stateAbbr) {
        console.error("Invalid state or missing abbreviation:", selectedState);
        return;
      }
      
      // Use async function to fetch boundaries
      const fetchBoundaries = async () => {
        try {
          // Only fetch the boundary data that's needed based on the current mapView
          if (mapView === 'District') {
            const districtResponse = await axios.get(`/data/${stateAbbr}_district_boundary.json`);
            console.log(`Loaded districts for ${selectedState}`);
            setDistricts(districtResponse.data);
          } else if (mapView === 'Precinct') {
            const precinctResponse = await axios.get(`/data/${stateAbbr}_precinct_boundary.json`);
            console.log(`Loaded precincts for ${selectedState}`);
            setPrecincts(precinctResponse.data);
          }
        } catch (error) {
          console.error(`Error fetching boundary data for ${selectedState}:`, error);
        }
      };
      
      fetchBoundaries();
      console.log("State Changed to:", selectedState);
    } else {
      // If no state is selected, show the US map
      setCenter([39.5, -98.35]);
      setZoom(3.5); // Slightly reduced zoom for better fit
      setMapKey('us');
    }
  }, [selectedState, mapView]);

  const shouldShowDistricts = !isSelectingState && mapView === 'District' && districts && districts.features;
  const shouldShowPrecincts = !isSelectingState && mapView === 'Precinct' && precincts && precincts.features;
  
  const showingBoundaries = shouldShowDistricts || shouldShowPrecincts;

  const geoJSONStyle = (feature) => {
    const stateName = feature.properties.name;
    const isSelected = stateName === selectedState;
    const isHovered = stateName === hoveredState;
    
    if (isSelectingState) {
      // Styles for state selection mode
      return {
        color: "#000000",
        weight: isHovered ? 2 : 1,
        opacity: 1,
        fillColor: isHovered ? "#3B82F6" : "#E5E7EB",
        fillOpacity: isHovered ? 0.6 : 0.3,
        transition: 'all 0.2s ease-in-out'
      };
    } else if (showingBoundaries) {
      // Minimal styling when boundaries are shown
      return {
        color: "#000000",
        weight: 1,
        opacity: 0.3,
        fillColor: "#000000",
        fillOpacity: 0 // No fill
      };
    } else {
      // Normal state view styling
      return {
        color: "#000000",
        weight: isSelected ? 2 : 1,
        opacity: 1,
        fillColor: isSelected ? "#FF0000" : "#000000",
        fillOpacity: isSelected ? 0.1 : 0,
      };
    }
  };

  const getVoteColor = (feature) => {
    if (!feature.properties || !feature.properties["Voted Democrat"] || !feature.properties["Voted Republican"]) {
      return "#CCCCCC";
    }
    
    const democratVotes = feature.properties["Voted Democrat"];
    const republicanVotes = feature.properties["Voted Republican"];
    const totalVotes = democratVotes + republicanVotes;
    
    if (totalVotes === 0) return "#CCCCCC";
    const margin = Math.abs(democratVotes - republicanVotes) / totalVotes;
    const intensity = Math.min(1, 0.3 + (margin * 0.7));
    if (democratVotes > republicanVotes) {
      return `rgba(0, 0, 255, ${intensity})`;
    } else {
      return `rgba(255, 0, 0, ${intensity})`;
    }
  };
  
  // Style for districts
  const districtStyle = {
    color: "#000000",
    weight: 1,
    opacity: 0.5,
    fillColor: "#FF0000",
    fillOpacity: 0.1
  };

  // Style for precincts
  const getPrecinctStyle = (feature) => {
    if (heatMapType === 'Vote') {
      return {
        color: "#000000",
        weight: 1,
        opacity: 0.5,
        fillColor: getVoteColor(feature),
        fillOpacity: 0.7
      };
    } else {
      // Default styling
      return {
        color: "#000000",
        weight: 1,
        opacity: 0.5,
        fillColor: "#FF0000",
        fillOpacity: 0.1
      };
    }
  };

  const onEachFeature = (feature, layer) => {
    const stateName = feature.properties.name;
    
    // Add state abbreviation labels when in state selection mode
    if (isSelectingState) {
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
          
          // Add marker with state abbreviation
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
          // Add marker with state abbreviation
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
      
      // Add hover effects for state selection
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
        }
      });
    }
    
    // Click handler for all modes
    layer.on('click', function (e) {
      if (isSelectingState) {
        // Visual feedback in selection mode
        layer.setStyle({
          weight: 4,
          color: '#2563EB',
          fillOpacity: 0.8,
          fillColor: '#3B82F6'
        });
        
        // Small delay for visual feedback
        setTimeout(() => {
          onStateSelect(feature.properties.name);
        }, 300);
      } else {
        // Immediate state change in normal mode
        onStateSelect(feature.properties.name);
      }
    });
  };

  // Decide on map properties based on mode
  const mapProps = {
    center: center,
    zoom: zoom,
    zoomControl: !isSelectingState,  // Only show zoom controls in state view
    doubleClickZoom: !isSelectingState,
    scrollWheelZoom: !isSelectingState,
    touchZoom: !isSelectingState,
    boxZoom: !isSelectingState,
    keyboard: !isSelectingState,
    dragging: !isSelectingState,
    maxBounds: isSelectingState ? [[-90, -180], [90, 180]] : undefined
  };

  return (
    <div className="h-full w-full bg-gray-100 relative">
      {/* Container with internal padding */}
      <div className="h-full w-full p-3">
        <div className="h-full w-full bg-white rounded-lg shadow-sm overflow-hidden relative">
          {/* The key prop on MapContainer forces a complete remount when the state changes */}
          <MapContainer
            key={mapKey}
            {...mapProps}
            className="h-full w-full"
            style={{
              height: '100%',
              width: '100%',
              borderRadius: '0.5rem' // Match parent border radius
            }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              noWrap={isSelectingState} // Prevent wrapping in selection mode
            />
            <GeoJSON
              data={statesGeoData}
              style={geoJSONStyle}
              onEachFeature={onEachFeature}
            />
            {shouldShowDistricts && (
              <GeoJSON 
                data={districts} 
                style={districtStyle}
                key={`districts-${selectedState}`}
              />
            )}
            {shouldShowPrecincts && (
              <GeoJSON 
                data={precincts} 
                style={getPrecinctStyle}
                key={`precincts-${selectedState}-${heatMapType}`}
              />
            )}
          </MapContainer>
          
          {/* Selection tooltip - positioned within the padded container */}
          {isSelectingState && hoveredState && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none">
              <div 
                className="bg-white bg-opacity-95 px-4 py-2 rounded-md shadow-lg text-center"
                style={{
                  transform: 'translateY(0)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                <p className="text-sm font-semibold text-gray-800">{hoveredState}</p>
                <p className="text-xs text-gray-600">Click to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MapPanel;