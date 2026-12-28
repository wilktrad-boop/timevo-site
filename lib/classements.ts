/**
 * Contenu des deux comparatifs d'agences (français uniquement).
 *
 * Règle du classement : le rang est CALCULÉ, jamais saisi. Chaque agence est
 * confrontée à la même grille de critères vérifiables sur son propre site
 * (rempli / non rempli), puis triée par nombre de critères remplis et, à
 * égalité, par ordre alphabétique. Timevo passe par la même fonction.
 *
 * Tous les faits viennent du site de l'agence, relevé à la date `RELEVE`.
 * Pour mettre une fiche à jour : relire le site, corriger la fiche, changer la
 * date. Ne jamais ajouter un fait sans page source dans `sources`.
 */

export const CLASSEMENT_FRANCE_PATH = "/fr/ressources/meilleures-agences-ia-automatisation-pme";
export const CLASSEMENT_MONTPELLIER_PATH = "/fr/ressources/agences-ia-montpellier-comparatif";
export const PAGE_MONTPELLIER = "/fr/agence-automatisation-montpellier";

/** Date de lecture des sites. */
export const RELEVE = "2026-12-28";
export const RELEVE_FR = "28 décembre 2026";

export const CRITERES = {
  pme: { court: "PME d'abord", texte: "Le site s'adresse d'abord aux PME (ou TPE, PME et ETI), sans viser au même rang les grands groupes." },
  prix: { court: "Prix publié", texte: "Au moins un prix d'entrée en euros est affiché pour une prestation d'IA ou d'automatisation." },
  equipe: { court: "Équipe nommée", texte: "Les personnes qui dirigent ou réalisent les projets sont nommées sur une page de présentation (les mentions légales ne comptent pas)." },
  client: { court: "Client nommé", texte: "Au moins un client nommé pour un projet d'IA ou d'automatisation. Les sites web, visuels et contenus ne comptent pas." },
  delai: { court: "Délai annoncé", texte: "Un délai chiffré est donné pour un premier projet. « Quelques semaines » ne compte pas." },
  suivi: { court: "Suivi décrit", texte: "Le site décrit ce qui se passe après la mise en service : maintenance, corrections ou accompagnement." },
  local: { court: "Adresse locale", texte: "L'agence publie une adresse à Montpellier ou dans l'Hérault." },
} as const;

export type CritereId = keyof typeof CRITERES;
export const GRILLE_FRANCE: readonly CritereId[] = ["pme", "prix", "equipe", "client", "delai", "suivi"];
export const GRILLE_MONTPELLIER: readonly CritereId[] = [...GRILLE_FRANCE, "local"];

export type Agence = {
  id: string;
  nom: string;
  url: string;
  ville: string;
  specialite: string;
  clients: string;
  outils: string;
  /** `null` : aucun prix sur le site au jour du relevé. */
  prix: string | null;
  delai: string | null;
  remplis: readonly CritereId[];
  presentation: string;
  vigilance: string;
  pourQui: string;
  sources: readonly { label: string; url: string }[];
};

const TIMEVO_BASE = {
  id: "timevo",
  nom: "Timevo",
  url: "https://www.timevo.io/fr",
  ville: "Thonon-les-Bains (74)",
  specialite: "Automatisations sur mesure, agents IA, contenu",
  clients: "PME de 6 à 50 personnes",
  outils: "n8n, agents IA, CRM et logiciels du client",
  prix: null,
  delai: "2 à 3 semaines",
  remplis: ["pme", "equipe", "delai", "suivi"],
  sources: [
    { label: "Offre et délais", url: "https://www.timevo.io/fr/solutions/automatisation" },
    { label: "Réalisations", url: "https://www.timevo.io/fr/realisations" },
  ],
} as const;

