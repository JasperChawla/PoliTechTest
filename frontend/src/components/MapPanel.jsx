import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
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
  
  // Initialize state variables
  const [center, setCenter] = useState(
    selectedState && stateCoordinates[selectedState] 
      ? stateCoordinates[selectedState] 
      : stateCoordinates["Minnesota"]
  );
  const [districts, setDistricts] = useState(null);
  const [precincts, setPrecincts] = useState(null);
  // const [mapKey, setMapKey] = useState(Date.now());
  const zoom = 6;

  useEffect(() => {
    if (selectedState) {
      setDistricts(null);
      setPrecincts(null);
      setCenter(stateCoordinates[selectedState] || stateCoordinates["Minnesota"]);
      // setMapKey(Date.now()); // Force map re-render
      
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
    }
  }, [selectedState, mapView]);

  const shouldShowDistricts = mapView === 'District' && districts && districts.features;
  const shouldShowPrecincts = mapView === 'Precinct' && precincts && precincts.features;
  
  const showingBoundaries = shouldShowDistricts || shouldShowPrecincts;

  const geoJSONStyle = (feature) => {
    if (showingBoundaries) {
      // Minimal styling when boundaries are shown
      return {
        color: "#000000",
        weight: 1,
        opacity: 0.3,
        fillColor: "#000000",
        fillOpacity: 0 // No fill
      };
    } else {
      return {
        color: "#000000",
        weight: feature.properties.name === selectedState ? 2 : 1,
        opacity: 1,
        fillColor: feature.properties.name === selectedState ? "#FF0000" : "#000000",
        fillOpacity: feature.properties.name === selectedState ? 0.1 : 0,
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
    // console.log("Votes:", democratVotes, republicanVotes, totalVotes);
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
    layer.on('click', function (e) {
      onStateSelect(feature.properties.name);
    });
  };

  return (
    <div className="w-2/5 bg-gray-100 relative z-10">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full border border-gray-300"
        // key={mapKey}
        zoomAnimation={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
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
    </div>
  );
}

export default MapPanel;