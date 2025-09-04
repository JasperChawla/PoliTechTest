import React, { useState, useEffect, useContext } from 'react';

import StateDetails from './mainPanels/stateDetails/StateDetails';
import FairnessAnalysis from './mainPanels/fairnessAnalysis/FairnessAnalysis';
import RacialAnalysis from './mainPanels/racialAnalysis/RacialAnalysis';
import SelectPlan from './mainPanels/selectPlan/SelectPlan';
import ComputePlan from './mainPanels/computePlan/ComputePlan';
import UploadPlan from './mainPanels/uploadPlan/UploadPlan';
import MMDAnalysis from './mainPanels/MMDAnalysis/MMDAnalysis';
import EcoInference from './mainPanels/fairnessAnalysis/subPanels/EcoInference';
import BoxWhiskerPanel from './mainPanels/racialAnalysis/subPanels/BoxWhiskerPanel';
import OpportunityDistricts from './mainPanels/racialAnalysis/subPanels/OpportunityDistricts';
import VoteSeatShareCurve from './mainPanels/fairnessAnalysis/subPanels/VoteSeatShareCurve';

import ScatterPlotPanel from './mainPanels/racialAnalysis/subPanels/ScatterPlotPanel';
import ScatterPlot from './mainPanels/utils/plots/ScatterPlot';

import API from '../utils/api';
import { BACKEND_LOGIN_PASSWORD, BACKEND_LOGIN_USERNAME } from '../utils/constants';
import { StateDataContext } from '../context/StateDataContext';
import StateSummary from './mainPanels/StateSummary';


