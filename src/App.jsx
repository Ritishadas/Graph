import React, { useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

import LineChart from "./components/LineChart";
import BarChart from "./components/BarChart";
import Controls from "./components/Controls";
import revenueData from "./data/revenueData.json";
import "./App.css";

// Register chart components
ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const App = () => {
  const [chartType, setChartType] = useState("line");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false); // 🌙 Dark Mode State

  const labels = revenueData.map((item) => item.month);

  const getDatasets = () => {
    if (filter === "all") {
      return [
        {
          label: "Online",
          data: revenueData.map((d) => d.online),
          borderColor: "#F075AE",
          backgroundColor: "#F075AE",
        },
        {
          label: "Retail",
          data: revenueData.map((d) => d.retail),
          borderColor: "#F7DB91",
          backgroundColor: "#F7DB91",
        },
        {
          label: "Partner",
          data: revenueData.map((d) => d.partner),
          borderColor: "#9BC264",
          backgroundColor: "#9BC264",
        },
      ];
    }

    return [
      {
        label: filter,
        data: revenueData.map((d) => d[filter]),
        borderColor:
          filter === "online"
            ? "#F075AE"
            : filter === "retail"
            ? "#F7DB91"
            : "#9BC264",
        backgroundColor:
          filter === "online"
            ? "#F075AE"
            : filter === "retail"
            ? "#F7DB91"
            : "#9BC264",
      },
    ];
  };

  return (
    <div className={`App ${darkMode ? "dark" : ""}`}>
      {/* 🌙 Dark Mode Toggle */}
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <Controls setChartType={setChartType} setFilter={setFilter} />

      <div className="dataCard">
        {chartType === "line" ? (
          <LineChart labels={labels} datasets={getDatasets()} />
        ) : (
          <BarChart labels={labels} datasets={getDatasets()} />
        )}
      </div>
    </div>
  );
};

export default App;