export const AGENCES_FRANCE: readonly Agence[] = [
  {
    id: "foxpilot",
    nom: "Foxpilot",
    url: "https://foxpilot.io",
    ville: "Montpellier (34)",
    specialite: "Automatisations, agents IA, diagnostic et formation",
    clients: "PME, ETI et collectivités",
    outils: "n8n, Make, Copilot, ChatGPT, Claude",
    prix: "500 € HT (automatisation simple)",
    delai: "1 à 2 semaines (automatisation simple)",
    remplis: ["pme", "prix", "equipe", "client", "delai", "suivi"],
    presentation:
      "Agence créée en 2025 par Louise Condevaux et Thibaut Grillet. Sa grille de prix est l'une des plus détaillées du relevé : 500 à 1 500 € HT pour relier deux ou trois outils, 2 000 à 5 000 € HT avec une part d'IA, 5 000 à 15 000 € HT pour plusieurs processus. Elle se dit expert agréé Bpifrance pour le Diag Data IA et nomme quatre clients, dont MISSO, équipé d'un assistant IA branché sur sa base FileMaker.",
    vigilance: "La maintenance est chiffrée à part du prix de mise en place. Sur les quatre clients nommés, un seul l'est pour un outil IA intégré à son logiciel ; les autres missions portent surtout sur la formation et le diagnostic.",
    pourQui: "Une PME qui veut un ordre de prix avant le premier appel, ou un diagnostic subventionné.",
    sources: [
      { label: "Tarifs", url: "https://foxpilot.io/tarifs" },
      { label: "Études de cas", url: "https://foxpilot.io/etudes-de-cas" },
    ],
  },
  {
    id: "hyperstack",
    nom: "Hyperstack Studio",
    url: "https://www.hyperstack.studio",
    ville: "Paris, Nantes, Angers",
    specialite: "Automatisation, agents IA, data et applications métier",
    clients: "PME et ETI",
    outils: "n8n, Make, Airtable, BigQuery, Claude",
    prix: "2 000 € HT (flux entre deux outils)",
    delai: "2 à 4 semaines (premier module)",
    remplis: ["pme", "prix", "equipe", "client", "delai", "suivi"],
    presentation:
      "Studio créé en 2023 et présidé par Louis Adam, référencé parmi les partenaires de n8n. Un agent IA sur mesure démarre à 5 000 € HT, plus 150 à 300 € par mois d'hébergement. Parmi les cas nommés : Dargency, courtier en assurance, dont le rapprochement mensuel entre quittances et virements est passé d'une journée à moins de 20 minutes, selon l'agence.",
    vigilance: "Le suivi d'un agent IA est facturé en plus (425 € HT la demi-journée). L'agence compte aussi des multinationales parmi ses clients.",
    pourQui: "Une PME dont le sujet mêle automatisation et données dispersées.",
    sources: [
      { label: "Automatisation et prix", url: "https://www.hyperstack.studio/automatisation-agents-ia" },
      { label: "Équipe", url: "https://www.hyperstack.studio/a-propos" },
    ],
  },
  {
    id: "koino",
    nom: "Koïno",
    url: "https://www.koino.fr",
    ville: "Paris",
    specialite: "Conseil IA et data, agents IA, intégration n8n et Copilot Studio",
    clients: "PME et ETI, ainsi que grands groupes",
    outils: "n8n, Power Automate, Copilot Studio",
    prix: "7 200 € HT (deux automatisations n8n)",
    delai: "4 à 5 semaines (audit et premiers agents)",
    remplis: ["pme", "prix", "equipe", "client", "delai", "suivi"],
    presentation:
      "Cabinet créé en 2021 par Simon Liu et Maxence Morin, qui annonce vingt-cinq ingénieurs et plus de 180 projets. Ses offres sont décrites par format, durée et prix : l'audit suivi des premiers agents coûte de 9 000 à 10 800 € HT. Chez Piper-Heidsieck, le traitement des factures est passé d'une heure à dix minutes par jour, selon le cabinet.",
    vigilance: "Le prix du premier projet est parmi les plus élevés du relevé. Sa page d'offres s'adresse aux PME et aux ETI, mais ses clients comptent aussi des grands groupes.",
    pourQui: "Une PME déjà structurée ou une ETI, surtout dans l'environnement Microsoft.",
    sources: [
      { label: "Offres et prix", url: "https://www.koino.fr/offres" },
      { label: "À propos", url: "https://www.koino.fr/a-propos" },
    ],
  },
  {
    id: "naotech",
    nom: "naotech",
    url: "https://www.naotech.io",
    ville: "Ergué-Gabéric (29), Strasbourg, Paris",
    specialite: "Outils de gestion no-code, automatisations, agents IA",
    clients: "TPE, PME, collectivités",
    outils: "Airtable, Make, Softr, Notion",
    prix: "900 € HT par mois (abonnement)",
    delai: null,
    remplis: ["pme", "prix", "equipe", "client", "suivi"],
    presentation:
      "Agence fondée en 2021, dirigée par Agathe Dagorn et Nicolas Paris. Son abonnement couvre le développement, l'automatisation, la formation et la maintenance, avec un volume révisable tous les six mois. Sur son site, la dirigeante d'Aid'Habitat dit avoir automatisé la partie administrative de son entreprise.",
    vigilance: "Pas de délai chiffré pour un premier projet. Le prix publié concerne l'abonnement, pas un projet ponctuel.",
    pourQui: "Une TPE ou une PME qui préfère un forfait mensuel à un projet unique.",
    sources: [
      { label: "Abonnement", url: "https://www.naotech.io/partenaire-automatisation" },
      { label: "Équipe", url: "https://www.naotech.io/equipenaotech" },
    ],
  },
  {
    id: "nocode-factory",
    nom: "Nocode Factory",
    url: "https://www.nocodefactory.fr",
    ville: "Paris, Lyon, Marseille",
    specialite: "Sites, applications no-code, automatisation IA",
    clients: "PME et ETI mises en avant, startups et grands groupes aussi",
    outils: "n8n, Make, Airtable, Softr, Webflow, Xano",
    prix: null,
    delai: "2 à 6 semaines",
    remplis: ["pme", "equipe", "client", "delai", "suivi"],
    presentation:
      "Agence no-code dont l'automatisation est l'un des métiers, à côté des sites et des applications. Pour Orus, elle a livré en deux semaines un système de redistribution de leads avec n8n, Airtable et Softr, puis formé l'équipe pour qu'elle le fasse évoluer seule.",
    vigilance: "Aucun prix d'automatisation publié. Les sites et les applications occupent une large part des services présentés.",
    pourQui: "Une entreprise qui a besoin d'une application autant que d'une automatisation.",
    sources: [
      { label: "IA et automatisation", url: "https://www.nocodefactory.fr/ia-automatisation" },
      { label: "Cas Orus", url: "https://www.nocodefactory.fr/nos-realisations/orus" },
    ],
  },
  {
    id: "raneo",
    nom: "Raneo",
    url: "https://www.raneo.co",
    ville: "Rennes (35)",
    specialite: "Automatisations, assistants IA, ponts entre logiciels",
    clients: "PME, industrie, associations",
    outils: "n8n, Make, code, Mistral, OpenAI, Claude",
    prix: "1 900 € HT (automatisation)",
    delai: "3 à 8 semaines",
    remplis: ["pme", "prix", "equipe", "delai", "suivi"],
    presentation:
      "Agence fondée en 2026 par Louis Prochwicz et Enzo Delamarre. Le diagnostic, une demi-journée sur place, est offert. Le prix est fixe, les corrections sont gratuites pendant trois mois, puis l'accompagnement mensuel est proposé à partir de 1 000 € HT.",
    vigilance: "Pas encore de client réel publié : l'agence précise elle-même que ses exemples de projets sont des scénarios types.",
    pourQui: "Une PME, notamment industrielle, qui veut un prix fixe et une visite sur place.",
    sources: [
      { label: "Tarifs", url: "https://www.raneo.co/tarifs" },
      { label: "Exemples de projets", url: "https://www.raneo.co/cas-clients/" },
    ],
  },
  {
    id: "volteyr",
    nom: "Volteyr",
    url: "https://www.volteyr.com",
    ville: "Paris et Lyon",
    specialite: "Automatisation commerciale, agents IA, CRM",
    clients: "PME et startups",
    outils: "n8n, Make, Airtable, ChatGPT, Claude, Mistral",
    prix: null,
    delai: "3 à 4 semaines",
    remplis: ["pme", "equipe", "client", "delai", "suivi"],
    presentation:
      "Agence de deux associés, Hany Mohsen et Juan Salazar, qui annonce une cinquantaine de PME accompagnées. Ses projets tournent souvent autour des leads : qualification, relances, CRM. Wefoodtruck témoigne de la remise en place des automatisations de son site avec Make, Softr et Airtable.",
    vigilance: "Aucun prix publié sur son site. Les deux cas détaillés avec des résultats chiffrés ne nomment pas le client.",
    pourQui: "Une PME qui perd des demandes faute de les traiter à temps.",
    sources: [
      { label: "Méthode et délais", url: "https://www.volteyr.com/agence-automatisation-paris" },
      { label: "Équipe", url: "https://www.volteyr.com/a-propos" },
    ],
  },
  {
    id: "sequance",
    nom: "Sequance",
    url: "https://www.sequance.fr",
    ville: "Lyon (69)",
    specialite: "Automatisation, IA, prospection, outils métier",
    clients: "PME et ETI",
    outils: "Make, n8n, Claude",
    prix: null,
    delai: null,
    remplis: ["pme", "equipe", "client", "suivi"],
    presentation:
      "Agence de Joanny Thevenin, ancien développeur passé à l'automatisation avec Make, certifiée Qualiopi pour ses formations. Parmi ses études de cas : un outil de gestion sur mesure pour l'Atelier du Diamant, de la commande au service après-vente.",
    vigilance: "Ni prix ni délai chiffré sur le site. L'agence couvre aussi le SEO, la publicité et la prospection.",
    pourQui: "Une PME qui veut aussi former son équipe à Make, n8n ou Claude.",
    sources: [
      { label: "Agence IA", url: "https://www.sequance.fr/agence-ia/" },
      { label: "Études de cas", url: "https://www.sequance.fr/etudes-de-cas/" },
    ],
  },
  {
    id: "tensoria",
    nom: "Tensoria",
    url: "https://tensoria.fr",
    ville: "Labège, près de Toulouse (31)",
    specialite: "Agents IA et assistants documentaires (RAG) développés en Python",
    clients: "PME, ETI et éditeurs de logiciels",
    outils: "Python, MCP, Mistral, Claude",
    prix: null,
    delai: null,
    remplis: ["pme", "equipe", "client", "suivi"],
    presentation:
      "Agence d'Anas Rabhi, ingénieur IA. Elle développe elle-même ses assistants et ses agents, avec un hébergement en France si besoin. Pour Raynier, elle a automatisé l'extraction des prix fournisseurs depuis les emails. Le suivi en production est prévu dès le départ.",
    vigilance: "Projets sur devis, sans prix ni délai chiffré. L'approche est celle d'un développement sur mesure plus que d'un assemblage no-code.",
    pourQui: "Une entreprise qui veut interroger ses documents ou intégrer l'IA à un logiciel.",
    sources: [
      { label: "Présentation et FAQ", url: "https://tensoria.fr" },
      { label: "Cas clients", url: "https://tensoria.fr/cas-clients" },
    ],
  },
  {
    ...TIMEVO_BASE,
    presentation:
      "C'est l'agence qui publie cette page. Lancée en mai 2026 par Maxime Doublet et Willy Paul, elle construit des automatisations et des agents IA, puis assure la surveillance, les corrections et les évolutions. Le développement est au forfait, l'audit comprend une démonstration, et ce qui est construit appartient au client. Ses réalisations publiques sont surtout des sites, dont celui de Mon Espace Piscine, avec demande de devis en ligne.",
    vigilance: "Agence récente, deux fondateurs. Aucun prix publié : le tarif est fixé après l'audit. Aucun client nommé pour un projet d'automatisation à ce jour.",
    pourQui: "Une PME qui veut garder les mêmes interlocuteurs après la livraison et accepte une agence jeune.",
  },
  {
    id: "bienfait",
    nom: "Bienfait",
    url: "https://www.bienfait.co",
    ville: "Paris, Nantes, Marseille",
    specialite: "Centralisation des données, outils métier, automatisation",
    clients: "Entreprises de toutes tailles",
    outils: "Airtable, Make, n8n, Xano, Softr, code",
    prix: "990 € (audit), 4 900 € (projet)",
    delai: null,
    remplis: ["prix", "equipe", "suivi"],
    presentation:
      "Agence fondée en 2022, passée du no-code au développement sur mesure. Elle commence par réunir les données et ne branche l'IA qu'ensuite. La première version est au forfait : si elle prend plus de temps que prévu, le surcoût est pour l'agence. Trois formules de maintenance sont proposées, sans engagement.",
    vigilance: "Les cas clients listés sur son site ne nomment pas les entreprises. Pas de délai global chiffré. Les développements après la première version sont facturés 120 € de l'heure.",
    pourQui: "Une entreprise dont les données sont éparpillées et qui veut un prix ferme.",
    sources: [
      { label: "Offre et prix", url: "https://www.bienfait.co/notre-offre" },
      { label: "Cas clients", url: "https://www.bienfait.co/cas-client" },
    ],
  },
  {
    id: "flowt",
    nom: "Flowt",
    url: "https://flowt.fr",
    ville: "Paris",
    specialite: "Data, tableaux de bord, IA générative et agents IA",
    clients: "PME, ETI, grands comptes, secteur public",
    outils: "n8n, Make, Power BI, Tableau, LangGraph",
    prix: null,
    delai: "6 semaines (premier prototype)",
    remplis: ["client", "delai", "suivi"],
    presentation:
      "Agence data et IA présente en France et en Belgique, certifiée Qualiopi. Elle détaille vingt-deux cas clients nommés. Pour Construire Demain, organisme de formation, elle génère les factures à partir des feuilles de présence, ce qui libère environ un temps plein, selon l'agence.",
    vigilance: "Chiffrage sur devis. Une bonne part des références sont des grands comptes (EDF, L'Oréal, Decathlon).",
    pourQui: "Une ETI ou une PME dont le besoin porte d'abord sur la donnée et le pilotage.",
    sources: [
      { label: "Cas clients", url: "https://flowt.fr/cas-clients/" },
      { label: "Agence n8n et Make", url: "https://flowt.fr/technologies/agence-n8n-make/" },
    ],
  },
];

