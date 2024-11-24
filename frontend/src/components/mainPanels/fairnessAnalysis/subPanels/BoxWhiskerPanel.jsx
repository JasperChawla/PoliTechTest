import React, { useState } from "react";
import BoxWhiskerPlot from "../../utils/plots/BoxWhiskerPlot";

const BoxWhiskerPanel = () => {
    let generateRandomData = () => {
    let districts = Array.from({ length: 8 }, (_, i) => i + 1);
    let baseMin = 0.05;
    let rangeStep = 0.015;

    let data = districts.map((district) => {
      let rangeLength = Math.random() * (0.15 - 0.05) + 0.05;
      let min = baseMin;
      let max = min + rangeLength;
      let base = (min + max) / 2;
      let values = Array.from({ length: 50 }, () =>
        base + (Math.random() - 0.5) * (rangeLength * 0.5)
      );

      let valuesMax = Math.max(...values);
      let valuesMin = Math.min(...values);
      let randomPoint = Math.random() * (valuesMax - valuesMin) + valuesMin;

      baseMin += rangeStep;
      let res = {
        label: `District ${district}`,
        values,
        randomPoint, 
      };
      console.log(res);
      return res;
    });

    return data;
  };

  const [plotData, setPlotData] = useState(generateRandomData());
  const [selectedMetric, setSelectedMetric] = useState("Polsby Popper");

  const handleButtonClick = (metric) => {
    setSelectedMetric(metric);
    setPlotData(generateRandomData());
  };

  const metrics = [
    "Polsby Popper",
    "Efficiency Gap",
    "Population Equality",
    "Democratic Seat Share",
    "Majority-Minority Seat Share",
  ];

  return (
    <div>
      <div className="flex space-x-2 mb-4">
        {metrics.map((metric) => (
          <button
            key={metric}
            className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
              selectedMetric === metric
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-blue-500 border-blue-300 hover:bg-blue-100"
            }`}
            onClick={() => handleButtonClick(metric)}
          >
            {metric}
          </button>
        ))}
      </div>

      <BoxWhiskerPlot data={plotData} metric={selectedMetric} />
    </div>
  );
};

export default BoxWhiskerPanel;
