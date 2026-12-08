export type RealityMode = 'ra' | 'rv' | 'rm';

export interface RealitySpec {
  id: RealityMode;
  shortLabel: string;
  title: string;
  summary: string;
  hardware: string;
  immersionLabel: string;
  defaultOpacity: number;
  realWorldRatio: string;
  keyMechanism: string;
  examples: string;
}

export interface EcosystemDevice {
  id: string;
  category: 'consumer' | 'spatial' | 'professional';
  categoryLabel: string;
  name: string;
  maker: string;
  price: string;
  weight: string;
  displayType: string;
  image: string;
  headline: string;
  purpose: string;
  description: string;
  capabilities: string[];
  limitation: string;
  sourceNote: string;
}

export interface AiMlExample {
  id: string;
  title: string;
  brands: string;
  userExperience: string;
  mlMechanism: string;
  trainingData: string;
  interactiveSample: {
    inputLabel: string;
    inputValue: string;
    modelStep: string;
    outputLabel: string;
    outputValue: string;
  };
}

export interface SynergyScenario {
  id: string;
  label: string;
  contextTitle: string;
  raRole: string;
  aiRole: string;
  sensorInput: string;
  aiProcessing: string;
  hudOutput: string;
  smartphoneSteps: string[];
  smartphoneSeconds: string;
  glassesSeconds: string;
  hudPrimary: string;
  hudSecondary: string;
  hudTag: string;
}

export interface DarkSideIssue {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  concreteScenario: string;
  riskLevel: 'Critique' | 'Élevé' | 'Modéré';
  safeguard: string;
  openQuestion: string;
}

export interface HorizonScenario {
  id: 'replace' | 'companion' | 'niche';
  title: string;
  subtitle: string;
  probabilityNote: string;
  summary: string;
  conditions: string;
}

export interface VerifiedSource {
  claim: string;
  source: string;
  detail: string;
}

export const IMAGES = {
  heroGlasses: '/src/assets/images/hero_smart_glasses_1796724565000.jpg',
  povStreet: '/src/assets/images/pov_street_ar_1796724566081.jpg',
  metaRayban: '/src/assets/images/device_meta_rayban_1796724566184.jpg',
  visionPro: '/src/assets/images/device_vision_pro_1796724566932.jpg',
  proSurgical: '/src/assets/images/pro_surgical_training_1796724567538.jpg',
} as const;

export const HERO_METRICS = [
  {
    value: '3 h 47 – 4 h 37',
    label: 'Temps quotidien sur mobile',
    context: 'Moyenne mondiale · Source : DataReportal (2024–2025)',
  },
  {
    value: '186 – 205 × / j',
    label: 'Consultations du smartphone',
    context: 'Environ 1 fois toutes les 5 min éveillé · Reviews.org',
  },
  {
    value: '< 0,5 s',
    label: 'Accès à une info devant les yeux',
    context: 'Affichage optique direct sans sortir d’appareil',
  },
  {
    value: '2 TNI',
    label: 'RA/RV/RM + IA & Machine Learning',
    context: 'Deux technologies combinées dans un seul objet',
  },
];

