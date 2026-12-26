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
  // Étape 1 et 2 : verset d'Al-Fatiha écouté, puis mot découvert.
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
  96: "Al-Alaq",
  109: "Al-Kafirun",
  110: "An-Nasr",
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
