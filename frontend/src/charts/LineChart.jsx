import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const LineChart = ({ expenses }) => {
  // Group by date to see trends
  const dailyTotals = expenses.reduce((acc, curr) => {
    const date = new Date(curr.date).toISOString().split('T')[0];
    acc[date] = (acc[date] || 0) + curr.amount;
    return acc;
  }, {});

  const sortedDates = Object.keys(dailyTotals).sort(
    (a, b) => new Date(a) - new Date(b),
  );

  const data = {
    labels: sortedDates,
    datasets: [
      {
        label: "Daily Expenses",
        data: sortedDates.map((date) => dailyTotals[date]),
        borderColor: "#ec4899",
        backgroundColor: "rgba(236, 72, 153, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#f8fafc" } },
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return <Line data={data} options={options} />;
};

export default LineChart;
