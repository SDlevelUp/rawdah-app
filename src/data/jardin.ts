// Données du jardin d'apprentissage (section « Mon jardin »).
// Texte arabe et racines : Quranic Arabic Corpus, version 0.4 (corpus.quran.com).
// Traduction mot à mot : « Traduction mot à mot du Coran » du Dr Usama Nonnenmacher
// (https://github.com/DrUsamaN/CoranMot), reprise telle quelle comme l'auteur le demande.
// Les versets sont recomposés mot par mot. Le « sens » court de chaque racine est un
// résumé à faire valider par une personne qui enseigne l'arabe.
// Généré le 2026-12-26.

export type JardinMot = { ar: string; fr: string };

export type JardinVerset = {
  surah: number;
  ayah: number;
  words: JardinMot[];
  // Index des mots du verset qui viennent de la racine.
  cible: number[];
};

export type JardinRacine = {
  root: string;
  letters: string;
  sens: string;
  // Nombre d'occurrences de la racine dans le Coran (Quranic Arabic Corpus).
  count: number;
  // Étape 1 et 2 : verset écouté, puis mot découvert.
  ecoute: JardinVerset;
  // Étape 3 : autre sourate où retrouver la racine.
  retrouve: JardinVerset;
};

export const jardinSource = {
  traduction: "Traduction mot à mot du Coran",
  auteur: "Dr Usama Nonnenmacher",
  lien: "https://github.com/DrUsamaN/CoranMot",
  racines: "Quranic Arabic Corpus",
};

export const nomsSourates: Record<number, string> = {
  1: "Al-Fatiha",
  2: "Al-Baqara",
  21: "Al-Anbiya",
  35: "Fatir",
  36: "Ya-Sin",
  47: "Muhammad",
  51: "Adh-Dhariyat",
  52: "At-Tur",
  53: "An-Najm",
  54: "Al-Qamar",
  55: "Ar-Rahman",
  56: "Al-Waqi’a",
  67: "Al-Mulk",
  68: "Al-Qalam",
  69: "Al-Haqqa",
  70: "Al-Ma’arij",
  71: "Nuh",
  74: "Al-Muddaththir",
  75: "Al-Qiyama",
  77: "Al-Mursalat",
  78: "An-Naba",
  79: "An-Nazi’at",
  80: "’Abasa",
  81: "At-Takwir",
  83: "Al-Mutaffifin",
  84: "Al-Inshiqaq",
  85: "Al-Buruj",
  86: "At-Tariq",
  87: "Al-A’la",
  88: "Al-Ghashiya",
  89: "Al-Fajr",
  91: "Ash-Shams",
  92: "Al-Layl",
  93: "Ad-Duha",
  95: "At-Tin",
  96: "Al-Alaq",
  98: "Al-Bayyina",
  99: "Az-Zalzala",
  100: "Al-’Adiyat",
  104: "Al-Humaza",
  109: "Al-Kafirun",
  110: "An-Nasr",
  112: "Al-Ikhlas",
  114: "An-Nas",
};

