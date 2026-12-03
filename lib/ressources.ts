/**
 * Ressource « Livret d'accueil Airbnb » (page /fr/ressources/livret-accueil-airbnb).
 *
 * Page en français uniquement : le modèle s'adresse aux conciergeries
 * françaises et n'existe qu'en français. La route /en/... renvoie 404 et la
 * page n'a pas d'alternate hreflang.
 *
 * Les fichiers sont générés par scripts/livret-accueil/build-livret.cjs.
 * Ils sont dans public/ : l'email est demandé, mais un lien direct reste
 * accessible. C'est assumé — le formulaire sert à récupérer le contact, pas
 * à protéger le fichier.
 */

export const LIVRET_PATH = "/fr/ressources/livret-accueil-airbnb";

/** Ressource « Répondre à un avis Google » et son outil d'analyse (français uniquement). */
export const AVIS_PATH = "/fr/ressources/repondre-avis-google";

export const LIVRET_FILES = {
  modele: { href: "/ressources/livret-accueil-modele.docx", label: "Modèle Word à compléter", meta: "DOCX · 4 pages" },
  exemple: { href: "/ressources/livret-accueil-exemple.pdf", label: "Exemple rempli", meta: "PDF · 4 pages" },
} as const;

/** Choix proposés dans le formulaire. Sert aussi de liste blanche côté serveur. */
export const LOGEMENTS_OPTIONS = ["1 à 5", "6 à 15", "16 à 30", "Plus de 30", "Je me lance"] as const;

export const LIVRET = {
  // Titre ≤ 51 caractères (+ « | Timevo » = 60) ; description ≤ 155. Distincte de
  // celle du générateur (GENERATEUR) pour que les deux pages ne se concurrencent pas.
  metaTitle: "Livret d'accueil Airbnb : modèle gratuit en ligne",
  metaDescription:
    "Modèle de livret d'accueil Airbnb gratuit : à créer en ligne avec votre logo et votre photo, ou en Word. Arrivée, Wi-Fi, règles, quartier, départ.",
  eyebrow: "RESSOURCE GRATUITE · CONCIERGERIES",
  h1: "Livret d'accueil Airbnb : le modèle à télécharger.",
  subtitle:
    "Le livret qu'on recommande aux conciergeries que l'on accompagne : quatre pages, tout ce qu'un voyageur cherche pendant son séjour, à compléter pour chacun de vos logements.",
  contentsH2: "Ce que contient le livret.",
  contents: [
    { title: "La première page", desc: "Adresse, horaires d'arrivée et de départ, Wi-Fi, votre contact : l'essentiel, visible d'un coup d'œil." },
    { title: "L'arrivée", desc: "Accès à l'immeuble, remise des clés, stationnement, arrivée tardive." },
    { title: "Le logement", desc: "Wi-Fi, télévision, équipements, et quoi faire en cas de souci." },
    { title: "Les règles de la maison", desc: "Capacité, calme, tabac, animaux, tri des déchets. Formulées sans ton de règlement." },
    { title: "Le quartier", desc: "Vos bonnes adresses, le quotidien, les transports : la rubrique que les voyageurs lisent le plus." },
    { title: "Le départ", desc: "Une liste à cocher avant de partir, les numéros utiles, et la demande d'avis au bon moment." },
  ],
  creerCta: "Créer mon livret en ligne",
  creerNote: "Gratuit. Le PDF vous est envoyé par email.",
  formH2: "Ou recevez le modèle Word.",
  formSubtitle: "Le Word modifiable et l'exemple rempli, en téléchargement immédiat.",
  form: {
    email: "Email professionnel",
    company: "Nom de la conciergerie",
    companyHint: "Facultatif",
    logements: "Logements gérés",
    logementsPlaceholder: "Choisir",
    consent:
      "J'accepte que Timevo utilise ces informations pour m'envoyer ce modèle et me recontacter au sujet de ma conciergerie. Je peux m'y opposer à tout moment.",
    privacy: "Politique de confidentialité",
    submit: "Télécharger le modèle",
    pending: "Envoi…",
    errorEmail: "Indiquez une adresse email valide.",
    errorConsent: "Cochez la case pour recevoir le modèle.",
    errorLogements: "Indiquez le nombre de logements.",
    successTitle: "C'est à vous.",
    successText: "Vos deux fichiers sont prêts. Remplacez les champs surlignés en jaune, ajoutez votre logo, et le livret est prêt à imprimer ou à envoyer.",
  },
  digitalH2: "Et quand le livret ne suffit plus.",
  digitalText:
    "Chez les conciergeries qu'on accompagne, ce livret devient un guide voyageur digital : un lien par séjour, en plusieurs langues, avec un assistant IA qui répond aux questions du voyageur à toute heure, à partir du contenu du livret.",
  digitalCta: "Voir l'offre conciergerie",
  digitalAlt: "Guide voyageur digital sur mobile, version de démonstration",
  digitalCaption: "Le guide voyageur, version de démonstration (données fictives).",
};

