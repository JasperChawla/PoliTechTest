import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js modules
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const VoteSeatShareCurve = (props) => {
  const districtData = [
    { district: 1, demVotes: 60, repVotes: 40 },
    { district: 2, demVotes: 55, repVotes: 45 },
    { district: 3, demVotes: 70, repVotes: 30 },
    { district: 4, demVotes: 30, repVotes: 70 },
    { district: 5, demVotes: 35, repVotes: 65 },
    { district: 6, demVotes: 65, repVotes: 35 },
    { district: 7, demVotes: 50, repVotes: 50 },
    { district: 8, demVotes: 55, repVotes: 45 },
    { district: 9, demVotes: 40, repVotes: 60 },
    { district: 10, demVotes: 45, repVotes: 55 },
    { district: 11, demVotes: 70, repVotes: 30 },
    { district: 12, demVotes: 30, repVotes: 70 },
    { district: 13, demVotes: 35, repVotes: 65 },
    { district: 14, demVotes: 60, repVotes: 40 },
    { district: 15, demVotes: 55, repVotes: 45 },
    { district: 16, demVotes: 40, repVotes: 60 },
    { district: 17, demVotes: 65, repVotes: 35 },
    { district: 18, demVotes: 50, repVotes: 50 },
    { district: 19, demVotes: 55, repVotes: 45 },
    { district: 20, demVotes: 45, repVotes: 55 },
  ];
  console.log(props.data)
  const SWING_CONST = 0.01; // Incremental swing factor
  const NUM_SIMULATIONS = 1000; // Number of simulations
  const totalDistricts = districtData.length;

  const generateSeatsVotesCurve = () => {
    const curveDataRep = [];
    const curveDataDem = [];

    for (let swing = -0.5; swing <= 0.5; swing += SWING_CONST) {
      let repSeats = 0;
      let demSeats = 0;

      for (let sim = 0; sim < NUM_SIMULATIONS; sim++) {
        districtData.forEach((district) => {
          const totalVotes = district.demVotes + district.repVotes;

          const adjustedRepShare =
            (district.repVotes / totalVotes) + swing + (Math.random() * 0.05 - 0.025);
          const adjustedDemShare =
            (district.demVotes / totalVotes) - swing + (Math.random() * 0.05 - 0.025);

          if (adjustedRepShare > adjustedDemShare) {
            repSeats += 1;
          } else {
            demSeats += 1;
          }
        });
      }

      curveDataRep.push({
        x: Math.min(Math.max(0, 0.5 + swing), 1),
        y: repSeats / (NUM_SIMULATIONS * totalDistricts),
      });

      curveDataDem.push({
        x: Math.min(Math.max(0, 0.5 - swing), 1),
        y: demSeats / (NUM_SIMULATIONS * totalDistricts),
      });
    }

    return { curveDataRep, curveDataDem };
  };

  const calculateMetrics = (curveDataRep, curveDataDem) => {
    let partisanBias = 0;
    let symmetry = 0;
    let responsiveness = 0;

    let numPointsInRange = 0;
    let prevSlope = 0;

    // Helper function to find the closest x-value to 0.5
    const findClosestPoint = (data, targetX) => {
        return data.reduce((prev, curr) =>
        Math.abs(curr.x - targetX) < Math.abs(prev.x - targetX) ? curr : prev
        );
    };
    
    // Get the closest points to x = 0.5
    const closestRepPoint = findClosestPoint(curveDataRep, 0.5);
    const closestDemPoint = findClosestPoint(curveDataDem, 0.5);
    
    const repSeatsAt50 = closestRepPoint?.y || 0; // Fraction
    const demSeatsAt50 = closestDemPoint?.y || 0; // Fraction
    
    // Partisan Bias calculation
    partisanBias = (repSeatsAt50 - 0.5) * 100;

    // Calculate Symmetry and Responsiveness
    curveDataRep.forEach((point, i) => {
      if (point.x >= 0.45 && point.x <= 0.55) {
        symmetry += (point.y - curveDataDem[i]?.y || 0);
        const slope = (point.y - prevSlope) / SWING_CONST;
        responsiveness += slope;
        prevSlope = point.y;
        numPointsInRange++;
      }
    });

    symmetry = (symmetry / numPointsInRange) * 100; // Percentage
    responsiveness = responsiveness / numPointsInRange;

    return {
      partisanBias: partisanBias.toFixed(2),
      symmetry: symmetry.toFixed(2),
      responsiveness: responsiveness.toFixed(2),
    };
  };

  const { curveDataRep, curveDataDem } = generateSeatsVotesCurve();
  const metrics = calculateMetrics(curveDataRep, curveDataDem);

  const data = {
    datasets: [
      {
        label: "Republican Seats-Votes Curve",
        data: curveDataRep,
        borderColor: "red",
        borderWidth: 2,
        fill: false,
        showLine: true, // Smooth line plot
        tension: 0.4, // Smooth curve effect
        pointRadius: 0,
      },
      {
        label: "Democratic Seats-Votes Curve",
        data: curveDataDem,
        borderColor: "blue",
        borderWidth: 2,
        fill: false,
        showLine: true, // Smooth line plot
        tension: 0.4, // Smooth curve effect
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allow flexible height
    scales: {
      x: {
        type: "linear",
        title: {
          display: true,
          text: "Percentage of Votes",
          color: "black",
          font: {
            size: 16, // Increase font size for x-axis title
          },
        },
        ticks: {
          color: "black",
          font: {
            size: 14, // Increase font size for x-axis tick labels
          },
        },
        min: 0,
        max: 1,
      },
      y: {
        type: "linear",
        title: {
          display: true,
          text: "Percentage of Seats",
          color: "black",
          font: {
            size: 16, // Increase font size for y-axis title
          },
        },
        ticks: {
          color: "black",
          font: {
            size: 14, // Increase font size for y-axis tick labels
          },
        },
        min: 0,
        max: 1,
      },
    },
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          color: "black",
          font: {
            size: 14, // Increase font size for legend text
          },
        },
      },
    },
  };

  const containerStyle = {
    width: "95%",
    margin: "0 auto",
    height: "500px", // Adjusted height to minimize extra space
    position: "relative",
  };

  const annotationStyle = {
    position: "absolute",
    top: "60px", // Positioned within the graph grid
    left: "65px",
    backgroundColor: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    fontSize: "14px",
    color: "black",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
    zIndex: 10,
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ textAlign: "center", color: "black" }}>Vote Seat Share Curve</h3>
      <div style={annotationStyle}>
        <strong>Partisan Bias:</strong> {metrics.partisanBias}%<br />
        <strong>Symmetry:</strong> {metrics.symmetry}%<br />
        <strong>Responsiveness:</strong> {metrics.responsiveness}
      </div>
      <Line data={data} options={options} />
    </div>
  );
};