const parId = (id: string): Agence => {
  const agence = AGENCES_FRANCE.find(a => a.id === id);
  if (!agence) throw new Error(`Agence inconnue : ${id}`);
  return agence;
};

export const AGENCES_MONTPELLIER: readonly Agence[] = [
  {
    ...parId("foxpilot"),
    remplis: [...parId("foxpilot").remplis, "local"],
    pourQui: "Une PME de l'Hérault qui veut un ordre de prix avant le premier appel, ou un diagnostic subventionné.",
  },
  {
    id: "audelalia",
    nom: "Audelalia",
    url: "https://audelalia.fr",
    ville: "Hérault (Saussan)",
    specialite: "Automatisations, agents IA, logiciels SaaS sur mesure",
    clients: "PME et créateurs de SaaS",
    outils: "Laravel, OpenAI, Claude, Mistral",
    prix: "5 900 € HT (une automatisation)",
    delai: "2 semaines (une automatisation)",
    remplis: ["pme", "prix", "equipe", "client", "delai", "suivi", "local"],
    presentation:
      "Atelier de Greg Robinson, architecte IA, qui se déplace dans l'Hérault sans frais. Trois forfaits sont publiés, de la première automatisation à la première version d'un logiciel (24 900 € HT). L'agence cite notamment PinkEvent, dans l'événementiel, avec 18 heures économisées par semaine selon elle.",
    vigilance: "Une seule personne : le site présente l'équipe comme un humain entouré d'agents IA. La maintenance est en option, à partir de 350 € HT par mois.",
    pourQui: "Une PME qui veut un forfait affiché et du code sur mesure.",
    sources: [
      { label: "Tarifs", url: "https://audelalia.fr/tarifs" },
      { label: "Agence IA à Montpellier", url: "https://audelalia.fr/agence-ia-montpellier" },
    ],
  },
  {
    id: "pivtech",
    nom: "PIVTECH",
    url: "https://pivtech.fr",
    ville: "Montpellier (Port Marianne)",
    specialite: "Agents IA par abonnement, développement web et mobile",
    clients: "PME, startups, e-commerce, professions libérales",
    outils: "Next.js, TypeScript, Swift, API d'IA",
    prix: "99 € HT par mois, plus 290 € HT de mise en place",
    delai: "4 à 8 semaines (agent sur mesure)",
    remplis: ["pme", "prix", "equipe", "client", "delai", "suivi", "local"],
    presentation:
      "Société de Cyril Pivec, développeur depuis dix ans, qui est aussi l'interlocuteur du client. Les agents du catalogue se louent au mois, sans engagement. Pour FLAT NEXT, vendeur de Porsche de collection, il a livré un site trilingue et un agent IA qui améliore et traduit les annonces.",
    vigilance: "Une seule personne. L'activité couvre aussi les sites et les applications mobiles, et les projets publiés relèvent surtout du développement.",
    pourQui: "Une petite entreprise qui veut tester un agent sur une tâche avec un budget mensuel limité.",
    sources: [
      { label: "Tarifs", url: "https://pivtech.fr/tarifs" },
      { label: "Agence IA à Montpellier", url: "https://pivtech.fr/agence-ia-montpellier" },
    ],
  },
  {
    id: "djaka",
    nom: "Djaka",
    url: "https://djaka.fr",
    ville: "Montpeyroux (34)",
    specialite: "Automatisation, agents IA, chatbots, sites web, formation",
    clients: "Indépendants, TPE, PME",
    outils: "n8n, Make, Zapier",
    prix: null,
    delai: null,
    remplis: ["pme", "equipe", "suivi", "local"],
    presentation:
      "Agence fondée et dirigée par Shirley Seywert, à une trentaine de kilomètres de Montpellier. Elle se déplace dans l'Hérault, de Castelnau-le-Lez à Béziers. L'automatisation est documentée, et la maintenance, proposée dans le devis, n'est pas imposée.",
    vigilance: "Prix communiqué après un premier échange. Les avis publiés que nous avons lus portent surtout sur des sites et des identités visuelles.",
    pourQui: "Un indépendant ou une TPE qui veut une seule interlocutrice, proche et disponible sur place.",
    sources: [
      { label: "Agence IA à Montpellier", url: "https://djaka.fr/agence-ia-montpellier" },
      { label: "Automatisation", url: "https://djaka.fr/automatisation-ia" },
    ],
  },
  {
    id: "ethanolle",
    nom: "Ethanolle",
    url: "https://ethanolle.com",
    ville: "Paris (déplacements à Montpellier)",
    specialite: "Agents IA avec Claude, intégration de monday.com",
    clients: "Des PME aux grands groupes",
    outils: "Claude, monday.com, n8n, Make",
    prix: "590 € HT (audit IA)",
    delai: null,
    remplis: ["prix", "equipe", "client", "suivi"],
    presentation:
      "Agence de Léo Darmon, spécialiste de Claude et de monday.com. Elle montre l'agent sur un cas du client avant la signature, puis avance par une visio hebdomadaire. Dans l'Hérault, elle cite AADE Architectes, à Béziers, pour un suivi de projets dans monday.",
    vigilance: "Pas d'adresse à Montpellier, l'agence l'écrit elle-même : les venues sont datées et comptées dans le devis. Le délai du premier agent est fixé au devis.",
    pourQui: "Une équipe qui travaille déjà avec monday.com ou un CRM connecté.",
    sources: [{ label: "Agence IA à Montpellier", url: "https://ethanolle.com/agence-ia-montpellier" }],
  },
  {
    id: "sosyal",
    nom: "Sosyal",
    url: "https://www.sosyal.fr",
    ville: "Saint-Jean-de-Védas (34)",
    specialite: "Marketing digital, sites web, formation et automatisation IA",
    clients: "TPE et PME",
    outils: "n8n, Claude, ChatGPT",
    prix: null,
    delai: null,
    remplis: ["pme", "client", "suivi", "local"],
    presentation:
      "Marque de la société 10gital, avec une salle de formation à Saint-Jean-de-Védas. L'offre IA réunit formation, automatisations et agents, avec une prise en charge possible des formations par l'OPCO. Sosyal cite Best Concept, à Nîmes, qui estime gagner environ deux jours par semaine sur sa gestion administrative.",
    vigilance: "L'IA est un service parmi d'autres, à côté des sites, du référencement et de la publicité. Prix sur devis, équipe non présentée nommément.",
    pourQui: "Une TPE ou une PME qui veut former son équipe et garder un seul prestataire pour le web et l'IA.",
    sources: [{ label: "Agence IA à Montpellier", url: "https://www.sosyal.fr/nos-services/agence-ia-montpellier/" }],
  },
  {
    ...TIMEVO_BASE,
    ville: "Thonon-les-Bains (74), un fondateur à Montpellier",
    presentation:
      "C'est l'agence qui publie cette page. Lancée en mai 2026 par Maxime Doublet et Willy Paul, elle construit des automatisations et des agents IA, puis assure la surveillance, les corrections et les évolutions. Willy Paul, qui conçoit et livre les projets, est à Montpellier : l'audit et les étapes clés se font sur place, à Montpellier, Sète, Béziers ou Nîmes, le reste à distance.",
    vigilance: "Siège à Thonon-les-Bains : pas d'adresse publiée dans l'Hérault, ni de client montpelliérain. Agence récente, deux fondateurs, sans client nommé pour un projet d'automatisation. Prix fixé après l'audit.",
    pourQui: "Une PME de l'Hérault qui veut rencontrer la personne qui construit le système et garder les mêmes interlocuteurs après la livraison.",
    sources: [
      { label: "Page Montpellier", url: "https://www.timevo.io/fr/agence-automatisation-montpellier" },
      ...TIMEVO_BASE.sources,
    ],
  },
  {
    ...parId("flowt"),
    ville: "Paris (page dédiée à Montpellier)",
    vigilance: "Adresse à Paris ; la page consacrée à Montpellier n'indique pas d'adresse locale. Chiffrage sur devis, et une bonne part de références grands comptes.",
    sources: [
      { label: "Page Montpellier", url: "https://flowt.fr/agence-data-ia/flowt-l-agence-de-reference-data-et-ia-a-montpellier/" },
      ...parId("flowt").sources,
    ],
  },
  {
    id: "km-strategy",
    nom: "KM Strategy",
    url: "https://kmstrategy.fr",
    ville: "Montpellier (34)",
    specialite: "Visibilité locale, automatisation, outils sur mesure",
    clients: "TPE et PME, commerces, artisans",
    outils: "n8n, Make ou Zapier selon le besoin",
    prix: null,
    delai: null,
    remplis: ["pme", "suivi", "local"],
    presentation:
      "Agence créée en 2025. Elle déploie un module à la fois, au forfait, puis un pilotage mensuel sans engagement avec un bilan chaque mois. Le site répond à cinquante questions sur l'IA, les données et les engagements, et explique pourquoi les prix n'y figurent pas.",
    vigilance: "Les réalisations publiées portent sur la communication, les sites et la visibilité, pas encore sur l'automatisation. Le fondateur n'est pas nommé sur la page de présentation.",
    pourQui: "Un commerce ou un artisan qui veut d'abord être trouvé, puis gagner du temps.",
    sources: [
      { label: "FAQ", url: "https://kmstrategy.fr/faq/" },
      { label: "Réalisations", url: "https://kmstrategy.fr/realisations/" },
    ],
  },
];

