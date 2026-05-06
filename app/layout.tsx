import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEDERO COMPANY — PC à Parakou et au Bénin",
  description: "Vente de PC neufs, occasion et reconditionnés à Parakou. Sedero Company.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
