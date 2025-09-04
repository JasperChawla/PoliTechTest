import React, { useState, useEffect, useRef } from 'react';

function LeftNav({ handleSelectedMenuItem }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedItem, setSelectedItem] = useState('Demographic Summary');
  const navRef = useRef(null);

  const navItems = [
    {
      id: "demographic-summary",
      label: "Demographic Summary",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: "demographic-analysis", 
      label: "Demographic Analysis",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: "political-fairness",
      label: "Political Fairness", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l-3-1m3 1l3-1" />
        </svg>
      )
    },
    {
      id: "opportunity-districts",
      label: "Opportunity Districts",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target) && isExpanded) {
        setIsExpanded(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isExpanded]);

  useEffect(() => {
    function handleEscKey(event) {
      if (event.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
      }
    }
    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [isExpanded]);

  const handleItemClick = (item) => {
    setSelectedItem(item.id);
    handleSelectedMenuItem(item.label);
    setIsExpanded(false);
  };

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  return (
    <>
      {/* Always reserve space for collapsed nav */}
      <div className="flex-shrink-0 w-16 relative">
        {/* Collapsed Navigation */}
        <div className="w-16 h-full bg-white border-r border-gray-200 shadow-lg">
          {/* Header */}
          <div className="h-16 flex items-center justify-center border-b border-gray-200">
            <button
              onClick={toggleExpanded}
              className="p-2 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={isExpanded ? "Collapse navigation" : "Expand navigation"}
            >
              <svg 
                className={`w-5 h-5 text-gray-600 ${isExpanded ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Profile */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex justify-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 py-4">
            <ul className="space-y-1 px-2">
              {navItems.map((item) => (
                <li key={item.id} className="relative group">
                  <button
                    onClick={() => handleItemClick(item)}
                    className={`w-full flex items-center justify-center px-3 py-3 relative ${
                      selectedItem === item.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    title={item.label}
                  >
                    <div className={`flex items-center justify-center ${
                      selectedItem === item.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {item.icon}
                    </div>

                    {selectedItem === item.id && (
                      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-blue-600"></div>
                    )}
                  </button>

                  {/* Tooltip */}
                  <div className="absolute left-16 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-xs py-1 px-2 opacity-0 pointer-events-none group-hover:opacity-100">
                    {item.label}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 border-4 border-transparent border-r-gray-900"></div>
                  </div>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Overlay backdrop when expanded */}
        {isExpanded && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsExpanded(false)}
          />
        )}

        {/* Expanded Navigation Overlay */}
        {isExpanded && (
          <div 
            ref={navRef}
            className="fixed left-0 top-0 w-64 h-full bg-white border-r border-gray-200 shadow-lg z-50 transform transition-transform duration-300 ease-in-out"
          >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
              <button
                onClick={toggleExpanded}
                className="p-2 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Collapse navigation"
              >
                <svg 
                  className="w-5 h-5 text-gray-600 rotate-180" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Profile */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-semibold text-gray-900">Analyst</h3>
                  <p className="text-xs text-gray-500">Political Research</p>
                </div>
              </div>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 py-4">
              <ul className="space-y-1 px-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleItemClick(item)}
                      className={`w-full flex items-center px-3 py-3 text-left ${
                        selectedItem === item.id
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <div className={`flex items-center justify-center ${
                        selectedItem === item.id ? 'text-blue-600' : 'text-gray-500'
                      }`}>
                        {item.icon}
                      </div>
                      <span className="ml-3 text-sm font-medium truncate">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </>
  );
}

export default LeftNav;