export const GENERATEUR = {
  metaTitle: "Créer son livret d'accueil Airbnb en ligne",
  metaDescription:
    "Créez votre livret d'accueil Airbnb en ligne : arrivée, Wi-Fi, règles, bonnes adresses, départ. Votre logo, votre couleur, un PDF prêt à envoyer. Gratuit.",
  h1: "Créez votre livret d'accueil.",
  subtitle:
    "Six étapes, un aperçu en direct, et un PDF à votre marque prêt à envoyer à vos voyageurs. Votre brouillon reste dans votre navigateur ; le PDF terminé vous est envoyé par email.",
  acces: {
    h2: "Avant de commencer.",
    texte: "Indiquez votre email : vous y recevrez un code pour ouvrir l'outil, puis votre livret en PDF une fois terminé.",
    consent:
      "J'accepte que Timevo utilise ces informations pour m'envoyer mon livret et me recontacter au sujet de ma conciergerie. Je peux m'y opposer à tout moment.",
    errorConsent: "Cochez la case pour recevoir votre livret.",
    errorEnvoi: "Le code n'a pas pu être envoyé. Vérifiez votre adresse, ou réessayez dans un instant.",
    submit: "Recevoir mon code",
    codeH2: "Votre code.",
    codeEnvoye: "Nous venons d'envoyer un code à 6 chiffres à",
    codeAide: "Pensez à regarder dans les indésirables.",
    codeLabel: "Code reçu par email",
    ouvrir: "Ouvrir l'outil",
    autreAdresse: "Changer d'adresse ou recevoir un nouveau code",
  },
  bridge:
    "Chez les conciergeries qu'on accompagne, ce livret devient un guide voyageur digital, multilingue, avec un assistant qui répond aux voyageurs à toute heure.",
  bridgeCta: "Voir l'offre conciergerie",
};

export const AVIS = {
  // Titre ≤ 51 caractères (+ « | Timevo »), description ≤ 155.
  metaTitle: "Répondre à un avis Google : guide et analyse",
  metaDescription:
    "Comment répondre à un avis Google, positif ou négatif, avec exemples. Et une analyse gratuite de vos avis face à vos concurrents, réponses prêtes à copier.",
  eyebrow: "RESSOURCE GRATUITE · AVIS GOOGLE",
  h1: "Répondre à un avis Google.",
  subtitle:
    "Trouvez votre fiche : voyez votre note face à vos concurrents, puis recevez l'analyse complète de vos avis, avec une réponse prête pour vos dix derniers avis restés sans réponse.",
  guideH2: "Comment répondre à un avis Google.",
  guide: [
    { titre: "Répondre à tous les avis", texte: "Les clients qui hésitent lisent vos réponses autant que les avis. Une fiche où chaque avis a sa réponse montre une entreprise présente. Répondez aussi aux avis positifs, en deux phrases." },
    { titre: "Un avis positif", texte: "Remerciez par le prénom si l'avis le donne, reprenez un détail précis de ce que le client a apprécié, et signez. Exemple : « Merci Sophie pour votre retour. Ravis que le plan de travail en chêne vous plaise autant qu'à nous. Julien, Atelier Cuisines »." },
    { titre: "Un avis négatif", texte: "Répondez vite et à froid. Remerciez, reconnaissez le point précis sans vous justifier longuement, dites ce qui change, et proposez d'en parler directement. Exemple : « Bonjour, merci pour ce retour. Trois semaines de retard sans nouvelles, ce n'est pas le suivi que nous voulons offrir. Nous prévenons désormais chaque client dès qu'un délai glisse. Appelez-moi si un point reste à reprendre. Julien »." },
    { titre: "Ce qu'il faut éviter", texte: "Une réponse copiée-collée identique partout, un ton défensif, des détails sur le client, ou une promesse de geste commercial écrite publiquement. Et laisser un avis négatif sans réponse : c'est la réponse que lisent les prochains clients." },
  ],
  bridgeH2: "Et quand les avis s'accumulent.",
  bridgeText:
    "Un agent IA peut lire chaque nouvel avis, rédiger la réponse dans le ton de votre entreprise et vous la soumettre pour validation. Vous gardez la main, sans y passer vos soirées.",
  bridgeCta: "Voir nos agents IA",
};

