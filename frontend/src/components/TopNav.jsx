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

function TopNav({ selectedState, onStateSelect, mapView, setMapView, setHeatMapType, onSignOut }) {
  const [activeView, setActiveView] = useState("District");
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleStateChange = (event) => {
    const newState = event.target.value;
    if (onStateSelect) {
      onStateSelect(newState);
      setActiveView("District");
      setMapView("District");
    }
  };

  const handleMapViewChange = (view) => {
    setActiveView(view);
    setMapView(view);
  };

  const handleHeatMapTypeChange = (type) => {
    setSelectedOption(type);
    setHeatMapType(type);
  };

  return (
    <div className="bg-white border-b border-gray-300 flex justify-between items-center p-4 text-gray-900">
      <div className="flex items-center">
        <h1 className="text-xl font-bold">
          <span className="text-blue-600">Poli</span>
          <span className="text-red-600">tech</span>
        </h1>
        <div className="ml-8 text-lg">
          {selectedState ? `${selectedState} (2016)` : 'Select a State'}
        </div>
      </div>

      <div className="flex items-center space-x-4">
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

        <div className="flex space-x-2">
          <button
            className={`py-2 px-4 rounded text-sm font-medium ${
              mapView === 'District'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
            onClick={() => handleMapViewChange('District')}
          >
            District View
          </button>
          <button
            className={`py-2 px-4 rounded text-sm font-medium ${
              mapView === 'Precinct'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
            onClick={() => handleMapViewChange('Precinct')}
          >
            Precinct View
          </button>
        </div>

        <div className="relative z-[999]">
          <button
            className="text-gray-800"
            onClick={() => setShowSettingsMenu((prev) => !prev)}
          >
            <AdjustmentsHorizontalIcon className="h-6 w-6" />
          </button>
          {showSettingsMenu && (
            <div className="absolute top-10 right-0 w-40 bg-white shadow-lg rounded-lg border border-gray-200 z-50 py-2">
              {['None', 'Vote', 'Income', 'Race'].map((option) => (
                <div key={option}>
                  <button
                    onClick={() => {
                      if (option !== "Race") {
                        handleHeatMapTypeChange(option);
                      } else {
                        setSelectedOption((prev) => (prev === "Race" ? null : "Race"));
                      }
                    }}
                    className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-100 text-gray-800"
                  >
                    <span
                      className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                        selectedOption === option ? "border-blue-600" : "border-gray-400"
                      }`}
                    >
                      {selectedOption === option && (
                        <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                      )}
                    </span>
                    <span className="text-sm">{option}</span>
                  </button>

                  {option === "Race" && selectedOption === "Race" && (
                    <div className="ml-6 mt-1 space-y-1">
                      {[
                        "WHITE_POP",
                        "BLACK_POP",
                        "Hispanic",
                        "Asian",
                        "NATIVE_POP",
                        "PACIFIC_POP",
                        "Other",
                        "TWO_PLUS_POP",
                      ].map((group) => (
                        <button
                          key={group}
                          onClick={() => handleHeatMapTypeChange(`Race: ${group}`)}
                          className="w-full px-4 py-1 text-left text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {group.replace("_POP", "").replace("TWO_PLUS", "Two+")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          className="bg-red-500 text-white py-2 px-4 rounded text-sm font-medium"
          onClick={onSignOut}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default TopNav;