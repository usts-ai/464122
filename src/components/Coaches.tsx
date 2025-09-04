import React from 'react';
import { motion } from 'framer-motion';
import { Coach } from '../types';

interface CoachesProps {
  coaches: Coach[];
  delay?: number;
}

const Coaches: React.FC<CoachesProps> = ({ coaches, delay = 0 }) => {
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Nos coachs</h3>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {coaches.map((coach) => (
            <motion.div
              key={coach.id}
              className="rounded-xl overflow-hidden shadow-sm border border-gray-100 bg-white"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 10px 30px -15px rgba(0,0,0,0.2)',
                transition: { duration: 0.2 }
              }}
            >
              <div className="relative h-48">
                <img
                  src={coach.image}
                  alt={coach.nom}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className={`${
                    coach.disponible
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  } text-xs font-medium px-2 py-1 rounded-full`}>
                    {coach.disponible ? 'Disponible' : 'Indisponible'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-800">{coach.nom}</h4>
                <p className="text-sm text-gray-600 mb-3">{coach.specialite}</p>
                <motion.button
                  className={`w-full py-2 rounded-lg text-sm font-medium ${
                    coach.disponible
                      ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                  whileHover={coach.disponible ? { scale: 1.02 } : {}}
                  whileTap={coach.disponible ? { scale: 0.98 } : {}}
                  disabled={!coach.disponible}
                >
                  {coach.disponible ? 'Réserver une séance' : 'Non disponible'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Coaches;
