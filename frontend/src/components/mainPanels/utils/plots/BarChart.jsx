import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const BarChart = ({ xData, yData }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!xData || !yData || xData.length !== yData.length) {
      console.error("Invalid data provided to BarChart");
      return;
    }

    const width = 800;
    const height = 500;
    const margin = { top: 20, right: 30, bottom: 70, left: 70 };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const xScale = d3.scaleBand()
      .domain(xData)
      .range([0, chartWidth])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(yData)])
      .nice()
      .range([chartHeight, 0]);

    const chart = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const xTickValues = xData.length > 30 ? xData.filter((_, i) => i % Math.ceil(xData.length / 30) === 0) : xData;

    chart.append("g")
    .attr("transform", `translate(0,${chartHeight})`)
    .call(d3.axisBottom(xScale).tickValues(xTickValues))
    .selectAll("text")
    .style("text-anchor", "middle")
    .style("fill", "#555")
    .style("font-size", "14px");
  

    chart.append("text")
      .attr("x", chartWidth / 2)
      .attr("y", chartHeight + 50)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text("No. of Opportunity Districts");

    chart.append("g")
      .call(d3.axisLeft(yScale))
      .selectAll("text")
      .style("fill", "#555")
      .style("font-size", "14px");

    chart.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -chartHeight / 2)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("fill", "#333")
      .text("No. of Plans");

    chart.selectAll(".bar")
      .data(yData)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (_, i) => xScale(xData[i]))
      .attr("y", d => yScale(d))
      .attr("width", xScale.bandwidth())
      .attr("height", d => chartHeight - yScale(d))
      .attr("fill", "#69b3a2")
      .attr("class", "bar-element");

  }, [xData, yData]);

  return <svg ref={svgRef}></svg>;
};

export default BarChart;