export default VoteSeatShareCurve;



// import React, { useState, useEffect } from 'react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
// import Papa from 'papaparse';

// const SeatsVotesCurve = ({ selectedState }) => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [statesList, setStatesList] = useState([]);
//   const [districtData, setDistrictData] = useState([]);
//   const [demCurve, setDemCurve] = useState([]);
//   const [repCurve, setRepCurve] = useState([]);
//   const [metrics, setMetrics] = useState({
//     partisanBias: 0,
//     symmetry: 0,
//     responsiveness: 0
//   });
//   const [currentState, setCurrentState] = useState('');
//   // Add a seed to keep random variations consistent between renders
//   const [randomSeed] = useState(Math.floor(Math.random() * 1000));

//   // Handle state selection internally if not provided from parent
//   const effectiveState = selectedState || currentState;

//   useEffect(() => {
//     fetchData();
//   }, []);

//   useEffect(() => {
//     if (effectiveState && districtData.length > 0) {
//       generateCurve();
//     }
//   }, [effectiveState, districtData]);

//   const fetchData = () => {
//     setIsLoading(true);
//     setError(null);
    
//     console.log("Attempting to fetch CSV data from /data/2016.csv");
    
//     // Use standard browser fetch for CSV file
//     fetch('/data/2016.csv')
//       .then(response => {
//         if (!response.ok) {
//           throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`);
//         }
//         return response.text();
//       })
//       .then(csvText => {
//         console.log("CSV data fetched successfully");
        
//         // Parse CSV with PapaParse
//         const result = Papa.parse(csvText, {
//           header: true,
//           skipEmptyLines: true,
//           transformHeader: h => h.trim() // Trim whitespace from headers
//         });
        
//         if (result.errors && result.errors.length > 0) {
//           console.error("CSV parsing errors:", result.errors);
//           throw new Error(`CSV parsing error: ${result.errors[0].message}`);
//         }
        
//         // Log the column headers to debug
//         console.log("CSV Headers:", result.meta.fields);
        
//         // Process the parsed data
//         const processedData = [];
//         const stateSet = new Set();
        
//         result.data.forEach(row => {
//           // Only process rows with the required data
//           if (row['STATE'] && row['D'] && row['PARTY'] && row['GENERAL VOTES']) {
//             const state = row['STATE'].trim();
//             const district = row['D'].trim();
            
//             // Clean and convert the vote count
//             const votesStr = row['GENERAL VOTES'].replace(/,/g, '').trim();
//             const votes = parseInt(votesStr, 10);
            
//             const party = row['PARTY'].trim();
            
//             if (!isNaN(votes) && votes > 0) {
//               processedData.push({
//                 state,
//                 district,
//                 votes,
//                 party
//               });
              
//               stateSet.add(state);
//             }
//           }
//         });
        
//         // Convert to proper district data format
//         const formattedData = [];
//         const stateDistrictMap = new Map();
        
//         processedData.forEach(item => {
//           const key = `${item.state}-${item.district}`;
          
//           if (!stateDistrictMap.has(key)) {
//             stateDistrictMap.set(key, {
//               state: item.state,
//               district: item.district,
//               dem_votes: 0,
//               rep_votes: 0,
//               other_votes: 0,
//               total_votes: 0
//             });
//           }
          
//           const districtData = stateDistrictMap.get(key);
          
//           if (item.party === 'D') {
//             districtData.dem_votes += item.votes;
//           } else if (item.party === 'R') {
//             districtData.rep_votes += item.votes;
//           } else {
//             districtData.other_votes += item.votes;
//           }
          
//           districtData.total_votes += item.votes;
//         });
        
//         // Convert map to array
//         stateDistrictMap.forEach(value => {
//           formattedData.push(value);
//         });
        
//         // Only include districts with both D and R votes
//         const validDistricts = formattedData.filter(d => d.dem_votes > 0 && d.rep_votes > 0);
        
//         // Get all unique states with valid districts
//         const uniqueStates = [...new Set(validDistricts.map(d => d.state))].sort();
        
//         console.log(`Processed ${validDistricts.length} valid districts across ${uniqueStates.length} states`);
        
//         setDistrictData(validDistricts);
//         setStatesList(uniqueStates);
//         setIsLoading(false);
        
//         // Set a default state if one isn't selected and we have states
//         if (uniqueStates.length > 0 && !effectiveState) {
//           setCurrentState(uniqueStates[0]);
//         }
//       })
//       .catch(err => {
//         console.error("Error processing CSV:", err);
//         setError(`${err.message}`);
//         setIsLoading(false);
//       });
//   };

//   const generateCurve = () => {
//     try {
//       // Filter data for selected state
//       const stateDistricts = districtData.filter(d => d.state === effectiveState);
      
