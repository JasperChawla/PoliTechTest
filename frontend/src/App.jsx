import React, { useState } from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';

function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState('');

  return (
    <div className="h-screen w-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1">
        <LeftNav setSelectedMenuItem={setSelectedMenuItem} />
        <div className="flex flex-1">
          <MainPanel selectedMenuItem={selectedMenuItem} />
          <MapPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
