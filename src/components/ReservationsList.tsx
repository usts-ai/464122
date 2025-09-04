import React from 'react';
import { motion } from 'framer-motion';
import { Reservation, ReservationStatus } from '../types';

interface ReservationsListProps {
  reservations: Reservation[];
  title: string;
  emptyMessage: string;
  delay?: number;
}

const ReservationsList: React.FC<ReservationsListProps> = ({ reservations, title, emptyMessage, delay = 0 }) => {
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

  const getStatusColor = (status: ReservationStatus) => {
    switch (status) {
      case ReservationStatus.CONFIRMEE:
        return 'bg-green-100 text-green-800';
      case ReservationStatus.EN_ATTENTE:
        return 'bg-yellow-100 text-yellow-800';
      case ReservationStatus.ANNULEE:
        return 'bg-red-100 text-red-800';
      case ReservationStatus.TERMINEE:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        
        {reservations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8">
            <svg 
              className="w-16 h-16 text-gray-300 mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            <p className="text-gray-500">{emptyMessage}</p>
          </div>
        ) : (
          <motion.div 
            className="space-y-3" 
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {reservations.map((reservation) => (
              <motion.div 
                key={reservation.id}
                className="border border-gray-100 rounded-lg p-4 hover:border-blue-200 transition-colors duration-300"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="bg-blue-50 p-3 rounded-lg mr-4">
                      <svg 
                        className="w-6 h-6 text-blue-500" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth="2" 
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">{reservation.type}</h4>
                      <div className="flex flex-wrap items-center text-sm text-gray-600 mt-1">
                        <span className="mr-3">{reservation.date} à {reservation.heure}</span>
                        <span className="mr-3">•</span>
                        <span className="mr-3">{reservation.duree}</span>
                        <span className="mr-3">•</span>
                        <span>Coach: {reservation.coach}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className={`py-1 px-3 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                      {reservation.status}
                    </span>
                  </div>
                </div>
                {reservation.status !== ReservationStatus.TERMINEE && reservation.status !== ReservationStatus.ANNULEE && (
                  <div className="flex justify-end mt-3 space-x-2">
                    {reservation.status === ReservationStatus.EN_ATTENTE && (
                      <motion.button
                        className="text-xs py-1 px-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Confirmer
                      </motion.button>
                    )}
                    <motion.button
                      className="text-xs py-1 px-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Annuler
                    </motion.button>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ReservationsList;
