// Numéro public connecté à Conversations (wa.xp-nova.com). Le visiteur confirme l’envoi dans WhatsApp.
export const NUMERO_WHATSAPP = "15559021857";
export const NUMERO_WHATSAPP_AFFICHE = "+1 555-902-1857";

/** Lien wa.me avec message pré-rédigé (le visiteur peut le modifier avant d'envoyer). */
export function lienWhatsapp(message: string): string {
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// Le premier mot de chaque message est le mot-clé de la division (TECHNOLOGIE / TECHNOLOGY) : le chatbot
// du numéro public le reconnaît et propose directement les besoins de la division (volet 1, 21/10/2026).
export const MESSAGES = {
  fr: {
    defaut: "TECHNOLOGIE — Bonjour XP-NOVA TECHNOLOGIE, je souhaite échanger sur un projet d'équipement.",
    prestation: (code: string) => `TECHNOLOGIE — Bonjour XP-NOVA TECHNOLOGIE, je souhaite échanger sur la prestation ${code} du référentiel.`,
    page: (titre: string) => `TECHNOLOGIE — Bonjour XP-NOVA TECHNOLOGIE, je vous écris depuis la page « ${titre} ».`,
    bouton: "Échanger sur WhatsApp",
    boutonCourt: "WhatsApp",
    aria: "Échanger sur WhatsApp",
    reponse: "Un expert vous répond sous 48 h ouvrées.",
  },
  en: {
    defaut: "TECHNOLOGY — Hello XP-NOVA TECHNOLOGY, I would like to discuss an equipment project.",
    prestation: (code: string) => `TECHNOLOGY — Hello XP-NOVA TECHNOLOGY, I would like to discuss service ${code} from the reference.`,
    page: (titre: string) => `TECHNOLOGY — Hello XP-NOVA TECHNOLOGY, I am writing from the page "${titre}".`,
    bouton: "Chat on WhatsApp",
    boutonCourt: "WhatsApp",
    aria: "Chat on WhatsApp",
    reponse: "An expert replies within 48 working hours.",
  },
} as const;
