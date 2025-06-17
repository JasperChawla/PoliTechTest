import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const ScatterPlot = ({ data, option, category, regline }) => {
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
      .style("font-size", "16px");

    // X-axis label
    chart.append("text")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 40)
      .attr("text-anchor", "middle")
      .style("font-size", "20px")
      .style("fill", "bold")
      .text(option + " Percentage");

    // Draw y-axis
    chart.append("g")
      .call(d3.axisLeft(yScale).ticks(10))
      .selectAll("text")
      .style("fill", "bold")
      .style("font-size", "16px");

    // Y-axis label
    chart.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -chartHeight / 2)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .style("font-size", "20px")
      .style("fill", "bold")
      .text("Vote Percentage");

    // Draw scatter points for Trump (red)
    chart.selectAll(".dot-trump")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.trump))
      .attr("r", 1.3)
      .attr("fill", "red");

    // Draw scatter points for Biden (blue)
    chart.selectAll(".dot-biden")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", d => xScale(d.x))
      .attr("cy", d => yScale(d.biden))
      .attr("r", 1.3)
      .attr("fill", "blue");

    const filteredTrumpRegline = regline.filter(d => d.trump >= 0 && d.trump <= 100);
    const filteredBidenRegline = regline.filter(d => d.biden >= 0 && d.biden <= 100);

    // Draw regression line for Trump (red)
    chart.append("path")
      .datum(filteredTrumpRegline)
      .attr("fill", "none")
      .attr("stroke", "red")
      .attr("stroke-width",2.7)
      .attr("d", d3.line()
        .x(d => xScale(d.x))
        .y(d => yScale(d.trump))
      );

    // Draw regression line for Biden (blue)
    chart.append("path")
      .datum(filteredBidenRegline)
      .attr("fill", "none")
      .attr("stroke", "blue")
      .attr("stroke-width", 2.7)
      .attr("d", d3.line()
        .x(d => xScale(d.x))
        .y(d => yScale(d.biden))
      );
  }, [data, regline]);

  return <svg ref={svgRef}></svg>;
};

export default ScatterPlot;
