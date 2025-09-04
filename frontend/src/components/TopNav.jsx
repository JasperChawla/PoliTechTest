import React, { useState } from "react";
import {
  ArrowRightStartOnRectangleIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";

const states = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

const mapTypes = [
  "2022 Congressional District Map",
  "2022 State Senate Map", 
  "2022 State House Map"
];

function TopNav({ selectedState, onStateSelect, onSignOut, onReset }) {
  const [selectedMapType, setSelectedMapType] = useState(mapTypes[0]);

  const handleStateChange = (event) => {
    const newState = event.target.value;
    if (onStateSelect) {
      onStateSelect(newState);
    }
  };

  const handleMapTypeChange = (event) => {
    setSelectedMapType(event.target.value);
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    }
  };

  return (
    <div className="bg-white border-b border-gray-300 flex justify-between items-center p-4 text-gray-900">
      <div className="flex items-center">
        <h1 className="text-xl font-bold">
          <span className="text-blue-600">Poli</span>
          <span className="text-red-600">tech</span>
        </h1>
        <div className="ml-8 text-lg">
          {selectedState ? `${selectedState}` : 'Select a State'}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* State Selection Dropdown */}
        <div className="relative">
          <select
            className="bg-gray-100 text-gray-900 py-2 px-4 rounded border border-gray-300"
            value={selectedState}
            onChange={handleStateChange}
          >
            <option value="">Select State</option>
            {states.map((state, index) => (
              <option key={index} value={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* Map Type Dropdown */}
        <div className="relative">
          <select
            className="bg-gray-100 text-gray-900 py-2 px-4 rounded border border-gray-300"
            value={selectedMapType}
            onChange={handleMapTypeChange}
          >
            {mapTypes.map((mapType, index) => (
              <option key={index} value={mapType}>{mapType}</option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <button
          className="bg-gray-500 text-white py-2 px-4 rounded text-sm font-medium flex items-center space-x-2 hover:bg-gray-600"
          onClick={handleReset}
        >
          <ArrowPathIcon className="h-4 w-4" />
          <span>Reset</span>
        </button>

        {/* Sign Out Button */}
        <button
          className="bg-red-500 text-white py-2 px-4 rounded text-sm font-medium flex items-center space-x-2 hover:bg-red-600"
          onClick={onSignOut}
        >
          <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

export default TopNav;