//       if (stateDistricts.length === 0) {
//         setError(`No valid districts found for ${effectiveState}`);
//         return;
//       }
      
//       console.log(`Generating curve for ${effectiveState} with ${stateDistricts.length} districts`);
      
//       // Format district data: [Republican votes, Democratic votes]
//       const formattedDistrictData = stateDistricts.map(d => [d.rep_votes, d.dem_votes]);
      
//       // Constants for simulation
//       const SWING_CONST = 0.01;
//       const VARIATIONS = 100;
      
//       // Calculate initial vote shares
//       let votingByDistrict = [];
//       let totalVotes = 0;
//       let totalDemVotes = 0;
//       let totalRepVotes = 0;
      
//       // Process each district
//       formattedDistrictData.forEach(district => {
//         const rep = district[0];
//         const dem = district[1];
//         const total = rep + dem;
        
//         totalVotes += total;
//         totalDemVotes += dem;
//         totalRepVotes += rep;
        
//         const percentRep = rep / total;
//         votingByDistrict.push({
//           percentRep: percentRep,
//           percentDem: 1.0 - percentRep
//         });
//       });
      
//       const repVoteShare = totalRepVotes / totalVotes;
//       const demVoteShare = totalDemVotes / totalVotes;
      
//       // Account for floating point differences
//       const diff = (((100 * repVoteShare) % 1) - ((100 * demVoteShare) % 1)) / 100;
      
//       // Arrays to store curve data
//       let seatsVotesRep = [];
//       let seatsVotesDem = [];
      
//       // Generate curve starting from Republican vote share
//       let i = repVoteShare;
//       let counter = 0;
      
//       // Set a specific random seed for consistent results
//       Math.seedrandom && Math.seedrandom(randomSeed);
      
//       while (i <= 1) {
//         let totalRepSeats = 0;
//         let totalDemSeats = 0;
        
//         // Simulate multiple elections with random variations
//         for (let j = 0; j < VARIATIONS; j++) {
//           const districtsCount = votingByDistrict.length;
//           const districtOverflowedRep = Array(districtsCount).fill(false);
//           const districtOverflowedDem = Array(districtsCount).fill(false);
//           let excessRep = 0;
//           let excessDem = 0;
//           const updatedValsRep = Array(districtsCount).fill(0);
//           const updatedValsDem = Array(districtsCount).fill(0);

//           // First pass: Apply swing and check for overflows
//           votingByDistrict.forEach((district, k) => {
//             // Apply swing with random variation (-5% to 5%)
//             const randomVariation = SWING_CONST * (Math.floor(Math.random() * 11) - 5);
//             updatedValsRep[k] = district.percentRep + counter * SWING_CONST + randomVariation;
//             updatedValsDem[k] = 1 - updatedValsRep[k] + diff;

//             if (updatedValsRep[k] > 1) {
//               excessRep += 1;
//               districtOverflowedRep[k] = true;
//             }

//             if (updatedValsDem[k] < 0) {
//               excessDem += 1;
//               districtOverflowedDem[k] = true;
//             }
//           });

//           // Second pass: Distribute excess votes and count seats
//           votingByDistrict.forEach((district, k) => {
//             // Overflow mechanic: distribute excess votes to the other districts
//             if (!districtOverflowedRep[k] && excessRep > 0 && districtsCount > excessRep) {
//               updatedValsRep[k] += SWING_CONST * (excessRep / (districtsCount - excessRep));
//             }

//             if (!districtOverflowedDem[k] && excessDem > 0 && districtsCount > excessDem) {
//               updatedValsDem[k] -= SWING_CONST * (excessDem / (districtsCount - excessDem));
//             }

//             // Count seats won
//             if (updatedValsRep[k] > 0.5) {
//               totalRepSeats += 1;
//             }
//             if (updatedValsDem[k] > 0.5) {
//               totalDemSeats += 1;
//             }
//           });
//         }

//         i += SWING_CONST;
//         counter += 1;

//         if (i <= 1) {
//           seatsVotesRep.push({
//             seats: totalRepSeats / (votingByDistrict.length * VARIATIONS),
//             votes: i
//           });
//           seatsVotesDem.unshift({
//             seats: totalDemSeats / (votingByDistrict.length * VARIATIONS),
//             votes: 1 - i + diff
//           });
//         }
//       }

//       // Generate curve starting from Democratic vote share
//       i = demVoteShare;
//       counter = 0;

//       while (i <= 1) {
//         let totalDemSeats = 0;
//         let totalRepSeats = 0;
        
//         // Simulate multiple elections with random variations
//         for (let j = 0; j < VARIATIONS; j++) {
//           const districtsCount = votingByDistrict.length;
//           const districtOverflowedRep = Array(districtsCount).fill(false);
//           const districtOverflowedDem = Array(districtsCount).fill(false);
//           let excessRep = 0;
//           let excessDem = 0;
//           const updatedValsRep = Array(districtsCount).fill(0);
//           const updatedValsDem = Array(districtsCount).fill(0);

//           // First pass: Apply swing and check for overflows
//           votingByDistrict.forEach((district, k) => {
//             // Apply swing with random variation (-5% to 5%)
//             const randomVariation = SWING_CONST * (Math.floor(Math.random() * 11) - 5);
//             updatedValsDem[k] = district.percentDem + counter * SWING_CONST + randomVariation + diff;
//             updatedValsRep[k] = 1 - (updatedValsDem[k] - diff);

//             if (updatedValsRep[k] > 1) {
//               excessRep += 1;
//               districtOverflowedRep[k] = true;
//             }

//             if (updatedValsDem[k] < 0) {
//               excessDem += 1;
//               districtOverflowedDem[k] = true;
//             }
//           });

