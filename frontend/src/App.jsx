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
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [selectedState, setSelectedState] = useState('Minnesota');
  const [demographic, setDemographicData] = useState('');
  const [candidate, setCandidateData] = useState('');
  const [mapData, setMapData] = useState(null);
  const [mapView, setMapView] = useState('District');
  const [heatMapType, setHeatMapType] = useState('None');

  useEffect(() => {
    const storedToken = localStorage.getItem('jwt');
    const loginTime = localStorage.getItem('loginTime');
    if (storedToken && loginTime) {
      const elapsed = Date.now() - parseInt(loginTime, 10);
      if (elapsed < SESSION_DURATION) {
        setJwt(storedToken);
        setIsAuthenticated(true);
      } else {
        // Session expired: clear stored values
        localStorage.removeItem('jwt');
        localStorage.removeItem('loginTime');
      }
    }
  }, []);

  // Sign in callback from LandingPage
  const handleSignIn = (token) => {
    setJwt(token);
    setIsAuthenticated(true);
  };

  // Manual sign out function
  const handleSignOut = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('loginTime');
    setJwt('');
    setIsAuthenticated(false);
  };

  // Automatically sign out after 30 minutes of authenticated session
  useEffect(() => {
    let timeoutId;
    if (isAuthenticated) {
      // Calculate remaining time from the stored loginTime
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
  if (!isAuthenticated) {
    return <LandingPage onSignIn={handleSignIn} />;
  }



  return (

    <StateDataProvider>
      <div className="h-screen w-screen flex flex-col">
        <TopNav selectedState={selectedState} onStateSelect={handleStateSelect} mapView={mapView} setMapView={handleMapView} setHeatMapType={handleSetHeatMapType} onSignOut={handleSignOut}/>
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
