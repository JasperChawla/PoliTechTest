import React from "react";

export default function DataSwapButtons({
    demographics,
    candidates,
    setDemographic,
    setCandidate,
  }) {
    const [selectedDemographic, setSelectedDemographic] = React.useState("Hispanic");
    const [selectedCandidate, setSelectedCandidate] = React.useState("Perdue");
  
    function handleDemographicClick(demographic) {
      setSelectedDemographic(demographic);
      setDemographic(demographic);
    }
  
    function handleCandidateClick(candidate) {
      setSelectedCandidate(candidate);
      setCandidate(candidate);
    }
  
    return (
      <div className="flex flex-col items-center p-1">
        {/* Demographics Section */}
        <div className="w-full">
          <h2 className="text-center text-sm font-medium text-gray-600 mb-1">
            Demographics
          </h2>
          <div className="flex justify-center flex-wrap gap-2">
            {demographics.map((demographic) => (
              <button
                key={demographic}
                className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
                  selectedDemographic === demographic
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-blue-500 border-blue-300 hover:bg-blue-100"
                }`}
                onClick={() => handleDemographicClick(demographic)}
              >
                {demographic}
              </button>
            ))}
          </div>
        </div>
  
        {/* Candidates Section */}
        <div className="w-full">
          <h2 className="text-center text-sm font-medium text-gray-600 mb-1 mt-2">
            Candidates
          </h2>
          <div className="flex justify-center flex-wrap gap-2">
            {candidates.map((candidate) => (
              <button
                key={candidate}
                className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
                  selectedCandidate === candidate
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-white text-green-500 border-green-300 hover:bg-green-100"
                }`}
                onClick={() => handleCandidateClick(candidate)}
              >
                {candidate}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
  