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
    readMinutes: 5,
    summary:
      'À travers le regard sensible de Sidi Mohammed, âgé de 6 ans, Ahmed Sefrioui décrit la vie quotidienne, les traditions et la solidarité dans la médina de Fès au début du XXe siècle.',
    sections: [
      {
        heading: 'Fiche d’identité de l’œuvre',
        bullets: [
          'Auteur : Ahmed Sefrioui (écrivain marocain d’expression française, 1915–2004).',
          'Genre : Roman autobiographique (narrateur = personnage principal à la 1re personne « je »).',
          'Lieu & époque : Dar Chouafa à Fès, années 1920.',
          'Symbole clé : La boîte pleine d’objets ordinaires qui représente le refuge imaginaire face à la solitude.',
        ],
      },
      {
        heading: 'Personnages essentiels',
        bullets: [
          'Sidi Mohammed : enfant rêveur, solitaire, attaché à sa boîte.',
          'Lalla Zoubida : mère superstitieuse, aimante et expressive.',
          'Maâlem Abdeslam : père tisserand, sage, pieux et travailleur.',
          'Lalla Aïcha : amie fidèle de Lalla Zoubida, éprouvée par le second mariage de son mari.',
          'Chouafa (Lalla Kenza) : voyante habitant le rez-de-chaussée.',
        ],
        highlight: 'Épisode charnière : La perte du capital du père au souk et son départ à la campagne bouleversent la famille.',
      },
      {
        heading: 'Thèmes fréquents à l’examen régional',
        bullets: [
          'La solitude de l’enfance et le pouvoir de l’imaginaire.',
          'La superstition (marabouts, fqihs, voyantes) face à la foi sincère.',
          'La solidarité féminine et la vie traditionnelle dans la médina.',
        ],
      },
    ],
    glossary: [
      { term: 'Autobiographie', definition: 'Récit où l’auteur raconte sa propre vie (auteur = narrateur = personnage).' },
      { term: 'Msid', definition: 'École coranique traditionnelle dirigée par le fqih.' },
      { term: 'Dar Chouafa', definition: 'La maison partagée par plusieurs familles à Fès.' },
    ],
    examTip: 'Ne confonds jamais le narrateur enfant (qui vit les scènes) et le narrateur adulte (qui commente avec recul et ironie douce).',
    references: FR_REFS,
  },
  {
    id: 'fr-boite-chapitres',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'La Boîte à Merveilles — Résumé des 12 chapitres',
    subtitle: 'Repères rapides pour situer l’extrait',
    readMinutes: 5,
    summary:
      'Pour réussir la première question de l’examen régional (« Situer le passage »), mémorise la progression des événements de l’hiver jusqu’à l’été.',
    sections: [
      {
        heading: 'Chapitres 1 à 6 (Hiver & Printemps)',
        bullets: [
          'Ch. 1 : Présentation de Dar Chouafa, de la solitude de Sidi Mohammed et du bain maure.',
          'Ch. 2–3 : Visite au sanctuaire de Sidi Ali Boughaleb; disparition puis retour de Zineb.',
          'Ch. 4 : Visite chez Lalla Aïcha; le mari de cette dernière a été escroqué par son associé Abdelkader.',
          'Ch. 5–6 : Mort du coiffeur Sidi Mohammed ben Tahar; préparatifs joyeux de l’Achoura au msid.',
        ],
      },
      {
        heading: 'Chapitres 7 à 12 (Achoura, crise & retour)',
        bullets: [
          'Ch. 7 : Fête de l’Achoura et fierté de l’enfant.',
          'Ch. 8 : Achat de bracelets; le père perd tout son capital au souk des bijoutiers.',
          'Ch. 9 : Départ du père travailler aux moissons; profonde tristesse à la maison.',
          'Ch. 10–12 : Visite chez Sidi El Arafi, retour du père (soulagement) et ouverture finale sur la boîte.',
        ],
      },
    ],
    glossary: [
      { term: 'Achoura', definition: 'Fête religieuse et populaire très joyeuse au msid et dans la médina.' },
      { term: 'Sidi El Arafi', definition: 'Voyant aveugle sage qui rassure Lalla Zoubida.' },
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
    readMinutes: 5,
    summary:
      'Réécriture moderne du mythe grec de Sophocle, la pièce oppose Antigone, déterminée à enterrer son frère Polynice par devoir moral, à Créon, roi de Thèbes qui défend l’ordre et la loi.',
    sections: [
      {
        heading: 'Fiche d’identité',
        bullets: [
          'Auteur : Jean Anouilh (dramaturge français).',
          'Genre : Tragédie moderne (anachronismes : cartes, café, cigarettes).',
          'Contexte historique : Écrite et jouée en 1944 pendant l’Occupation allemande.',
          'Nœud dramatique : Créon interdit d’enterrer Polynice; Antigone transgresse la loi.',
        ],
      },
      {
        heading: 'Conflit central & dénouement',
        bullets: [
          'Antigone : incarne l’idéal, la révolte, la pureté et le refus du compromis.',
          'Créon : incarne le pragmatisme politique, la raison d’État et le devoir de gouverner.',
          'Ismène : sœur prudente qui tente d’abord de dissuader Antigone, puis accepte de la suivre.',
          'Fin tragique : Antigone se pend, Hémon se suicide, puis la reine Eurydice se donne la mort.',
        ],
        highlight: 'La tragédie moderne annonce dès le Prologue le destin inévitable des personnages.',
      },
    ],
    glossary: [
      { term: 'Anachronisme', definition: 'Élément moderne inséré volontairement dans un récit antique.' },
      { term: 'Dilemme tragique', definition: 'Choix impossible entre deux devoirs ou valeurs opposés.' },
      { term: 'Prologue', definition: 'Personnage qui présente les héros et la fatalité au début de la pièce.' },
    ],
    examTip: 'Dans le face-à-face Antigone / Créon, identifie toujours le registre pathétique et les arguments opposés (loi divine/morale vs loi humaine/politique).',
    references: FR_REFS,
  },
  {
    id: 'fr-dernier-jour',
    subjectId: 'french',
    unitId: 'fr-oeuvres',
    title: 'Le Dernier Jour d’un Condamné',
    subtitle: 'Victor Hugo (1829) — Roman à thèse',
    readMinutes: 5,
    summary:
      'Plaidoyer bouleversant contre la peine de mort : un narrateur anonyme écrit ses pensées durant ses dernières heures à Bicêtre, la Conciergerie et l’Hôtel de Ville.',
    sections: [
      {
        heading: 'Fiche d’identité & stratégie d’auteur',
        bullets: [
          'Auteur : Victor Hugo, grand défenseur de l’abolition de la peine de mort.',
          'Genre : Roman à thèse (monologue intérieur / journal intime).',
          'Pourquoi le narrateur reste anonyme ? Pour que le lecteur s’identifie à tout être humain condamné.',
        ],
      },
      {
        heading: 'Lieux et progression psychologique',
        bullets: [
          'Bicêtre : attente, souvenir de l’angoisse, ferrage des forçats, chanson de la jeune fille.',
          'La Conciergerie : visite déchirante de sa petite fille Marie (qui ne le reconnaît plus).',
          'L’Hôtel de Ville : ultime espoir de grâce royale avant l’échafaud place de Grève.',
        ],
        highlight: 'La phrase obsessionnelle « Condamné à mort ! » rythme le texte comme un coup de marteau.',
      },
    ],
    glossary: [
      { term: 'Roman à thèse', definition: 'Récit visant à défendre une idée politique, sociale ou morale.' },
      { term: 'Monologue intérieur', definition: 'Expression directe des pensées les plus intimes d’un personnage.' },
      { term: 'La grâce', definition: 'Décision du roi annulant ou réduisant la peine de mort.' },
    ],
    examTip: 'Pour la production écrite, mémorise 2 arguments pour et 2 arguments contre la peine de mort (irréversibilité, erreur judiciaire, dignité humaine vs dissuasion).',
    references: FR_REFS,
  },
  {
    id: 'fr-figures-style',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Les Figures de Style indispensables',
    subtitle: 'Langue — Questions garanties au Régional',
    readMinutes: 4,
    summary:
      'Maîtrise les figures d’analogie, d’opposition, d’exagération et d’atténuation pour gagner facilement les points de langue.',
    sections: [
      {
        heading: 'Analogie & Exagération',
        bullets: [
          'Comparaison : rapproche deux éléments avec un outil (comme, tel, semblable à).',
          'Métaphore : comparaison sans outil (Cette ville est un océan de silence).',
          'Personnification : attribue des traits humains à un objet ou une idée.',
          'Hyperbole : exagération forte (Il pleut des torrents, je meurs de fatigue).',
        ],
      },
      {
        heading: 'Opposition & Atténuation',
        bullets: [
          'Antithèse : deux mots opposés proches dans la phrase (ombre / lumière).',
          'Oxymore : deux mots opposés collés ensemble (une obscure clarté).',
          'Euphémisme : adoucit une réalité brutale (il nous a quittés = il est mort).',
          'Gradation : suite de mots en intensité croissante ou décroissante.',
        ],
      },
    ],
    glossary: [
      { term: 'Comparant', definition: 'L’image ou l’élément utilisé pour comparer.' },
      { term: 'Comparé', definition: 'L’élément réel dont on parle.' },
    ],
    examTip: 'Si tu vois « comme », « tel que » ou « pareil à », c’est une comparaison; s’il n’y a aucun outil, vérifie métaphore ou personnification.',
    references: FR_REFS,
  },
  {
    id: 'fr-discours-rapporte',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Le Discours Rapporté (Direct / Indirect)',
    subtitle: 'Langue — Concordance des temps',
    readMinutes: 4,
    summary:
      'Transformer une phrase du discours direct au discours indirect est l’un des exercices les plus fréquents à l’examen régional.',
    sections: [
      {
        heading: 'Verbe introducteur au passé : changements de temps',
        bullets: [
          'Présent → Imparfait (« je viens » → qu’il venait).',
          'Passé composé → Plus-que-parfait (« j’ai lu » → qu’il avait lu).',
          'Futur simple → Conditionnel présent (« je partirai » → qu’il partirait).',
          'Impératif → de + infinitif (« Viens ! » → lui ordonna de venir).',
        ],
      },
      {
        heading: 'Indicateurs de temps et de lieu',
        bullets: [
          'Aujourd’hui → ce jour-là | Hier → la veille | Demain → le lendemain.',
          'Ici → là | Maintenant → alors / à ce moment-là.',
        ],
      },
    ],
    glossary: [
      { term: 'Verbe introducteur', definition: 'Verbe comme dire, déclarer, demander qui introduit les paroles.' },
      { term: 'Concordance des temps', definition: 'Adaptation obligatoire des temps verbaux quand le verbe introducteur est au passé.' },
    ],
    examTip: 'Vérifie toujours 4 éléments dans ta transformation : les pronoms, les temps, les adverbes de temps/lieu, et la ponctuation.',
    references: FR_REFS,
  },
  {
    id: 'fr-production-ecrite',
    subjectId: 'french',
    unitId: 'fr-langue',
    title: 'Réussir la Production Écrite (10 pts)',
    subtitle: 'Méthodologie du texte argumentatif',
    readMinutes: 4,
    summary:
      'Une structure claire (Introduction → Thèse / Antithèse / Synthèse → Conclusion) avec des connecteurs logiques précis rapporte la majorité des points.',
    sections: [
      {
        heading: 'Le plan dialectique en 4 paragraphes',
        bullets: [
          'Introduction : phrase d’accroche + reformulation du sujet + problématique (question).',
          'Développement 1 (Thèse) : 2 arguments + exemples tirés des œuvres ou du vécu.',
          'Développement 2 (Antithèse) : nuance ou point de vue opposé avec « Certes... mais... ».',
          'Conclusion : bilan court + avis personnel mesuré.',
        ],
      },
      {
        heading: 'Connecteurs logiques utiles',
        bullets: [
          'Ajout : D’abord, De plus, En outre, Enfin.',
          'Opposition : Cependant, Néanmoins, En revanche, Toutefois.',
          'Conséquence : Par conséquent, C’est pourquoi, Ainsi.',
        ],
      },
    ],
    glossary: [
      { term: 'Problématique', definition: 'Question centrale à laquelle le texte argumentatif répond.' },
      { term: 'Connecteur logique', definition: 'Mot ou expression qui relie les idées entre elles.' },
    ],
    examTip: 'Évite les phrases trop longues : mieux vaut des phrases courtes, justes et ponctuées que des phrases compliquées pleines d’erreurs.',
    references: FR_REFS,
  },
];