export const REALITY_SPECS: Record<RealityMode, RealitySpec> = {
  ra: {
    id: 'ra',
    shortLabel: 'RA · Augmentée',
    title: 'Réalité Augmentée (RA)',
    summary:
      'Des informations numériques légères (flèche de guidage, sous-titres, météo) se superposent directement au monde réel sans le masquer.',
    hardware: 'Lunettes légères transparentes ou smartphone',
    immersionLabel: 'Ancrage léger sur le réel',
    defaultOpacity: 35,
    realWorldRatio: '90 % réel · 10 % virtuel',
    keyMechanism:
      'Projection optique transparente (guides d’onde) : le réel reste prioritaire et l’affichage reste périphérique.',
    examples: 'Itinéraire sur la route, traduction instantanée, affichage tête haute automobile.',
  },
  rv: {
    id: 'rv',
    shortLabel: 'RV · Virtuelle',
    title: 'Réalité Virtuelle (RV)',
    summary:
      'Tu es entièrement plongé dans un autre monde généré en 3D. Le casque isole totalement ton regard de ton environnement physique.',
    hardware: 'Casque fermé opaque + manettes haptiques',
    immersionLabel: 'Coupure totale du réel',
    defaultOpacity: 100,
    realWorldRatio: '0 % réel · 100 % virtuel',
    keyMechanism:
      'Double écran haute fréquence et suivi de tête à 6 degrés de liberté : le cerveau adopte un espace synthétique complet.',
    examples: 'Simulateurs de vol, jeux immersifs, visites architecturales avant construction.',
  },
  rm: {
    id: 'rm',
    shortLabel: 'RM · Mixte',
    title: 'Réalité Mixte (RM)',
    summary:
      'Les objets virtuels ne flottent pas seulement devant tes yeux : ils comprennent la géométrie de la pièce et interagissent avec les surfaces réelles.',
    hardware: 'Casque à caméras vidéo pass-through + capteurs LiDAR',
    immersionLabel: 'Fusion physique réel / virtuel',
    defaultOpacity: 65,
    realWorldRatio: '55 % réel · 45 % virtuel',
    keyMechanism:
      'Cartographie 3D en temps réel (mesh spatial et occlusion) : un objet virtuel peut se poser sur une table ou disparaître derrière un mur.',
    examples: 'Maquette 3D manipulable sur un bureau, écran géant ancré au mur, chirurgie guidée.',
  },
};

