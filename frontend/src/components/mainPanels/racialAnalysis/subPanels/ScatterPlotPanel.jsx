import React, { useState, useEffect } from "react";
import ScatterPlot from "../../utils/plots/ScatterPlot";
import axios from "axios";

const stateAbbreviations = {
  'Alabama': 'AL',
  'Alaska': 'AK',
  'Arizona': 'AZ',
  'Arkansas': 'AR',
  'California': 'CA',
  'Colorado': 'CO',
  'Connecticut': 'CT',
  'Delaware': 'DE',
  'Florida': 'FL',
  'Georgia': 'GA',
  'Hawaii': 'HI',
  'Idaho': 'ID',
  'Illinois': 'IL',
  'Indiana': 'IN',
  'Iowa': 'IA',
  'Kansas': 'KS',
  'Kentucky': 'KY',
  'Louisiana': 'LA',
  'Maine': 'ME',
  'Maryland': 'MD',
  'Massachusetts': 'MA',
  'Michigan': 'MI',
  'Minnesota': 'MN',
  'Mississippi': 'MS',
  'Missouri': 'MO',
  'Montana': 'MT',
  'Nebraska': 'NE',
  'Nevada': 'NV',
  'New Hampshire': 'NH',
  'New Jersey': 'NJ',
  'New Mexico': 'NM',
  'New York': 'NY',
  'North Carolina': 'NC',
  'North Dakota': 'ND',
  'Ohio': 'OH',
  'Oklahoma': 'OK',
  'Oregon': 'OR',
  'Pennsylvania': 'PA',
  'Rhode Island': 'RI',
  'South Carolina': 'SC',
  'South Dakota': 'SD',
  'Tennessee': 'TN',
  'Texas': 'TX',
  'Utah': 'UT',
  'Vermont': 'VT',
  'Virginia': 'VA',
  'Washington': 'WA',
  'West Virginia': 'WV',
  'Wisconsin': 'WI',
  'Wyoming': 'WY'
};

const ScatterPlotPanel = (selectedState) => {
  const [plotData, setPlotData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("race");
  const [selectedOption, setSelectedOption] = useState("White");
  const [loading, setLoading] = useState(false);
  // const [stateAbbreviation, setStateAbbreviation] = useState("LA");
  const [regline, setRegline] = useState([]);
  const stateAbbr = stateAbbreviations[selectedState];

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
        const reglineData = Object.entries(jsonData["regression_points"]).map(
          ([, values]) => ({
            x: values[0], // x for regression line
            trump: values[1], // y for trump data regression line
            biden: values[2] // y for biden data regression line
          })
        );
        setRegline(reglineData);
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
      <div className="flex justify-center mt-20">
        <ScatterPlot data={plotData} category={selectedCategory} option={selectedOption} regline={regline}/>
      </div>
    )}
    </div>
  );
};

export default ScatterPlotPanel;
