import type { Metadata } from 'next';
import { alternatesPour } from '@/lib/alternates';
import { SchemaRole } from '@/components/Schemas';
import IntroPage from '@/components/IntroPage';

// Titre et description : tableau de référencement validé par la direction le 24/10/2026 ;
// liens canonical et hreflang.
export const metadata: Metadata = {
  alternates: alternatesPour('/'),
  title: 'Mécanisation, irrigation, serres et Agritech — XP-NOVA',
  description:
    "Ingénierie de la mécanisation agricole, de l’irrigation, des serres et de l’Agritech pour les projets agro-systémiques au Cameroun.",
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Héros */}
      <section className="py-20 px-6 bg-[#22364A] text-white border-b-4 border-[#D4A017] sur-fonce">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ingénierie de la mécanisation, de l’irrigation, des serres et de l’Agritech
          </h1>
          <p className="text-lg text-[#E4E8F3] max-w-3xl">
            Nous concevons et dimensionnons les solutions de mécanisation agricole, d’irrigation, de serres et d’Agritech, ainsi que les équipements de transformation, de stockage, d’énergie et de connectivité nécessaires à vos projets agro-systémiques.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/contact"
              className="px-6 py-3 bg-[#D4A017] text-[#0D1F5C] rounded font-semibold hover:bg-[#E9C25A] transition-colors"
            >
              Demander une expertise technique
            </a>
            <a
              href="/domaines"
              className="px-6 py-3 border-2 border-white/70 text-white rounded font-semibold hover:bg-white/10 transition-colors"
            >
              Découvrir nos domaines
            </a>
          </div>
        </div>
      </section>

      {/* Distinction */}
      <section className="py-8 px-6 bg-[#F4F5F8] border-l-4 border-[#D4A017]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#0D1F5C]">
            <strong>Notre rôle :</strong> XP-NOVA assure l’ingénierie, les études et les spécifications techniques. La fourniture d’équipements, les travaux d’installation et l’exploitation sont confiés à des prestataires spécialisés sélectionnés selon vos besoins.
          </p>
        </div>
      </section>

      {/* Chapeau pédagogique + schéma du rôle (DG, 21/10/2026) */}
      <section className="py-10 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <IntroPage cle="accueil" lang="fr">
            <SchemaRole lang="fr" />
          </IntroPage>
        </div>
      </section>

      {/* Domaines */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0D1F5C] mb-4">8 domaines pour des projets complets</h2>
          <p className="text-[#5A6072] mb-8">
            Des équipements de production aux systèmes de stockage, en passant par l’énergie et la connectivité, nous couvrons l’ensemble des besoins techniques des projets agro-systémiques.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Mécanisation',
                description: 'Tracteurs, équipements de travail du sol, semis et récolte adaptés aux contextes africains.',
              },
              {
                title: 'Irrigation et eau',
                description: "Systèmes d'irrigation (goutte-à-goutte, aspersion, gravitaire), pompage, traitement et stockage de l'eau.",
              },
              {
                title: 'Serres et environnements de production contrôlés',
                description: 'Serres, tunnels et ombrières, bâtiments d\'élevage, couvoirs et aquaculture : maîtrise du climat et de la biosécurité.',
              },
              {
                title: 'Transformation et usines',
                description: 'Unités de transformation agroalimentaire, lignes de production, équipements de conditionnement.',
              },
              {
                title: 'Stockage, conservation et froid',
                description: 'Entrepôts, silos, chambres froides, chaîne du froid, systèmes de conservation des produits.',
              },
              {
                title: 'Énergie et utilités',
                description: 'Énergie solaire, groupes électrogènes, réseaux électriques, utilités industrielles.',
              },
              {
                title: 'Manutention et logistique',
                description: 'Convoyeurs, chariots élévateurs, systèmes de manutention, équipements de logistique interne.',
              },
              {
                title: 'Agritech et équipements numériques',
                description: 'Agriculture de précision, capteurs et IoT, drones, télédétection, logiciels agricoles, intelligence artificielle et automatisation des systèmes de production.',
              },
            ].map((domaine) => (
              <a
                key={domaine.title}
                href="/domaines"
                className="p-6 border border-[#E2E5EC] rounded hover:border-[#D4A017] transition-colors block"
              >
                <h3 className="font-semibold text-[#0D1F5C] mb-2">{domaine.title}</h3>
                <p className="text-sm text-[#5A6072]">{domaine.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6 bg-[#F4F5F8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0D1F5C] mb-4">10 services pour des choix éclairés</h2>
          <p className="text-[#5A6072] mb-8">
            Nous accompagnons vos projets de l’analyse du besoin jusqu’à la réception des équipements, en passant par la conception des spécifications et la sélection des solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Analyse du besoin',
                description: "Diagnostic des besoins techniques, audit de l'existant et définition des objectifs.",
              },
              {
                title: 'Variantes',
                description: 'Étude de solutions alternatives, comparatif technico-économique et recommandation argumentée.',
              },
              {
                title: 'Architecture technique',
                description: "Conception de l'architecture système, schémas fonctionnels et flux de données.",
              },
              {
                title: 'Dimensionnement',
                description: 'Calcul des capacités requises : débits, puissances et capacités de stockage.',
              },
              {
                title: 'Cahiers des charges',
                description: "Rédaction de cahiers des charges techniques pour vos appels d'offres.",
              },
              {
                title: "Analyse d'offres",
                description: 'Vérification de conformité et analyse technico-économique des offres reçues.',
              },
              {
                title: 'Essais / testing',
                description: "Conception de protocoles d'essai pour vérifier la conformité des équipements.",
              },
              {
                title: 'Vérification de performance',
                description: 'Tests de performance sur site et validation des capacités en conditions réelles.',
              },
              {
                title: 'Assistance à la réception',
                description: 'Vérification finale, formation des équipes et documentation de transfert.',
              },
              {
                title: "Assistance à l'intégration",
                description: "Plan d'intégration, spécifications d'interfaces et recette fonctionnelle des systèmes numériques.",
              },
            ].map((service) => (
              <a
                key={service.title}
                href="/services"
                className="p-4 bg-white rounded border border-[#E2E5EC] hover:border-[#D4A017] transition-colors block"
              >
                <h3 className="font-semibold text-[#0D1F5C] mb-2">{service.title}</h3>
                <p className="text-sm text-[#5A6072]">{service.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 px-6 bg-[#0D1F5C] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Votre projet a besoin d’une expertise technique ?</h2>
          <p className="mb-8 text-[#D4A017]">
            Nos ingénieurs vous accompagnent dans la conception et le dimensionnement des équipements et systèmes techniques adaptés à votre contexte.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-[#D4A017] text-[#0D1F5C] rounded font-semibold hover:bg-[#E9C25A] transition-colors"
          >
            Demander une expertise technique
          </a>
        </div>
      </section>
    </div>
  );
}