export const ECOSYSTEM_DEVICES: EcosystemDevice[] = [
  {
    id: 'meta-rayban',
    category: 'consumer',
    categoryLabel: 'Grand public',
    name: 'Ray-Ban Meta',
    maker: 'EssilorLuxottica & Meta',
    price: '349 € – 529 €',
    weight: '48 – 52 g',
    displayType: 'Audio ouvert + caméra 12 Mpx ultra grand-angle (sans écran intégré)',
    image: IMAGES.metaRayban,
    headline: 'Des lunettes ordinaires qui filment, écoutent et répondent à la voix.',
    purpose:
      'Elles servent à prendre des photos ou vidéos mains libres, passer des appels en audio ouvert et interroger une IA vocale sur ce que l’on regarde sans sortir son smartphone.',
    description:
      'Portées comme des montures Wayfarer ou Skyler classiques, elles embarquent une puce Snapdragon AR1 Gen1, 5 à 6 microphones et 32 Go de stockage pour capturer et analyser son environnement.',
    capabilities: [
      'Photo 12 Mpx et vidéo en point de vue subjectif sans tenir son téléphone',
      'Assistant vocal Meta AI : description d’un objet, d’un monument ou traduction audio',
      'Audio ouvert discret : on entend sa musique tout en restant attentif à la rue',
    ],
    limitation:
      'Aucun écran dans les verres sur les modèles grand public actuels : elles fonctionnent uniquement par caméra, voix et audio (les lunettes à affichage micro-LED restent à l’état de prototypes coûteux comme Meta Orion).',
    sourceNote: 'Tarifs européens et fiches techniques officielles Meta / EssilorLuxottica',
  },
  {
    id: 'apple-vision-pro',
    category: 'spatial',
    categoryLabel: 'Spatial / RM',
    name: 'Apple Vision Pro',
    maker: 'Apple',
    price: 'À partir de 3 999 €',
    weight: '600 – 650 g (+ batterie 353 g)',
    displayType: 'Double dalle micro-OLED (23 millions de pixels) + vidéo pass-through',
    image: IMAGES.visionPro,
    headline: 'Un ordinateur spatial piloté uniquement par les yeux et les doigts.',
    purpose:
      'Il sert à afficher plusieurs écrans géants flottant dans votre salon ou bureau, regarder des films en format cinéma immersif ou manipuler des objets 3D sans manette ni clavier.',
    description:
      'Des caméras filment la pièce en continu et la restituent sur deux écrans ultra-fins à plus de 4K par œil, permettant aux fenêtres numériques de rester ancrées devant un mur réel.',
    capabilities: [
      'Bureau virtuel : agrandir plusieurs fenêtres de travail tout autour de soi',
      'Navigation oculaire : regarder une icône et pincer discrètement deux doigts pour cliquer',
      'Bascule instantanée entre réalité mixte (pièce visible) et immersion totale (RV)',
    ],
    limitation:
      'Trop lourd (plus de 600 g sur le visage + batterie filaire de 353 g tenue pour ~2 h à 2 h 30) et trop cher pour être porté toute la journée dans la rue.',
    sourceNote: 'Spécifications officielles Apple France (modèle 256 Go)',
  },
  {
    id: 'pro-surgical',
    category: 'professional',
    categoryLabel: 'Chirurgie · RM',
    name: 'Casque chirurgical (ex. HoloLens 2 + SurgicalAR)',
    maker: 'Microsoft & Medivis',
    price: '3 500 €+ (système complet hospitalier)',
    weight: '~566 g',
    displayType: 'Visière optique transparente à guides d’onde holographiques',
    image: IMAGES.proSurgical,
    headline: 'Voir les organes en 3D directement sur le patient avant d’inciser.',
    purpose:
      'Il sert à projeter en 3D les scanners (IRM, scanner CT) exactement sur le corps du patient en salle d’opération, et à former les étudiants en médecine sur des modèles anatomiques sans risque.',
    description:
      'Approuvées par la FDA américaine pour l’aide chirurgicale (plateforme Medivis SurgicalAR sur HoloLens 2), ces visières évitent au chirurgien de détourner les yeux vers un écran mural pendant un geste délicat.',
    capabilities: [
      'Guidage de précision en neurochirurgie, chirurgie du rachis ou pose de cathéters',
      'Superposition millimétrée des vaisseaux sanguins et tumeurs à travers la visière transparente',
      'Formation des internes : répéter des opérations complexes avec retour anatomique immédiat',
    ],
    limitation:
      'Nécessite un calibrage rigoureux avant l’intervention et fatigue la nuque lors d’opérations très longues.',
    sourceNote: 'Documentation FDA / Medivis SurgicalAR & Microsoft HoloLens 2',
  },
  {
    id: 'pro-aviation',
    category: 'professional',
    categoryLabel: 'Aviation · RA & RM',
    name: 'Casques & visières d’aviation (HMD & simulateurs)',
    maker: 'Thales, Elbit, CAE & centres aérospatiaux (DLR)',
    price: 'Usage militaire, civil & centres de formation',
    weight: 'Variable selon casque de vol',
    displayType: 'Visière de casque collimatée à l’infini + capteurs inertiels',
    image: IMAGES.povStreet,
    headline: 'Garder les yeux hors du cockpit tout en lisant les instruments de vol.',
    purpose:
      'En vol réel, le casque affiche vitesse, altitude, horizon et trajectoire directement sur la visière du pilote ; au sol, les simulateurs en réalité mixte forment aux situations d’urgence sans faire décoller d’avion.',
    description:
      'Contrairement aux lunettes de rue, les casques de pilotes utilisent une fusion de capteurs (suivi infrarouge et filtres de Kalman étudiés notamment par le DLR allemand) pour que les repères restent parfaitement stables malgré les vibrations et accélérations.',
    capabilities: [
      'Vol tête haute : repérer une piste dans le brouillard ou la nuit grâce au relief projeté',
      'Sécurité critique : éviter de baisser la tête vers les cadrans lors des phases d’approche',
      'Simulateurs RM : mélanger de vraies commandes physiques du cockpit avec un décor extérieur virtuel',
    ],
    limitation:
      'Coût industriel très élevé et nécessité d’une latence quasi nulle pour éviter toute désorientation spatiale.',
    sourceNote: 'Travaux du DLR (German Aerospace Center) & systèmes HMD aéronautiques',
  },
];

export const AI_VS_ML_COMPARISON = [
  {
    criterion: 'Définition simple',
    ai: 'Domaine global qui cherche à faire exécuter par une machine des tâches demandant normalement une intelligence humaine (comprendre, décider, traduire).',
    ml: 'Sous-branche de l’IA où la machine apprend toute seule à partir de milliers ou millions d’exemples, sans qu’on lui écrive toutes les règles à la main.',
  },
  {
    criterion: 'Comment ça fonctionne ?',
    ai: 'Peut reposer sur des règles logiques fixes (« si X alors Y »), de l’optimisation ou sur du Machine Learning.',
    ml: 'Repère des motifs statistiques dans les données (images, sons, historiques) pour prédire ou classer un nouvel élément inconnu.',
  },
  {
    criterion: 'Image pour retenir',
    ai: 'L’objectif final : un ordinateur capable de raisonner, voir ou dialoguer.',
    ml: 'La méthode d’entraînement : apprendre par l’expérience, comme un élève qui s’exerce sur des milliers d’annales.',
  },
];

