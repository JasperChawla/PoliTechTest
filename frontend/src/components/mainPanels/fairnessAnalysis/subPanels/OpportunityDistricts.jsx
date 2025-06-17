import React, { useState } from "react";
import BarChart from "../../utils/plots/BarChart";
import { Button, Box, Typography, Slider } from "@mui/material";

function OpportunityDistricts() {
  const opportunityDistricts = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52,
  ];

  const datasets = {
    Total: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 8, 60, 137, 172, 99,
      19, 3, 0, 0, 0, 0,
    ],
    Black: [
      500, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    Asian: [
      255, 245, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
    ],
    Native: [
      500, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    Hawai: [
      500, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    Other: [
      500, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0,
    ],
  };

  const [selectedDataset, setSelectedDataset] = useState("Total");
  const [sliderValue, setSliderValue] = useState(50);

  // Keep bar chart data logic intact
  const filteredData = datasets[selectedDataset]
    .map((value, index) => ({ x: opportunityDistricts[index], y: value }))
    .filter((data) => data.y > 0);

  const filteredX = filteredData.map((data) => data.x);
  const filteredY = filteredData.map((data) => data.y);

  return (
    <Box
      sx={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        textAlign: "center",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
        overflow: "hidden",
      }}
    >
      {/* Header with Slider Value */}
      <Typography
        variant="h6"
        sx={{
          marginBottom: "10px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Threshold: {sliderValue}%
      </Typography>

      {/* Slider Section */}
      <Box
        sx={{
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center", // Centers the slider visually
        }}
      >
        <Slider
          value={sliderValue}
          min={0}
          max={100}
          step={1}
          valueLabelDisplay="auto"
          onChange={(_, value) => setSliderValue(value)}
          sx={{
            width: "70%", // Adjust slider width
          }}
        />
      </Box>

      {/* Buttons Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        {Object.keys(datasets).map((key) => (
          <Button
            key={key}
            variant={selectedDataset === key ? "contained" : "outlined"}
            onClick={() => setSelectedDataset(key)}
            sx={{
              textTransform: "capitalize",
              fontWeight: "bold",
              fontSize: "14px",
              borderRadius: "20px",
              padding: "5px 15px",
            }}
          >
            {key}
          </Button>
        ))}
      </Box>

      {/* Bar Chart Section */}
      <Box
        sx={{
          padding: "10px",
          textAlign: "center",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <BarChart
          xData={filteredX}
          yData={filteredY}
          barWidth={Math.min(50, 400 / Math.max(filteredX.length, 1))}
        />
      </Box>
    </Box>
  );
}

export default OpportunityDistricts;
