import React, { useState } from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';

function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState('');
  const [selectedState, setSelectedState] = useState("");

  const handleStateSelect = (state) => {
    setSelectedState(state);
  };

  return (
    <div className="h-screen w-screen flex flex-col">
      <TopNav onStateSelect={setSelectedState} />
      <div className="flex flex-1">
        <LeftNav setSelectedMenuItem={setSelectedMenuItem} />
        <div className="flex flex-1">
          <MainPanel selectedMenuItem={selectedMenuItem} />
          <MapPanel selectedState={selectedState}/>
        </div>
      </div>
    </div>
  );
}

export default App;