/** Ressource « Commission Airbnb et Booking » et son calculateur (français uniquement). */
export const COMMISSIONS_PATH = "/fr/ressources/commission-airbnb-booking";

export const COMMISSIONS = {
  // Titre ≤ 51 caractères (+ « | Timevo »), description ≤ 155 : vérifiés dans tests/commissions.
  metaTitle: "Commission Airbnb et Booking : calculateur gratuit",
  metaDescription:
    "Calculez ce que vous coûtent les commissions Airbnb et Booking sur un an, et l'écart si davantage de réservations passaient en direct. Gratuit.",
  eyebrow: "RESSOURCE GRATUITE · LOCATION SAISONNIÈRE",
  h1: "Commission Airbnb et Booking : calculez la vôtre.",
  subtitle:
    "Indiquez vos revenus de location et la part de chaque plateforme : vous voyez ce que les commissions vous coûtent sur un an, et ce que changerait une part plus grande de réservations en direct. Tout est calculé sur vos chiffres.",
  outil: {
    saisieTitre: "Vos chiffres",
    revenus: "Revenus de location sur un an (€)",
    revenusAide: "Ce que paient les voyageurs, ménage compris, hors taxe de séjour. Tous canaux confondus.",
    revenusExemple: "ex. 60 000",
    partsTitre: "D'où viennent vos réservations",
    partAirbnb: "Part Airbnb (%)",
    partBooking: "Part Booking (%)",
    partDirecte: "En direct",
    partDirecteAide: "le reste",
    tauxTitre: "Vos taux de commission",
    tauxAirbnb: "Airbnb (%)",
    tauxBooking: "Booking (%)",
    tauxPaiement: "Paiement direct (%)",
    tauxAide: "Des repères, pas vos taux : reprenez ceux de vos relevés Airbnb, de votre contrat Booking et de votre prestataire de paiement.",
    tva: "Je ne récupère pas la TVA : l'ajouter aux commissions des plateformes (20 %).",
    resultatTitre: "Commissions et frais sur un an",
    resultatVide: "Indiquez vos revenus et la part de chaque plateforme : le calcul s'affiche ici.",
    partDesRevenus: "de vos revenus",
    parMois: "par mois",
    ligneAirbnb: "Airbnb",
    ligneBooking: "Booking",
    ligneDirect: "Paiements en direct",
    surRevenus: "sur",
    net: "Il vous reste",
    scenarioTitre: "Et si davantage de réservations passaient en direct ?",
    scenarioCurseur: "Part des revenus en direct",
    scenarioCout: "Commissions et frais",
    scenarioEcart: "Écart avec aujourd'hui",
    scenarioEcartUnite: "de moins par an",
    scenarioAucun: "aucun",
    scenarioReserve: "À revenus égaux, en déplaçant les réservations d'Airbnb et de Booking au prorata. Ce calcul ne dit pas combien de réservations vous obtiendrez en direct.",
    toutDirect: "Toutes vos réservations sont déjà en direct : il ne reste que les frais de paiement.",
    erreurs: {
      revenus: "Indiquez vos revenus de location sur un an, en euros.",
      parts: "Les parts Airbnb et Booking vont de 0 à 100 %, et leur somme ne dépasse pas 100 %.",
      taux: "Un taux va de 0 à 40 %.",
      directVise: "La part en direct va de 0 à 100 %.",
    },
  },
  envoi: {
    h2: "Recevoir le détail par email.",
    texte: "Le calcul canal par canal, et plusieurs paliers de réservations en direct. À garder, ou à transmettre à votre associé ou à votre comptable.",
    email: "Email",
    logements: "Logements loués ou gérés",
    logementsPlaceholder: "Choisir",
    consent:
      "J'accepte que Timevo utilise ces informations pour m'envoyer ce calcul et me recontacter au sujet de mes locations. Je peux m'y opposer à tout moment.",
    privacy: "Politique de confidentialité",
    submit: "Recevoir le détail",
    pending: "Envoi…",
    successTitle: "C'est envoyé.",
    successText: "Le détail part à",
    successAide: "Pensez à regarder dans les indésirables.",
    refaire: "Modifier mes chiffres et renvoyer",
    erreurs: {
      email: "Indiquez une adresse email valide.",
      logements: "Indiquez le nombre de logements.",
      consent: "Cochez la case pour recevoir le détail.",
      saisie: "Vérifiez les chiffres du calcul, puis réessayez.",
      envoi: "Le mail n'a pas pu être envoyé. Vérifiez votre adresse, ou réessayez dans un instant.",
      limite: "Vous avez atteint la limite d'envois pour aujourd'hui. Vos résultats restent affichés ci-dessus.",
      indisponible: "L'envoi par email est momentanément indisponible. Vos résultats restent affichés ci-dessus.",
    },
  },
  guideH2: "Combien prennent Airbnb et Booking.",
  guide: [
    { titre: "La commission Airbnb", texte: "Airbnb facture à l'hôte des frais de service. Avec les frais uniques, ils s'élèvent à 15,5 % pour la plupart des hôtes, et le voyageur ne paie plus de frais de son côté. L'ancien modèle à frais partagés, où l'hôte payait 3 %, est supprimé progressivement. Votre taux exact figure dans le détail de chaque versement." },
    { titre: "La commission Booking", texte: "Booking.com ne publie pas de taux unique : il varie selon le pays, le type d'hébergement et l'emplacement. En France, 15 % est l'ordre de grandeur le plus souvent cité. Seul le taux inscrit dans votre contrat, visible dans l'extranet, fait foi." },
    { titre: "Sur quoi le taux s'applique", texte: "Sur le montant de la réservation : les nuits, et les frais que vous facturez en plus, le ménage par exemple. La taxe de séjour n'entre pas dans le calcul. Dans le calculateur, indiquez donc vos revenus ménage compris, hors taxe de séjour." },
    { titre: "Et la TVA", texte: "La TVA peut s'ajouter aux commissions. Si vous n'y êtes pas assujetti, vous ne la récupérez pas, et elle augmente le coût réel : une commission de 15,5 % revient alors à 18,6 % de la réservation. Une case du calculateur permet d'en tenir compte." },
    { titre: "Ce que le direct change, et ce qu'il ne change pas", texte: "Une réservation en direct ne supporte que les frais de paiement. Mais elle ne vient pas seule : il faut un site où réserver, un calendrier synchronisé avec les plateformes, et une raison pour le voyageur de revenir vers vous. Le calculateur donne l'écart de commissions à revenus égaux, rien de plus." },
  ],
  bridgeH2: "Et pour reprendre une part de direct.",
  bridgeText:
    "C'est ce qu'on construit pour les conciergeries et les loueurs : un site où réserver, branché sur votre PMS, et les messages automatiques qui gardent le contact avec vos anciens voyageurs. On construit, et on reste après.",
  bridgeCta: "Voir l'offre conciergerie",
};
