import React from 'react';
import { motion } from 'framer-motion';
import { ProchaineSeance } from '../types';

interface ProchainesSeancesProps {
  seances: ProchaineSeance[];
  delay?: number;
}

const ProchainesSeances: React.FC<ProchainesSeancesProps> = ({ seances, delay = 0 }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Prochaines séances disponibles</h3>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {seances.map((seance) => (
            <motion.div
              key={seance.id}
              className="rounded-xl overflow-hidden shadow-sm border border-gray-100"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 10px 30px -15px rgba(0,0,0,0.2)',
                transition: { duration: 0.2 }
              }}
            >
              <div className="relative h-40">
                <img
                  src={seance.image}
                  alt={seance.type}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h4 className="text-white font-bold">{seance.type}</h4>
                  <p className="text-white text-sm opacity-90">{seance.date} • {seance.heure}</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-gray-600">{seance.duree}</span>
                  <span className="bg-blue-50 text-blue-700 text-xs font-medium py-1 px-2 rounded">
                    {seance.places} places
                  </span>
                </div>
                <motion.button
                  className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-2 rounded-lg text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Réserver
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProchainesSeances;
