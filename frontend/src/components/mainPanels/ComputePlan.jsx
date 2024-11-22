import React, { useState } from 'react';

function Phase1Select({ onCompletion }) {
  return (
    <div>
      <p>Phase 1 Content: Generation of District Plan</p>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={onCompletion}
      >
        Complete Phase 1
      </button>
    </div>
  );
}

function Phase2() {
  return <div>Phase 2 Content: Optimization of District Plan</div>;
}

function ComputePlan() {
  const [activeTab, setActiveTab] = useState('phase1');
  const [isPhase1Finished, setIsPhase1Finished] = useState(false);

  const handlePhase1Completion = () => {
    setIsPhase1Finished(true);
    setActiveTab('phase2');
  };

  return (
    <div className="container mx-auto p-2">
    {/* Tabs Menu */}
    <div className="flex overflow-x-auto space-x-4 pb-2 border-b scrollbar-hidden w-full font-semibold max-w-3xl mx-auto">
      <button
        className={`px-4 py-2 rounded-lg shadow-sm whitespace-nowrap transition duration-200 ${
          activeTab === 'phase1'
            ? 'bg-blue-500 text-white font-bold'
            : 'bg-gray-100 text-black-600 hover:bg-gray-200'
        }`}
        onClick={() => setActiveTab('phase1')}
      >
        Generation of District Plan
      </button>
      <button
        className={`px-4 py-2 rounded-lg shadow-sm whitespace-nowrap transition duration-200 ${
          activeTab === 'phase2' && isPhase1Finished
            ? 'bg-blue-500 text-white font-bold'
            : 'bg-gray-100 text-black-600 hover:bg-gray-200'
        }`}
        onClick={() => (isPhase1Finished ? setActiveTab('phase2') : null)}
        disabled={!isPhase1Finished}
      >
        Optimization of District Plan
      </button>
    </div>
  
    {/* Tab Content */}
    <div className="mt-6 p-4 border rounded bg-gray-50">
      {activeTab === 'phase1' && (
        <Phase1Select onCompletion={handlePhase1Completion} />
      )}
      {activeTab === 'phase2' && isPhase1Finished && <Phase2 />}
    </div>
  </div>
  
  );
}

export default ComputePlan;