//           // Second pass: Distribute excess votes and count seats
//           votingByDistrict.forEach((district, k) => {
//             // Overflow mechanic: distribute excess votes to the other districts
//             if (!districtOverflowedRep[k] && excessRep > 0 && districtsCount > excessRep) {
//               updatedValsRep[k] -= SWING_CONST * (excessRep / (districtsCount - excessRep));
//             }

//             if (!districtOverflowedDem[k] && excessDem > 0 && districtsCount > excessDem) {
//               updatedValsDem[k] += SWING_CONST * (excessDem / (districtsCount - excessDem));
//             }

//             // Count seats won
//             if (updatedValsRep[k] > 0.5) {
//               totalRepSeats += 1;
//             }
//             if (updatedValsDem[k] > 0.5) {
//               totalDemSeats += 1;
//             }
//           });
//         }

//         i += SWING_CONST;
//         counter += 1;

//         if (i <= 1) {
//           seatsVotesDem.push({
//             seats: totalDemSeats / (votingByDistrict.length * VARIATIONS),
//             votes: i + diff
//           });
//           seatsVotesRep.unshift({
//             seats: totalRepSeats / (votingByDistrict.length * VARIATIONS),
//             votes: 1 - i
//           });
//         }
//       }

//       // Add endpoints
//       seatsVotesRep.unshift({ seats: 0, votes: 0 });
//       seatsVotesDem.unshift({ seats: 0, votes: 0 });
//       seatsVotesRep.push({ seats: 1, votes: 1 });
//       seatsVotesDem.push({ seats: 1, votes: 1 });

//       // Format the data for recharts
//       const demFormatted = seatsVotesDem.map(p => ({
//         voteShare: Math.round(p.votes * 100),
//         seatShare: Math.round(p.seats * 100)
//       }));
      
//       const repFormatted = seatsVotesRep.map(p => ({
//         voteShare: Math.round(p.votes * 100),
//         seatShare: Math.round(p.seats * 100)
//       }));

//       setDemCurve(demFormatted);
//       setRepCurve(repFormatted);

//       // Calculate metrics
//       const partisanBias = calculatePartisanBias(seatsVotesRep);
//       const symmetry = calculatePartisanSymmetry(seatsVotesDem, seatsVotesRep);
//       const responsiveness = calculateResponsiveness(seatsVotesRep);
      
//       setMetrics({
//         partisanBias: (partisanBias * 100).toFixed(2),
//         symmetry: (symmetry * 100).toFixed(2),
//         responsiveness: responsiveness.toFixed(2)
//       });
      
//     } catch (err) {
//       console.error("Error generating curve:", err);
//       setError(`Error generating curve: ${err.message}`);
//     }
//   };

//   // Calculate partisan bias (seat share at 50% vote - 50%)
//   const calculatePartisanBias = (curve) => {
//     // Find the point closest to 50% vote share
//     const point50 = curve.reduce((prev, curr) => {
//       return Math.abs(curr.votes - 0.5) < Math.abs(prev.votes - 0.5) ? curr : prev;
//     }, curve[0]);
    
//     return point50.seats - 0.5;
//   };

//   // Calculate partisan symmetry (average difference between curves from 45-55%)
//   const calculatePartisanSymmetry = (demCurve, repCurve) => {
//     // Filter points between 45% and 55% vote share
//     const relevantDemPoints = demCurve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
//     const relevantRepPoints = repCurve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
    
//     // Calculate average difference
//     let totalDiff = 0;
//     let count = 0;
    
//     relevantDemPoints.forEach(demPoint => {
//       // Find the corresponding rep point (same vote share)
//       const repPoint = relevantRepPoints.reduce((prev, curr) => {
//         return Math.abs(curr.votes - demPoint.votes) < Math.abs(prev.votes - demPoint.votes) ? curr : prev;
//       }, relevantRepPoints[0]);
      
//       // Only compare if we have points with similar vote shares
//       if (Math.abs(repPoint.votes - demPoint.votes) < 0.02) {
//         totalDiff += Math.abs(demPoint.seats - repPoint.seats);
//         count++;
//       }
//     });
    
//     return count > 0 ? totalDiff / count : 0;
//   };

//   // Calculate responsiveness (average slope of curve from 45-55%)
//   const calculateResponsiveness = (curve) => {
//     // Filter points between 45% and 55% vote share
//     const relevantPoints = curve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
    
//     // Need at least 2 points to calculate slope
//     if (relevantPoints.length < 2) return 1;
    
//     // Calculate slopes between adjacent points and average
//     let totalSlope = 0;
    
//     for (let i = 1; i < relevantPoints.length; i++) {
//       const voteChange = relevantPoints[i].votes - relevantPoints[i-1].votes;
//       const seatChange = relevantPoints[i].seats - relevantPoints[i-1].seats;
      
//       if (voteChange > 0) {
//         totalSlope += seatChange / voteChange;
//       }
//     }
    
//     return totalSlope / (relevantPoints.length - 1);
//   };

//   const handleStateChange = (e) => {
//     setCurrentState(e.target.value);
//   };

//   // Create proportional line data (y=x line)
//   const proportionalLine = Array.from({ length: 101 }, (_, i) => ({
//     voteShare: i,
//     proportional: i
//   }));

//   return (
//     <div className="p-4 bg-white rounded-lg shadow-md overflow-auto h-full">
//       <h2 className="text-2xl font-bold mb-4">Seats-Votes Curve Analysis</h2>
      
//       {error && (
//         <div className="p-4 bg-red-100 text-red-700 rounded mb-4">
//           {error}
//         </div>
//       )}
      
