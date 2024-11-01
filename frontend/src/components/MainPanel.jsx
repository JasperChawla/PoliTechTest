import React from 'react';

function MainPanel() {
  return (
    <div className="w-2/3 bg-white p-4 relative">
      <div className="absolute inset-0 border border-gray-300 flex flex-col p-4 space-y-2">
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-gray-100 rounded">Voting Data</button>
          <button className="px-3 py-1 bg-gray-100 rounded">Demographic Data</button>
          <button className="px-3 py-1 bg-gray-100 rounded">Minority Population</button>
          <button className="px-3 py-1 bg-gray-100 rounded">Income Level Data</button>
        </div>
      </div>
    </div>
  );
}

export default MainPanel;
