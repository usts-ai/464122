import React from 'react';
import { motion } from 'framer-motion';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import type { ChartData } from '../types';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface ChartCardProps {
  title: string;
  chartData: ChartData;
  type: 'bar' | 'doughnut';
  delay?: number;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, chartData, type, delay = 0 }) => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        display: type === 'doughnut',
        labels: {
          font: {
            size: 12,
          },
          color: '#4B5563',
        }
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        titleFont: {
          size: 14,
        },
        bodyFont: {
          size: 13,
        },
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: type === 'bar' ? {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
        },
      },
      y: {
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          color: '#6B7280',
        },
        beginAtZero: true,
      },
    } : undefined,
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)',
        transition: { duration: 0.2 }
      }}
    >
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="h-64">
          {type === 'bar' ? (
            <Bar data={chartData} options={chartOptions} />
          ) : (
            <Doughnut data={chartData} options={chartOptions} />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ChartCard;
