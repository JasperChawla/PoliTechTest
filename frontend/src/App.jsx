import React, { useState, useCallback } from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';
import ChoroplethMap from './components/mainPanels/utils/plots/ChoroplethMap';
import { StateDataProvider } from './context/StateDataContext';

function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [selectedState, setSelectedState] = useState('Minnesota');
  const [demographic, setDemographicData] = useState('');
  const [candidate, setCandidateData] = useState('');
  const [mapData, setMapData] = useState(null);
  const [mapView, setMapView] = useState('District');
  const [heatMapType, setHeatMapType] = useState('None');

  const handleStateSelect = useCallback((state) => {
    setSelectedState(state);
    setDemographicData('');
    setMapData('');
    setCandidateData('');
  }, []);

  const handleSelectedMenuItem = useCallback((data) => {
    setSelectedMenuItem(data);
    setDemographicData('');
    setMapData('');
    setCandidateData('');
  }, []);

  const handleSetDemographic = useCallback((data) => {
    setDemographicData(data);
    console.log("Demo:", data)
  }, []);

  const handleSetCandidate = useCallback((data) => {
    setCandidateData(data);
    console.log("Candi:", data)
  }, []);

  const handleSetMapData = useCallback((data) => {
    setMapData(data);
    console.log("Map:", data)
  }, []);

  const handleMapView = useCallback((view) => {
    setMapView(view);
  }, []);

  const handleSetHeatMapType = useCallback((type) => {
    setHeatMapType(type);
    console.log("HeatMap Type:", type)
  }, []);

  return (

    <StateDataProvider>
      <div className="h-screen w-screen flex flex-col">
        <TopNav selectedState={selectedState} onStateSelect={handleStateSelect} mapView={mapView} setMapView={handleMapView} setHeatMapType={handleSetHeatMapType}/>
        <div className="flex flex-1">
          <LeftNav handleSelectedMenuItem={handleSelectedMenuItem} />
          <div className="flex flex-1">
            <MainPanel
              selectedMenuItem={selectedMenuItem}
              onDemoData={handleSetDemographic}
              onCandiData={handleSetCandidate}
              onMapData={handleSetMapData}
              selectedState={selectedState}
            />
            {demographic && candidate && mapData ? (
              <ChoroplethMap
                data={mapData}
                demographic={demographic}
                candidate={candidate}
              />
            ) : (
              <MapPanel selectedState={selectedState} onStateSelect={handleStateSelect} mapView={mapView} heatMapType={heatMapType}/>
            )}
          </div>

        </div>
      </div>
    </StateDataProvider>
  );
}

export default App;
