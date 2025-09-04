import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import ReservationsList from '../components/ReservationsList';
import ProchainesSeances from '../components/ProchainesSeances';
import Coaches from '../components/Coaches';
import Footer from '../components/Footer';
import {
  userData,
  reservations,
  historiqueReservations,
  coaches,
  prochainesSeances,
  activiteData,
  typeSeanceData
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('tableau');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: { opacity: 0 }
  };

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

  const renderContent = () => {
    switch (activeSection) {
      case 'tableau':
        return (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants}>
              <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Bonjour, {userData.nom} 👋</h1>
                  <p className="text-gray-600">Bienvenue dans votre espace client FitConnect</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <motion.button
                    className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-2 rounded-lg flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    Nouvelle réservation
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Solde de séances"
                value={userData.soldeSeances}
                icon={
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                }
                color="border-l-4 border-blue-500"
                delay={0.1}
              />
              <StatCard
                title="Prochaine séance"
                value="05/09 - 18h"
                icon={
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                }
                color="border-l-4 border-green-500"
                delay={0.2}
              />
              <StatCard
                title="Points fidélité"
                value={userData.pointsFidelite}
                icon={
                  <svg
                    className="w-6 h-6 text-yellow-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                }
                color="border-l-4 border-yellow-500"
                delay={0.3}
              />
              <StatCard
                title="Abonnement"
                value={userData.abonnement}
                icon={
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                }
                color="border-l-4 border-purple-500"
                delay={0.4}
              />
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard title="Activité mensuelle" chartData={activiteData} type="bar" delay={0.5} />
              <ChartCard title="Types de séances préférés" chartData={typeSeanceData} type="doughnut" delay={0.6} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ReservationsList
                title="Prochaines réservations"
                reservations={reservations.filter(r => r.status !== 'Terminée')}
                emptyMessage="Vous n'avez aucune réservation à venir."
                delay={0.7}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ProchainesSeances seances={prochainesSeances} delay={0.8} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Coaches coaches={coaches} delay={0.9} />
            </motion.div>
          </motion.div>
        );
      case 'reservations':
        return (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants}>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Mes réservations</h1>
                <motion.button
                  className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-2 rounded-lg flex items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Nouvelle réservation
                </motion.button>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <ReservationsList
                title="Réservations à venir"
                reservations={reservations.filter(r => r.status === 'Confirmée' || r.status === 'En attente')}
                emptyMessage="Vous n'avez aucune réservation à venir."
                delay={0.1}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ReservationsList
                title="Historique des réservations"
                reservations={historiqueReservations}
                emptyMessage="Vous n'avez aucun historique de réservation."
                delay={0.2}
              />
            </motion.div>
          </motion.div>
        );
      case 'coaches':
        return (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants}>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Nos coachs professionnels</h1>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Coaches coaches={coaches} delay={0.1} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-xl shadow-md overflow-hidden p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Demander un coach personnel</h2>
                <p className="text-gray-600 mb-6">
                  Bénéficiez d'un accompagnement personnalisé avec l'un de nos coachs professionnels.
                  Nous vous aiderons à atteindre vos objectifs plus rapidement.
                </p>
                <motion.button
                  className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-3 rounded-lg flex items-center font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                  Contacter via WhatsApp
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        );
      case 'chatbot':
        return (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants}>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Agent WhatsApp</h1>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-8">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">FitBot</h2>
                      <p className="text-gray-600">Votre assistant IA disponible 24/7</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-800 mb-4">Comment utiliser l'agent WhatsApp ?</h3>
                      <ul className="space-y-4">
                        <li className="flex">
                          <div className="mr-4">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                              1
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-700">Ajoutez le numéro de notre agent WhatsApp à vos contacts : <span className="font-semibold">+33 6 12 34 56 78</span></p>
                          </div>
                        </li>
                        <li className="flex">
                          <div className="mr-4">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                              2
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-700">Envoyez un message pour démarrer la conversation</p>
                          </div>
                        </li>
                        <li className="flex">
                          <div className="mr-4">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                              3
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-700">Utilisez les commandes suivantes pour interagir avec notre agent :</p>
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Réserver une séance</h4>
                        <p className="text-gray-600 text-sm">Envoyez "réserver" suivi du type de séance et de la date souhaitée.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> réserver yoga 10/09 à 18h
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Vérifier les disponibilités</h4>
                        <p className="text-gray-600 text-sm">Envoyez "disponibilités" suivi du type de séance.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> disponibilités cardio
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Annuler une séance</h4>
                        <p className="text-gray-600 text-sm">Envoyez "annuler" suivi du numéro de réservation.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> annuler #123
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Voir mes réservations</h4>
                        <p className="text-gray-600 text-sm">Envoyez "mes réservations" pour voir toutes vos séances.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> mes réservations
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Contacter un coach</h4>
                        <p className="text-gray-600 text-sm">Envoyez "coach" suivi du nom du coach pour le contacter.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> coach Sophie Dubois
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gray-50 p-4 rounded-lg"
                        whileHover={{ scale: 1.03 }}
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">Aide</h4>
                        <p className="text-gray-600 text-sm">Envoyez "aide" pour voir toutes les commandes disponibles.</p>
                        <div className="mt-3 bg-white p-3 rounded text-sm text-gray-700">
                          <span className="font-medium">Exemple :</span> aide
                        </div>
                      </motion.div>
                    </div>
                    
                    <div className="flex justify-center">
                      <motion.button
                        className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-3 rounded-lg flex items-center font-medium"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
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
                        </svg>
                        Contacter l'agent maintenant
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      default:
        return (
          <motion.div
            className="flex items-center justify-center h-64"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Section en développement
              </h2>
              <p className="text-gray-600">
                Cette fonctionnalité sera bientôt disponible.
              </p>
            </motion.div>
          </motion.div>
        );
    }
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col bg-gray-50"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <Header onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      
      <div className="flex flex-1">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
      
      <Footer />
    </motion.div>
  );
};

export default Dashboard;