export const AI_ML_EXAMPLES: AiMlExample[] = [
  {
    id: 'voice-assistants',
    title: 'Assistants vocaux',
    brands: 'Siri · Google Assistant · Alexa',
    userExperience:
      'Vous posez une question à voix haute (« Quel temps fait-il demain à Lyon ? ») et la machine répond en langage naturel.',
    mlMechanism:
      'Deux briques de Machine Learning travaillent à la chaîne : un modèle acoustique convertit l’onde sonore en mots, puis un modèle de langage comprend l’intention derrière votre phrase.',
    trainingData:
      'Millions d’heures d’enregistrements vocaux avec accents variés et milliards de phrases annotées.',
    interactiveSample: {
      inputLabel: 'Signal audio capté',
      inputValue: '« Mets un rappel à 18 h pour acheter du pain »',
      modelStep: 'Transcription vocale + extraction intention [Rappel / 18:00]',
      outputLabel: 'Action exécutée',
      outputValue: 'Alarme programmée à 18 h 00 · Confirmation vocale',
    },
  },
  {
    id: 'live-translation',
    title: 'Traduction en direct',
    brands: 'DeepL · Google Traduction',
    userExperience:
      'Un texte ou une phrase parlée en japonais, espagnol ou allemand est instantanément traduit tout en respectant le sens de la phrase.',
    mlMechanism:
      'Les réseaux neuronaux (architecture Transformer) ne traduisent plus mot à mot : ils analysent le contexte entier de la phrase pour choisir la tournure naturelle équivalente.',
    trainingData:
      'Corpus bilingues massifs (livres, documents officiels, sous-titres alignés dans des dizaines de langues).',
    interactiveSample: {
      inputLabel: 'Phrase source détectée',
      inputValue: '« Could you tell me where the nearest metro station is? »',
      modelStep: 'Analyse contextuelle Transformer (EN → FR)',
      outputLabel: 'Traduction affichée',
      outputValue: '« Pourriez-vous m’indiquer la station de métro la plus proche ? »',
    },
  },
  {
    id: 'image-recognition',
    title: 'Reconnaissance d’images',
    brands: 'Google Lens · Face ID · Imagerie médicale',
    userExperience:
      'Une application identifie une plante, lit le texte d’un menu sur une photo ou repère une anomalie sur une radiographie.',
    mlMechanism:
      'Des réseaux neuronaux spécialisés décomposent l’image en millions de pixels, détectent d’abord des contours et textures, puis assemblent ces indices pour reconnaître l’objet.',
    trainingData:
      'Millions d’images étiquetées (« chêne », « panneau stop », « tumeur bénigne vs maligne »).',
    interactiveSample: {
      inputLabel: 'Image brute (pixels)',
      inputValue: 'Photo d’une façade en pierre + horloge monumentale',
      modelStep: 'Extraction des formes géométriques + comparaison visuelle',
      outputLabel: 'Identification',
      outputValue: 'Beffroi du XVIIe siècle · Indice de confiance 94 %',
    },
  },
  {
    id: 'recommendations',
    title: 'Recommandations Netflix & Spotify',
    brands: 'Netflix · Spotify · YouTube',
    userExperience:
      'À peine un film terminé ou une chanson écoutée, la plateforme propose exactement le titre suivant adapté à vos goûts.',
    mlMechanism:
      'Le Machine Learning combine filtrage collaboratif (comparer vos goûts avec ceux de millions d’autres utilisateurs proches) et analyse du contenu (tempo, genre, rythme, acteurs).',
    trainingData:
      'Historique de clics, durée d’écoute avant de passer un titre, pauses et favoris.',
    interactiveSample: {
      inputLabel: 'Signaux d’écoute récents',
      inputValue: '3 morceaux de jazz moderne écoutés jusqu’à la fin',
      modelStep: 'Calcul de proximité avec 50 000 profils similaires',
      outputLabel: 'Suggestion générée',
      outputValue: 'Playlist « Jazz contemporain & nu-soul » classée en 1re position',
    },
  },
];

