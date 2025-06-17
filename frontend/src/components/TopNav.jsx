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


function TopNav({ selectedState, onStateSelect, mapView, setMapView, setHeatMapType}) {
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
  }

  return (
    <div className="w-full bg-gray-100 p-2 flex justify-between items-center shadow relative z-50">
      <h1 className="text-2xl font-bold">
        <span className="text-blue-700">Poli</span>
        <span className="text-red-600">tech</span>
      </h1>
      <span className="text-2xl font-bold text-black ml-6 flex justify-center">
        State: {selectedState}
      </span>
      <div className="flex items-center gap-6">
        <select
          className="text-gray-700 text-sm text-center border border-gray-300 rounded p-2 w-40 h-9"
          value={selectedState}
          onChange={handleStateChange}
        >
          <option value="">Select a State</option>
          {states.map((state, index) => (
            <option key={index} value={state}>
              {state}
            </option>
          ))}
        </select>
        <div className="flex space-x-2">
          <button
            className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${activeView === "District" ? "bg-blue-500 text-white" : "bg-gray-200 text-black hover:bg-gray-300"}`}
            onClick={() => handleMapViewChange("District")}
          >
            District View
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${activeView === "Precinct" ? "bg-blue-500 text-white" : "bg-gray-200 text-black hover:bg-gray-300"}`}
            onClick={() => handleMapViewChange("Precinct")}
          >
            Precinct View
          </button>
        </div>
        <div className="relative z-[999]">
          <button
            className="text-gray-700"
            onClick={() => setShowSettingsMenu((prev) => !prev)}
          >
            <AdjustmentsHorizontalIcon className="h-6 w-6" />
          </button>
          {showSettingsMenu && (
            <div className="absolute top-10 right-0 w-40 bg-white shadow-lg rounded-lg border z-50 py-2">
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
                    className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-100"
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
                    <span className="text-sm text-gray-700">{option}</span>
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
                          onClick={() => {
                            handleHeatMapTypeChange(`Race: ${group}`);
                          }}
                          className="w-full px-4 py-1 text-left text-sm text-gray-600 hover:bg-gray-100"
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
        <div className="flex items-center gap-4">
          <button className="text-gray-700">
            <ArrowPathIcon className="h-6 w-6" />
          </button>
          <button className="text-gray-700">
            <ArrowRightStartOnRectangleIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopNav;