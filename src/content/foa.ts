// Contrat électronique XP-NOVA V1.3, articles 1 à 10. Les résumés alimentent aussi la FAQ.
export const FOA = {
  fr: {
    titre: "Conditions de vente des frais d’ouverture administrative (FOA)",
    lien: "Conditions de vente FOA",
    intro: "Le dépôt est gratuit et sans engagement. Vous recevez une référence de suivi. Vous décidez ensuite si vous souhaitez commander l’ouverture administrative de votre dossier.",
    payer: "Régler par référence après acceptation",
    sections: [
      {
        titre: "Un dossier par projet",
        texte: "Conservez la référence qui vous est attribuée au dépôt. Un dossier est ouvert une seule fois par projet, même si plusieurs divisions d’XP-NOVA interviennent. Les collectivités, bailleurs, programmes et acheteurs peuvent demander un entretien sans frais.",
      },
      {
        titre: "Le tarif retenu pour votre dossier",
        question: "Comment connaître le montant des FOA ?",
        resume: "Si vous demandez l’ouverture administrative, XP-NOVA qualifie votre profil (particulier ou organisation) et le niveau de votre dossier (A1 à A4). L’article 4 du contrat FOA V1.3 indique uniquement le tarif retenu en FCFA, avec le montant HT, la TVA de 19,25 % et le total TTC.",
        texte: "Vous pouvez consulter le devis et vérifier le détail des prestations avant toute commande. Pour une organisation, la personne qui accepte le contrat doit être habilitée à la représenter.",
      },
      {
        titre: "L’acceptation et le règlement",
        reglement: true,
        question: "Quand et comment régler par référence ?",
        resume: "Le règlement des FOA est accessible uniquement après acceptation expresse du contrat. Dans le portail client, saisissez la référence du dossier ou du devis et vérifiez le montant affiché avant de régler. L’ouverture administrative débute après confirmation de l’encaissement.",
        texte: "Avant de confirmer, vous pouvez corriger vos informations, télécharger le contrat et ses annexes ou renoncer. Si une correction modifie le contrat, vous recevez une nouvelle version. Pour commander, cochez la case d’acceptation puis confirmez votre commande. Si le paiement échoue, vous pouvez réessayer sans nouvelle acceptation tant que les conditions restent identiques.",
      },
      {
        titre: "Les pièces et le délai",
        question: "Que vais-je recevoir après l’ouverture administrative ?",
        resume: "Le dossier administratif d’ouverture (DAOu) comprend la fiche d’identification, la référence du dossier, l’inventaire des pièces reçues et manquantes et l’accusé de réception. Le délai indiqué au contrat dépend de la réception des pièces nécessaires.",
        texte: "XP-NOVA vérifie la présence et la lisibilité des pièces, les enregistre et les classe. Ce contrôle ne certifie pas leur authenticité.",
      },
      {
        titre: "Les études et missions ultérieures",
        question: "Les FOA couvrent-ils aussi l’étude du projet ?",
        resume: "Les FOA couvrent uniquement l’ouverture administrative. La prestation d’analyse et de qualification préliminaire de projet (AQPP) est facultative. L’AQPP et toute mission technique nécessitent une offre et une acceptation distinctes.",
        texte: "Un diagnostic technique, une étude de faisabilité ou une visite de terrain relèvent d’une commande distincte. Une même prestation ne peut être facturée deux fois. Une réduction sur une mission ultérieure s’applique uniquement si les conditions particulières la prévoient expressément.",
      },
      {
        titre: "Annulation, remboursement et modifications",
        question: "Comment demander une annulation ou un remboursement ?",
        resume: "Avant le début des travaux, vous pouvez demander l’annulation par écrit. Les sommes correspondant aux prestations non réalisées sont régularisées selon le contrat et les règles impératives applicables. Après démarrage, XP-NOVA justifie les travaux réalisés et les dépenses autorisées.",
        texte: "Toute modification substantielle du prix ou du périmètre exige un nouveau contrat et une nouvelle acceptation avant tout paiement complémentaire.",
      },
    ],
  },
  en: {
    titre: "Terms of sale for the administrative file opening fee (FOA)",
    lien: "FOA terms of sale",
    intro: "Submission is free and carries no obligation. You receive a tracking reference. You then decide whether to order administrative file opening.",
    payer: "Pay by reference after acceptance",
    sections: [
      {
        titre: "One file per project",
        texte: "Keep the reference issued when you submit your request. A file is opened only once per project, even when several XP-NOVA divisions are involved. Local authorities, donors, programmes and buyers may request a meeting free of charge.",
      },
      {
        titre: "The fee for your file",
        question: "How do I find out the amount of the FOA?",
        resume: "If you request administrative file opening, XP-NOVA determines your category (individual or organisation) and file level (A1 to A4). Article 4 of the FOA V1.3 contract shows only the agreed fee in FCFA, with the amount before tax, VAT at 19.25% and the total including tax.",
        texte: "You can review the quote and check the services covered before ordering. Anyone accepting the contract on behalf of an organisation must be authorised to represent it.",
      },
      {
        titre: "Acceptance and payment",
        reglement: true,
        question: "When and how can I pay by reference?",
        resume: "You can pay the FOA only after you expressly accept the contract. Enter your file or quote reference in the client portal and check the amount shown before paying. Administrative work starts once receipt of payment is confirmed.",
        texte: "Before confirming, you can correct your details, download the contract and its annexes or withdraw. If a correction changes the contract, you receive a new version. To place your order, tick the acceptance box and confirm your order. If payment fails, you can retry without accepting again as long as the terms remain unchanged.",
      },
      {
        titre: "Documents and timing",
        question: "What will I receive once my file is opened?",
        resume: "The administrative opening file (DAOu) includes your identification sheet, file reference, a list of received and missing documents and an acknowledgement of receipt. The contractual timeframe depends on receipt of the required documents.",
        texte: "XP-NOVA checks that the documents are present and legible, registers them and organises them. This check does not certify authenticity.",
      },
      {
        titre: "Studies and subsequent assignments",
        question: "Does the FOA cover a project study?",
        resume: "The FOA covers administrative file opening only. Preliminary project analysis and qualification (AQPP) is optional. AQPP and any technical assignment require a separate offer and acceptance.",
        texte: "A technical assessment, feasibility study or site visit requires a separate order. The same service cannot be charged twice. A discount on a subsequent assignment applies only if expressly provided for in the special terms.",
      },
      {
        titre: "Cancellation, refunds and changes",
        question: "How can I request cancellation or a refund?",
        resume: "Before work starts, you may request cancellation in writing. Amounts for work not performed are adjusted under the contract and applicable mandatory rules. Once work starts, XP-NOVA provides evidence of work performed and authorised expenses.",
        texte: "Any substantial change in price or scope requires a new contract and renewed acceptance before any additional payment.",
      },
    ],
  },
};

export function questionsFoa(lang: "fr" | "en") {
  const contenu = FOA[lang];
  const href = lang === "en" ? "/en/conditions-foa" : "/conditions-foa";
  return contenu.sections.flatMap(({ question, resume }) =>
    question && resume ? [{ q: question, r: resume, lien: { label: contenu.lien, href } }] : [],
  );
}
