import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BarChart = ({ expenses }) => {

  // Group expenses by month
  const monthlyTotals = expenses.reduce((acc, curr) => {
    const month = new Date(curr.date).toISOString().slice(0, 7); // YYYY-MM
    acc[month] = (acc[month] || 0) + curr.amount;
    return acc;
  }, {});

  // Sort months chronologically
  const sortedMonths = Object.keys(monthlyTotals).sort();

  const data = {
    labels: sortedMonths,
    datasets: [
      {
        label: 'Monthly Expenses',
        data: sortedMonths.map(month => monthlyTotals[month]),
        backgroundColor: '#8b5cf6',
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#f8fafc'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#94a3b8'
        },
        grid: {
          color: 'rgba(255,255,255,0.05)'
        }
      },
      y: {
        ticks: {
          color: '#94a3b8'
        },
        grid: {
          color: 'rgba(255,255,255,0.05)'
        }
      }
    }
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;