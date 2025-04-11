import React, { useState, useCallback } from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';
import ChoroplethMap from './components/mainPanels/utils/plots/ChoroplethMap';
import { StateDataProvider } from './context/StateDataContext';

function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [demographic, setDemographicData] = useState('');
  const [candidate, setCandidateData] = useState('');
  const [mapData, setMapData] = useState(null);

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

  return (
    <StateDataProvider>
      <div className="h-screen w-screen flex flex-col">
        <TopNav onStateSelect={handleStateSelect} />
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
              <MapPanel selectedState={selectedState} />
            )}
          </div>
        </div>
      </div>
    </StateDataProvider>
  );
}

export default App;
