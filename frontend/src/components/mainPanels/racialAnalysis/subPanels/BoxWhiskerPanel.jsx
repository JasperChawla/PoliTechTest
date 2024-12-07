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
  const [selectedMinority, setSelectedMinority] = useState("Hispanic");

  const handleButtonClick = (minority) => {
    setSelectedMinority(minority);
    setPlotData(generateRandomData());
  };

  const races = [
    "Hispanic",
    "White Non-Hispanic",
    "AI & AN",
    "African American",
  ];

  return (
    <div>
      <div className="flex justify-center  space-x-2 mb-4">
        {races.map((race) => (
          <button
            key={race}
            className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
              selectedMinority === race
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-blue-500 border-blue-300 hover:bg-blue-100"
            }`}
            onClick={() => handleButtonClick(race)}
          >
            {race}
          </button>
        ))}
      </div>

      <BoxWhiskerPlot data={plotData} minority={selectedMinority} />
    </div>
  );
};

export default BoxWhiskerPanel;
