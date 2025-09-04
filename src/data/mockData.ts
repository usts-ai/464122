import { ReservationStatus } from '../types';

export const userData = {
  nom: 'Thomas Martin',
  email: 'thomas.martin@example.com',
  telephone: '+33 6 12 34 56 78',
  soldeSeances: 12,
  abonnement: 'Premium',
  dateInscription: '15/03/2023',
  prochainePaiement: '15/10/2024',
  pointsFidelite: 128,
};

export const reservations = [
  {
    id: 1,
    type: 'Cardio Boxing',
    date: '05/09/2024',
    heure: '18:00',
    duree: '60 min',
    coach: 'Sophie Dubois',
    status: ReservationStatus.CONFIRMEE,
  },
  {
    id: 2,
    type: 'Cross Training',
    date: '08/09/2024',
    heure: '10:30',
    duree: '45 min',
    coach: 'Marc Leroy',
    status: ReservationStatus.CONFIRMEE,
  },
  {
    id: 3,
    type: 'Pilates',
    date: '10/09/2024',
    heure: '19:15',
    duree: '60 min',
    coach: 'Julie Lambert',
    status: ReservationStatus.EN_ATTENTE,
  },
  {
    id: 4,
    type: 'Yoga Flow',
    date: '12/09/2024',
    heure: '17:30',
    duree: '75 min',
    coach: 'Thomas Petit',
    status: ReservationStatus.EN_ATTENTE,
  },
  {
    id: 5,
    type: 'HIIT',
    date: '02/09/2024',
    heure: '18:45',
    duree: '45 min',
    coach: 'Sophie Dubois',
    status: ReservationStatus.TERMINEE,
  },
];

export const historiqueReservations = [
  {
    id: 101,
    type: 'Musculation Guidée',
    date: '01/09/2024',
    heure: '17:00',
    duree: '60 min',
    coach: 'Marc Leroy',
    status: ReservationStatus.TERMINEE,
  },
  {
    id: 102,
    type: 'Cardio Boxing',
    date: '29/08/2024',
    heure: '18:30',
    duree: '45 min',
    coach: 'Sophie Dubois',
    status: ReservationStatus.TERMINEE,
  },
  {
    id: 103,
    type: 'Yoga Flow',
    date: '26/08/2024',
    heure: '09:15',
    duree: '60 min',
    coach: 'Julie Lambert',
    status: ReservationStatus.TERMINEE,
  },
  {
    id: 104,
    type: 'HIIT',
    date: '23/08/2024',
    heure: '18:45',
    duree: '45 min',
    coach: 'Thomas Petit',
    status: ReservationStatus.ANNULEE,
  },
  {
    id: 105,
    type: 'Cross Training',
    date: '20/08/2024',
    heure: '10:30',
    duree: '60 min',
    coach: 'Marc Leroy',
    status: ReservationStatus.TERMINEE,
  },
];

export const paiements = [
  {
    id: 'PAY-2408-001',
    montant: '49,90 €',
    date: '15/08/2024',
    type: 'Abonnement Mensuel',
    statut: 'Complété',
  },
  {
    id: 'PAY-2407-003',
    montant: '49,90 €',
    date: '15/07/2024',
    type: 'Abonnement Mensuel',
    statut: 'Complété',
  },
  {
    id: 'PAY-2406-002',
    montant: '49,90 €',
    date: '15/06/2024',
    type: 'Abonnement Mensuel',
    statut: 'Complété',
  },
  {
    id: 'PAY-2406-001',
    montant: '25,00 €',
    date: '05/06/2024',
    type: 'Supplément Coach Personnel',
    statut: 'Complété',
  },
];

export const activiteData = {
  labels: ['Mai', 'Juin', 'Juillet', 'Août', 'Septembre'],
  datasets: [
    {
      label: 'Séances Complétées',
      data: [8, 12, 14, 10, 7],
      backgroundColor: 'rgba(75, 192, 192, 0.6)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 2,
    },
  ],
};

export const typeSeanceData = {
  labels: ['Cardio', 'Musculation', 'Yoga/Pilates', 'HIIT', 'Cross Training'],
  datasets: [
    {
      data: [30, 25, 15, 20, 10],
      backgroundColor: [
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 206, 86, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(153, 102, 255, 0.8)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
      ],
      borderWidth: 1,
    },
  ],
};

export const notifications = [
  {
    id: 1,
    message: 'Votre séance de Cardio Boxing commence dans 1 heure',
    date: 'Aujourd\'hui, 17:00',
    read: false,
  },
  {
    id: 2,
    message: 'Nouvelle promotion : -20% sur les abonnements trimestriels',
    date: 'Hier, 14:30',
    read: false,
  },
  {
    id: 3,
    message: 'Votre coach a confirmé votre séance de demain',
    date: '03/09/2024, 10:15',
    read: true,
  },
  {
    id: 4,
    message: 'Votre paiement mensuel a été traité avec succès',
    date: '15/08/2024, 09:00',
    read: true,
  },
];

export const coaches = [
  {
    id: 1,
    nom: 'Sophie Dubois',
    specialite: 'Cardio & HIIT',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    disponible: true,
  },
  {
    id: 2,
    nom: 'Marc Leroy',
    specialite: 'Musculation & Cross Training',
    image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    disponible: true,
  },
  {
    id: 3,
    nom: 'Julie Lambert',
    specialite: 'Yoga & Pilates',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    disponible: false,
  },
  {
    id: 4,
    nom: 'Thomas Petit',
    specialite: 'Yoga & HIIT',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    disponible: true,
  },
];

export const prochainesSeances = [
  {
    id: 1,
    type: 'Cardio Boxing',
    date: '05/09/2024',
    heure: '18:00',
    duree: '60 min',
    places: '8/15',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    type: 'Yoga Flow',
    date: '06/09/2024',
    heure: '09:30',
    duree: '75 min',
    places: '5/12',
    image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    type: 'Cross Training',
    date: '06/09/2024',
    heure: '18:30',
    duree: '60 min',
    places: '12/20',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    type: 'Pilates',
    date: '07/09/2024',
    heure: '10:00',
    duree: '60 min',
    places: '4/10',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
];