export const SYNERGY_SCENARIOS: SynergyScenario[] = [
  {
    id: 'translation',
    label: 'Traduction en direct',
    contextTitle: 'Conversation bilingue sans baisser les yeux',
    raRole: 'Affiche des sous-titres discrets et translucides dans le verre, juste sous le visage de la personne.',
    aiRole: 'Reconnaît la langue parlée à la volée et traduit le sens exact de la phrase en moins d’une seconde.',
    sensorInput: 'Micros directionnels + caméra frontale orientée vers l’interlocuteur',
    aiProcessing: 'Reconnaissance vocale temps réel + traduction sémantique contextuelle',
    hudOutput: 'Sous-titres translucides ancrés juste sous le visage de la personne',
    smartphoneSteps: [
      'Sortir le téléphone de la poche',
      'Déverrouiller et ouvrir l’app de traduction',
      'Tendre le micro puis lire l’écran à tour de rôle',
    ],
    smartphoneSeconds: '~14 s',
    glassesSeconds: '< 1 s',
    hudPrimary: '« Excusez-moi, le train pour Lyon part bien du quai C ? »',
    hudSecondary: 'Source détectée : Italien · Sous-titre en direct',
    hudTag: 'Traduction directe',
  },
  {
    id: 'objects',
    label: 'Reconnaissance d’objets',
    contextTitle: 'Identifier ce que tu regardes (monument, plante, panneau)',
    raRole: 'Pose une étiquette flottante claire juste à côté de l’objet réel dans votre champ de vision.',
    aiRole: 'Analyse l’image captée par la mini-caméra grâce à la vision par ordinateur et résume les infos utiles.',
    sensorInput: 'Flux vidéo optique orienté dans l’axe du regard',
    aiProcessing: 'Vision par ordinateur multimodale + géolocalisation',
    hudOutput: 'Étiquette contextuelle discrète à côté de l’élément ciblé',
    smartphoneSteps: [
      'Sortir le smartphone et lancer l’appareil photo',
      'Cadrer le bâtiment ou le texte à analyser',
      'Attendre le résultat et lire sur l’écran tenu à bout de bras',
    ],
    smartphoneSeconds: '~11 s',
    glassesSeconds: '< 1 s',
    hudPrimary: 'Hôtel de Ville (1642) · Façade classée',
    hudSecondary: 'Entrée principale à 45 m sur votre droite',
    hudTag: 'Vision multimodale',
  },
  {
    id: 'assistant',
    label: 'Assistant qui répond à ce que tu regardes',
    contextTitle: 'Poser une question sur la scène réelle devant soi, mains libres',
    raRole: 'Projette la réponse ou la flèche d’orientation directement sur la route ou l’objet manipulé.',
    aiRole: 'Comprend simultanément votre question vocale et ce que filme la caméra à l’instant T.',
    sensorInput: 'Caméra subjective + question vocale naturelle (« C’est quel bâtiment ? » / « Par où tourner ? »)',
    aiProcessing: 'IA multimodale (image + voix) qui identifie le contexte exact',
    hudOutput: 'Flèche sur la route ou réponse courte en périphérie du regard',
    smartphoneSteps: [
      'Poser ses outils ou s’arrêter à vélo',
      'Sortir le téléphone pour vérifier la carte ou la notice',
      'Répéter la manipulation toutes les deux minutes',
    ],
    smartphoneSeconds: '~19 s',
    glassesSeconds: '< 0,5 s',
    hudPrimary: 'Tourner à droite dans 120 m · Piste cyclable',
    hudSecondary: 'Assistant visuel + audio actif',
    hudTag: 'Assistant visuel',
  },
  {
    id: 'social',
    label: 'Nom & mémoire sociale',
    contextTitle: 'Retrouver le prénom et le contexte d’un contact professionnel',
    raRole: 'Affiche un rappel visuel discret dans le coin supérieur du verre sans interrompre l’échange.',
    aiRole: 'Croise le contexte (événement, agenda, notes personnelles) pour extraire le bon prénom.',
    sensorInput: 'Identification consentie lors d’un événement ou rappel de contexte',
    aiProcessing: 'Croisement avec vos notes personnelles ou votre agenda',
    hudOutput: 'Rappel discret dans le coin supérieur du verre',
    smartphoneSteps: [
      'Chercher discrètement dans ses contacts ou LinkedIn',
      'Improviser une formule vague pour cacher l’oubli',
      'Relire ses messages après la conversation',
    ],
    smartphoneSeconds: '~22 s',
    glassesSeconds: '< 1 s',
    hudPrimary: 'Camille Laurent · Architecte urbaine',
    hudSecondary: 'Rencontrée au salon de Lyon (octobre)',
    hudTag: 'Rappel contextuel',
  },
];

