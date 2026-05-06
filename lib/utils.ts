export function formatFCFA(n: number): string {
  return new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
}

export function whatsappLink(pc: { marque: string; modele: string; prix: number; id: string }) {
  const num = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "22900000000";
  const msg = `Bonjour Sedero Company,\n\nJe suis intéressé(e) par ce PC :\n• ${pc.marque} ${pc.modele}\n• Prix : ${new Intl.NumberFormat("fr-FR").format(pc.prix)} FCFA\n• Réf : ${pc.id}\n\nMerci de me donner plus d'infos.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}
