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
    <div className="flex flex-col items-center ">
      {/* State and District Selection */}
      <div className="flex items-center gap-6 mb-6 text-xl font-semibold">
        {/* State Button */}
        <button
          onClick={() => {
            setSelectedOption('State');
            setIsDropdownOpen(false);
          }}
          className={`px-6 py-2 rounded ${selectedOption === 'State' ? 'bg-gray-300 text-black' : 'text-gray-500'}`}
        >
          Minnesota State
        </button>

        {/* District Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setSelectedOption('District')}
            className={`px-6 py-2 rounded flex items-center gap-2 ${selectedOption === 'District' ? 'bg-gray-300 text-black' : 'text-gray-500'}`}
          >
            {selectedDistrict}
            <span onClick={toggleDropdown} className="cursor-pointer">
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
      <div className="flex gap-4 border-b border-gray-300  ">
        {(selectedOption === 'State' ? stateTabs : districtTabs).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm ${activeTab === tab ? 'bg-gray-300 text-black' : 'bg-gray-100 text-gray-600'} rounded-t`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div className="p-2 border border-t-0 border-gray-300 w-full max-w-3xl mt-4 text-center">
        <h2 className="text-lg font-bold mb-4">{selectedOption} - {activeTab}</h2>
        <p>Displaying data for {activeTab} in {selectedOption === 'State' ? 'the state' : selectedDistrict}.</p>
        {/* Replace this with actual data visualization and content */}
      </div>
    </div>
  );
}

export default StateDetails;
