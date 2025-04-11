import React, { useContext } from 'react';
import { StateDataContext } from '../../context/StateDataContext';
import BarGraph from '../charts/BarGraph';

function StateSummary() {
    const { stateData } = useContext(StateDataContext);

    if (!stateData || !stateData.stateData?.demographicData || !stateData.stateData?.electionData) {
        return <div>Loading State Data...</div>;
    }

    // Extract demographic data
    const demographicYearData = stateData.stateData.demographicData.demographicsByYear["2016"];
    const demographicData = demographicYearData.demographicData;

    // Prepare bars for the demographic BarGraph
    const demographicBars = Object.entries(demographicData).map(([label, value]) => ({
        yValue: value, // Calculate percentage
        label, // Use demographic group as label
        color: getColorForDemographic(label), // Assign a color
    }));

    // Extract election data
    const electionData = stateData.stateData.electionData.elections["2016"].PRES;
    const { totalRepVotes, totalDemVotes } = electionData;

    // Prepare bars for the election BarGraph
    const electionBars = [
        { yValue: totalRepVotes, label: "Republican", color: "red" },
        { yValue: totalDemVotes, label: "Democratic", color: "blue" },
    ];

    return (
      <div>
        <h1>State Summary (2016):</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {/* Demographic Bar Graph */}
            <BarGraph
                bars={demographicBars}
                width={500}
                height={300}
                xAxisLabel="Demographics"
                yAxisLabel="Population"
                title="Demographic Distribution"
                showLegend={false}
                showValues={true}
            />

            {/* Election Bar Graph */}
            <BarGraph
                bars={electionBars}
                width={500}
                height={300}
                xAxisLabel="Party"
                yAxisLabel="Votes"
                title="Presidential Election Results (2016)"
                showLegend={false}
                showValues={true}
            />
        </div>
      </div>
    );
}

// Helper function to assign colors to demographics
function getColorForDemographic(demographic) {
    const colors = {
        HISPANIC: "orange",
        HAWAII: "purple",
        OTHER: "gray",
        NATIVE_AMERICAN: "brown",
        AFRICAN_AMERICAN: "blue",
        WHITE: "green",
        ASIAN: "red",
    };
    return colors[demographic] || "black"; // Default color if not found
}

export default StateSummary;