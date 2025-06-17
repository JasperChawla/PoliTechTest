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
          <div className="text-center p-6 bg-gray-700 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3 text-blue-400">Welcome to Politech</h2>
            <p className="text-base text-gray-300 mb-3">Please select a state from the map to view analysis data for the 2016 election.</p>
            <div className="text-sm bg-blue-900 bg-opacity-50 p-3 rounded-lg">
              <p className="text-gray-200">Click on any state on the map to begin exploring election and demographic data.</p>
            </div>
          </div>
        </div>
      );
    }

    // If state is selected but no menu item, show a message to select a menu item
    if (!selectedMenuItem) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-6 bg-gray-700 rounded-lg">
            <h2 className="text-lg font-bold mb-2 text-white">Welcome to {selectedState}</h2>
            <p className="text-gray-300">Select a menu item from the left sidebar to view analysis</p>
          </div>
        </div>
      );
    }

    // Otherwise, render the appropriate content based on menu selection
    switch (selectedMenuItem) {
      case 'Summary':
        return <StateSummary />;
      case 'Vote Seat Share Curve':
        return <VoteSeatShareCurve data={stateData}/>;
      case 'Ecological Inference':
        return <EcoInference onMapData2={onMapData} onDemoData2={onDemoData} onCandiData2={onCandiData} />;
      case 'Box Whisker Plot':
        return <BoxWhiskerPanel />;
      case 'Precinct Analysis':
        return <ScatterPlotPanel/>;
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
      default:
        return <div className="p-4"></div>;
    }
  };

  return (
    <div className="w-full h-full bg-gray-800 text-white flex flex-col">
      {/* Sub-tabs - Fixed height, only show if we have a state and menu item selected */}
      {selectedState && selectedMenuItem && (selectedMenuItem !== 'State Details' && selectedMenuItem !== 'Compute Plan') && (
        <div className="flex-shrink-0 px-4 pt-4">
          <div className="flex overflow-x-auto space-x-2 pb-2 border-b border-gray-700">
            {(subTabs[selectedMenuItem] || []).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded text-sm whitespace-nowrap
                          transition duration-200 font-medium 
                          ${
                            activeTab === tab
                              ? 'bg-blue-500 text-white font-semibold'
                              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Content Area - Takes remaining space */}
      <div className="flex-1 overflow-hidden">
        {/* Main content */}
        <div className="h-full">
          {renderContent()}
        </div>
        
        {/* Sub-tab content - overlaid or conditionally rendered */}
        {selectedState && selectedMenuItem && activeTab && (
          <div className="h-full">
            {renderSubTabContent()}
          </div>
        )}
      </div>
    </div>
  );
}

export default MainPanel;