//       {/* Only show state selector if no state is provided by parent */}
//       {!selectedState && (
//         <div className="mb-4">
//           <label htmlFor="stateSelect" className="block mb-2 font-semibold">Select a State:</label>
//           <select
//             id="stateSelect"
//             className="w-full p-2 border rounded"
//             value={currentState}
//             onChange={handleStateChange}
//             disabled={isLoading || statesList.length === 0}
//           >
//             <option value="">Select a state</option>
//             {statesList.map(state => (
//               <option key={state} value={state}>{state}</option>
//             ))}
//           </select>
//         </div>
//       )}
      
//       {isLoading ? (
//         <div className="flex justify-center items-center h-40 bg-gray-50 rounded">
//           <p className="text-gray-600">Loading data...</p>
//         </div>
//       ) : (
//         effectiveState && demCurve.length > 0 && repCurve.length > 0 ? (
//           <>
//             <div className="bg-gray-50 p-4 rounded mb-4">
//               <p>
//                 Currently showing seats-votes curve for {effectiveState}.
//                 Data successfully loaded for {statesList.length} states and {districtData.length} districts.
//               </p>
//             </div>
            
//             <div className="w-full h-96 mt-4">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart margin={{ top: 5, right: 30, left: 20, bottom: 30 }}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis 
//                     dataKey="voteShare" 
//                     type="number" 
//                     domain={[0, 100]} 
//                     ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} 
//                     label={{ value: 'Vote Share (%)', position: 'bottom', offset: -8 }}
//                   />
//                   <YAxis 
//                     type="number" 
//                     domain={[0, 100]} 
//                     ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} 
//                     label={{ value: 'Seat Share (%)', angle: -90, position: 'left', offset: -5 }}
//                   />
//                   <Tooltip 
//                     formatter={(value) => `${value}%`} 
//                     labelFormatter={(value) => `Vote Share: ${value}%`} 
//                   />
//                   <Legend />
                  
//                   {/* Proportional Line (y=x) */}
//                   <Line 
//                     data={proportionalLine} 
//                     type="monotone" 
//                     dataKey="proportional" 
//                     name="Proportional (y=x)" 
//                     stroke="#999999" 
//                     strokeDasharray="5 5" 
//                     dot={false} 
//                   />
                  
//                   {/* 50% reference lines */}
//                   <ReferenceLine x={50} stroke="#666666" strokeDasharray="3 3" />
//                   <ReferenceLine y={50} stroke="#666666" strokeDasharray="3 3" />
                  
//                   {/* Party Curves */}
//                   <Line 
//                     data={demCurve} 
//                     type="monotone" 
//                     dataKey="seatShare" 
//                     name="Democratic Party" 
//                     stroke="#2E86C1" 
//                     dot={false} 
//                     activeDot={{ r: 8 }} 
//                   />
//                   <Line 
//                     data={repCurve} 
//                     type="monotone" 
//                     dataKey="seatShare" 
//                     name="Republican Party" 
//                     stroke="#C0392B" 
//                     dot={false} 
//                     activeDot={{ r: 8 }} 
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
            
//             <div className="mt-6 grid grid-cols-3 gap-4">
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Partisan Bias</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.partisanBias}%</p>
//                 <p className="text-sm text-gray-600">
//                 </p>
//               </div>
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Partisan Symmetry</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.symmetry}%</p>
//                 <p className="text-sm text-gray-600">
//                 </p>
//               </div>
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Responsiveness</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.responsiveness}</p>
//                 <p className="text-sm text-gray-600">
//                 </p>
//               </div>
//             </div>
            
//             <div className="mt-6 bg-gray-50 p-4 rounded">
//               <h3 className="text-lg font-semibold mb-2">About Seats-Votes Curves</h3>
//               <p className="mb-2">
//                 A seats-votes curve shows the relationship between the percentage of votes a party receives and the percentage of seats they win.
//                 It helps analyze how fair electoral systems are and how vote shifts translate into seat changes.
//               </p>
//               <p>
//                 Based on methodology from <a href="https://jeffreyshen19.github.io/Seats-Votes-Curves/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Jeffrey Shen's Seats-Votes Curves</a>.
//               </p>
//             </div>
//           </>
//         ) : (
//           <div className="bg-blue-50 p-4 rounded">
//             <p className="text-center text-blue-700">
//               Select a state to generate the seats-votes curve.
//             </p>
//           </div>
//         )
//       )}
      
//       <div className="mt-6 p-3 bg-gray-100 rounded text-xs">
//         <p><strong>Debug Info:</strong> Processed {districtData.length} districts across {statesList.length} states.</p>
//         {statesList.length > 0 && (
//           <p>Available states: {statesList.slice(0, 5).join(', ')}
//             {statesList.length > 5 ? ` and ${statesList.length - 5} more...` : ''}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SeatsVotesCurve;

// import React, { useState, useEffect, useMemo } from 'react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
// import Papa from 'papaparse';

// const SeatsVotesCurve = ({ selectedState }) => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [statesList, setStatesList] = useState([]);
//   const [districtData, setDistrictData] = useState([]);
//   const [demCurve, setDemCurve] = useState([]);
//   const [repCurve, setRepCurve] = useState([]);
//   const [metrics, setMetrics] = useState({
//     partisanBias: 0,
//     symmetry: 0,
//     responsiveness: 0
//   });
//   const [currentState, setCurrentState] = useState('');
  
//   // Cache for storing calculated results by state
//   const [resultsCache] = useState(new Map());

//   // Handle state selection internally if not provided from parent
//   const effectiveState = selectedState || currentState;

//   useEffect(() => {
//     fetchData();
//   }, []);

//   useEffect(() => {
//     if (effectiveState && districtData.length > 0) {
//       // Check if we have cached results for this state
//       if (resultsCache.has(effectiveState)) {
//         const cached = resultsCache.get(effectiveState);
//         setDemCurve(cached.demCurve);
//         setRepCurve(cached.repCurve);
//         setMetrics(cached.metrics);
//       } else {
//         generateCurve();
//       }
//     }
//   }, [effectiveState, districtData]);

//   const fetchData = () => {
//     setIsLoading(true);
//     setError(null);
    
//     console.log("Attempting to fetch CSV data from /data/2016.csv");
    
//     // Use standard browser fetch for CSV file
//     fetch('/data/2016.csv')
//       .then(response => {
//         if (!response.ok) {
//           throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`);
//         }
//         return response.text();
//       })
//       .then(csvText => {
//         console.log("CSV data fetched successfully");
        
//         // Parse CSV with PapaParse
//         const result = Papa.parse(csvText, {
//           header: true,
//           skipEmptyLines: true,
//           transformHeader: h => h.trim() // Trim whitespace from headers
//         });
        
//         if (result.errors && result.errors.length > 0) {
//           console.error("CSV parsing errors:", result.errors);
//           throw new Error(`CSV parsing error: ${result.errors[0].message}`);
//         }
        
//         // Process the parsed data
//         const processedData = [];
//         const stateSet = new Set();
        
//         result.data.forEach(row => {
//           // Only process rows with the required data
//           if (row['STATE'] && row['D'] && row['PARTY'] && row['GENERAL VOTES']) {
//             const state = row['STATE'].trim();
//             const district = row['D'].trim();
            
//             // Clean and convert the vote count
//             const votesStr = row['GENERAL VOTES'].replace(/,/g, '').trim();
//             const votes = parseInt(votesStr, 10);
            
//             const party = row['PARTY'].trim();
            
//             if (!isNaN(votes) && votes > 0) {
//               processedData.push({
//                 state,
//                 district,
//                 votes,
//                 party
//               });
              
//               stateSet.add(state);
//             }
//           }
//         });
        
//         // Convert to proper district data format
//         const formattedData = [];
//         const stateDistrictMap = new Map();
        
//         processedData.forEach(item => {
//           const key = `${item.state}-${item.district}`;
          
//           if (!stateDistrictMap.has(key)) {
//             stateDistrictMap.set(key, {
//               state: item.state,
//               district: item.district,
//               dem_votes: 0,
//               rep_votes: 0,
//               other_votes: 0,
//               total_votes: 0
//             });
//           }
          
//           const districtData = stateDistrictMap.get(key);
          
//           if (item.party === 'D') {
//             districtData.dem_votes += item.votes;
//           } else if (item.party === 'R') {
//             districtData.rep_votes += item.votes;
//           } else {
//             districtData.other_votes += item.votes;
//           }
          
//           districtData.total_votes += item.votes;
//         });
        
//         // Convert map to array
//         stateDistrictMap.forEach(value => {
//           formattedData.push(value);
//         });
        
//         // Only include districts with both D and R votes
//         const validDistricts = formattedData.filter(d => d.dem_votes > 0 && d.rep_votes > 0);
        
//         // Get all unique states with valid districts
//         const uniqueStates = [...new Set(validDistricts.map(d => d.state))].sort();
        
//         console.log(`Processed ${validDistricts.length} valid districts across ${uniqueStates.length} states`);
        
//         setDistrictData(validDistricts);
//         setStatesList(uniqueStates);
//         setIsLoading(false);
        
//         // Set a default state if one isn't selected and we have states
//         if (uniqueStates.length > 0 && !effectiveState) {
//           setCurrentState(uniqueStates[0]);
//         }
//       })
//       .catch(err => {
//         console.error("Error processing CSV:", err);
//         setError(`${err.message}`);
//         setIsLoading(false);
//       });
//   };

//   const generateCurve = () => {
//     try {
//       // Filter data for selected state
//       const stateDistricts = districtData.filter(d => d.state === effectiveState);
      
//       if (stateDistricts.length === 0) {
//         setError(`No valid districts found for ${effectiveState}`);
//         return;
//       }
      
//       console.log(`Generating curve for ${effectiveState} with ${stateDistricts.length} districts`);
      
//       // Format district data: [Republican votes, Democratic votes]
//       const formattedDistrictData = stateDistricts.map(d => [d.rep_votes, d.dem_votes]);
      
//       // Constants for simulation
//       const SWING_CONST = 0.01; // Percentage to increase each district by
      
//       // Calculate initial vote shares
//       let votingByDistrict = [];
//       let totalVotes = 0;
//       let totalDemVotes = 0;
//       let totalRepVotes = 0;
      
//       // Process each district
//       formattedDistrictData.forEach(district => {
//         const rep = district[0];
//         const dem = district[1];
//         const total = rep + dem;
        
//         totalVotes += total;
//         totalDemVotes += dem;
//         totalRepVotes += rep;
        
//         const percentRep = rep / total;
//         votingByDistrict.push({
//           percentRep: percentRep,
//           percentDem: 1.0 - percentRep
//         });
//       });
      
//       const repVoteShare = totalRepVotes / totalVotes;
//       const demVoteShare = totalDemVotes / totalVotes;
      
//       // Account for floating point differences
//       const diff = (((100 * repVoteShare) % 1) - ((100 * demVoteShare) % 1)) / 100;
      
//       // Arrays to store curve data
//       let seatsVotesRep = [];
//       let seatsVotesDem = [];
      
//       // Generate data points for all possible vote shares from 0% to 100%
//       for (let voteShare = 0; voteShare <= 1; voteShare += SWING_CONST) {
//         let repSeats = 0;
//         let demSeats = 0;
        
//         // For each district, calculate which party wins with this vote share
//         for (let district = 0; district < votingByDistrict.length; district++) {
//           // Apply uniform swing (no randomness)
//           const baseRepVoteShare = votingByDistrict[district].percentRep;
          
//           // Calculate the new vote share with swing applied
//           const newRepVoteShare = baseRepVoteShare + (voteShare - repVoteShare);
          
