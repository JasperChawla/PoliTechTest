import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

const BoxWhiskerPlot = ({ data, minority }) => {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 70, left: 70 };
    const width = 800 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;

    const plotArea = svg
      .append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const allValues = data.flatMap((d) => d.values);
    const yMax = d3.max(allValues);
    const yMin = d3.min(allValues);

    const xScale = d3
      .scaleBand()
      .domain(data.map((_, i) => i + 1))
      .range([0, width])
      .padding(0.4);

    const yScale = d3
      .scaleLinear()
      .domain([Math.min(0, yMin), yMax])
      .nice()
      .range([height, 0]);

    const xAxis = d3.axisBottom(xScale).tickFormat((d) => d);
    const yAxis = d3.axisLeft(yScale);

    plotArea
      .append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0, ${height})`)
      .call(xAxis)
      .selectAll("text")
      .style("text-anchor", "middle")
      .style("font-size", "12px")
      .style("fill", "#2c3e50");

    plotArea
      .append("g")
      .attr("class", "y-axis")
      .call(yAxis)
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#2c3e50");

    plotArea
      .append("g")
      .attr("class", "grid-lines")
      .selectAll("line")
      .data(yScale.ticks())
      .join("line")
      .attr("x1", 0)
      .attr("x2", width)
      .attr("y1", (d) => yScale(d))
      .attr("y2", (d) => yScale(d))
      .attr("stroke", "#9c9a9a")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "2,2");

    svg
      .append("text")
      .attr("x", width / 2 + margin.left)
      .attr("y", height + margin.top + margin.bottom)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .text("Indexed Districts");

    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -(height / 2) - margin.top)
      .attr("y", margin.left / 2 - 20)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .text("% of "+ minority +" minority group");

    const drawBox = (d, i) => {
      const q1 = d3.quantile(d.values, 0.25);
      const median = d3.quantile(d.values, 0.5);
      const q3 = d3.quantile(d.values, 0.75);
      const iqr = q3 - q1;
      const lowerWhisker = Math.max(...d.values);
      const upperWhisker = Math.min(...d.values);

      const boxWidth = xScale.bandwidth() * 0.8;
      const xPos = xScale(i + 1) + xScale.bandwidth() / 2;

      plotArea
        .append("rect")
        .attr("class", `hover-band-${i}`)
        .attr("x", xScale(i + 1))
        .attr("y", 0)
        .attr("width", xScale.bandwidth())
        .attr("height", height)
        .attr("fill", "transparent")
        .on("mouseover", () => {
          d3.selectAll(`.box-${i}`).remove();
          drawScatterPlot(d, i);
        })
        .on("mouseout", () => {
          d3.selectAll(`.dot-${i}`).remove();
          drawBox(d, i);
        });

      const box = plotArea
        .append("rect")
        .attr("class", `box-${i}`)
        .attr("x", xScale(i + 1) + (xScale.bandwidth() - boxWidth) / 2)
        .attr("y", yScale(q3))
        .attr("width", boxWidth)
        .attr("height", yScale(q1) - yScale(q3))
        .attr("fill", "#69b3a2")
        .attr("opacity", 0.8)
        .attr("stroke", "#2c3e50")
        .attr("stroke-width", 1.5);

      box.on("mouseover", () => {
        d3.selectAll(`.box-${i}`).remove();
        drawScatterPlot(d, i);
      });

      box.on("mouseout", () => {
        d3.selectAll(`.dot-${i}`).remove();
        drawBox(d, i);
      });

      plotArea
        .append("line")
        .attr("x1", xScale(i + 1) + (xScale.bandwidth() - boxWidth) / 2)
        .attr("x2", xScale(i + 1) + (xScale.bandwidth() + boxWidth) / 2)
        .attr("y1", yScale(median))
        .attr("y2", yScale(median))
        .attr("stroke", "black")
        .attr("stroke-width", 2);

      plotArea
        .append("line")
        .attr("x1", xPos)
        .attr("x2", xPos)
        .attr("y1", yScale(lowerWhisker))
        .attr("y2", yScale(q1))
        .attr("stroke", "#34495e")
        .attr("stroke-dasharray", "4,2");

      plotArea
        .append("line")
        .attr("x1", xPos)
        .attr("x2", xPos)
        .attr("y1", yScale(upperWhisker))
        .attr("y2", yScale(q3))
        .attr("stroke", "#34495e")
        .attr("stroke-dasharray", "4,2");

      plotArea
        .append("circle")
        .attr("class", `random-dot-${i}`)
        .attr("cx", xPos)
        .attr("cy", yScale(d.randomPoint))
        .attr("r", 4)
        .attr("fill", "red")
        .attr("opacity", 0.8);
    };

    const drawScatterPlot = (d, i) => {
      const xPos = xScale(i + 1) + xScale.bandwidth() / 2;

      const dots = plotArea
        .selectAll(`.dot-${i}`)
        .data(d.values)
        .join("circle")
        .attr("class", `dot-${i}`)
        .attr("cx", (_, idx) => xPos + (idx % 5 - 2) * 4)
        .attr("cy", (val) => yScale(val))
        .attr("r", 2)
        .attr("fill", "#016b53")
        .attr("opacity", 0.8);

      dots.on("mouseout", () => {
        d3.selectAll(`.dot-${i}`).remove();
        drawBox(d, i);
      });
    };

    const legendBoxWidth = 120;
    const legendBoxHeight = 30;
    const legendMargin = 4;

    svg
      .append("rect")
      .attr("x", width - legendBoxWidth - legendMargin)
      .attr("y", height - legendBoxHeight - legendMargin)
      .attr("width", legendBoxWidth)
      .attr("height", legendBoxHeight)
      .attr("fill", "white")
      .attr("stroke", "#2c3e50")
      .attr("stroke-width", 1);

    svg
      .append("circle")
      .attr("cx", width - legendBoxWidth + 15)
      .attr("cy", height - legendBoxHeight / 2 - legendMargin)
      .attr("r", 3)
      .attr("fill", "red");

    svg
      .append("text")
      .attr("x", width - legendBoxWidth + 30)
      .attr("y", height - legendBoxHeight / 2 - legendMargin + 5)
      .attr("font-size", "12px")
      .attr("fill", "#2c3e50")
      .text("Enacted Plan");

    data.forEach((d, i) => {
      drawBox(d, i);
    });
  }, [data]);

  return <svg ref={svgRef} width={800} height={500}></svg>;
};

export default BoxWhiskerPlot;
