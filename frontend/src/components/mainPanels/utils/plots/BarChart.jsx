import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const BarChart = ({ xData, yData }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!xData || !yData || xData.length !== yData.length) {
      console.error("Invalid data provided to BarChart");
      return;
    }

    // Set up dimensions and margins
    const barWidth = 50; // Maximum bar width
    const dynamicWidth = Math.max(xData.length * barWidth, 800); // Minimum chart width is 800
    const height = 500;
    const margin = { top: 20, right: 30, bottom: 100, left: 70 };

    const chartWidth = dynamicWidth - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // Set up the SVG canvas
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Set up xScale
    const xScale = d3
      .scaleBand()
      .domain(xData)
      .range([0, chartWidth])
      .padding(0.2); // Padding to space out the bars

    // Set up yScale
    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(yData)])
      .nice()
      .range([chartHeight, 0]);

    // Append main group container
    const chart = svg
      .attr("width", dynamicWidth)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Define x-axis tick values
    const xTickValues =
      xData.length > 30
        ? xData.filter((_, i) => i % Math.ceil(xData.length / 30) === 0)
        : xData;

    // Draw x-axis
    chart
      .append("g")
      .attr("transform", `translate(0,${chartHeight})`)
      .call(d3.axisBottom(xScale).tickValues(xTickValues))
      .selectAll("text")
      .style("text-anchor", "middle")
      .style("fill", "#555")
      .style("font-size", "14px");

    // Add x-axis label
    chart
      .append("text")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 70)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text("No. of Opportunity Districts");

    // Draw y-axis
    chart
      .append("g")
      .call(d3.axisLeft(yScale))
      .selectAll("text")
      .style("fill", "#555")
      .style("font-size", "14px");

    // Add y-axis label
    chart
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -chartHeight / 2)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text("No. of Plans");

    // Draw bars
    // Draw bars
    chart
      .selectAll(".bar")
      .data(yData)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (_, i) => xScale(xData[i]) + xScale.bandwidth() / 4) // Center bars
      .attr("y", (d) => yScale(d))
      .attr("width", xScale.bandwidth() / 2) // Adjust width
      .attr("height", (d) => chartHeight - yScale(d))
      .attr("fill", "#69b3a2");
  }, [xData, yData]);

  return <svg ref={svgRef}></svg>;
};

export default BarChart;
