import React, { useState } from 'react';

function LeftNav({ setSelectedMenuItem }) {
  // State to manage which menu item is expanded
  const [expanded, setExpanded] = useState(null);

  // Function to toggle expanded menu items
  const toggleMenu = (menu) => {
    // If the menu is being expanded for the first time, set the default sub-item
    if (expanded !== menu) {
      setExpanded(menu);
      if (menu === 'plans') {
        setSelectedMenuItem('Select');
      }
    } else {
      setExpanded(null);
    }
  };

  return (
    <div className="w-40 bg-gray-200 px-4 pt-4 shadow-inner">
      {/* State Details */}
      <button
        className="flex text-left font-medium"
        onClick={() => {
          toggleMenu('stateDetails');
          setSelectedMenuItem('State Details');
        }}
      >
        State Details
      </button>
      {expanded === 'stateDetails' && (
        <div className="pl-4 space-y-1">
          <button
            className="flex text-left text-sm"
            onClick={() => setSelectedMenuItem('Fairness Analysis')}
          >
            Fairness Analysis
          </button>
          <button
            className="flex text-left text-sm"
            onClick={() => setSelectedMenuItem('Racial Analysis')}
          >
            Racial Analysis
          </button>
        </div>
      )}

      {/* Plans */}
      <button
        className="flex text-left font-medium mt-2"
        onClick={() => {
          toggleMenu('plans');
        }}
      >
        Plans
      </button>
      {expanded === 'plans' && (
        <div className="pl-4 space-y-1">
          <button
            className="flex text-left text-sm"
            onClick={() => setSelectedMenuItem('Select')}
          >
            Select
          </button>
          <button
            className="flex text-left text-sm"
            onClick={() => setSelectedMenuItem('Compute')}
          >
            Compute
          </button>
          <button
            className="flex text-left text-sm"
            onClick={() => setSelectedMenuItem('Upload')}
          >
            Upload
          </button>
        </div>
      )}

      {/* MMD Analysis */}
      <button
        className="flex text-left font-medium mt-2"
        onClick={() => {
          toggleMenu('mmdAnalysis');
          setSelectedMenuItem('MMD Analysis');
        }}
      >
        MMD Analysis
      </button>
    </div>
  );
}

export default LeftNav;