export type AgenceClassee = Agence & { score: number; rang: number; exAequo: boolean };

/** Tri par critères remplis, puis alphabétique. Le rang est partagé à égalité. */
export function classer(agences: readonly Agence[], grille: readonly CritereId[]): AgenceClassee[] {
  const notees = agences.map(a => ({ ...a, score: grille.filter(c => a.remplis.includes(c)).length }));
  notees.sort((a, b) => b.score - a.score || a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }));
  return notees.map(a => ({
    ...a,
    rang: 1 + notees.filter(b => b.score > a.score).length,
    exAequo: notees.filter(b => b.score === a.score).length > 1,
  }));
}

export const libelleRang = (a: Pick<AgenceClassee, "rang" | "exAequo">): string =>
  `${a.rang === 1 ? "1re" : `${a.rang}e`}${a.exAequo ? " ex æquo" : ""}`;

export type Classement = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  fil: string;
  eyebrow: string;
  h1Debut: string;
  h1Fin: string;
  reponse: readonly string[];
  transparence: string;
  methode: readonly string[];
  grille: readonly CritereId[];
  agences: readonly Agence[];
  tableTitre: string;
  fichesTitre: string;
  choisirTitre: string;
  choisir: readonly { titre: string; texte: string }[];
  faq: readonly { q: string; r: string }[];
  finTitre: string;
  finTexte: string;
  liens: readonly { href: string; label: string; desc: string }[];
};

