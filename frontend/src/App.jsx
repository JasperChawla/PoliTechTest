import React, { useState, useCallback, useEffect } from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';
import ChoroplethMap from './components/mainPanels/utils/plots/ChoroplethMap';
import { StateDataProvider } from './context/StateDataContext';
import LandingPage from './components/LandingPage';

function App() {
  const SESSION_DURATION = 30 * 60 * 1000;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [jwt, setJwt] = useState();
  const [selectedMenuItem, setSelectedMenuItem] = useState('Demographic Summary');
  const [selectedState, setSelectedState] = useState('');
  const [demographic, setDemographicData] = useState('');
  const [candidate, setCandidateData] = useState('');
  const [mapData, setMapData] = useState(null);
  const [mapView, setMapView] = useState('District');
  const [heatMapType, setHeatMapType] = useState('None');
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  
  const tabs = [];

  useEffect(() => {
    const storedToken = localStorage.getItem('jwt');
    const loginTime = localStorage.getItem('loginTime');
    if (storedToken && loginTime) {
      const elapsed = Date.now() - parseInt(loginTime, 10);
      if (elapsed < SESSION_DURATION) {
        setJwt(storedToken);
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('jwt');
        localStorage.removeItem('loginTime');
      }
    }
  }, []);

  const handleSignIn = (token, state = '') => {
    setJwt(token);
    setIsAuthenticated(true);
    if (state) setSelectedState(state);
  };

  const handleSignOut = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('loginTime');
    setJwt('');
    setIsAuthenticated(false);
  };

  useEffect(() => {
    let timeoutId;
    if (isAuthenticated) {
      const loginTime = parseInt(localStorage.getItem('loginTime'), 10);
      const elapsed = Date.now() - loginTime;
      const remaining = SESSION_DURATION - elapsed;

      timeoutId = setTimeout(() => {
        alert("Your session has expired. Please sign in again.");
        handleSignOut();
      }, remaining);
    }
    return () => clearTimeout(timeoutId);
  }, [isAuthenticated]);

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
    console.log("Demo:", data);
  }, []);

  const handleSetCandidate = useCallback((data) => {
    setCandidateData(data);
    console.log("Candi:", data);
  }, []);

  const handleSetMapData = useCallback((data) => {
    setMapData(data);
    console.log("Map:", data);
  }, []);

  const handleMapView = useCallback((view) => {
    setMapView(view);
  }, []);

  const handleSetHeatMapType = useCallback((type) => {
    setHeatMapType(type);
    console.log("HeatMap Type:", type);
  }, []);

  if (!isAuthenticated) {
    return <LandingPage onSignIn={handleSignIn} />;
  }

  return (
    <StateDataProvider>
      <div className="flex h-screen bg-white text-gray-900">
        <LeftNav handleSelectedMenuItem={handleSelectedMenuItem} />
        
        <main className="flex-1 flex flex-col">
          <TopNav 
            selectedState={selectedState} 
            onStateSelect={handleStateSelect} 
            mapView={mapView} 
            setMapView={handleMapView}
            setHeatMapType={handleSetHeatMapType}
            onSignOut={handleSignOut}
          />
          
          <div className="flex-1 flex gap-4 p-4">
            <section className="w-3/5 bg-gray-100 rounded overflow-hidden">
            {tabs.length > 0 && (
              <nav className="flex border-b border-gray-300">
                {tabs.map((tab, index) => (
                  <button
                    key={index}
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTabIndex === index 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                    onClick={() => setActiveTabIndex(index)}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            )}
              
              <MainPanel
                selectedMenuItem={selectedMenuItem}
                onDemoData={handleSetDemographic}
                onCandiData={handleSetCandidate}
                onMapData={handleSetMapData}
                selectedState={selectedState}
              />
            </section>
            
            <section className="w-2/5 bg-gray-100 rounded overflow-hidden">
              {selectedState && (
                <MapPanel
                  selectedState={selectedState}
                  onStateSelect={handleStateSelect}
                  mapView={mapView}
                  heatMapType={heatMapType}
                />
              )}
            </section>
          </div>
          
          {mapData && demographic && candidate && (
            <section className="hidden bg-gray-100 rounded overflow-hidden m-4">
              <header className="p-2 border-b border-gray-300">
                <h2 className="text-lg font-semibold">Demographic Visualization</h2>
              </header>
              <div className="p-2">
                <ChoroplethMap 
                  data={mapData}
                  demographic={demographic}
                  candidate={candidate}
                  width={600}
                  height={300}
                />
              </div>
            </section>
          )}
        </main>
      </div>
    </StateDataProvider>
  );
}

export default App;