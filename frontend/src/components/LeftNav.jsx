import React, { useState } from 'react';

function LeftNav() {
  // State to manage which menu item is expanded
  const [expanded, setExpanded] = useState(null);

  // Function to toggle expanded menu items
  const toggleMenu = (menu) => {
    setExpanded(expanded === menu ? null : menu);
  };

  return (
    <div className="w-1/4 bg-gray-200 p-4 shadow-inner">
      {/* State Details */}
      <button
        className="w-full text-left font-medium"
        onClick={() => toggleMenu('stateDetails')}
      >
        State Details
      </button>
      {expanded === 'stateDetails' && (
        <div className="pl-4 space-y-1">
          <button className="w-full text-left text-sm">Fairness Analysis</button>
          <button className="w-full text-left text-sm">Racial Analysis</button>
        </div>
      )}

      {/* Plans */}
      <button
        className="w-full text-left font-medium mt-2"
        onClick={() => toggleMenu('plans')}
      >
        Plans
      </button>
      {expanded === 'plans' && (
        <div className="pl-4 space-y-1">
          <button className="w-full text-left text-sm">Select</button>
          <button className="w-full text-left text-sm">Compute</button>
          <button className="w-full text-left text-sm">Upload</button>
        </div>
      )}

      {/* MMD Analysis */}
      <button
        className="w-full text-left font-medium mt-2"
        onClick={() => toggleMenu('mmdAnalysis')}
      >
        MMD Analysis
      </button>
      {/* No submenu items for MMD Analysis */}
    </div>
  );
}

export default LeftNav;
