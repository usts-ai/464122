import React from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeSection, onSectionChange }) => {
  const sidebarVariants = {
    open: { 
      x: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    },
    closed: { 
      x: "-100%", 
      opacity: 0,
      transition: { 
        type: "spring", 
        stiffness: 500, 
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
  };

  const itemVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: -20 }
  };

  const menuItems = [
    { id: 'tableau', label: 'Tableau de bord', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'reservations', label: 'Réservations', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'historique', label: 'Historique', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'paiements', label: 'Paiements', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { id: 'coaches', label: 'Coachs', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'profil', label: 'Mon profil', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { id: 'chatbot', label: 'Agent WhatsApp', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' }
  ];

  return (
    <>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}
      <motion.aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 lg:z-auto lg:static ${isOpen ? 'block' : 'hidden lg:block'}`}
        variants={sidebarVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <motion.div className="flex items-center" variants={itemVariants}>
              <svg 
                className="w-8 h-8 mr-2 text-blue-600" 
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
              <h2 className="text-xl font-bold text-gray-800">FitConnect</h2>
            </motion.div>
            <motion.button
              className="lg:hidden focus:outline-none text-gray-600"
              onClick={onClose}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
          </div>

          <nav>
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <motion.li key={item.id} variants={itemVariants}>
                  <motion.button
                    className={`w-full flex items-center py-3 px-4 rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-blue-500 to-teal-400 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    onClick={() => {
                      onSectionChange(item.id);
                      if (window.innerWidth < 1024) {
                        onClose();
                      }
                    }}
                    whileHover={{ x: activeSection === item.id ? 0 : 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={item.icon}
                      />
                    </svg>
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.div 
          className="absolute bottom-0 left-0 w-full p-6 border-t border-gray-200"
          variants={itemVariants}
        >
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Besoin d'aide ?</h3>
            <p className="text-xs text-blue-600 mb-3">
              Contactez notre agent WhatsApp pour obtenir une assistance rapide
            </p>
            <motion.button 
              className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-2 rounded-lg flex items-center justify-center text-sm font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
                />
                <path
                  d="M5.339 21.486a10.968 10.968 0 01-5.54-1.453l.634-2.332a1 1 0 011.216-.717l2.532.695a1 1 0 00.868-.168l1.512-1.109a.997.997 0 01.575-.184h3.472a1 1 0 01.707.293l1.68 1.679a1 1 0 001.414 0l1.68-1.679a1 1 0 01.707-.293h2.797a1 1 0 01.707.293l.636.636a1 1 0 01.211.325 11.013 11.013 0 01-6.528 3.573 10.968 10.968 0 01-7.6.35z"
                  fillRule="nonzero"
                />
              </svg>
              Contacter l'agent
            </motion.button>
          </div>
        </motion.div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
