import type { Lesson, LessonReference, SubjectUnit } from '../types/curriculum';

const FR_REFS: LessonReference[] = [
  {
    title: 'AlloSchool — Français 1er BAC (3 œuvres & examens)',
    source: 'AlloSchool',
    url: 'https://www.alloschool.com/category/1ere-bac-maroc',
  },
  {
    title: '9rayti.com — Fiches de lecture & sujets corrigés 1BAC',
    source: '9rayti.com',
    url: 'https://www.9rayti.com/',
  },
  {
    title: 'Scola.ma — Cours et examens régionaux 1BAC',
    source: 'Scola.ma',
    url: 'https://scola.ma/',
  },
];

export const FRENCH_UNITS: SubjectUnit[] = [
  {
    id: 'fr-oeuvres',
    subjectId: 'french',
    title: 'Les 3 Œuvres Intégrales',
    description: 'La Boîte à Merveilles, Antigone & Le Dernier Jour d’un Condamné',
    order: 1,
  },
  {
    id: 'fr-langue',
    subjectId: 'french',
    title: 'Langue & Production Écrite',
    description: 'Figures de style, discours rapporté et plan argumentatif',
    order: 2,
  },
];

export const FRENCH_LESSONS: Lesson[] = [
  {
    id: 'fr-boite-merveilles',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'La Boîte à Merveilles',
    subtitle: 'Ahmed Sefrioui (1954) — Roman autobiographique',
    readMinutes: 6,
    summary:
      'À travers le regard sensible de Sidi Mohammed, âgé de 6 ans, Ahmed Sefrioui décrit la vie quotidienne, les traditions, les croyances et la solidarité dans la médina de Fès au début du XXe siècle.',
    sections: [
      {
        heading: 'Fiche d’identité de l’œuvre',
        bullets: [
          'Auteur : Ahmed Sefrioui (écrivain marocain d’expression française, 1915–2004).',
          'Date de publication : 1954. Courant : littérature maghrébine d’expression française.',
          'Genre : Roman autobiographique (narrateur = personnage principal à la 1re personne « je »).',
          'Lieu & époque : Dar Chouafa dans la médina de Fès, années 1920.',
          'Symbole clé : La boîte pleine d’objets ordinaires (boutons, clous, perles) qui deviennent un univers magique face à la solitude.',
        ],
      },
      {
        heading: 'Personnages essentiels',
        bullets: [
          'Sidi Mohammed : enfant rêveur, solitaire, sensible et curieux.',
          'Lalla Zoubida : mère superstitieuse, aimante, fière et très expressive.',
          'Maâlem Abdeslam : père tisserand, sage, pieux, calme et travailleur.',
          'Lalla Aïcha : amie fidèle de Lalla Zoubida, éprouvée par le second mariage de Moulay Larbi.',
          'Chouafa (Lalla Kenza) : voyante habitant le rez-de-chaussée de Dar Chouafa.',
          'Rahma & Zineb : voisines du premier étage (disparition puis fête du retour de Zineb).',
        ],
        highlight: 'Citation clé : « Le soir, quand tous dorment... je tire ma Boîte à Merveilles de dessous mon lit. »',
      },
      {
        heading: 'Thèmes fréquents à l’examen régional',
        bullets: [
          'La solitude de l’enfance et le refuge dans l’imaginaire.',
          'La superstition (marabouts, fqihs, voyantes) face à la foi sincère et rationnelle.',
          'La solidarité féminine, le voisinage et les traditions marocaines (bain maure, Achoura).',
          'La pauvreté, la dignité et la solidarité familiale après la faillite du père.',
        ],
      },
    ],
    glossary: [
      { term: 'Autobiographie', definition: 'Récit où l’auteur raconte sa propre vie (auteur = narrateur = personnage).' },
      { term: 'Msid', definition: 'École coranique traditionnelle dirigée par le fqih.' },
      { term: 'Dar Chouafa', definition: 'La maison partagée par plusieurs familles à Fès.' },
      { term: 'Chouafa', definition: 'Femme pratiquant la voyance et les rites traditionnels.' },
    ],
    examTip: 'Ne confonds jamais le narrateur enfant (qui vit les scènes avec émerveillement) et le narrateur adulte (qui raconte au passé avec recul et ironie douce).',
    references: FR_REFS,
  },
  {
    id: 'fr-boite-chapitres',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'La Boîte à Merveilles — Résumé détaillé des 12 chapitres',
    subtitle: 'Repères chronologiques pour « Situer le passage »',
    readMinutes: 6,
    summary:
      'Pour réussir la question n°1 de l’examen régional (« Situer ce passage dans l’œuvre »), maîtrise l’enchaînement des 12 chapitres.',
    sections: [
      {
        heading: 'Chapitres 1 à 6 (Hiver & Printemps)',
        bullets: [
          'Ch. 1 : Présentation de Dar Chouafa, de la solitude de l’enfant, de sa boîte et de la séance pénible au bain maure.',
          'Ch. 2 : Maladie de l’enfant; visite au sanctuaire de Sidi Ali Boughaleb; dispute entre Lalla Zoubida et Rahma.',
          'Ch. 3 : Réconciliation; disparition de Zineb puis grande joie lors de ses retrouvailles; repas offert aux mendiants.',
          'Ch. 4 : Visite chez Lalla Aïcha; récit de la trahison de Moulay Larbi par son associé Abdelkader.',
          'Ch. 5 : Mort du coiffeur Sidi Mohammed ben Tahar; préparation des lampions et chants de l’Achoura au msid.',
          'Ch. 6 : Nettoyage du msid; achat de vêtements neufs; l’histoire du petit tailleur racontée par Oncle Othman.',
        ],
      },
      {
        heading: 'Chapitres 7 à 12 (Achoura, crise & retour)',
        bullets: [
          'Ch. 7 : Fête grandiose de l’Achoura au msid et fierté de Sidi Mohammed.',
          'Ch. 8 : Visite au souk des bijoutiers; le père perd tout son capital dans la foule; atmosphère de deuil et d’angoisse.',
          'Ch. 9 : Départ de Maâlem Abdeslam pour travailler aux moissons; pauvreté et grande tristesse à la maison.',
          'Ch. 10 : Visite chez le voyant aveugle Sidi El Arafi, qui redonne courage et espoir à Lalla Zoubida.',
          'Ch. 11 : Visite chez Lalla Aïcha (nouveau mariage de Moulay Larbi); espoir et prières.',
          'Ch. 12 : Retour tant attendu du père (joie et sécurité retrouvées); Sidi Mohammed rouvre sa Boîte à Merveilles.',
        ],
      },
    ],
    glossary: [
      { term: 'Achoura', definition: 'Fête religieuse et populaire célébrée avec joie au msid et dans la médina.' },
      { term: 'Sidi El Arafi', definition: 'Voyant aveugle sage qui console et conseille Lalla Zoubida.' },
    ],
    examTip: 'Dans « Situer le passage », donne toujours : le titre, l’auteur, l’événement juste avant et l’événement principal de l’extrait.',
    references: FR_REFS,
  },
  {
    id: 'fr-antigone',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'Antigone',
    subtitle: 'Jean Anouilh (1944) — Tragédie moderne',
    readMinutes: 6,
    summary:
      'Réécriture moderne du mythe grec de Sophocle, la pièce oppose Antigone, déterminée à enterrer son frère Polynice par devoir moral, à Créon, roi de Thèbes qui défend l’ordre public et la raison d’État.',
    sections: [
      {
        heading: 'Fiche d’identité & contexte',
        bullets: [
          'Auteur : Jean Anouilh (dramaturge français, 1910–1987).',
          'Genre : Tragédie moderne mêlant fatalité antique et anachronismes (cartes, café, cigarettes, garde moderne).',
          'Contexte historique : Jouée en février 1944 à Paris sous l’Occupation allemande (symbole de résistance contre l’injustice).',
          'Structure sans actes : succession continue de scènes (Prologue → Nourrice → Ismène → Hémon → Gardes → Face-à-face Créon → Fin tragique).',
        ],
      },
      {
        heading: 'Le face-à-face central : Antigone vs Créon',
        bullets: [
          'Antigone : incarne la pureté, l’idéal, l’absolu, la loi morale/familiale et le refus du bonheur « médiocre ».',
          'Créon : incarne le pragmatisme politique, la loi humaine, l’ordre social et la nécessité de gouverner (« dire oui »).',
          'Ismène : sœur prudente et réaliste au début, qui change d’avis trop tard pour suivre Antigone.',
          'Hémon : fils de Créon et fiancé d’Antigone, qui supplie son père avant de se tuer.',
          'Dénouement : Antigone se pend dans la grotte, Hémon se suicide à ses côtés, puis la reine Eurydice se donne la mort en silence.',
        ],
        highlight: 'Phrase célèbre du Prologue : « C’est reposant, la tragédie, parce qu’on sait qu’il n’y a plus d’espoir. »',
      },
    ],
    glossary: [
      { term: 'Anachronisme', definition: 'Élément moderne inséré volontairement dans un récit antique.' },
      { term: 'Dilemme tragique', definition: 'Choix impossible entre deux devoirs ou valeurs opposés.' },
      { term: 'Prologue', definition: 'Personnage qui présente les héros et annonce la fatalité dès l’ouverture.' },
      { term: 'Raison d’État', definition: 'Intérêt supérieur de l’État qui justifie parfois des décisions sévères.' },
    ],
    examTip: 'Pour le face-à-face Antigone / Créon, relève le registre pathétique et classe clairement les arguments (loi divine/fraternelle vs ordre/loi de la cité).',
    references: FR_REFS,
  },
  {
    id: 'fr-dernier-jour',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'Le Dernier Jour d’un Condamné',
    subtitle: 'Victor Hugo (1829) — Roman à thèse',
    readMinutes: 6,
    summary:
      'Plaidoyer bouleversant contre la peine de mort : un narrateur anonyme écrit ses pensées et sa terreur durant ses dernières heures à Bicêtre, à la Conciergerie et à l’Hôtel de Ville.',
    sections: [
      {
        heading: 'Fiche d’identité & stratégie d’auteur',
        bullets: [
          'Auteur : Victor Hugo (1802–1885), écrivain engagé pour la justice sociale et l’abolition de la peine capitale.',
          'Genre : Roman à thèse sous forme de monologue intérieur / journal intime (49 chapitres courts).',
          'Anonymat volontaire : le lecteur ignore son nom et son crime exact pour s’identifier à tout être humain condamné.',
        ],
      },
      {
        heading: 'Les 3 lieux et la montée de l’angoisse',
        bullets: [
          'Bicêtre (6 semaines d’attente) : procès, idée fixe de la mort, ferrage des forçats, chanson de la jeune fille.',
          'La Conciergerie (dernier matin) : rencontre avec le friauche, toilette du condamné, visite déchirante de sa petite fille Marie qui l’appelle « Monsieur ».',
          'L’Hôtel de Ville (dernière heure) : ultime attente d’une grâce royale avant la place de Grève et l’échafaud.',
        ],
        highlight: 'Phrase obsessionnelle : « Condamné à mort ! » — revient comme un coup de marteau dans la pensée du narrateur.',
      },
      {
        heading: 'Arguments clés contre la peine de mort',
        bullets: [
          'Irréversibilité en cas d’erreur judiciaire.',
          'Atteinte à la dignité humaine et souffrance psychologique inhumaine (l’attente).',
          'La peine de mort ne répare pas le crime et ne supprime pas la criminalité.',
        ],
      },
    ],
    glossary: [
      { term: 'Roman à thèse', definition: 'Récit visant à défendre une idée politique, sociale ou morale.' },
      { term: 'Monologue intérieur', definition: 'Expression directe des pensées les plus intimes d’un personnage.' },
      { term: 'La grâce', definition: 'Décision du roi annulant ou réduisant la peine de mort.' },
      { term: 'Échafaud', definition: 'Estrade où s’exécute la condamnation à mort.' },
    ],
    examTip: 'Identifie facilement le champ lexical de la mort, de la peur et de la prison pour les questions de compréhension.',
    references: FR_REFS,
  },
  {
    id: 'fr-figures-style',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Les Figures de Style indispensables',
    subtitle: 'Langue — Questions garanties au Régional',
    readMinutes: 5,
    summary:
      'Maîtrise les 4 grandes familles (analogie, opposition, amplification, atténuation) avec des exemples précis pour sécuriser les points de langue.',
    sections: [
      {
        heading: '1. Analogie & Insistance',
        bullets: [
          'Comparaison : rapproche deux éléments avec un outil (comme, tel, semblable à). Ex. : « Ma mémoire est comme un livre ouvert. »',
          'Métaphore : comparaison sans outil. Ex. : « Cette ville est un océan de silence. »',
          'Personnification : attribue des traits humains à un objet/une idée. Ex. : « Le vent hurle sa colère. »',
          'Anaphore : répétition d’un même mot en début de phrase ou de vers.',
        ],
      },
      {
        heading: '2. Opposition, Exagération & Atténuation',
        bullets: [
          'Antithèse : deux termes opposés proches dans la phrase (ombre / lumière, vivre / mourir).',
          'Oxymore : deux termes opposés collés ensemble. Ex. : « Une obscure clarté », « un silence assourdissant ».',
          'Hyperbole : exagération forte. Ex. : « Je meurs de fatigue », « verser un torrent de larmes ».',
          'Euphémisme : adoucit une réalité brutale. Ex. : « Il nous a quittés » (= il est mort).',
          'Gradation : suite de termes en intensité croissante (ou décroissante). Ex. : « Va, cours, vole et nous venge. »',
        ],
      },
    ],
    glossary: [
      { term: 'Comparant', definition: 'L’image ou l’élément utilisé pour comparer.' },
      { term: 'Comparé', definition: 'L’élément réel dont on parle.' },
    ],
    examTip: 'Pour justifier une figure de style : nomme-la → identifie les mots clés → explique son effet (insister, émouvoir, dramatiser).',
    references: FR_REFS,
  },
  {
    id: 'fr-discours-rapporte',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Le Discours Rapporté (Direct / Indirect)',
    subtitle: 'Langue — Concordance des temps & repères',
    readMinutes: 5,
    summary:
      'Transformer une phrase du discours direct au discours indirect (ou inversement) revient dans presque tous les examens régionaux.',
    sections: [
      {
        heading: 'Changements de temps (verbe introducteur au passé)',
        bullets: [
          'Présent → Imparfait (« je viens » → il a dit qu’il venait).',
          'Passé composé → Plus-que-parfait (« j’ai lu » → qu’il avait lu).',
          'Futur simple → Conditionnel présent (« je partirai » → qu’il partirait).',
          'Impératif → de + infinitif (« Viens ! » → lui ordonna de venir).',
          'Question fermée → si (« Viens-tu ? » → il lui demanda s’il venait).',
        ],
      },
      {
        heading: 'Indicateurs de temps et de lieu',
        bullets: [
          'Aujourd’hui → ce jour-là | Hier → la veille | Demain → le lendemain.',
          'Ce soir → ce soir-là | L’année prochaine → l’année suivante.',
          'Ici → là | Maintenant → alors / à ce moment-là.',
        ],
      },
    ],
    glossary: [
      { term: 'Verbe introducteur', definition: 'Verbe comme dire, déclarer, demander qui introduit les paroles.' },
      { term: 'Concordance des temps', definition: 'Adaptation obligatoire des temps verbaux quand le verbe introducteur est au passé.' },
    ],
    examTip: 'Après ta transformation, vérifie 4 points : pronoms personnels, temps verbaux, adverbes spatio-temporels et disparition des guillemets.',
    references: FR_REFS,
  },
  {
    id: 'fr-production-ecrite',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Réussir la Production Écrite (10 pts)',
    subtitle: 'Méthodologie du texte argumentatif',
    readMinutes: 5,
    summary:
      'Une structure claire (Introduction → Thèse / Antithèse → Conclusion) avec des exemples précis des 3 œuvres et des connecteurs logiques rapporte l’essentiel des points.',
    sections: [
      {
        heading: 'Le plan dialectique en 4 paragraphes',
        bullets: [
          'Introduction : phrase d’accroche générale + reformulation du sujet + problématique sous forme de question.',
          'Développement 1 (Thèse) : 2 arguments clairs + exemples concrets (ex. : Antigone, Sidi Mohammed, le condamné).',
          'Développement 2 (Antithèse / Nuance) : « Certes... mais... » avec 2 arguments opposés et exemples.',
          'Conclusion : bref bilan + avis personnel nuancé et argumenté.',
        ],
      },
      {
        heading: 'Connecteurs logiques à mémoriser',
        bullets: [
          'Ordre / Ajout : D’abord, De plus, En outre, Par ailleurs, Enfin.',
          'Opposition : Cependant, Néanmoins, En revanche, Toutefois, Bien que.',
          'Cause / Conséquence : Car, En effet, Par conséquent, C’est pourquoi, Ainsi.',
        ],
      },
    ],
    glossary: [
      { term: 'Problématique', definition: 'Question centrale à laquelle le texte argumentatif répond.' },
      { term: 'Connecteur logique', definition: 'Mot ou expression qui relie les idées entre elles.' },
    ],
    examTip: 'Privilégie des phrases courtes, claires et sans fautes d’accord (sujet-verbe, nom-adjectif).',
    references: FR_REFS,
  },
];
