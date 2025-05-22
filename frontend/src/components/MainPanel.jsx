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

  // useEffect(() => {
  //   handleSignIn();
  // }, []);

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
    switch (selectedMenuItem) {
      case 'State Details':
        return <StateDetails />;
      case 'Fairness Analysis':
        return <FairnessAnalysis />;
      case 'Racial Analysis':
        return <RacialAnalysis />;
      case 'Select Plan':
        return <SelectPlan />;
      case 'Compute Plan':
        return <ComputePlan />;
      case 'Upload Plan':
        return <UploadPlan />;
      case 'MMD Analysis':
        return <MMDAnalysis />;
      default:
        return <div>Select a menu item to view content</div>;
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
        return <ScatterPlotPanel/>;
      case 'Opportunity Districts':
        return <OpportunityDistricts />;
      case 'Voting Data':
        return <div>Voting Data Content</div>;
      case 'Demographic Data':
        return <div>Demographic Data Content</div>;
      case 'Minority Population':
        return <div>Minority Population Content</div>;
      case 'Income Level Data':
        return <div>Income Level Data Content</div>;
      case 'Plan Overview':
        return <div></div>;
      case 'Compare Plans':
        return <div>Compare Plans Content</div>;
      case 'Upload New Plan':
        return <div>Upload New Plan Content</div>;
      case 'Tab1':
        return <div>Tab1 Content for MMD Analysis</div>;
      case 'Tab2':
        return <div>Tab2 Content for MMD Analysis</div>;
      case 'Tab3':
        return <div>Tab3 Content for MMD Analysis</div>;
      case 'Tab4':
        return <div>Tab4 Content for MMD Analysis</div>;
      case 'Tab5':
        return <div>Tab5 Content for MMD Analysis</div>;
      case 'Tab6':
        return <div>Tab6 Content for MMD Analysis</div>;
      default:
        return <div>Select a sub-tab to view content</div>;
    }
  };

  return (
    <div className="w-3/5 bg-white p-4 relative">
      <div className="absolute inset-0 border border-gray-300 flex flex-col p-4 space-y-2">
        {/* Render scrollable sub-tabs with custom scrollbar */}
        {(selectedMenuItem !== 'State Details' && selectedMenuItem !== 'Compute Plan') && (
          <div className="flex overflow-x-auto space-x-4 pb-2 border-b scrollbar-hidden">
            {(subTabs[selectedMenuItem] || []).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg shadow-sm whitespace-nowrap
                          transition duration-200 font-semibold 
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
        )}

        {/* Render content based on selected main menu item */}
        <div className={`${(selectedMenuItem !== 'State Details' && selectedMenuItem !== 'Compute Plan') ? 'mt-4' : ''}`}>
          {renderContent()}
          <div className="mt-4">
            {/* Render sub-tab specific content */}
            {renderSubTabContent()}
          </div>
        </div>
        {/* Error message for failed state fetch */}
        {fetchError && (
        <div className="mt-4 text-red-600 font-semibold bg-red-100 border border-red-300 p-3 rounded-lg">
          {fetchError}
        </div>
      )}

      </div>
    </div>
  );
}

export default MainPanel;
