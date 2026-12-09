// src/components/Barplot.jsx
import * as d3 from "d3";
import Rectangle from "./Rectangle";

const REGION_COLOR_VARS = {
  Americas: "var(--region-americas)",
  Europe: "var(--region-europe)",
  Asia: "var(--region-asia)",
  Oceania: "var(--region-oceania)",
};

const Barplot = ({ data }) => {
  const maxStudents = d3.max(data, (d) => d.students) ?? 0;

  const xScale = d3
    .scaleLinear()
    .domain([0, maxStudents])
    .range([0, 100]);

  const colorScale = d3
    .scaleOrdinal()
    .domain(Object.keys(REGION_COLOR_VARS))
    .range(Object.values(REGION_COLOR_VARS))
    .unknown("var(--region-default)");

  const regionsInData = Array.from(new Set(data.map((d) => d.region)));

  return (
    <section aria-label="Student distribution by country and region">
      <ul className="chart-legend" aria-label="Regions">
        {regionsInData.map((region) => (
          <li key={region} className="legend-item">
            <span
              className="legend-swatch"
              style={{ backgroundColor: colorScale(region) }}
            />
            <span>{region}</span>
          </li>
        ))}
      </ul>

      <div className="chart-list">
        {data.map((item) => (
          <Rectangle
            key={item.country}
            label={item.country}
            value={item.students}
            widthPercent={xScale(item.students)}
            color={colorScale(item.region)}
          />
        ))}
      </div>
    </section>
  );
};

export default Barplot;