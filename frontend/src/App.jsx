import React from 'react';
import TopNav from './components/TopNav';
import LeftNav from './components/LeftNav';
import MainPanel from './components/MainPanel';
import MapPanel from './components/MapPanel';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1">
        <LeftNav />
        <div className="flex flex-1">
          <MainPanel />
          <MapPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
