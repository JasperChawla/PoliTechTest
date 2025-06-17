import React from 'react';

function LeftNav({ handleSelectedMenuItem }) {
  const navSections = [
    {
      title: "Charts",
      items: [
        "Summary",
        "Vote Seat Share Curve", 
        "Ecological Inference", 
        "Box Whisker Plot", 
        "Precinct Analysis", 
        "Opportunity Districts"
      ]
    },
    {
      title: "Plans",
      items: ["Select", "Compute", "Upload"]
    },
    {
      title: "MMD Analysis",
      items: []
    }
  ];

  return (
    <div className="w-64 bg-gray-800 flex flex-col">
      {/* Profile Section */}
      <div className="p-4 flex flex-col items-center border-b border-gray-700">
        <div className="w-24 h-24 rounded-full bg-blue-500 mb-4 flex items-center justify-center overflow-hidden">
          {/* Placeholder for profile picture */}
          <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
          </svg>
        </div>
        <h2 className="text-xl font-bold">User Name</h2>
        <p className="text-gray-400 text-sm">Political Analyst</p>
      </div>
      
      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto">
        {navSections.map((section, idx) => (
          <div key={idx} className="py-2">
            <h3 className="px-4 py-2 text-gray-400 uppercase text-xs font-bold">{section.title}</h3>
            <ul>
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx} className="px-4">
                  <button 
                    className="w-full text-left py-2 px-2 rounded hover:bg-gray-700 flex items-center"
                    onClick={() => handleSelectedMenuItem(item)}
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                    {item}
                  </button>
                </li>
              ))}
              {section.title === "MMD Analysis" && (
                <li className="px-4">
                  <button 
                    className="w-full text-left py-2 px-2 rounded hover:bg-gray-700 flex items-center"
                    onClick={() => handleSelectedMenuItem("MMD Analysis")}
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path>
                    </svg>
                    Analysis Dashboard
                  </button>
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeftNav;