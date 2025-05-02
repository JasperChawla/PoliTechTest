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