export const DARK_SIDE_ISSUES: DarkSideIssue[] = [
  {
    id: 'privacy',
    title: 'Vie privée & captation invisible',
    kicker: 'Enjeu 01 · Espace public',
    summary:
      'Quand une caméra ressemble exactement à une paire de lunettes classiques, les passants ne savent plus s’ils sont filmés ou enregistrés.',
    concreteScenario:
      'Dans le métro ou un café, une personne filme à hauteur des yeux sans lever aucun appareil. La petite LED blanche censée prévenir l’entourage reste peu visible en plein soleil ou peut être contournée.',
    riskLevel: 'Critique',
    safeguard:
      'LED matérielle non désactivable couplée à l’alimentation du capteur, zones d’interdiction explicites (hôpitaux, vestiaires, écoles) et respect du droit à l’image.',
    openQuestion:
      'Acceptons-nous de vivre dans un espace public où chaque regard peut potentiellement enregistrer ?',
  },
  {
    id: 'facial-rec',
    title: 'Reconnaissance faciale en temps réel',
    kicker: 'Enjeu 02 · Fin de l’anonymat',
    summary:
      'En octobre 2024, le projet « I-XRAY » de deux étudiants de Harvard (AnhPhu Nguyen et Caine Ardayfio) a montré qu’en reliant des Ray-Ban Meta à une recherche faciale inversée (PimEyes) et une IA, on retrouve le nom et l’adresse d’un inconnu en quelques secondes.',
    concreteScenario:
      'Vous croisez quelqu’un dans les transports : la vidéo est envoyée vers un moteur de reconnaissance faciale puis recoupée avec des bases publiques pour afficher son identité.',
    riskLevel: 'Critique',
    safeguard:
      'Interdiction de la reconnaissance faciale sauvage dans l’UE (RGPD et AI Act européen) et verrouillage strict des API par les fabricants.',
    openQuestion:
      'L’anonymat dans la rue peut-il survivre sans règles techniques et juridiques mondiales ?',
  },
  {
    id: 'addiction',
    title: 'Capture permanente de l’attention',
    kicker: 'Enjeu 03 · Charge cognitive',
    summary:
      'Le smartphone demande au moins de le sortir de la poche. Avec un affichage permanent devant la rétine, il devient beaucoup plus difficile de « décrocher ».',
    concreteScenario:
      'Alertes, messages ou sollicitations commerciales s’affichent en surimpression au milieu d’un repas ou d’une conversation en face à face.',
    riskLevel: 'Élevé',
    safeguard:
      'Interfaces dites « calmes » (n’affichant une info que sur demande), modes silence automatiques et limitation stricte de la publicité en champ visuel.',
    openQuestion:
      'Les plateformes résisteront-elles à la tentation de monétiser chaque seconde de notre regard ?',
  },
  {
    id: 'price',
    title: 'Prix élevé & fracture technologique',
    kicker: 'Enjeu 04 · Accès & ergonomie',
    summary:
      'Miniaturiser batterie, processeur IA et optique transparente dans environ 50 grammes coûte cher : de 349 € sans écran à 3 999 € pour un casque spatial.',
    concreteScenario:
      'Seule une minorité équipée dispose d’une assistance instantanée en réunion, en voyage ou dans les études, creusant les écarts d’accès aux outils numériques.',
    riskLevel: 'Modéré',
    safeguard:
      'Baisse progressive des coûts des guides d’onde micro-LED, déport du calcul sur le téléphone et compatibilité avec les verres correcteurs.',
    openQuestion:
      'Qui pourra s’offrir cette « mémoire visuelle augmentée » au travail ou à l’université ?',
  },
];

