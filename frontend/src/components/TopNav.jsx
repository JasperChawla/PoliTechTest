import React, { useState } from "react";
import {
  AdjustmentsHorizontalIcon,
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

function TopNav({ onStateSelect }) {
  const [selectedState, setSelectedState] = useState("Minnesota"); // Default to no state selected

  const handleStateChange = (state) => {
    setSelectedState(state);
    if (onStateSelect) {
      onStateSelect(state); // Pass selected state to parent component (MapPanel)
    }
  };

  return (
    <div className="w-full bg-gray-100 p-2 flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold">
        <span className="text-blue-700">Poli</span>
        <span className="text-red-600">tech</span>
      </h1>
      <span className="text-2xl font-bold text-black ml-6 flex justify-center">
        State: {selectedState}
      </span>
      <div className="flex items-center gap-6">
        {/* Classic Dropdown Menu for State Selection */}
        <select
          className="text-gray-700 text-sm text-center border border-gray-300 rounded p-2 w-40 h-9"
          value={selectedState}
          onChange={(e) => handleStateChange(e.target.value)} // Handle state change
        >
          <option value="">Select a State</option> {/* Placeholder option */}
          {states.map((state, index) => (
            <option key={index} value={state}>
              {state}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-4">
          {/* Heroicons */}
          <button className="text-gray-700">
            <AdjustmentsHorizontalIcon className="h-6 w-6" />{" "}
            {/* Settings Icon */}
          </button>
          <button className="text-gray-700">
            <ArrowPathIcon className="h-6 w-6" /> {/* Rotate Icon */}
          </button>
          <button className="text-gray-700">
            <ArrowRightStartOnRectangleIcon className="h-6 w-6" />{" "}
            {/* Refresh Icon */}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopNav;
