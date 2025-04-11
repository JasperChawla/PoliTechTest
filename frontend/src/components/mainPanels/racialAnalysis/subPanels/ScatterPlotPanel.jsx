import React, { useState, useEffect } from "react";
import ScatterPlot from "../../utils/plots/ScatterPlot";
import axios from "axios";

const ScatterPlotPanel = () => {
  const [plotData, setPlotData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("race");
  const [selectedOption, setSelectedOption] = useState("White");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const fileName = `LA_${selectedCategory}_${selectedOption.toLowerCase().replace(/\s+/g, "_")}_gingles.json`;
        const response = await axios.get(`/data/${fileName}`);
        const jsonData = response.data;

        const formattedData = Object.entries(jsonData.precincts).map(
          ([, values]) => ({
            x: values[0], // demographic percentage
            trump: values[1], // Trump percentage
            biden: values[2] // Biden percentage
          })
        );

        setPlotData(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setPlotData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory, selectedOption]);

  const categories = ["race", "income"];
  const raceOptions = ["White", "Black", "Asian", "Native", "Other"];

  return (
    <div>
      <div className="flex justify-center space-x-2 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
              selectedCategory === category
                ? "bg-green-500 text-white border-green-500"
                : "bg-white text-green-500 border-green-300 hover:bg-green-100"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex justify-center space-x-2 mb-4">
        {(selectedCategory === "race" ? raceOptions: None).map((option) => (
          <button
            key={option}
            className={`px-4 py-1 text-sm rounded-full border transition-all duration-150 ${
              selectedOption === option
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-blue-500 border-blue-300 hover:bg-blue-100"
            }`}
            onClick={() => setSelectedOption(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center">Loading data...</p>
      ) : (
        <ScatterPlot data={plotData} category={selectedCategory} option={selectedOption} />
      )}
    </div>
  );
};

export default ScatterPlotPanel;
