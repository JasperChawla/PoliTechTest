import * as d3 from "d3";
import React, { useEffect, useRef } from "react";

const BarGraph = ({
  bars,
  width,
  height,
  xAxisLabel,
  yAxisLabel,
  title,
  showLegend = false,
  showValues = false,
}) => {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous content

    const margin = { top: 50, right: 30, bottom: 70, left: 55 };
    // Increased bottom margin for rotated labels
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Dynamically calculate the maximum yValue and adjust the yScale
    const maxYValue = d3.max(bars, (d) => d.yValue) || 0;
    const yDomainMax = maxYValue * 1.1; // Add 10% headroom
    const yScale = d3
      .scaleLinear()
      .domain([0, yDomainMax])
      .nice()
      .range([innerHeight, 0]);


    // Create scales
    const xScale = d3
      .scaleBand()
      .domain(bars.map((bar) => bar.label))
      .range([0, innerWidth])
      .padding(0.1);

    // Create axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale).tickFormat((d) => {
      if (d >= 1000000) return `${d / 1000000}M`; // Format millions
      if (d >= 1000) return `${d / 1000}k`; // Format thousands
      return d; // Return the number as is for smaller values
    });

    // Append group for the chart
    const chartGroup = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Add gridlines
    chartGroup
      .append("g")
      .attr("class", "grid")
      .call(
        d3.axisLeft(yScale)
          .tickSize(-innerWidth) // Extend ticks across the width of the graph
          .tickFormat("") // Remove tick labels
      )
      .selectAll("line")
      .attr("stroke", "lightgray");

    // Add bars
    chartGroup
      .selectAll(".bar")
      .data(bars)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", (d) => xScale(d.label))
      .attr("y", (d) => yScale(d.yValue))
      .attr("width", xScale.bandwidth())
      .attr("height", (d) => innerHeight - yScale(d.yValue))
      .attr("fill", (d) => d.color);
    
    if (showValues) {
      chartGroup
        .selectAll(".value")
        .data(bars)
        .enter()
        .append("text")
        .attr("class", "value")
        .attr("x", (d) => xScale(d.label) + xScale.bandwidth() / 2)
        .attr("y", (d) => yScale(d.yValue) - 5)
        .attr("text-anchor", "middle")
        .style("font-size", "12px")
        .text((d) =>
          d.displayValue
            ? d.displayValue // ✅ use custom percentage label like "26%"
            : d.yValue >= 1000000
            ? `${(d.yValue / 1000000).toFixed(3)}M`
            : d.yValue >= 1000
            ? `${(d.yValue / 1000).toFixed(2)}k`
            : d.yValue.toFixed(2)
        );
    } 

    // Add x-axis
    const xAxisGroup = chartGroup
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(xAxis);

    // Word-wrap x-axis labels
    xAxisGroup
      .selectAll("text")
      .each(function () {
        const text = d3.select(this);
        const words = text.text().split(/_/); // Split label into words
        text.text(""); // Clear the original text

        // Append each word as a separate <tspan>
        words.forEach((word, i) => {
          text
            .append("tspan")
            .text(word)
            .attr("x", 0)
            .attr("dy", i === 0 ? "0.5em" : "1em"); // Position each line
        });
      })
      .style("text-anchor", "middle"); // Keep labels centered

    // Add y-axis
    chartGroup.append("g").call(yAxis);

    // Add axis labels
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", height - 10)
      .attr("text-anchor", "middle")
      .text(xAxisLabel);

    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2)
      .attr("y", 15)
      .attr("text-anchor", "middle")
      .text(yAxisLabel);

    // Add title
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", margin.top / 2)
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("font-weight", "bold")
      .text(title);

    // Add legend if enabled
    if (showLegend) {
      const legendGroup = svg
        .append("g")
        .attr("transform", `translate(${width - margin.right - 100}, ${margin.top})`);

      bars.forEach((bar, index) => {
        const legendItem = legendGroup
          .append("g")
          .attr("transform", `translate(0, ${index * 20})`);

        legendItem
          .append("rect")
          .attr("width", 15)
          .attr("height", 15)
          .attr("fill", bar.color);

        legendItem
          .append("text")
          .attr("x", 20)
          .attr("y", 12)
          .text(bar.label)
          .style("font-size", "12px");
      });
    }
  }, [bars, width, height, xAxisLabel, yAxisLabel, title, showLegend, showValues]);

  return <svg ref={svgRef} width={width} height={height}></svg>;
};

export default BarGraph;
