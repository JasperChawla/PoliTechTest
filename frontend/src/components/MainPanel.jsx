import React from 'react';
import StateDetails from './mainPanels/StateDetails';
import FairnessAnalysis from './mainPanels/FairnessAnalysis';
import RacialAnalysis from './mainPanels/RacialAnalysis';
import SelectPlan from './mainPanels/SelectPlan';
import ComputePlan from './mainPanels/ComputePlan';
import UploadPlan from './mainPanels/UploadPlan';
import MMDAnalysis from './mainPanels/MMDAnalysis';

function MainPanel({ selectedMenuItem }) {
  const renderContent = () => {
    switch (selectedMenuItem) {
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
        return <div>Select a menu item to view content</div>;
    }
  };

  return (
    <div className="w-3/5 bg-white p-4 relative">
      <div className="absolute inset-0 border border-gray-300 flex flex-col p-4 space-y-2">
        <h2 className="text-lg font-bold">Selected Menu Item:</h2>
        {renderContent()}
      </div>
    </div>
  );
}

export default MainPanel;
