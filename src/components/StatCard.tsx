import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, delay = 0 }) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-md overflow-hidden ${color}`}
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
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500 font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
          </div>
          <div className={`p-3 rounded-full ${color.replace('border-l-4', 'bg-opacity-10')}`}>
            {icon}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
