import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const ScatterPlot = ({ data, option, category }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) {
      console.error("Invalid data provided to ScatterPlot");
      return;
    }

    // Set up dimensions and margins
    const width = 800;
    const height = 500;
    const margin = { top: 20, right: 30, bottom: 50, left: 70 };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // Set up the SVG canvas
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const chart = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Set up scales
    const xScale = d3.scaleLinear()
      .domain([d3.min(data, d => d.x), d3.max(data, d => d.x)])
      .nice()
      .range([0, chartWidth]);

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .nice()
      .range([chartHeight, 0]);

    // Draw x-axis
    chart.append("g")
      .attr("transform", `translate(0,${chartHeight})`)
      .call(d3.axisBottom(xScale).ticks(10))
      .selectAll("text")
      .style("fill", "#555")
      .style("font-size", "14px");

    // X-axis label
    chart.append("text")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 40)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text(option + " Percentage");

    // Draw y-axis
    chart.append("g")
      .call(d3.axisLeft(yScale).ticks(10))
      .selectAll("text")
      .style("fill", "#555")
      .style("font-size", "14px");

    // Y-axis label
    chart.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -chartHeight / 2)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text("Vote Percentage");

    // Draw scatter points for Trump (red)
    chart.selectAll(".dot-trump")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.trump))
      .attr("r", 1)
      .attr("fill", "red");

    // Draw scatter points for Biden (blue)
    chart.selectAll(".dot-biden")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.biden))
      .attr("r", 1)
      .attr("fill", "blue");
  }, [data]);

  return <svg ref={svgRef}></svg>;
};

export default ScatterPlot;
