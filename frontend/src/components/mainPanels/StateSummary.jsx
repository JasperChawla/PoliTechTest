import React, { useContext } from 'react';
import { StateDataContext } from '../../context/StateDataContext';
import BarGraph from '../charts/BarGraph';

function StateSummary() {
  const { stateData } = useContext(StateDataContext);

  if (
    !stateData ||
    !stateData.stateData?.demographicData ||
    !stateData.stateData?.electionData
  ) {
    return <div>Loading State Data...</div>;
  }

  const demographicYearData = stateData.stateData.demographicData.demographicsByYear["2016"];
  const demographicData = demographicYearData.demographicData;

  console.log(stateData.stateData.electionDataDistrictLevel);

  const incomePercentages = {
    "<$25k": 26,
    "$25k–$50k": 24,
    "$50k–$75k": 22,
    "$75k–$100k": 12,
    ">$100k": 16,
  };

const incomeBars = Object.entries(incomePercentages).map(([range, percent]) => {
    const colors = {
      "<$25k": "#a1d99b", // Light Green
      "$25k–$50k": "#74c476", // Medium Light Green
      "$50k–$75k": "#41ab5d", // Medium Green
      "$75k–$100k": "#238b45", // Dark Green
      ">$100k": "#005a32", // Very Dark Green
    };
  
    return {
      yValue: percent,
      label: range,
      color: colors[range] || "gray", // Default to gray if range is not found
      displayValue: `${Math.round(percent)}%`, // Remove decimals and append "%"
    };
  });
  const ALWAYS_INCLUDE = ["WHITE", "HISPANIC", "AFRICAN_AMERICAN"];
  const MIN_POPULATION = 350000;
  
  // Only include always-included groups if they meet the threshold
  const guaranteedBars = ALWAYS_INCLUDE
    .filter(group => demographicData[group] >= MIN_POPULATION)
    .map(group => ({
      yValue: demographicData[group],
      label: group.replace("_", " ").toLowerCase().replace(/\b\w/g, l => l.toUpperCase()),
      color: getColorForDemographic(group),
    }));
  
  // Include other groups that also meet the threshold
  const conditionalBars = Object.entries(demographicData)
    .filter(([key, value]) => !ALWAYS_INCLUDE.includes(key) && value >= MIN_POPULATION)
    .map(([key, value]) => ({
      yValue: value,
      label: key.replace("_", " ").toLowerCase().replace(/\b\w/g, l => l.toUpperCase()),
      color: getColorForDemographic(key),
    }));

  const demographicBars = [...guaranteedBars, ...conditionalBars];

  // Election results
  const electionData = stateData.stateData.electionData.elections["2016"].PRES;
  const { totalRepVotes, totalDemVotes } = electionData;

  const formatMillions = value => (value / 1e6).toFixed(3) + " Million";

  const electionBars = [
    { yValue: totalRepVotes, label: "Republican", color: "red", displayValue: formatMillions(totalRepVotes) },
    { yValue: totalDemVotes, label: "Democratic", color: "blue", displayValue: formatMillions(totalDemVotes) },
  ];

  const stateName = stateData.stateData.stateName;

    return (
        <div>
        <h1>{stateName}</h1>
    
        {/* Row 1: Demographic and Election Bar Graphs */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', padding: '10px' }}>
            {/* Demographic Bar Graph */}
            <BarGraph
            bars={demographicBars}
            width={400}
            height={250}
            xAxisLabel="Demographics"
            yAxisLabel="Population"
            title="Demographic Distribution"
            showLegend={false}
            showValues={true}
            />
    
            {/* Election Bar Graph */}
            <BarGraph
            bars={electionBars}
            width={400}
            height={250}
            xAxisLabel="Party"
            yAxisLabel="Votes"
            title="Presidential Election Results (2016)"
            showLegend={false}
            showValues={true}
            />
        </div>
    
        {/* Row 2: Income Bar Graph */}
        <div style={{ marginTop: '20px', padding: '10px', maxWidth: '100%', overflowX: 'auto' }}>
    <BarGraph
        bars={incomeBars}
        width={700} // Reduce from 800 if necessary
        height={260}
        xAxisLabel="Income Level"
        yAxisLabel="Percentage"
        title="Income Level Distribution"
        showLegend={false}
        showValues={true}
    />
    </div>

        </div>
    );
}

// Helper function to assign colors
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
    return colors[demographic] || "black";
}

export default StateSummary;
