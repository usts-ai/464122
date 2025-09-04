import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'Votre séance de Cardio Boxing commence dans 1 heure', time: '17:00' },
    { id: 2, text: 'Nouvelle promotion : -20% sur les abonnements trimestriels', time: 'Hier' },
    { id: 3, text: 'Votre coach a confirmé votre séance de demain', time: '10:15' },
  ]);

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.header 
      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-4 px-6 flex justify-between items-center shadow-lg"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="flex items-center">
        <motion.button
          className="lg:hidden mr-4 focus:outline-none"
          onClick={onToggleSidebar}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            {isSidebarOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </motion.button>
        <motion.div 
          className="flex items-center"
          variants={itemVariants}
        >
          <svg 
            className="w-8 h-8 mr-2" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
          <h1 className="text-xl font-bold">FitConnect</h1>
        </motion.div>
      </div>

      <div className="flex items-center">
        <motion.div className="relative mr-6" variants={itemVariants}>
          <motion.button
            className="flex items-center focus:outline-none"
            onClick={() => setShowNotifications(!showNotifications)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1"
              />
            </svg>
            <span className="absolute -top-2 -right-2 bg-red-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">
              3
            </span>
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-700">Notifications</h3>
                </div>
                <div>
                  {notifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      className="p-4 border-b hover:bg-gray-50 cursor-pointer"
                      whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                    >
                      <p className="text-sm text-gray-800 mb-1">{notification.text}</p>
                      <p className="text-xs text-gray-500">{notification.time}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="p-2">
                  <button className="w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div className="flex items-center" variants={itemVariants}>
          <div className="mr-3 text-right hidden md:block">
            <p className="font-medium">Thomas Martin</p>
            <p className="text-xs text-blue-100">Premium</p>
          </div>
          <motion.div
            className="w-10 h-10 rounded-full bg-white overflow-hidden border-2 border-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=144&h=144&q=80"
              alt="Avatar de l'utilisateur"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
