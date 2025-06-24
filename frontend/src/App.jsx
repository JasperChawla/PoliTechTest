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
  const [selectedState, setSelectedState] = useState('');
  const [demographic, setDemographicData] = useState('');
  const [candidate, setCandidateData] = useState('');
  const [mapData, setMapData] = useState(null);
  const [mapView, setMapView] = useState('District');
  const [heatMapType, setHeatMapType] = useState('None');
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  
  // Tabs for the data visualization section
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
        // Session expired: clear stored values
        localStorage.removeItem('jwt');
        localStorage.removeItem('loginTime');
      }
    }
  }, []);

  const handleSignIn = (token, state = '') => {
    setJwt(token);
    setIsAuthenticated(true);
    
    // If a state was selected in the landing page, set it
    if (state) {
      setSelectedState(state);
    }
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
      <div className="flex h-screen bg-white text-gray-900">
        {/* Left Sidebar - Now using the LeftNav component */}
        <LeftNav handleSelectedMenuItem={handleSelectedMenuItem} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Navigation - Now using the TopNav component */}
          <TopNav 
            selectedState={selectedState} 
            onStateSelect={handleStateSelect} 
            mapView={mapView} 
            setMapView={handleMapView}
            setHeatMapType={handleSetHeatMapType}
            onSignOut={handleSignOut}
          />
          
          {/* Main Dashboard Content - 2 Column Layout */}
          <div className="flex-1 p-4 pb-10">
            {/* Dashboard Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold">DASHBOARD</h2>
              </div>
            </div>
            
            {/* 2 Column Layout: 60% Left (Main Panel) | 40% Right (Map Panel) */}
            <div className="flex h-[calc(100vh-150px)] gap-4">
              
              {/* Left Column - Main Panel (60% width) */}
              <div className="bg-gray-100 rounded overflow-hidden w-3/5 flex flex-col">
                <div className="flex-shrink-0 p-3 border-b border-gray-300">
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-gray-700 text-white rounded-md text-sm">State Overview</button>
                      <div className="relative">
                        <select className="bg-gray-200 text-gray-900 py-1 pl-3 pr-6 rounded-md appearance-none text-sm">
                          <option>District 01</option>
                          <option>District 02</option>
                          <option>District 03</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1 text-white">
                          <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                            <path d="M7 7l3-3 3 3m0 6l-3 3-3-3" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Tabs - Only show if tabs exist */}
                {tabs.length > 0 && (
                  <div className="flex-shrink-0 border-b border-gray-700">
                    <div className="flex">
                      {tabs.map((tab, index) => (
                        <button
                          key={index}
                            className={`px-4 py-2 text-sm font-medium ${
                              activeTabIndex === index ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'
                            }`}
                          onClick={() => setActiveTabIndex(index)}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Content Area - Main Panel without scroll, uses remaining height */}
                <div className="flex-1 overflow-hidden">
                  <MainPanel
                    selectedMenuItem={selectedMenuItem}
                    onDemoData={handleSetDemographic}
                    onCandiData={handleSetCandidate}
                    onMapData={handleSetMapData}
                    selectedState={selectedState}
                  />
                </div>
              </div>
              
              {/* Right Column - Map Panel (35% width) */}
              <div className="bg-gray-100 rounded overflow-hidden w-[35%] flex flex-col">
                <div className="flex-shrink-0 p-3 border-b border-gray-300">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Geographic View</h2>
                  </div>
                </div>
                <div className="flex-1 h-full overflow-hidden">
                  {selectedState && (
                    <MapPanel
                      selectedState={selectedState}
                      onStateSelect={handleStateSelect}
                      mapView={mapView}
                      heatMapType={heatMapType}
                    />
                  )}
                </div>
              </div>
            </div>
            
            {/* Choropleth Map Section - Hidden on main dashboard view */}
            {mapData && demographic && candidate && (
              <div className="hidden">
                <div className="bg-gray-100 rounded overflow-hidden">
                  <div className="p-2 border-b border-gray-300">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold">Demographic Visualization</h2>
                    </div>
                  </div>
                  <div className="p-2">
                    <ChoroplethMap 
                      data={mapData}
                      demographic={demographic}
                      candidate={candidate}
                      width={600}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </StateDataProvider>
  );
}

export default App;