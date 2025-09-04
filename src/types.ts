export enum ReservationStatus {
  CONFIRMEE = 'Confirmée',
  EN_ATTENTE = 'En attente',
  ANNULEE = 'Annulée',
  TERMINEE = 'Terminée',
}

export interface Reservation {
  id: number;
  type: string;
  date: string;
  heure: string;
  duree: string;
  coach: string;
  status: ReservationStatus;
}

export interface Paiement {
  id: string;
  montant: string;
  date: string;
  type: string;
  statut: string;
}

export interface Notification {
  id: number;
  message: string;
  date: string;
  read: boolean;
}

export interface Coach {
  id: number;
  nom: string;
  specialite: string;
  image: string;
  disponible: boolean;
}

export interface ProchaineSeance {
  id: number;
  type: string;
  date: string;
  heure: string;
  duree: string;
  places: string;
  image: string;
}

export interface User {
  nom: string;
  email: string;
  telephone: string;
  soldeSeances: number;
  abonnement: string;
  dateInscription: string;
  prochainePaiement: string;
  pointsFidelite: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label?: string;
    data: number[];
    backgroundColor: string | string[];
    borderColor: string | string[];
    borderWidth: number;
  }[];
}