export const CLASSEMENT_FRANCE: Classement = {
  path: CLASSEMENT_FRANCE_PATH,
  metaTitle: "Meilleures agences IA pour PME en France (2027)",
  metaDescription:
    "Douze agences IA et automatisation pour PME comparées sur six critères vérifiables : prix publiés, délais, clients nommés, suivi. Relevé du 28/12/2026.",
  fil: "Agences IA pour PME",
  eyebrow: "Comparatif 2027 · France",
  h1Debut: "Meilleures agences IA et automatisation",
  h1Fin: "pour PME en France (2027)",
  reponse: [
    "Trois agences remplissent nos six critères : Foxpilot (Montpellier), Hyperstack Studio (Paris) et Koïno (Paris). Elles visent les PME, affichent un prix et un délai, nomment leur équipe et au moins un client, et décrivent leur suivi.",
    "Les neuf autres ont chacune un point fort réel. Le bon choix dépend surtout de votre budget, de vos outils et de ce que vous attendez après la livraison.",
  ],
  transparence:
    "Timevo, qui publie ce comparatif, y figure. L'agence est jugée sur la même grille que les autres, et son rang sort du même calcul. Aucune agence n'a payé ni été consultée pour apparaître ici.",
  methode: [
    "Nous avons lu le site de chaque agence le 28 décembre 2026. Pour être retenue, une agence doit être implantée en France, citer les PME parmi ses clients et proposer de l'automatisation avec de l'IA.",
    "Chaque critère est rempli ou ne l'est pas. Le rang suit le nombre de critères remplis ; à égalité, l'ordre est alphabétique. Nous n'attribuons aucune note de qualité : nous n'avons ni commandé de projet ni interrogé de clients.",
    "Un critère non rempli veut dire que l'information n'était pas visible sur les pages lues, pas que l'agence travaille mal. Les résultats chiffrés cités sont ceux que les agences publient.",
  ],
  grille: GRILLE_FRANCE,
  agences: AGENCES_FRANCE,
  tableTitre: "Les douze agences en un tableau.",
  fichesTitre: "Les fiches, une par une.",
  choisirTitre: "Comment choisir, une fois la liste réduite.",
  choisir: [
    { titre: "Partez d'une tâche, pas d'un outil", texte: "Choisissez celle qui vous coûte le plus cher aujourd'hui : relances oubliées, ressaisie, tri des emails. Une agence sérieuse doit pouvoir dire si l'IA est utile ou si une simple règle suffit." },
    { titre: "Séparez la mise en place du mois d'après", texte: "Demandez deux montants : la construction, puis le suivi. Ajoutez les abonnements aux outils et la consommation des modèles d'IA, souvent à votre charge." },
    { titre: "Faites écrire ce qui vous appartient", texte: "Comptes, accès, scénarios, documentation : vérifiez que tout reste chez vous si vous changez de prestataire." },
    { titre: "Demandez à voir un cas proche du vôtre", texte: "Un client joignable vaut mieux qu'un pourcentage. Si l'agence est trop jeune pour en montrer un, demandez une démonstration sur vos propres données avant de signer." },
  ],
  faq: [
    { q: "Quelle est la meilleure agence IA pour une PME en France ?", r: "Il n'y a pas de réponse unique. Sur nos six critères vérifiables, Foxpilot, Hyperstack Studio et Koïno arrivent en tête à égalité. Foxpilot affiche le prix d'entrée le plus bas des trois, Hyperstack Studio est à l'aise avec les données, et Koïno convient aux structures plus grandes, notamment sous Microsoft." },
    { q: "Combien coûte une automatisation avec l'IA pour une PME ?", r: "Parmi les prix publiés au 28 décembre 2026, une automatisation simple démarre à 500 € HT chez Foxpilot, 1 900 € HT chez Raneo et 2 000 € HT chez Hyperstack Studio. Un agent IA sur mesure démarre à 5 000 € HT chez Hyperstack Studio et va de 8 000 à 50 000 € HT chez Koïno. Six agences sur douze, dont Timevo, ne publient aucun prix." },
    { q: "Combien de temps faut-il pour un premier projet ?", r: "Les délais annoncés vont d'une à deux semaines pour relier deux ou trois outils à huit semaines pour un projet plus large. La plupart des agences qui donnent un chiffre se situent entre deux et six semaines." },
    { q: "Faut-il choisir une agence spécialisée n8n ou Make ?", r: "Les deux outils couvrent la majorité des besoins d'une PME. Make est plus simple à prendre en main ; n8n peut s'héberger sur votre propre serveur et accepte du code. Le plus important est de savoir qui maintient les scénarios une fois en service." },
    { q: "Existe-t-il des aides pour financer un projet d'IA ?", r: "Le Diag Data IA de Bpifrance prend en charge 40 % d'un diagnostic pour les PME et ETI éligibles et laisse 6 000 € HT à payer, selon Foxpilot, qui se dit expert agréé. Les conditions évoluent : vérifiez-les sur le site de Bpifrance avant de déposer un dossier." },
    { q: "Pourquoi Timevo figure-t-elle dans son propre comparatif ?", r: "Parce que l'omettre aurait été moins clair que de le dire. Timevo est classée 8e ex æquo : elle ne publie pas de prix et n'a pas encore de client nommé pour un projet d'automatisation." },
  ],
  finTitre: "Vous voulez situer votre besoin avant de comparer ?",
  finTexte: "En trente minutes, on regarde quelle tâche déléguer en premier et si une automatisation se justifie. Vous pouvez ensuite consulter n'importe quelle agence de cette liste.",
  liens: [
    { href: CLASSEMENT_MONTPELLIER_PATH, label: "Agences IA à Montpellier", desc: "Le comparatif local, avec un critère d'implantation." },
    { href: "/fr/solutions/automatisation", label: "Automatisation sur mesure", desc: "Ce que Timevo construit et ce qui est inclus." },
    { href: "/fr/solutions/agents-ia", label: "Agents IA", desc: "SAV, qualification des demandes, tri des emails." },
  ],
};