export const HORIZON_SCENARIOS: HorizonScenario[] = [
  {
    id: 'replace',
    title: 'Remplacement majoritaire',
    subtitle: 'Les lunettes deviennent l’écran principal',
    probabilityNote: 'Scénario rupturiste · Horizon 2036',
    summary:
      'Les progrès sur les batteries, les verres transparents et la commande vocale rendent le rectangle de verre dans la poche inutile pour la majorité des tâches courantes.',
    conditions:
      'Poids inférieur à 40 g, autonomie d’une journée complète, prix accessible et acceptation sociale.',
  },
  {
    id: 'companion',
    title: 'Duo compagnon (Lunettes + Boîtier)',
    subtitle: 'Le smartphone reste le moteur silencieux',
    probabilityNote: 'Scénario jugé le plus probable',
    summary:
      'On conserve un boîtier ou smartphone dans la poche pour la batterie, la connexion réseau et les lectures longues, tandis que les lunettes gèrent l’instantané (GPS, traduction, alertes).',
    conditions:
      'Même logique que la montre connectée : elle n’a pas supprimé le téléphone, elle évite de le sortir sans cesse.',
  },
  {
    id: 'niche',
    title: 'Usage ciblé & professionnel',
    subtitle: 'Le smartphone demeure roi au quotidien',
    probabilityNote: 'Scénario de résistance culturelle',
    summary:
      'Les craintes sur la vie privée, la gêne pour ceux qui ne portent pas de lunettes et la fatigue visuelle limitent la RA/RM à la médecine, l’industrie, l’aviation et le sport.',
    conditions:
      'Restrictions dans les lieux publics et attachement à un écran qu’on peut poser sur la table.',
  },
];

export const VERIFIED_SOURCES: VerifiedSource[] = [
  {
    claim: 'Temps quotidien sur mobile (3 h 47 à 4 h 37 / jour)',
    source: 'DataReportal — Digital Global Overview Report (2024–2025)',
    detail: 'Moyenne mondiale d’utilisation d’internet sur smartphone (tous écrans confondus : ~6 h 45).',
  },
  {
    claim: '186 à 205 consultations quotidiennes du téléphone',
    source: 'Reviews.org — Cell Phone Usage Statistics (2024–2025)',
    detail: 'Enquêtes sur le nombre de vérifications journalières, soit environ 1 fois toutes les 5 minutes éveillé.',
  },
  {
    claim: 'Ray-Ban Meta (349–529 €, 48–52 g, 12 Mpx)',
    source: 'Meta / EssilorLuxottica — Fiches produits officielles Europe',
    detail: 'Puce Qualcomm Snapdragon AR1 Gen1, 32 Go, 5 à 6 micros, audio ouvert sans écran dans le verre.',
  },
  {
    claim: 'Apple Vision Pro (à partir de 3 999 €, 600–650 g, 23 Mpx)',
    source: 'Apple France — Caractéristiques techniques officielles',
    detail: 'Double dalle micro-OLED, batterie externe filaire de 353 g (autonomie 2 h à 2 h 30).',
  },
  {
    claim: 'Casques de chirurgie & visières d’aviation',
    source: 'Medivis SurgicalAR (agrément FDA sur HoloLens 2) & DLR Aerospace',
    detail: 'Projection de scanners CT/IRM sur le patient en bloc opératoire ; HMD et simulateurs à fusion de capteurs en aviation.',
  },
  {
    claim: 'IA, Machine Learning & démonstration I-XRAY (2024)',
    source: 'Architecture Transformer / Filtrage collaboratif & Projet I-XRAY (Harvard, oct. 2024)',
    detail: 'Principes documentés de traduction neuronale, recommandations et preuve de concept reliant lunettes et recherche faciale.',
  },
];