function MainPanel({ selectedMenuItem, onMapData, onDemoData, onCandiData, selectedState }) {
  const [activeTab, setActiveTab] = useState('');
  const [jwt, setJwt] = useState(localStorage.getItem('jwt') || '');
  const { stateData, setStateData } = useContext(StateDataContext);
  const [fetchError, setFetchError] = useState(null);


  const handleSignIn = async () => {
    try {
      const response = await API.post('/signin', {
        usernameOrEmail: BACKEND_LOGIN_USERNAME,
        password: BACKEND_LOGIN_PASSWORD
      });

      const token = response.data.jwt;
      setJwt(token);
      localStorage.setItem('jwt', token);
      console.log('Signed in successfully.');
    } catch (error) {
      console.error('Sign-in failed:', error.response?.data || error.message);
    }
  };

  useEffect(() => {
  const fetchStateIfNeeded = async () => {
    if (!jwt || !selectedState) return;

    try {
      setFetchError(null); // Clear previous error
      setStateData(null);  // Reset before fetching

      const response = await API.post(`/selectedState/${selectedState}`, {
        useGeometry: false,
      });

      if (JSON.stringify(response.data) !== JSON.stringify(stateData)) {
        setStateData(response.data);
        console.log('State Data:', response.data);
      }
    } catch (error) {
      const errMsg = error.response?.status === 500
        ? ` Internal server error while loading ${selectedState}. Try again later or pick a different state.`
        : ` Failed to load data for ${selectedState}: ${error.response?.data?.message || error.message}`;
      console.error('Failed to fetch state:', error.response?.data || error.message);
      setFetchError(errMsg);
    }
  };

  fetchStateIfNeeded();
}, [jwt, selectedState, setStateData]);


  // Define sub-tabs for each main menu item
  const subTabs = {
    'State Details': ['Summary', 'Voting Data', 'Demographic Data', 'Minority Population', 'Income Level Data'],
    'Fairness Analysis': ['Summary', 'Vote Seat Share Curve', 'Ecological Inference', 'Box Whisker Plot'],
    'Racial Analysis': ['Summary', 'Precinct Analysis', 'Opportunity Districts', 'Box Whisker Plot'],
    'Select Plan': ['Plan Overview', 'Compare Plans', 'Upload New Plan'],
    'Compute Plan': ['Plan Overview', 'Compare Plans', 'Upload New Plan'],
    'Upload Plan': ['Plan Overview', 'Compare Plans', 'Upload New Plan'],
    'MMD Analysis': ['Tab1', 'Tab2', 'Tab3', 'Tab4', 'Tab5', 'Tab6'],
    'Demographic Summary': ['Demographic Summary', 'Representative Data'],
    'Demographic Analysis': ['Scatter Plot', 'Ecological Inference'],
    'Political Fairness': ['Box and Whisker', 'Vote Seat Share Curve'],
  };

  // Set active tab to the first sub-tab of the selected menu item if it changes
  useEffect(() => {
    if (selectedMenuItem && subTabs[selectedMenuItem]) {
      setActiveTab(subTabs[selectedMenuItem][0]); // Default to the first tab for the selected menu item
    }
  }, [selectedMenuItem]);

  const renderContent = () => {
    // If no state is selected, show a message to select a state
    if (!selectedState) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-6 bg-gray-100 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3 text-blue-600">Welcome to Politech</h2>
            <p className="text-base text-gray-600 mb-3">Please select a state from the map to view analysis data for the 2016 election.</p>
            <div className="text-sm bg-blue-100 p-3 rounded-lg">
              <p className="text-gray-700">Click on any state on the map to begin exploring election and demographic data.</p>
            </div>
          </div>
        </div>
      );
    }

    // If state is selected but no menu item, show a message to select a menu item
    if (!selectedMenuItem) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-6 bg-gray-200 rounded-lg">
            <h2 className="text-lg font-bold mb-2 text-gray-900">Welcome to {selectedState}</h2>
            <p className="text-gray-300">Select a menu item from the left sidebar to view analysis</p>
          </div>
        </div>
      );
    }

    // For items with sub-tabs, render sub-tab content instead
    if (['Demographic Summary', 'Demographic Analysis', 'Political Fairness'].includes(selectedMenuItem) && activeTab) {
      return renderSubTabContent();
    }

    // Otherwise, render the appropriate content based on menu selection
    switch (selectedMenuItem) {
      case 'Vote Seat Share Curve':
        return <VoteSeatShareCurve data={stateData}/>;
      case 'Ecological Inference':
        return <EcoInference onMapData2={onMapData} onDemoData2={onDemoData} onCandiData2={onCandiData} />;
      case 'Opportunity Districts':
        return <OpportunityDistricts />;
      case 'Voting Data':
        return <div className="p-4">Voting Data Content</div>;
      case 'Demographic Data':
        return <div className="p-4">Demographic Data Content</div>;
      case 'Minority Population':
        return <div className="p-4">Minority Population Content</div>;
      case 'Income Level Data':
        return <div className="p-4">Income Level Data Content</div>;
      case 'State Details':
        return <StateDetails />;
      case 'Fairness Analysis':
        return <FairnessAnalysis />;
      case 'Racial Analysis':
        return <RacialAnalysis />;
      case 'Select':
        return <SelectPlan />;
      case 'Compute':
        return <ComputePlan />;
      case 'Upload':
        return <UploadPlan />;
      case 'MMD Analysis':
        return <MMDAnalysis />;
      default:
        return <div className="p-4">Select a menu item to view content</div>;
    }
  };

  useEffect(() => {
    if (activeTab !== 'Ecological Inference') {
      onMapData('');
      onCandiData('');
      onDemoData('');
    }
  }, [activeTab]);

  const renderSubTabContent = () => {
    // Only render sub-tab content if a state and menu item are selected
    if (!selectedState || !selectedMenuItem) {
      return null;
    }

    switch (activeTab) {
      // Original sub-tabs
      case 'Summary':
        return <StateSummary />;
      case 'Vote Seat Share Curve':
        return <VoteSeatShareCurve data={stateData}/>;
      case 'Ecological Inference':
        return <EcoInference onMapData2={onMapData} onDemoData2={onDemoData} onCandiData2={onCandiData} />;
      case 'Box Whisker Plot':
        return <BoxWhiskerPanel />;
      case 'Precinct Analysis':
        return <ScatterPlotPanel selectedState={selectedState}/>;
      case 'Opportunity Districts':
        return <OpportunityDistricts />;
      case 'Voting Data':
        return <div className="p-4">Voting Data Content</div>;
      case 'Demographic Data':
        return <div className="p-4">Demographic Data Content</div>;
      case 'Minority Population':
        return <div className="p-4">Minority Population Content</div>;
      case 'Income Level Data':
        return <div className="p-4">Income Level Data Content</div>;
      case 'Plan Overview':
        return <div className="p-4"></div>;
      case 'Compare Plans':
        return <div className="p-4">Compare Plans Content</div>;
      case 'Upload New Plan':
        return <div className="p-4">Upload New Plan Content</div>;
      case 'Tab1':
        return <div className="p-4">Tab1 Content for MMD Analysis</div>;
      case 'Tab2':
        return <div className="p-4">Tab2 Content for MMD Analysis</div>;
      case 'Tab3':
        return <div className="p-4">Tab3 Content for MMD Analysis</div>;
      case 'Tab4':
        return <div className="p-4">Tab4 Content for MMD Analysis</div>;
      case 'Tab5':
        return <div className="p-4">Tab5 Content for MMD Analysis</div>;
      case 'Tab6':
        return <div className="p-4">Tab6 Content for MMD Analysis</div>;
      
      // New sub-tabs for Demographic Summary
      case 'Demographic Summary':
        return <StateSummary />;
      case 'Representative Data':
        return <div className="p-4">Representative Data Content (Component to be created)</div>;
      
      // New sub-tabs for Demographic Analysis
      case 'Scatter Plot':
        return <ScatterPlotPanel selectedState={selectedState}/>;
      
      // New sub-tabs for Political Fairness
      case 'Box and Whisker':
        return <BoxWhiskerPanel />;
      
      default:
        return <div className="p-4"></div>;
    }
  };

  // Helper function to determine if tabs should be shown
  const shouldShowTabs = () => {
    if (!selectedState || !selectedMenuItem) return false;
    
    // Show tabs for the new menu items
    if (['Demographic Summary', 'Demographic Analysis', 'Political Fairness'].includes(selectedMenuItem)) {
      return true;
    }
    
    // Show tabs for original menu items (excluding specific ones)
    return selectedMenuItem !== 'State Details' && 
           selectedMenuItem !== 'Compute Plan' && 
           selectedMenuItem !== 'Opportunity Districts';
  };

  return (
    <div className="w-full h-full bg-white text-gray-900 flex flex-col overflow-hidden">
      {/* Sub-tabs - Fixed height, show based on conditions */}
      {shouldShowTabs() && (
        <div className="flex-shrink-0 px-6 pb-2">
          <div className="flex overflow-x-auto space-x-1 border-b border-gray-200">
            {(subTabs[selectedMenuItem] || []).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap
                          transition-all duration-200 relative
                          ${
                            activeTab === tab
                              ? 'text-gray-900 border-b-2 border-blue-600 bg-blue-50/30'
                              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                          }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Content Area - Takes remaining space */}
      <div className="flex-1 min-h-0 overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
}

export default MainPanel;