export const CLASSEMENT_MONTPELLIER: Classement = {
  path: CLASSEMENT_MONTPELLIER_PATH,
  metaTitle: "Agences IA à Montpellier : comparatif 2027",
  metaDescription:
    "Neuf agences IA implantées ou actives à Montpellier, comparées sur sept critères vérifiables : adresse, prix publiés, délais, clients. Relevé 28/12/2026.",
  fil: "Comparatif Montpellier",
  eyebrow: "Comparatif 2027 · Montpellier",
  h1Debut: "Agences IA à Montpellier :",
  h1Fin: "comparatif 2027",
  reponse: [
    "Trois agences de Montpellier et de ses environs remplissent nos sept critères : Audelalia, Foxpilot et PIVTECH. Foxpilot est une agence de conseil et d'automatisation ; les deux autres reposent sur un développeur unique.",
    "Six agences du comparatif ont une adresse publiée dans l'Hérault. Ethanolle et Flowt interviennent depuis Paris. Timevo a son siège à Thonon-les-Bains et l'un de ses deux fondateurs à Montpellier.",
  ],
  transparence:
    "Timevo, qui publie ce comparatif, y figure. L'un de ses deux fondateurs est à Montpellier, mais son siège est à Thonon-les-Bains et son site ne publie pas d'adresse dans l'Hérault : elle ne remplit donc pas le critère d'adresse. Son rang sort du même calcul que les autres. Aucune agence n'a payé ni été consultée pour apparaître ici.",
  methode: [
    "Nous sommes partis des agences visibles sur Google pour « agence IA Montpellier » et les recherches voisines, puis nous avons lu leur site le 28 décembre 2026. Sont retenues celles qui ont une adresse dans l'Hérault et une offre d'IA ou d'automatisation, et celles qui consacrent une page à Montpellier et y annoncent des interventions.",
    "Chaque critère est rempli ou ne l'est pas. Le rang suit le nombre de critères remplis ; à égalité, l'ordre est alphabétique. Nous n'attribuons aucune note de qualité : nous n'avons ni commandé de projet ni interrogé de clients.",
    "La liste n'est pas exhaustive. JoinTheLab et Impulse Lab, à Paris, ont aussi une page Montpellier. Les sites de Kokoro et de CyberyWeb n'ont pas pu être lus le jour du relevé : ces deux agences ne sont donc pas classées.",
  ],
  grille: GRILLE_MONTPELLIER,
  agences: AGENCES_MONTPELLIER,
  tableTitre: "Les neuf agences en un tableau.",
  fichesTitre: "Les fiches, une par une.",
  choisirTitre: "Agence locale ou à distance : ce qui change vraiment.",
  choisir: [
    { titre: "Quand la proximité compte", texte: "Si votre process tient à des gestes d'atelier, à du papier ou à un accueil physique, faites venir l'agence une demi-journée. Une visite montre ce qu'une visio ne montre pas." },
    { titre: "Quand elle compte moins", texte: "Pour relier un CRM, une messagerie et un logiciel de facturation, presque tout se fait à distance. Regardez plutôt le suivi et les cas déjà livrés." },
    { titre: "Une personne ou une équipe", texte: "À Montpellier, plusieurs agences reposent sur une seule personne. L'échange est direct ; demandez simplement qui prend le relais en cas d'absence." },
    { titre: "Le coût des déplacements", texte: "Audelalia les offre dans l'Hérault, Ethanolle les date et les compte dans le devis. Demandez le nombre de venues prévues et leur prix." },
  ],
  faq: [
    { q: "Quelle agence IA choisir à Montpellier ?", r: "Foxpilot pour un diagnostic et des automatisations avec une grille de prix détaillée, PIVTECH pour louer un agent IA au mois, Audelalia pour un forfait avec du code sur mesure. Djaka et KM Strategy s'adressent davantage aux indépendants, aux TPE et aux commerces." },
    { q: "Combien coûte une agence IA à Montpellier ?", r: "Au 28 décembre 2026, les prix d'entrée publiés vont de 99 € HT par mois, plus 290 € HT de mise en place, chez PIVTECH, à 5 900 € HT pour une automatisation chez Audelalia. Foxpilot annonce 500 à 1 500 € HT pour une automatisation simple. Djaka, KM Strategy, Sosyal, Flowt et Timevo ne publient pas de prix." },
    { q: "Quelles agences ont une adresse à Montpellier ou dans l'Hérault ?", r: "Foxpilot, PIVTECH et KM Strategy à Montpellier, Audelalia à Saussan, Sosyal à Saint-Jean-de-Védas et Djaka à Montpeyroux. Ethanolle et Flowt sont à Paris. Timevo a son siège à Thonon-les-Bains et un fondateur à Montpellier, sans adresse publiée sur place." },
    { q: "Timevo est-elle une agence montpelliéraine ?", r: "En partie. Le siège est à Thonon-les-Bains, en Haute-Savoie, mais Willy Paul, cofondateur chargé de la conception et de la livraison, est à Montpellier. Les rendez-vous et les étapes clés peuvent donc se faire sur place. Timevo n'a pas de client montpelliérain publié à ce jour." },
    { q: "Peut-on faire financer un projet d'IA dans l'Hérault ?", r: "Deux pistes reviennent sur les sites des agences : le Diag Data IA de Bpifrance, pour lequel Foxpilot se dit expert agréé, et l'EDIH OccitanIA, qui propose un autodiagnostic de maturité numérique, puis un appui, aux entreprises de la région, selon Ethanolle. Pour une formation, l'OPCO peut prendre en charge une partie du coût. Vérifiez les conditions à la source." },
  ],
  finTitre: "Votre entreprise est dans l'Hérault ?",
  finTexte: "En trente minutes, en visio ou sur place à Montpellier, on regarde quelle tâche déléguer en premier et si une automatisation se justifie.",
  liens: [
    { href: PAGE_MONTPELLIER, label: "Timevo à Montpellier", desc: "Ce que l'agence propose aux PME de l'Hérault." },
    { href: CLASSEMENT_FRANCE_PATH, label: "Agences IA pour PME en France", desc: "Le comparatif national, sur douze agences." },
    { href: "/fr/solutions/agents-ia", label: "Agents IA", desc: "SAV, qualification des demandes, tri des emails." },
  ],
};

export const CLASSEMENTS = [CLASSEMENT_FRANCE, CLASSEMENT_MONTPELLIER] as const;
