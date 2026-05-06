export type PC = {
  id: string;
  marque: string;
  modele: string;
  prix: number; // en FCFA
  ram: number; // GB
  stockage: number; // GB
  typeStockage: "SSD" | "HDD" | "SSD+HDD";
  processeur: string;
  ecran: string;
  etat: "Neuf" | "Occasion" | "Reconditionné";
  description: string;
  images: string[];
  enStock: boolean;
  createdAt: number;
};