//           // If new vote share > 50%, Republicans win this seat
//           if (newRepVoteShare > 0.5) {
//             repSeats++;
//           } 
//           // If new vote share < 50%, Democrats win this seat
//           else if (newRepVoteShare < 0.5) {
//             demSeats++;
//           }
//           // Exact 50% is a tie - in reality impossible, but we need to handle it
//           else {
//             // Split the seat equally (in practice, would be decided by tiebreak)
//             repSeats += 0.5;
//             demSeats += 0.5;
//           }
//         }
        
//         // Calculate seat share percentages
//         const totalDistricts = votingByDistrict.length;
//         const repSeatShare = repSeats / totalDistricts;
//         const demSeatShare = demSeats / totalDistricts;
        
//         // Add to the curve data
//         seatsVotesRep.push({
//           votes: voteShare,
//           seats: repSeatShare
//         });
        
//         // For Democratic curve, we use (1 - voteShare) to invert the x-axis
//         seatsVotesDem.push({
//           votes: 1 - voteShare,
//           seats: demSeatShare
//         });
//       }
      
//       // Add endpoints to ensure the curve starts at 0 and ends at 1
//       if (seatsVotesRep[0].votes > 0) {
//         seatsVotesRep.unshift({ votes: 0, seats: 0 });
//       }
//       if (seatsVotesRep[seatsVotesRep.length - 1].votes < 1) {
//         seatsVotesRep.push({ votes: 1, seats: 1 });
//       }
      
//       if (seatsVotesDem[0].votes > 0) {
//         seatsVotesDem.unshift({ votes: 0, seats: 0 });
//       }
//       if (seatsVotesDem[seatsVotesDem.length - 1].votes < 1) {
//         seatsVotesDem.push({ votes: 1, seats: 1 });
//       }
      
//       // Format for recharts
//       const demFormatted = seatsVotesDem.map(p => ({
//         voteShare: Math.round(p.votes * 100),
//         seatShare: Math.round(p.seats * 100)
//       }));
      
//       const repFormatted = seatsVotesRep.map(p => ({
//         voteShare: Math.round(p.votes * 100),
//         seatShare: Math.round(p.seats * 100)
//       }));
      
//       // Calculate metrics
//       const partisanBias = calculatePartisanBias(seatsVotesRep);
//       const symmetry = calculatePartisanSymmetry(seatsVotesDem, seatsVotesRep);
//       const responsiveness = calculateResponsiveness(seatsVotesRep);
      
//       const metricsData = {
//         partisanBias: (partisanBias * 100).toFixed(2),
//         symmetry: (symmetry * 100).toFixed(2),
//         responsiveness: responsiveness.toFixed(2)
//       };
      
//       // Save results to cache
//       resultsCache.set(effectiveState, {
//         demCurve: demFormatted,
//         repCurve: repFormatted,
//         metrics: metricsData
//       });
      
//       // Update state
//       setDemCurve(demFormatted);
//       setRepCurve(repFormatted);
//       setMetrics(metricsData);
      
//     } catch (err) {
//       console.error("Error generating curve:", err);
//       setError(`Error generating curve: ${err.message}`);
//     }
//   };

//   // Calculate partisan bias (seat share at 50% vote - 50%)
//   const calculatePartisanBias = (curve) => {
//     // Find the point closest to 50% vote share
//     const point50 = curve.reduce((prev, curr) => {
//       return Math.abs(curr.votes - 0.5) < Math.abs(prev.votes - 0.5) ? curr : prev;
//     }, curve[0]);
    
//     return point50.seats - 0.5;
//   };

//   // Calculate partisan symmetry (average difference between curves from 45-55%)
//   const calculatePartisanSymmetry = (demCurve, repCurve) => {
//     // Filter points between 45% and 55% vote share
//     const relevantDemPoints = demCurve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
//     const relevantRepPoints = repCurve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
    
//     // Calculate average difference
//     let totalDiff = 0;
//     let count = 0;
    
//     relevantDemPoints.forEach(demPoint => {
//       // Find the corresponding rep point (same vote share)
//       const repPoint = relevantRepPoints.reduce((prev, curr) => {
//         return Math.abs(curr.votes - demPoint.votes) < Math.abs(prev.votes - demPoint.votes) ? curr : prev;
//       }, relevantRepPoints[0]);
      
//       // Only compare if we have points with similar vote shares
//       if (Math.abs(repPoint.votes - demPoint.votes) < 0.02) {
//         totalDiff += Math.abs(demPoint.seats - repPoint.seats);
//         count++;
//       }
//     });
    
//     return count > 0 ? totalDiff / count : 0;
//   };

//   // Calculate responsiveness (average slope of curve from 45-55%)
//   const calculateResponsiveness = (curve) => {
//     // Filter points between 45% and 55% vote share
//     const relevantPoints = curve.filter(p => p.votes >= 0.45 && p.votes <= 0.55);
    
//     // Need at least 2 points to calculate slope
//     if (relevantPoints.length < 2) return 1;
    
//     // Calculate slopes between adjacent points and average
//     let totalSlope = 0;
    
//     for (let i = 1; i < relevantPoints.length; i++) {
//       const voteChange = relevantPoints[i].votes - relevantPoints[i-1].votes;
//       const seatChange = relevantPoints[i].seats - relevantPoints[i-1].seats;
      
//       if (voteChange > 0) {
//         totalSlope += seatChange / voteChange;
//       }
//     }
    
//     return totalSlope / (relevantPoints.length - 1);
//   };

//   const handleStateChange = (e) => {
//     setCurrentState(e.target.value);
//   };

//   // Create proportional line data (y=x line)
//   const proportionalLine = useMemo(() => {
//     return Array.from({ length: 101 }, (_, i) => ({
//       voteShare: i,
//       proportional: i
//     }));
//   }, []);

