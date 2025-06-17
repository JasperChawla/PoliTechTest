// StateDetails.js
import React, { useState, useRef, useEffect } from 'react';

function StateDetails() {
  const [selectedOption, setSelectedOption] = useState('State'); // 'State' or 'District'
  const [selectedDistrict, setSelectedDistrict] = useState('District 01'); // Default district
  const [activeTab, setActiveTab] = useState('Summary');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const stateTabs = ['Summary', 'Voting Data', 'Demographic Data', 'Minority Population', 'Income Level Data'];
  const districtTabs = ['Voting Data', 'Demographic Data', 'Minority Population', 'Income Level Data'];
  const districts = ['District 01', 'District 02', 'District 03', 'District 04', 'District 05', 'District 06', 'District 07'];

  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <div className="flex flex-col items-center">
      {/* State and District Selection */}
      <div className="flex items-center gap-6 mb-3 text-xl font-bold">
        {/* State Button */}
        <button
          onClick={() => {
            setSelectedOption('State');
            setIsDropdownOpen(false);
          }}
          className={`px-6 py-2 rounded ${selectedOption === 'State' ? 'bg-gray-300 text-black' : 'text-gray-500'}`}
        >
          State Overview
        </button>

        {/* District Dropdown */}
        <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setSelectedOption('District')}
          className={`px-4 py-2 rounded flex items-center gap-2 border ${
            selectedOption === 'District' ? 'bg-gray-300 text-black border-gray-500' : 'text-gray-500 border-gray-300'
          }`}
        >
          {selectedDistrict}
          <span onClick={toggleDropdown} className="cursor-pointer text-sm ml-2">
            {isDropdownOpen ? '▲' : '▼'}
          </span>
        </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-300 rounded shadow-lg">
              {districts.map((district) => (
                <div
                  key={district}
                  onClick={() => {
                    setSelectedDistrict(district);
                    setIsDropdownOpen(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {district}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs Section */}
      <div className="flex overflow-x-auto space-x-4 pb-2 border-b scrollbar-hidden w-full font-semibold max-w-3xl mb-4">
        {(selectedOption === 'State' ? stateTabs : districtTabs).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg shadow-sm whitespace-nowrap
                        transition duration-200
                        ${
                          activeTab === tab
                            ? 'bg-blue-500 text-white font-bold'
                            : 'bg-gray-100 text-black-600 hover:bg-gray-200'
                        }`}
          >
            {tab}
          </button>
        ))}
      </div>

    </div>
  );
}

export default StateDetails;