// Parterre « Ma salat » : les 8 racines d'Al-Fatiha, dans l'ordre des arrosages.
export const parterreSalat: JardinRacine[] = [
  {
    root: "رحم",
    letters: "ر ح م",
    sens: "miséricorde",
    count: 339,
    ecoute: {
      surah: 1,
      ayah: 3,
      words: [
        {
          ar: "ٱلرَّحْمَٰنِ",
          fr: "L’Extrêmement Miséricordieux en Son Essence,",
        },
        {
          ar: "ٱلرَّحِيمِ",
          fr: "Le Très Miséricordieux dans Ses Actions,",
        },
      ],
      cible: [0, 1],
    },
    retrouve: {
      surah: 21,
      ayah: 107,
      words: [
        {
          ar: "وَمَآ",
          fr: "Et ne pas",
        },
        {
          ar: "أَرْسَلْنَٰكَ",
          fr: "Nous t’avons envoyé",
        },
        {
          ar: "إِلَّا",
          fr: "sauf",
        },
        {
          ar: "رَحْمَةً",
          fr: "(en tant que) miséricorde",
        },
        {
          ar: "لِّلْعَٰلَمِينَ",
          fr: "pour toutes les générations de chaque créature.",
        },
      ],
      cible: [3],
    },
  },
  {
    root: "حمد",
    letters: "ح م د",
    sens: "louange",
    count: 68,
    ecoute: {
      surah: 1,
      ayah: 2,
      words: [
        {
          ar: "ٱلْحَمْدُ",
          fr: "Tous les compliments",
        },
        {
          ar: "لِلَّهِ",
          fr: "(appartiennent) à Allâh,",
        },
        {
          ar: "رَبِّ",
          fr: "(Le) Maître",
        },
        {
          ar: "ٱلْعَٰلَمِينَ",
          fr: "(de) toutes les générations de chaque créature,",
        },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 110,
      ayah: 3,
      words: [
        {
          ar: "فَسَبِّحْ",
          fr: "alors déclare La Perfection",
        },
        {
          ar: "بِحَمْدِ",
          fr: "avec (les) compliments",
        },
        {
          ar: "رَبِّكَ",
          fr: "(de) ton Maître",
        },
        {
          ar: "وَٱسْتَغْفِرْهُ",
          fr: "et demande-Lui pardon.",
        },
        {
          ar: "إِنَّهُۥ",
          fr: "Certes, Il",
        },
        {
          ar: "كَانَ",
          fr: "est",
        },
        {
          ar: "تَوَّابًۢا",
          fr: "très accueillant au repentir.",
        },
      ],
      cible: [1],
    },
  },
  {
    root: "ربب",
    letters: "ر ب ب",
    sens: "maître",
    count: 980,
    ecoute: {
      surah: 1,
      ayah: 2,
      words: [
        {
          ar: "ٱلْحَمْدُ",
          fr: "Tous les compliments",
        },
        {
          ar: "لِلَّهِ",
          fr: "(appartiennent) à Allâh,",
        },
        {
          ar: "رَبِّ",
          fr: "(Le) Maître",
        },
        {
          ar: "ٱلْعَٰلَمِينَ",
          fr: "(de) toutes les générations de chaque créature,",
        },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 114,
      ayah: 1,
      words: [
        {
          ar: "قُلْ",
          fr: "Dis :",
        },
        {
          ar: "أَعُوذُ",
          fr: "« Je cherche refuge",
        },
        {
          ar: "بِرَبِّ",
          fr: "auprès du Maître",
        },
        {
          ar: "ٱلنَّاسِ",
          fr: "(des) gens,",
        },
      ],
      cible: [2],
    },
  },
  {
    root: "علم",
    letters: "ع ل م",
    sens: "savoir",
    count: 854,
    ecoute: {
      surah: 1,
      ayah: 2,
      words: [
        {
          ar: "ٱلْحَمْدُ",
          fr: "Tous les compliments",
        },
        {
          ar: "لِلَّهِ",
          fr: "(appartiennent) à Allâh,",
        },
        {
          ar: "رَبِّ",
          fr: "(Le) Maître",
        },
        {
          ar: "ٱلْعَٰلَمِينَ",
          fr: "(de) toutes les générations de chaque créature,",
        },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 96,
      ayah: 5,
      words: [
        {
          ar: "عَلَّمَ",
          fr: "a enseigné",
        },
        {
          ar: "ٱلْإِنسَٰنَ",
          fr: "l’humain",
        },
        {
          ar: "مَا",
          fr: "ce que",
        },
        {
          ar: "لَمْ",
          fr: "ne pas",
        },
        {
          ar: "يَعْلَمْ",
          fr: "il a su.",
        },
      ],
      cible: [0, 4],
    },
  },
  {
    root: "ملك",
    letters: "م ل ك",
    sens: "royauté",
    count: 206,
    ecoute: {
      surah: 1,
      ayah: 4,
      words: [
        {
          ar: "مَٰلِكِ",
          fr: "(Le) Possesseur",
        },
        {
          ar: "يَوْمِ",
          fr: "(du) Jour",
        },
        {
          ar: "ٱلدِّينِ",
          fr: "(du) Jugement avec Rétribution.",
        },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 114,
      ayah: 2,
      words: [
        {
          ar: "مَلِكِ",
          fr: "(Le) Roi",
        },
        {
          ar: "ٱلنَّاسِ",
          fr: "(des) gens,",
        },
      ],
      cible: [0],
    },
  },
  {
    root: "عبد",
    letters: "ع ب د",
    sens: "adorer",
    count: 275,
    ecoute: {
      surah: 1,
      ayah: 5,
      words: [
        {
          ar: "إِيَّاكَ",
          fr: "Toi (Seul)",
        },
        {
          ar: "نَعْبُدُ",
          fr: "nous adorons",
        },
        {
          ar: "وَإِيَّاكَ",
          fr: "et (à) Toi (Seul)",
        },
        {
          ar: "نَسْتَعِينُ",
          fr: "nous demandons de l’aide.",
        },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 109,
      ayah: 2,
      words: [
        {
          ar: "لَآ",
          fr: "Ne pas",
        },
        {
          ar: "أَعْبُدُ",
          fr: "j’adore",
        },
        {
          ar: "مَا",
          fr: "ce que",
        },
        {
          ar: "تَعْبُدُونَ",
          fr: "vous adorez.",
        },
      ],
      cible: [1, 3],
    },
  },
  {
    root: "عون",
    letters: "ع و ن",
    sens: "aide",
    count: 12,
    ecoute: {
      surah: 1,
      ayah: 5,
      words: [
        {
          ar: "إِيَّاكَ",
          fr: "Toi (Seul)",
        },
        {
          ar: "نَعْبُدُ",
          fr: "nous adorons",
        },
        {
          ar: "وَإِيَّاكَ",
          fr: "et (à) Toi (Seul)",
        },
        {
          ar: "نَسْتَعِينُ",
          fr: "nous demandons de l’aide.",
        },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 2,
      ayah: 45,
      words: [
        {
          ar: "وَٱسْتَعِينُوا۟",
          fr: "Et cherchez de l’aide",
        },
        {
          ar: "بِٱلصَّبْرِ",
          fr: "à travers l’endurance",
        },
        {
          ar: "وَٱلصَّلَوٰةِ",
          fr: "et la prière.",
        },
        {
          ar: "وَإِنَّهَا",
          fr: "Et certes, elle (est)",
        },
        {
          ar: "لَكَبِيرَةٌ",
          fr: "certainement une chose difficile",
        },
        {
          ar: "إِلَّا",
          fr: "sauf",
        },
        {
          ar: "عَلَى",
          fr: "pour",
        },
        {
          ar: "ٱلْخَٰشِعِينَ",
          fr: "les humbles,",
        },
      ],
      cible: [0],
    },
  },
  {
    root: "هدي",
    letters: "ه د ي",
    sens: "guider",
    count: 316,
    ecoute: {
      surah: 1,
      ayah: 6,
      words: [
        {
          ar: "ٱهْدِنَا",
          fr: "Guide-nous",
        },
        {
          ar: "ٱلصِّرَٰطَ",
          fr: "(sur) le chemin",
        },
        {
          ar: "ٱلْمُسْتَقِيمَ",
          fr: "droit,",
        },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 2,
      ayah: 2,
      words: [
        {
          ar: "ذَٰلِكَ",
          fr: "Cela",
        },
        {
          ar: "ٱلْكِتَٰبُ",
          fr: "(est) Le Livre",
        },
        {
          ar: "لَا",
          fr: "(en Lequel il n’y a) aucun",
        },
        {
          ar: "رَيْبَ",
          fr: "doute",
        },
        {
          ar: "فِيهِ",
          fr: "en Lui,",
        },
        {
          ar: "هُدًى",
          fr: "de la guidance",
        },
        {
          ar: "لِّلْمُتَّقِينَ",
          fr: "pour les pieux,",
        },
      ],
      cible: [5],
    },
  },
];

// Invocation proposée en « lumière du soir » (pendant les règles) : extrait de 2:201.
export const invocationSoir = {
  surah: 2,
  ayah: 201,
  arabic:
    "رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ",
  translation:
    "« Notre Maître ! Donne-nous dans l’ici-bas du bien et dans l’au-delà du bien et protège-nous (du) châtiment (du) Feu. »",
  motConnu: "رَبَّنَآ",
  racineConnue: "ربب",
};

// Parterre « Les plus fréquentes » : 50 racines parmi les plus présentes du Coran
// (hors Al-Fatiha), de la plus fréquente à la moins fréquente. Versets choisis
// automatiquement : courts, de préférence dans les dernières sourates.
export const parterreFrequentes: JardinRacine[] = [
  {
    root: "أله",
    letters: "أ ل ه",
    sens: "divinité, Allah",
    count: 2851,
    ecoute: {
      surah: 112,
      ayah: 1,
      words: [
        { ar: "قُلْ", fr: "Dis :" },
        { ar: "هُوَ", fr: "« Il (est)" },
        { ar: "ٱللَّهُ", fr: "Allâh," },
        { ar: "أَحَدٌ", fr: "Un." },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 110,
      ayah: 1,
      words: [
        { ar: "إِذَا", fr: "Quand" },
        { ar: "جَآءَ", fr: "arrive" },
        { ar: "نَصْرُ", fr: "(l’)aide contre l'ennemi" },
        { ar: "ٱللَّهِ", fr: "(d’)Allâh" },
        { ar: "وَٱلْفَتْحُ", fr: "et la victoire" },
      ],
      cible: [3],
    },
  },
  {
    root: "قول",
    letters: "ق و ل",
    sens: "dire, parole",
    count: 1722,
    ecoute: {
      surah: 86,
      ayah: 13,
      words: [
        { ar: "إِنَّهُۥ", fr: "Certes, Il (est)" },
        { ar: "لَقَوْلٌ", fr: "certainement une Parole" },
        { ar: "فَصْلٌ", fr: "Décisive." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 75,
      ayah: 27,
      words: [
        { ar: "وَقِيلَ", fr: "et il est dit" },
        { ar: "مَنْ", fr: "« Qui (est)" },
        { ar: "رَاقٍ", fr: "quelqu’un qui peut soigner ? »" },
      ],
      cible: [0],
    },
  },
  {
    root: "كون",
    letters: "ك و ن",
    sens: "être, devenir",
    count: 1390,
    ecoute: {
      surah: 78,
      ayah: 19,
      words: [
        { ar: "وَفُتِحَتِ", fr: "et sera ouvert" },
        { ar: "ٱلسَّمَآءُ", fr: "le ciel" },
        { ar: "فَكَانَتْ", fr: "et deviendra ensuite" },
        { ar: "أَبْوَٰبًا", fr: "des portes" },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 56,
      ayah: 7,
      words: [
        { ar: "وَكُنتُمْ", fr: "et vous serez" },
        { ar: "أَزْوَٰجًا", fr: "des types" },
        { ar: "ثَلَٰثَةً", fr: "trois." },
      ],
      cible: [0],
    },
  },
  {
    root: "أمن",
    letters: "أ م ن",
    sens: "foi, sécurité",
    count: 879,
    ecoute: {
      surah: 81,
      ayah: 21,
      words: [
        { ar: "مُّطَاعٍ", fr: "quelqu’un qui est obéi" },
        { ar: "ثَمَّ", fr: "là-bas," },
        { ar: "أَمِينٍ", fr: "à qui la confiance est faite." },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 95,
      ayah: 3,
      words: [
        { ar: "وَهَٰذَا", fr: "et cette" },
        { ar: "ٱلْبَلَدِ", fr: "[la] région" },
        { ar: "ٱلْأَمِينِ", fr: "sûre !" },
      ],
      cible: [2],
    },
  },
  {
    root: "قوم",
    letters: "ق و م",
    sens: "droiture, se lever",
    count: 660,
    ecoute: {
      surah: 1,
      ayah: 6,
      words: [
        { ar: "ٱهْدِنَا", fr: "Guide-nous" },
        { ar: "ٱلصِّرَٰطَ", fr: "(sur) le chemin" },
        { ar: "ٱلْمُسْتَقِيمَ", fr: "droit," },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 98,
      ayah: 3,
      words: [
        { ar: "فِيهَا", fr: "(il y a) en elles" },
        { ar: "كُتُبٌ", fr: "des Écrits" },
        { ar: "قَيِّمَةٌ", fr: "Corrects." },
      ],
      cible: [2],
    },
  },
  {
    root: "أيي",
    letters: "أ ي ي",
    sens: "signe, verset",
    count: 597,
    ecoute: {
      surah: 79,
      ayah: 20,
      words: [
        { ar: "فَأَرَىٰهُ", fr: "Il lui a donc montré" },
        { ar: "ٱلْءَايَةَ", fr: "le signe" },
        { ar: "ٱلْكُبْرَىٰ", fr: "le plus grand." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 51,
      ayah: 20,
      words: [
        { ar: "وَفِى", fr: "Et (il y a) dans" },
        { ar: "ٱلْأَرْضِ", fr: "la terre" },
        { ar: "ءَايَٰتٌ", fr: "des signes" },
        { ar: "لِّلْمُوقِنِينَ", fr: "pour ceux qui sont certains" },
      ],
      cible: [2],
    },
  },
  {
    root: "أتي",
    letters: "أ ت ي",
    sens: "venir, apporter",
    count: 549,
    ecoute: {
      surah: 79,
      ayah: 15,
      words: [
        { ar: "هَلْ", fr: "Est-ce que" },
        { ar: "أَتَىٰكَ", fr: "t’est venu" },
        { ar: "حَدِيثُ", fr: "(le) récit" },
        { ar: "مُوسَىٰٓ", fr: "(de) Moïse" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 74,
      ayah: 47,
      words: [
        { ar: "حَتَّىٰٓ", fr: "jusqu’à-ce que" },
        { ar: "أَتَىٰنَا", fr: "nous est venue" },
        { ar: "ٱلْيَقِينُ", fr: "la certitude. »" },
      ],
      cible: [1],
    },
  },
  {
    root: "كفر",
    letters: "ك ف ر",
    sens: "couvrir, renier",
    count: 525,
    ecoute: {
      surah: 109,
      ayah: 1,
      words: [
        { ar: "قُلْ", fr: "Dis :" },
        { ar: "يَٰٓأَيُّهَا", fr: "« Ô" },
        { ar: "ٱلْكَٰفِرُونَ", fr: "[les] mécréants !" },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 69,
      ayah: 50,
      words: [
        { ar: "وَإِنَّهُۥ", fr: "Et certes, il (=le fait de démentir)" },
        { ar: "لَحَسْرَةٌ", fr: "(sera) certainement un regret extrême" },
        { ar: "عَلَى", fr: "pour" },
        { ar: "ٱلْكَٰفِرِينَ", fr: "les mécréants." },
      ],
      cible: [3],
    },
  },
  {
    root: "بين",
    letters: "ب ي ن",
    sens: "clarté, entre",
    count: 523,
    ecoute: {
      surah: 81,
      ayah: 23,
      words: [
        { ar: "وَلَقَدْ", fr: "Et récemment certainement" },
        { ar: "رَءَاهُ", fr: "il l’a vu" },
        { ar: "بِٱلْأُفُقِ", fr: "dans l’horizon" },
        { ar: "ٱلْمُبِينِ", fr: "clair." },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 55,
      ayah: 20,
      words: [
        { ar: "بَيْنَهُمَا", fr: "(Il y a) entre eux deux" },
        { ar: "بَرْزَخٌ", fr: "une obstruction" },
        { ar: "لَّا", fr: "(que) ne pas" },
        { ar: "يَبْغِيَانِ", fr: "elles cherchent à transgresser." },
      ],
      cible: [0],
    },
  },
  {
    root: "شيأ",
    letters: "ش ي أ",
    sens: "vouloir, chose",
    count: 519,
    ecoute: {
      surah: 80,
      ayah: 12,
      words: [
        { ar: "فَمَن", fr: "Quiconque donc" },
        { ar: "شَآءَ", fr: "veut" },
        { ar: "ذَكَرَهُۥ", fr: "peut se rappeler (de) lui -" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 78,
      ayah: 29,
      words: [
        { ar: "وَكُلَّ", fr: "Et chaque" },
        { ar: "شَىْءٍ", fr: "chose" },
        {
          ar: "أَحْصَيْنَٰهُ",
          fr: "Nous l’avons comptée jusqu'à la dernière,",
        },
        { ar: "كِتَٰبًا", fr: "(étant) écrite." },
      ],
      cible: [1],
    },
  },
  {
    root: "رسل",
    letters: "ر س ل",
    sens: "envoyer, messager",
    count: 513,
    ecoute: {
      surah: 36,
      ayah: 3,
      words: [
        { ar: "إِنَّكَ", fr: "Certes, tu (es)" },
        { ar: "لَمِنَ", fr: "certainement parmi" },
        { ar: "ٱلْمُرْسَلِينَ", fr: "Les Messagers," },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 77,
      ayah: 11,
      words: [
        { ar: "وَإِذَا", fr: "et quand" },
        { ar: "ٱلرُّسُلُ", fr: "Les Messagers" },
        { ar: "أُقِّتَتْ", fr: "auront reçu un temps." },
      ],
      cible: [1],
    },
  },
  {
    root: "يوم",
    letters: "ي و م",
    sens: "jour",
    count: 475,
    ecoute: {
      surah: 1,
      ayah: 4,
      words: [
        { ar: "مَٰلِكِ", fr: "(Le) Possesseur" },
        { ar: "يَوْمِ", fr: "(du) Jour" },
        { ar: "ٱلدِّينِ", fr: "(du) Jugement avec Rétribution." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 52,
      ayah: 11,
      words: [
        { ar: "فَوَيْلٌ", fr: "Malheur donc" },
        { ar: "يَوْمَئِذٍ", fr: "ce jour-là" },
        { ar: "لِّلْمُكَذِّبِينَ", fr: "à ceux qui dénient," },
      ],
      cible: [1],
    },
  },
  {
    root: "أرض",
    letters: "أ ر ض",
    sens: "terre",
    count: 461,
    ecoute: {
      surah: 84,
      ayah: 3,
      words: [
        { ar: "وَإِذَا", fr: "et quand" },
        { ar: "ٱلْأَرْضُ", fr: "la terre" },
        { ar: "مُدَّتْ", fr: "sera étendue" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 55,
      ayah: 10,
      words: [
        { ar: "وَٱلْأَرْضَ", fr: "Et la terre" },
        { ar: "وَضَعَهَا", fr: "Il l’a placée" },
        { ar: "لِلْأَنَامِ", fr: "pour les créatures." },
      ],
      cible: [0],
    },
  },
  {
    root: "سمو",
    letters: "س م و",
    sens: "élévation, ciel",
    count: 381,
    ecoute: {
      surah: 81,
      ayah: 11,
      words: [
        { ar: "وَإِذَا", fr: "et quand" },
        { ar: "ٱلسَّمَآءُ", fr: "le ciel" },
        { ar: "كُشِطَتْ", fr: "sera retiré" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 51,
      ayah: 7,
      words: [
        { ar: "وَٱلسَّمَآءِ", fr: "Par le ciel" },
        { ar: "ذَاتِ", fr: "possesseur" },
        { ar: "ٱلْحُبُكِ", fr: "(des) belles créations !" },
      ],
      cible: [0],
    },
  },
  {
    root: "كلل",
    letters: "ك ل ل",
    sens: "chaque, tout",
    count: 377,
    ecoute: {
      surah: 104,
      ayah: 1,
      words: [
        { ar: "وَيْلٌ", fr: "Malheur" },
        { ar: "لِّكُلِّ", fr: "à chaque" },
        { ar: "هُمَزَةٍ", fr: "grand diffamateur" },
        { ar: "لُّمَزَةٍ", fr: "qui critique [beaucoup]," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 54,
      ayah: 53,
      words: [
        { ar: "وَكُلُّ", fr: "Et chaque" },
        { ar: "صَغِيرٍ", fr: "petit" },
        { ar: "وَكَبِيرٍ", fr: "et grand (acte)" },
        { ar: "مُّسْتَطَرٌ", fr: "(est) écrit." },
      ],
      cible: [0],
    },
  },
  {
    root: "عذب",
    letters: "ع ذ ب",
    sens: "châtiment",
    count: 373,
    ecoute: {
      surah: 84,
      ayah: 24,
      words: [
        { ar: "فَبَشِّرْهُم", fr: "Annonce-leur donc bonne nouvelle" },
        { ar: "بِعَذَابٍ", fr: "d’un châtiment" },
        { ar: "أَلِيمٍ", fr: "douloureux," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 54,
      ayah: 39,
      words: [
        { ar: "فَذُوقُوا۟", fr: "« Goûtez donc" },
        { ar: "عَذَابِى", fr: "(à) Mon châtiment" },
        { ar: "وَنُذُرِ", fr: "et Mon avertissement ! »" },
      ],
      cible: [1],
    },
  },
  {
    root: "عمل",
    letters: "ع م ل",
    sens: "agir, œuvre",
    count: 360,
    ecoute: {
      surah: 99,
      ayah: 6,
      words: [
        { ar: "يَوْمَئِذٍ", fr: "Ce jour-là" },
        { ar: "يَصْدُرُ", fr: "iront" },
        { ar: "ٱلنَّاسُ", fr: "les gens" },
        { ar: "أَشْتَاتًا", fr: "(en étant) séparés" },
        { ar: "لِّيُرَوْا۟", fr: "afin qu’ils soient montrés" },
        { ar: "أَعْمَٰلَهُمْ", fr: "leurs actions." },
      ],
      cible: [5],
    },
    retrouve: {
      surah: 56,
      ayah: 24,
      words: [
        { ar: "جَزَآءًۢ", fr: "(en tant que) récompense non-diminuée" },
        { ar: "بِمَا", fr: "pour ce qu’" },
        { ar: "كَانُوا۟", fr: "ils faisaient" },
        { ar: "يَعْمَلُونَ", fr: "ils faisaient." },
      ],
      cible: [3],
    },
  },
  {
    root: "جعل",
    letters: "ج ع ل",
    sens: "faire, rendre",
    count: 346,
    ecoute: {
      surah: 78,
      ayah: 9,
      words: [
        { ar: "وَجَعَلْنَا", fr: "et avons fait" },
        { ar: "نَوْمَكُمْ", fr: "votre sommeil" },
        { ar: "سُبَاتًا", fr: "(en tant que) repos" },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 68,
      ayah: 35,
      words: [
        { ar: "أَفَنَجْعَلُ", fr: "Est-ce que Nous rendrions donc" },
        { ar: "ٱلْمُسْلِمِينَ", fr: "les musulmans" },
        { ar: "كَٱلْمُجْرِمِينَ", fr: "comme les criminels ?" },
      ],
      cible: [0],
    },
  },
  {
    root: "أنس",
    letters: "أ ن س",
    sens: "humain, gens",
    count: 338,
    ecoute: {
      surah: 114,
      ayah: 6,
      words: [
        { ar: "مِنَ", fr: "parmi" },
        { ar: "ٱلْجِنَّةِ", fr: "les djinns" },
        { ar: "وَٱلنَّاسِ", fr: "et les gens humains." },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 53,
      ayah: 24,
      words: [
        { ar: "أَمْ", fr: "Ou est-ce qu’(il y a)" },
        { ar: "لِلْإِنسَٰنِ", fr: "pour l’humain" },
        { ar: "مَا", fr: "ce qu’" },
        { ar: "تَمَنَّىٰ", fr: "il souhaite ?" },
      ],
      cible: [1],
    },
  },
  {
    root: "رأي",
    letters: "ر أ ي",
    sens: "voir",
    count: 328,
    ecoute: {
      surah: 96,
      ayah: 7,
      words: [
        { ar: "أَن", fr: "(parce) qu’" },
        { ar: "رَّءَاهُ", fr: "il se voit" },
        { ar: "ٱسْتَغْنَىٰٓ", fr: "libre de besoins." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 53,
      ayah: 19,
      words: [
        { ar: "أَفَرَءَيْتُمُ", fr: "Est-ce que vous avez donc vu" },
        { ar: "ٱللَّٰتَ", fr: "Al-Lât" },
        { ar: "وَٱلْعُزَّىٰ", fr: "et Al-ʿOuzzâ" },
      ],
      cible: [0],
    },
  },
  {
    root: "كتب",
    letters: "ك ت ب",
    sens: "écrire, livre",
    count: 319,
    ecoute: {
      surah: 84,
      ayah: 7,
      words: [
        { ar: "فَأَمَّا", fr: "Donc, quant à" },
        { ar: "مَنْ", fr: "celui qui" },
        { ar: "أُوتِىَ", fr: "aura reçu" },
        { ar: "كِتَٰبَهُۥ", fr: "son livre" },
        { ar: "بِيَمِينِهِۦ", fr: "dans sa main droite," },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 56,
      ayah: 78,
      words: [
        { ar: "فِى", fr: "dans" },
        { ar: "كِتَٰبٍ", fr: "un Livre" },
        { ar: "مَّكْنُونٍ", fr: "Protégé" },
      ],
      cible: [1],
    },
  },
  {
    root: "ظلم",
    letters: "ظ ل م",
    sens: "injustice, ténèbres",
    count: 315,
    ecoute: {
      surah: 36,
      ayah: 37,
      words: [
        { ar: "وَءَايَةٌ", fr: "Et un signe" },
        { ar: "لَّهُمُ", fr: "pour eux" },
        { ar: "ٱلَّيْلُ", fr: "(est) la nuit," },
        { ar: "نَسْلَخُ", fr: "Nous enlevons" },
        { ar: "مِنْهُ", fr: "d’elle" },
        { ar: "ٱلنَّهَارَ", fr: "le jour" },
        { ar: "فَإِذَا", fr: "et alors" },
        { ar: "هُم", fr: "ils (sont)" },
        { ar: "مُّظْلِمُونَ", fr: "des gens en obscurité." },
      ],
      cible: [8],
    },
    retrouve: {
      surah: 68,
      ayah: 29,
      words: [
        { ar: "قَالُوا۟", fr: "Ils ont dit :" },
        { ar: "سُبْحَٰنَ", fr: "« (Est déclarée La) Perfection" },
        { ar: "رَبِّنَآ", fr: "(de) notre Maître !" },
        { ar: "إِنَّا", fr: "Certes, nous" },
        { ar: "كُنَّا", fr: "étions" },
        { ar: "ظَٰلِمِينَ", fr: "injustes. »" },
      ],
      cible: [5],
    },
  },
  {
    root: "نفس",
    letters: "ن ف س",
    sens: "âme, soi",
    count: 298,
    ecoute: {
      surah: 81,
      ayah: 7,
      words: [
        { ar: "وَإِذَا", fr: "et quand" },
        { ar: "ٱلنُّفُوسُ", fr: "les âmes" },
        { ar: "زُوِّجَتْ", fr: "seront accouplées" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 89,
      ayah: 27,
      words: [
        { ar: "يَٰٓأَيَّتُهَا", fr: "« Ô" },
        { ar: "ٱلنَّفْسُ", fr: "[l’]âme" },
        { ar: "ٱلْمُطْمَئِنَّةُ", fr: "en tranquillité !" },
      ],
      cible: [1],
    },
  },
  {
    root: "قبل",
    letters: "ق ب ل",
    sens: "avant, face à",
    count: 294,
    ecoute: {
      surah: 67,
      ayah: 18,
      words: [
        { ar: "وَلَقَدْ", fr: "Et très certainement" },
        { ar: "كَذَّبَ", fr: "ont démenti" },
        { ar: "ٱلَّذِينَ", fr: "ceux qui" },
        { ar: "مِن", fr: "(étaient) [d’]" },
        { ar: "قَبْلِهِمْ", fr: "avant eux," },
        { ar: "فَكَيْفَ", fr: "comment donc" },
        { ar: "كَانَ", fr: "était" },
        { ar: "نَكِيرِ", fr: "Mon rejet ?" },
      ],
      cible: [4],
    },
    retrouve: {
      surah: 56,
      ayah: 16,
      words: [
        { ar: "مُّتَّكِـِٔينَ", fr: "(étant) allongés" },
        { ar: "عَلَيْهَا", fr: "sur eux" },
        { ar: "مُتَقَٰبِلِينَ", fr: "(en étant) des gens qui se font face." },
      ],
      cible: [2],
    },
  },
  {
    root: "نزل",
    letters: "ن ز ل",
    sens: "descendre, révéler",
    count: 293,
    ecoute: {
      surah: 36,
      ayah: 5,
      words: [
        { ar: "تَنزِيلَ", fr: "Une descente en étapes" },
        { ar: "ٱلْعَزِيزِ", fr: "(du) Parfaitement Fort," },
        { ar: "ٱلرَّحِيمِ", fr: "(du) Très Miséricordieux" },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 56,
      ayah: 93,
      words: [
        { ar: "فَنُزُلٌ", fr: "alors un accueil" },
        { ar: "مِّنْ", fr: "d’" },
        { ar: "حَمِيمٍ", fr: "eau bouillante" },
      ],
      cible: [0],
    },
  },
  {
    root: "ذكر",
    letters: "ذ ك ر",
    sens: "rappel, souvenir",
    count: 292,
    ecoute: {
      surah: 80,
      ayah: 11,
      words: [
        { ar: "كَلَّآ", fr: "Non, pas du tout !" },
        { ar: "إِنَّهَا", fr: "Certes, il (est)" },
        { ar: "تَذْكِرَةٌ", fr: "un Rappel -" },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 69,
      ayah: 48,
      words: [
        { ar: "وَإِنَّهُۥ", fr: "Et certes, Il (est)" },
        { ar: "لَتَذْكِرَةٌ", fr: "certainement un rappel" },
        { ar: "لِّلْمُتَّقِينَ", fr: "pour les pieux." },
      ],
      cible: [1],
    },
  },
  {
    root: "حقق",
    letters: "ح ق ق",
    sens: "vérité, droit",
    count: 287,
    ecoute: {
      surah: 84,
      ayah: 2,
      words: [
        { ar: "وَأَذِنَتْ", fr: "et écoutera" },
        { ar: "لِرَبِّهَا", fr: "[à] son Maître" },
        { ar: "وَحُقَّتْ", fr: "et sera obligée" },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 69,
      ayah: 51,
      words: [
        { ar: "وَإِنَّهُۥ", fr: "Et certes, Il (est)" },
        { ar: "لَحَقُّ", fr: "certainement (la) vérité" },
        { ar: "ٱلْيَقِينِ", fr: "(de) la certitude." },
      ],
      cible: [1],
    },
  },
  {
    root: "كذب",
    letters: "ك ذ ب",
    sens: "mensonge, démentir",
    count: 282,
    ecoute: {
      surah: 83,
      ayah: 10,
      words: [
        { ar: "وَيْلٌ", fr: "Malheur" },
        { ar: "يَوْمَئِذٍ", fr: "ce jour-là" },
        { ar: "لِّلْمُكَذِّبِينَ", fr: "à ceux qui démentent," },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 54,
      ayah: 23,
      words: [
        { ar: "كَذَّبَتْ", fr: "A démenti" },
        { ar: "ثَمُودُ", fr: "Thamoûd" },
        { ar: "بِٱلنُّذُرِ", fr: "[en] les avertisseurs." },
      ],
      cible: [0],
    },
  },
  {
    root: "جيأ",
    letters: "ج ي أ",
    sens: "venir, arriver",
    count: 278,
    ecoute: {
      surah: 80,
      ayah: 2,
      words: [
        { ar: "أَن", fr: "(parce) qu’" },
        { ar: "جَآءَهُ", fr: "est arrivé (chez) lui" },
        { ar: "ٱلْأَعْمَىٰ", fr: "l’aveugle." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 79,
      ayah: 34,
      words: [
        { ar: "فَإِذَا", fr: "Et ensuite, quand" },
        { ar: "جَآءَتِ", fr: "arrivera" },
        { ar: "ٱلطَّآمَّةُ", fr: "la catastrophe prédominante" },
        { ar: "ٱلْكُبْرَىٰ", fr: "la plus grande," },
      ],
      cible: [1],
    },
  },
  {
    root: "أخذ",
    letters: "أ خ ذ",
    sens: "prendre, saisir",
    count: 273,
    ecoute: {
      surah: 79,
      ayah: 25,
      words: [
        { ar: "فَأَخَذَهُ", fr: "L’a donc saisi" },
        { ar: "ٱللَّهُ", fr: "Allâh" },
        { ar: "نَكَالَ", fr: "(avec) un châtiment exemplaire" },
        { ar: "ٱلْءَاخِرَةِ", fr: "(pour) la dernière" },
        { ar: "وَٱلْأُولَىٰٓ", fr: "et la première (parole)." },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 69,
      ayah: 45,
      words: [
        { ar: "لَأَخَذْنَا", fr: "Nous aurions certainement pris" },
        { ar: "مِنْهُ", fr: "[] lui" },
        { ar: "بِٱلْيَمِينِ", fr: "avec La Main Droite" },
      ],
      cible: [0],
    },
  },
  {
    root: "خلق",
    letters: "خ ل ق",
    sens: "créer",
    count: 261,
    ecoute: {
      surah: 87,
      ayah: 2,
      words: [
        { ar: "ٱلَّذِى", fr: "Celui qui" },
        { ar: "خَلَقَ", fr: "a créé" },
        { ar: "فَسَوَّىٰ", fr: "et a ensuite formé de manière uniforme" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 71,
      ayah: 14,
      words: [
        { ar: "وَقَدْ", fr: "alors que certainement" },
        { ar: "خَلَقَكُمْ", fr: "Il vous a créés" },
        { ar: "أَطْوَارًا", fr: "(en) étapes ?" },
      ],
      cible: [1],
    },
  },
  {
    root: "وقي",
    letters: "و ق ي",
    sens: "protéger, piété",
    count: 258,
    ecoute: {
      surah: 78,
      ayah: 31,
      words: [
        { ar: "إِنَّ", fr: "Certes," },
        { ar: "لِلْمُتَّقِينَ", fr: "(il y a) pour les pieux" },
        { ar: "مَفَازًا", fr: "de la réussite," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 91,
      ayah: 8,
      words: [
        { ar: "فَأَلْهَمَهَا", fr: "et lui a ensuite inspirée" },
        { ar: "فُجُورَهَا", fr: "son immoralité" },
        { ar: "وَتَقْوَىٰهَا", fr: "et sa piété !" },
      ],
      cible: [2],
    },
  },
  {
    root: "أخر",
    letters: "أ خ ر",
    sens: "autre, au-delà",
    count: 250,
    ecoute: {
      surah: 87,
      ayah: 17,
      words: [
        { ar: "وَٱلْءَاخِرَةُ", fr: "alors que l’au-delà" },
        { ar: "خَيْرٌ", fr: "(est) meilleur" },
        { ar: "وَأَبْقَىٰٓ", fr: "et plus durable." },
      ],
      cible: [0],
    },
    retrouve: {
      surah: 53,
      ayah: 20,
      words: [
        { ar: "وَمَنَوٰةَ", fr: "et Manâh," },
        { ar: "ٱلثَّالِثَةَ", fr: "la troisième" },
        { ar: "ٱلْأُخْرَىٰٓ", fr: "autre ?" },
      ],
      cible: [2],
    },
  },
  {
    root: "أمر",
    letters: "أ م ر",
    sens: "ordre, affaire",
    count: 248,
    ecoute: {
      surah: 96,
      ayah: 12,
      words: [
        { ar: "أَوْ", fr: "Ou" },
        { ar: "أَمَرَ", fr: "ordonne" },
        { ar: "بِٱلتَّقْوَىٰٓ", fr: "de (pratiquer) la piété ?" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 80,
      ayah: 23,
      words: [
        { ar: "كَلَّا", fr: "Non, pas du tout !" },
        { ar: "لَمَّا", fr: "Pas encore" },
        { ar: "يَقْضِ", fr: "il a accomplit" },
        { ar: "مَآ", fr: "ce qu’" },
        { ar: "أَمَرَهُۥ", fr: "Il lui a ordonné." },
      ],
      cible: [4],
    },
  },
  {
    root: "بعد",
    letters: "ب ع د",
    sens: "après, loin",
    count: 235,
    ecoute: {
      surah: 79,
      ayah: 30,
      words: [
        { ar: "وَٱلْأَرْضَ", fr: "Et la terre" },
        { ar: "بَعْدَ", fr: "après" },
        { ar: "ذَٰلِكَ", fr: "cela" },
        { ar: "دَحَىٰهَآ", fr: "Il l’a étendue." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 70,
      ayah: 6,
      words: [
        { ar: "إِنَّهُمْ", fr: "Certes, ils" },
        { ar: "يَرَوْنَهُۥ", fr: "le voient" },
        { ar: "بَعِيدًا", fr: "(comme étant) lointain." },
      ],
      cible: [2],
    },
  },
  {
    root: "غفر",
    letters: "غ ف ر",
    sens: "pardon",
    count: 234,
    ecoute: {
      surah: 85,
      ayah: 14,
      words: [
        { ar: "وَهُوَ", fr: "Et Il (est)" },
        { ar: "ٱلْغَفُورُ", fr: "Le Grand Pardonneur," },
        { ar: "ٱلْوَدُودُ", fr: "Le Très Affectueux," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 51,
      ayah: 18,
      words: [
        { ar: "وَبِٱلْأَسْحَارِ", fr: "Et pendant le temps avant l’aube" },
        { ar: "هُمْ", fr: "ils" },
        { ar: "يَسْتَغْفِرُونَ", fr: "demandaient le pardon." },
      ],
      cible: [2],
    },
  },
  {
    root: "ولي",
    letters: "و ل ي",
    sens: "proche, allié",
    count: 232,
    ecoute: {
      surah: 92,
      ayah: 16,
      words: [
        { ar: "ٱلَّذِى", fr: "celui qui" },
        { ar: "كَذَّبَ", fr: "a démenti" },
        { ar: "وَتَوَلَّىٰ", fr: "et s’est détourné," },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 53,
      ayah: 33,
      words: [
        { ar: "أَفَرَءَيْتَ", fr: "Et ensuite, est-ce que tu as vu" },
        { ar: "ٱلَّذِى", fr: "celui qui" },
        { ar: "تَوَلَّىٰ", fr: "s’est détourné" },
      ],
      cible: [2],
    },
  },
  {
    root: "دعو",
    letters: "د ع و",
    sens: "appeler, invoquer",
    count: 212,
    ecoute: {
      surah: 84,
      ayah: 11,
      words: [
        { ar: "فَسَوْفَ", fr: "alors bientôt" },
        { ar: "يَدْعُوا۟", fr: "il appellera" },
        { ar: "ثُبُورًا", fr: "(en demandant) de l’anéantissement" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 70,
      ayah: 17,
      words: [
        { ar: "تَدْعُوا۟", fr: "(dans l’état où il) invite" },
        { ar: "مَنْ", fr: "quiconque" },
        { ar: "أَدْبَرَ", fr: "a tourné son dos" },
        { ar: "وَتَوَلَّىٰ", fr: "et s’est détourné" },
      ],
      cible: [0],
    },
  },
  {
    root: "حكم",
    letters: "ح ك م",
    sens: "juger, sagesse",
    count: 210,
    ecoute: {
      surah: 95,
      ayah: 8,
      words: [
        { ar: "أَلَيْسَ", fr: "Est-ce que n’est pas" },
        { ar: "ٱللَّهُ", fr: "Allâh" },
        { ar: "بِأَحْكَمِ", fr: "Celui qui juge le mieux" },
        { ar: "ٱلْحَٰكِمِينَ", fr: "(parmi) les juges ?" },
      ],
      cible: [2, 3],
    },
    retrouve: {
      surah: 68,
      ayah: 36,
      words: [
        { ar: "مَا", fr: "Qu’est-ce qu’" },
        { ar: "لَكُمْ", fr: "(il y a) à vous ?" },
        { ar: "كَيْفَ", fr: "Comment" },
        { ar: "تَحْكُمُونَ", fr: "jugez-vous ?" },
      ],
      cible: [3],
    },
  },
  {
    root: "جنن",
    letters: "ج ن ن",
    sens: "cacher, jardin",
    count: 201,
    ecoute: {
      surah: 81,
      ayah: 13,
      words: [
        { ar: "وَإِذَا", fr: "et quand" },
        { ar: "ٱلْجَنَّةُ", fr: "Le Paradis" },
        { ar: "أُزْلِفَتْ", fr: "sera rapproché," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 53,
      ayah: 15,
      words: [
        { ar: "عِندَهَا", fr: "Auprès (de) lui" },
        { ar: "جَنَّةُ", fr: "(est le) jardin à hautes herbes" },
        { ar: "ٱلْمَأْوَىٰٓ", fr: "(du) refuge." },
      ],
      cible: [1],
    },
  },
  {
    root: "عند",
    letters: "ع ن د",
    sens: "auprès de",
    count: 201,
    ecoute: {
      surah: 81,
      ayah: 20,
      words: [
        { ar: "ذِى", fr: "compagnon" },
        { ar: "قُوَّةٍ", fr: "(de) puissance," },
        { ar: "عِندَ", fr: "auprès" },
        { ar: "ذِى", fr: "(du) Compagnon" },
        { ar: "ٱلْعَرْشِ", fr: "(du) Trône" },
        { ar: "مَكِينٍ", fr: "établi," },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 52,
      ayah: 41,
      words: [
        { ar: "أَمْ", fr: "Ou est-ce qu’" },
        { ar: "عِندَهُمُ", fr: "(il y a) auprès (d’)eux" },
        { ar: "ٱلْغَيْبُ", fr: "l’inaperçu" },
        { ar: "فَهُمْ", fr: "et donc ils" },
        { ar: "يَكْتُبُونَ", fr: "écrivent ?" },
      ],
      cible: [1],
    },
  },
  {
    root: "خير",
    letters: "خ ي ر",
    sens: "bien, meilleur",
    count: 196,
    ecoute: {
      surah: 100,
      ayah: 8,
      words: [
        { ar: "وَإِنَّهُۥ", fr: "Et certes, il (est)" },
        { ar: "لِحُبِّ", fr: "envers (l’)amour" },
        { ar: "ٱلْخَيْرِ", fr: "(du) bien matériel" },
        { ar: "لَشَدِيدٌ", fr: "certainement sévère." },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 55,
      ayah: 70,
      words: [
        { ar: "فِيهِنَّ", fr: "(Il y a) en eux" },
        { ar: "خَيْرَٰتٌ", fr: "des femmes bonnes (dans le comportement)" },
        { ar: "حِسَانٌ", fr: "belles." },
      ],
      cible: [1],
    },
  },
  {
    root: "نور",
    letters: "ن و ر",
    sens: "lumière",
    count: 194,
    ecoute: {
      surah: 35,
      ayah: 20,
      words: [
        { ar: "وَلَا", fr: "et pas (non plus)" },
        { ar: "ٱلظُّلُمَٰتُ", fr: "les ténèbres" },
        { ar: "وَلَا", fr: "et [pas]" },
        { ar: "ٱلنُّورُ", fr: "la lumière" },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 71,
      ayah: 16,
      words: [
        { ar: "وَجَعَلَ", fr: "et a fait" },
        { ar: "ٱلْقَمَرَ", fr: "la lune" },
        { ar: "فِيهِنَّ", fr: "en eux" },
        { ar: "نُورًا", fr: "(en tant que) lumière" },
        { ar: "وَجَعَلَ", fr: "et a fait" },
        { ar: "ٱلشَّمْسَ", fr: "le soleil" },
        { ar: "سِرَاجًا", fr: "(en tant que) lampe ?" },
      ],
      cible: [3],
    },
  },
  {
    root: "حسن",
    letters: "ح س ن",
    sens: "beauté, bien faire",
    count: 194,
    ecoute: {
      surah: 95,
      ayah: 4,
      words: [
        { ar: "لَقَدْ", fr: "Très certainement" },
        { ar: "خَلَقْنَا", fr: "Nous avons créé" },
        { ar: "ٱلْإِنسَٰنَ", fr: "l’humain" },
        { ar: "فِىٓ", fr: "dans" },
        { ar: "أَحْسَنِ", fr: "(la) meilleure" },
        { ar: "تَقْوِيمٍ", fr: "forme" },
      ],
      cible: [4],
    },
    retrouve: {
      surah: 77,
      ayah: 44,
      words: [
        { ar: "إِنَّا", fr: "Certes, Nous" },
        { ar: "كَذَٰلِكَ", fr: "ainsi" },
        { ar: "نَجْزِى", fr: "récompensons-Nous sans diminution" },
        { ar: "ٱلْمُحْسِنِينَ", fr: "les bienfaiteurs !" },
      ],
      cible: [3],
    },
  },
  {
    root: "ضلل",
    letters: "ض ل ل",
    sens: "s’égarer",
    count: 191,
    ecoute: {
      surah: 93,
      ayah: 7,
      words: [
        { ar: "وَوَجَدَكَ", fr: "Et t’a trouvé" },
        { ar: "ضَآلًّا", fr: "égaré" },
        { ar: "فَهَدَىٰ", fr: "et a ensuite guidé ?" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 53,
      ayah: 2,
      words: [
        { ar: "مَا", fr: "Ne" },
        { ar: "ضَلَّ", fr: "s’est (pas) complètement égaré" },
        { ar: "صَاحِبُكُمْ", fr: "votre compagnon" },
        { ar: "وَمَا", fr: "et ne" },
        { ar: "غَوَىٰ", fr: "s’est (pas) égaré du droit chemin." },
      ],
      cible: [1],
    },
  },
  {
    root: "حيي",
    letters: "ح ي ي",
    sens: "vie",
    count: 189,
    ecoute: {
      surah: 79,
      ayah: 38,
      words: [
        { ar: "وَءَاثَرَ", fr: "et a préféré" },
        { ar: "ٱلْحَيَوٰةَ", fr: "la vie" },
        { ar: "ٱلدُّنْيَا", fr: "(de) l’ici-bas," },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 53,
      ayah: 44,
      words: [
        { ar: "وَأَنَّهُۥ", fr: "et qu’Il" },
        { ar: "هُوَ", fr: "Lui" },
        { ar: "أَمَاتَ", fr: "fait mourir" },
        { ar: "وَأَحْيَا", fr: "et fait vivre" },
      ],
      cible: [3],
    },
  },
  {
    root: "سمع",
    letters: "س م ع",
    sens: "entendre",
    count: 185,
    ecoute: {
      surah: 36,
      ayah: 25,
      words: [
        { ar: "إِنِّىٓ", fr: "Certes, j’" },
        { ar: "ءَامَنتُ", fr: "ai accepté la foi" },
        { ar: "بِرَبِّكُمْ", fr: "en votre Maître," },
        { ar: "فَٱسْمَعُونِ", fr: "écoutez-moi donc ! »" },
      ],
      cible: [3],
    },
    retrouve: {
      surah: 88,
      ayah: 11,
      words: [
        { ar: "لَّا", fr: "(qui) ne pas" },
        { ar: "تَسْمَعُ", fr: "ils entendront" },
        { ar: "فِيهَا", fr: "en lui" },
        { ar: "لَٰغِيَةً", fr: "(de) parole inutile," },
      ],
      cible: [1],
    },
  },
  {
    root: "بني",
    letters: "ب ن ي",
    sens: "construire",
    count: 184,
    ecoute: {
      surah: 91,
      ayah: 5,
      words: [
        { ar: "وَٱلسَّمَآءِ", fr: "et le ciel" },
        { ar: "وَمَا", fr: "et Celui qui" },
        { ar: "بَنَىٰهَا", fr: "l’a construit" },
      ],
      cible: [2],
    },
    retrouve: {
      surah: 78,
      ayah: 12,
      words: [
        { ar: "وَبَنَيْنَا", fr: "et avons construit" },
        { ar: "فَوْقَكُمْ", fr: "au-dessus (de) vous" },
        { ar: "سَبْعًا", fr: "sept" },
        { ar: "شِدَادًا", fr: "(cieux) forts" },
      ],
      cible: [0],
    },
  },
  {
    root: "خرج",
    letters: "خ ر ج",
    sens: "sortir",
    count: 182,
    ecoute: {
      surah: 87,
      ayah: 4,
      words: [
        { ar: "وَٱلَّذِىٓ", fr: "et Celui qui" },
        { ar: "أَخْرَجَ", fr: "a fait sortir" },
        { ar: "ٱلْمَرْعَىٰ", fr: "la pâture" },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 99,
      ayah: 2,
      words: [
        { ar: "وَأَخْرَجَتِ", fr: "et fait sortir" },
        { ar: "ٱلْأَرْضُ", fr: "la terre" },
        { ar: "أَثْقَالَهَا", fr: "ses fardeaux lourds" },
      ],
      cible: [0],
    },
  },
  {
    root: "صلح",
    letters: "ص ل ح",
    sens: "bon, réformer",
    count: 180,
    ecoute: {
      surah: 47,
      ayah: 5,
      words: [
        { ar: "سَيَهْدِيهِمْ", fr: "Il les guidera très bientôt" },
        { ar: "وَيُصْلِحُ", fr: "et améliorera" },
        { ar: "بَالَهُمْ", fr: "leur situation." },
      ],
      cible: [1],
    },
    retrouve: {
      surah: 68,
      ayah: 50,
      words: [
        { ar: "فَٱجْتَبَٰهُ", fr: "Et l’a ensuite choisi" },
        { ar: "رَبُّهُۥ", fr: "son Maître" },
        { ar: "فَجَعَلَهُۥ", fr: "et l’a rendu" },
        { ar: "مِنَ", fr: "parmi" },
        { ar: "ٱلصَّٰلِحِينَ", fr: "les vertueux." },
      ],
      cible: [4],
    },
  },
];

export type JardinParterre = {
  id: string;
  nom: string;
  description: string;
  racines: JardinRacine[];
};

// Parterres dans l'ordre où le jardin propose les arrosages.
export const parterres: JardinParterre[] = [
  {
    id: "salat",
    nom: "Ma salat",
    description: "Les racines d’Al-Fatiha, mot à mot",
    racines: parterreSalat,
  },
  {
    id: "frequentes",
    nom: "Les plus fréquentes",
    description:
      "50 racines qui reviennent sans cesse. Avec Al-Fatiha, près d’un tiers des mots du Coran.",
    racines: parterreFrequentes,
  },
];

export const toutesRacines: JardinRacine[] = parterres.flatMap(
  (parterre) => parterre.racines,
);