//   return (
//     <div className="p-4 bg-white rounded-lg shadow-md overflow-auto h-full">
//       <h2 className="text-2xl font-bold mb-4">Seats-Votes Curve Analysis</h2>
      
//       {error && (
//         <div className="p-4 bg-red-100 text-red-700 rounded mb-4">
//           {error}
//         </div>
//       )}
      
//       {/* Only show state selector if no state is provided by parent */}
//       {!selectedState && (
//         <div className="mb-4">
//           <label htmlFor="stateSelect" className="block mb-2 font-semibold">Select a State:</label>
//           <select
//             id="stateSelect"
//             className="w-full p-2 border rounded"
//             value={currentState}
//             onChange={handleStateChange}
//             disabled={isLoading || statesList.length === 0}
//           >
//             <option value="">Select a state</option>
//             {statesList.map(state => (
//               <option key={state} value={state}>{state}</option>
//             ))}
//           </select>
//         </div>
//       )}
      
//       {isLoading ? (
//         <div className="flex justify-center items-center h-40 bg-gray-50 rounded">
//           <p className="text-gray-600">Loading data...</p>
//         </div>
//       ) : (
//         effectiveState && demCurve.length > 0 && repCurve.length > 0 ? (
//           <>
//             <div className="bg-gray-50 p-4 rounded mb-4">
//               <p>
//                 Currently showing seats-votes curve for {effectiveState}.
//                 Data successfully loaded for {statesList.length} states and {districtData.length} districts.
//               </p>
//             </div>
            
//             <div className="w-full h-96 mt-4">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart margin={{ top: 5, right: 30, left: 20, bottom: 30 }}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis 
//                     dataKey="voteShare" 
//                     type="number" 
//                     domain={[0, 100]} 
//                     ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} 
//                     label={{ value: 'Vote Share (%)', position: 'bottom', offset: 15 }}
//                   />
//                   <YAxis 
//                     type="number" 
//                     domain={[0, 100]} 
//                     ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} 
//                     label={{ value: 'Seat Share (%)', angle: -90, position: 'left', offset: -5 }}
//                   />
//                   <Tooltip 
//                     formatter={(value) => `${value}%`} 
//                     labelFormatter={(value) => `Vote Share: ${value}%`} 
//                   />
//                   <Legend />
                  
//                   {/* Proportional Line (y=x) */}
//                   <Line 
//                     data={proportionalLine} 
//                     type="monotone" 
//                     dataKey="proportional" 
//                     name="Proportional (y=x)" 
//                     stroke="#999999" 
//                     strokeDasharray="5 5" 
//                     dot={false} 
//                   />
                  
//                   {/* 50% reference lines */}
//                   <ReferenceLine x={50} stroke="#666666" strokeDasharray="3 3" />
//                   <ReferenceLine y={50} stroke="#666666" strokeDasharray="3 3" />
                  
//                   {/* Party Curves */}
//                   <Line 
//                     data={demCurve} 
//                     type="monotone" 
//                     dataKey="seatShare" 
//                     name="Democratic Party" 
//                     stroke="#2E86C1" 
//                     dot={false} 
//                     activeDot={{ r: 8 }} 
//                   />
//                   <Line 
//                     data={repCurve} 
//                     type="monotone" 
//                     dataKey="seatShare" 
//                     name="Republican Party" 
//                     stroke="#C0392B" 
//                     dot={false} 
//                     activeDot={{ r: 8 }} 
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
            
//             <div className="mt-6 grid grid-cols-3 gap-4">
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Partisan Bias</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.partisanBias}%</p>
//                 <p className="text-sm text-gray-600">
//                   Difference between a party's seat share at 50% of the vote and 50%.
//                   Positive values favor Republicans.
//                 </p>
//               </div>
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Partisan Symmetry</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.symmetry}%</p>
//                 <p className="text-sm text-gray-600">
//                   Average difference between the seats-votes curves over a range of vote shares (45-55%).
//                   Lower values indicate more symmetry.
//                 </p>
//               </div>
//               <div className="p-4 bg-gray-50 rounded shadow-sm">
//                 <h3 className="text-lg font-semibold mb-1">Responsiveness</h3>
//                 <p className="text-2xl font-bold text-blue-700">{metrics.responsiveness}</p>
//                 <p className="text-sm text-gray-600">
//                   Average slope of the seats-votes curve (45-55% vote range).
//                   Values around 1 indicate proportional plans; higher values indicate "winner-take-all".
//                 </p>
//               </div>
//             </div>
            
//             <div className="mt-6 bg-gray-50 p-4 rounded">
//               <h3 className="text-lg font-semibold mb-2">About Seats-Votes Curves</h3>
//               <p className="mb-2">
//                 A seats-votes curve shows the relationship between the percentage of votes a party receives and the percentage of seats they win.
//                 It helps analyze how fair electoral systems are and how vote shifts translate into seat changes.
//               </p>
//               <p>
//                 Based on methodology from <a href="https://jeffreyshen19.github.io/Seats-Votes-Curves/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Jeffrey Shen's Seats-Votes Curves</a>.
//               </p>
//             </div>
//           </>
//         ) : (
//           <div className="bg-blue-50 p-4 rounded">
//             <p className="text-center text-blue-700">
//               Select a state to generate the seats-votes curve.
//             </p>
//           </div>
//         )
//       )}
      
//       <div className="mt-6 p-3 bg-gray-100 rounded text-xs">
//         <p><strong>Debug Info:</strong> Processed {districtData.length} districts across {statesList.length} states.</p>
//         {statesList.length > 0 && (
//           <p>Available states: {statesList.slice(0, 5).join(', ')}
//             {statesList.length > 5 ? ` and ${statesList.length - 5} more...` : ''}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SeatsVotesCurve;