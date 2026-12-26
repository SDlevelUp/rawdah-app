// Rappels du jour affichés sur « Aujourd'hui » (décision du 2026-10-22).
// Uniquement des textes fournis par Sarah, avec leur source : rien n'est inventé ni généré.
// Le rappel change chaque jour à minuit et tourne dans l'ordre de la liste.
// Tant que la liste est vide, la carte n'apparaît pas.
import { itemOfTheDay } from "./dailyPick";

export type Rappel = {
  id: string;
  text: string; // traduction française
  arabic?: string; // texte original, facultatif
  author: string; // ex. « Ibn al-Qayyim »
  source: string; // livre, tome et page, ou lien
};

export const rappels: Rappel[] = [
  {
    id: "yahya-ibn-muadh-remedes-du-coeur",
    text: "Les remèdes pour le cœur sont au nombre de cinq : la lecture du Qur’an avec méditation, avoir le ventre vide, veiller la nuit en prière, les implorations aux dernières heures de la nuit et le fait de tenir compagnie aux vertueux.",
    author: "Yahya Ibn Mou’adh رحمه الله",
    source: "Sifat Safwa, v.4/p.341",
  },
  // --- HADITHS AUTHENTIQUES ---
  {
    id: "hadith-actes-par-les-intentions",
    text: "Les actes ne valent que par les intentions, et chacun n'aura que ce qu'il a eu l'intention de faire.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 1, Sahih Muslim n° 1907",
  },
  {
    id: "hadith-meilleur-comportement",
    text: "Les meilleurs d'entre vous sont ceux qui ont le meilleur comportement.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 3559, Sahih Muslim n° 2321",
  },
  {
    id: "hadith-delaisser-ce-qui-ne-concerne-pas",
    text: "Fait partie de la beauté de l'Islam d'une personne le fait qu'elle délaisse ce qui ne la concerne pas.",
    author: "Le Prophète ﷺ",
    source: "Sunan At-Tirmidhi n° 2317 (authentifié par Al-Albani)",
  },
  {
    id: "hadith-allah-aime-la-douceur",
    text: "Certes, Allah est Doux et Il aime la douceur en toute chose.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 6927, Sahih Muslim n° 2165",
  },
  {
    id: "hadith-sourire-est-une-aumone",
    text: "Ton sourire face à ton frère est pour toi une aumône.",
    author: "Le Prophète ﷺ",
    source: "Sunan At-Tirmidhi n° 1956 (authentifié par Al-Albani)",
  },
  {
    id: "hadith-dire-du-bien-ou-se-taire",
    text: "Que celui qui croit en Allah et au Jour dernier dise du bien ou qu'il se taise.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 6018, Sahih Muslim n° 47",
  },
  {
    id: "hadith-aimer-pour-son-frere",
    text: "Aucun d'entre vous ne sera véritablement croyant tant qu'il n'aimera pas pour son frère ce qu'il aime pour lui-même.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 13, Sahih Muslim n° 45",
  },
  {
    id: "hadith-richesse-de-lame",
    text: "La richesse ne consiste pas dans l'abondance des biens, mais la véritable richesse est la richesse de l'âme.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 6446, Sahih Muslim n° 1051",
  },
  {
    id: "hadith-soulager-un-croyant",
    text: "Celui qui soulage un croyant d'une affliction de ce bas-monde, Allah le soulagera d'une affliction du Jour de la Résurrection.",
    author: "Le Prophète ﷺ",
    source: "Sahih Muslim n° 2699",
  },
  {
    id: "hadith-affermis-mon-coeur",
    text: "Ô Toi qui retournes les cœurs, affermis mon cœur sur Ta religion.",
    author: "Le Prophète ﷺ",
    source: "Sunan At-Tirmidhi n° 2140 (authentifié par Al-Albani)",
  },
  {
    id: "hadith-allah-regarde-les-coeurs",
    text: "Certes, Allah ne regarde pas vos apparences ni vos biens, mais Il regarde vos cœurs et vos actes.",
    author: "Le Prophète ﷺ",
    source: "Sahih Muslim n° 2564",
  },
  {
    id: "hadith-actes-reguliers",
    text: "Les actes les plus aimés d'Allah sont les plus réguliers, même s'ils sont peu nombreux.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 6464, Sahih Muslim n° 783",
  },
  {
    id: "hadith-chemin-de-la-science",
    text: "Celui qui emprunte un chemin par lequel il recherche une science, Allah lui facilite par cela un chemin vers le Paradis.",
    author: "Le Prophète ﷺ",
    source: "Sahih Muslim n° 2699",
  },
  {
    id: "hadith-evocation-vivant-et-mort",
    text: "La comparaison entre celui qui évoque son Seigneur et celui qui ne L'évoque pas est semblable à celle du vivant et du mort.",
    author: "Le Prophète ﷺ",
    source: "Sahih Al-Bukhari n° 6407",
  },

  // --- CALIFES BIEN GUIDÉS & COMPAGNONS ---
  {
    id: "abou-bakr-mefiez-vous-du-mensonge",
    text: "Méfiez-vous du mensonge, car le mensonge s'oppose à la foi.",
    author: "Abou Bakr As-Siddiq رضي الله عنه",
    source: "Al-Adab Al-Mufrad d'Al-Bukhari n° 388",
  },
  {
    id: "omar-jugez-vous-vous-memes",
    text: "Jugez-vous vous-mêmes avant d'être jugés, et pesez vos actes avant qu'ils ne soient pesés.",
    author: "'Omar Ibn Al-Khattab رضي الله عنه",
    source: "Sunan At-Tirmidhi n° 2459",
  },
  {
    id: "omar-honores-par-lislam",
    text: "Nous étions le peuple le plus humilié, et Allah nous a honorés par l'Islam ; si nous cherchons l'honneur dans autre chose que ce par quoi Allah nous a honorés, Allah nous humiliera.",
    author: "'Omar Ibn Al-Khattab رضي الله عنه",
    source: "Al-Mustadrak d'Al-Hakim n° 207",
  },
  {
    id: "othman-coeurs-purs-et-coran",
    text: "Si vos cœurs étaient purs, vous ne vous rassasieriez jamais de la parole de votre Seigneur (le Coran).",
    author: "'Othman Ibn 'Affan رضي الله عنه",
    source: "Al-Bidayah wa An-Nihayah d'Ibn Kathir, v.7/p.214",
  },
  {
    id: "ali-enfants-de-lau-dela",
    text: "Ce bas-monde s'en va en tournant le dos, et l'au-delà s'avance vers nous ; chacun d'eux a ses enfants. Soyez donc les enfants de l'au-delà et ne soyez pas les enfants de ce bas-monde, car aujourd'hui est le jour des actes sans jugement, et demain sera le jour du jugement sans actes.",
    author: "'Ali Ibn Abi Talib رضي الله عنه",
    source: "Sahih Al-Bukhari (chapitre Al-Amal)",
  },
  {
    id: "ibn-masud-regret-dun-jour",
    text: "Je n'ai jamais rien regretté autant qu'un jour dont le soleil s'est couché, diminuant ainsi mon terme de vie, sans que mes bonnes œuvres n'aient augmenté.",
    author: "'Abdullah Ibn Mas'ud رضي الله عنه",
    source: "Hilyat Al-Awliya, v.1/p.130",
  },
  {
    id: "ibn-masud-croyant-et-peches",
    text: "Le croyant voit ses péchés comme s'il était assis au pied d'une montagne dont il craint qu'elle ne s'effondre sur lui, tandis que le pervers voit ses péchés comme une mouche qui passe devant son nez.",
    author: "'Abdullah Ibn Mas'ud رضي الله عنه",
    source: "Sahih Al-Bukhari n° 6308",
  },

  // --- SALAFS & GRANDS OULÉMAS ---
  {
    id: "hasan-al-basri-ensemble-de-jours",
    text: "Ô fils d'Adam ! Tu n'es constitué que d'un ensemble de jours : chaque fois qu'un jour s'en va, c'est une partie de toi qui s'en va.",
    author: "Al-Hasan Al-Basri رحمه الله",
    source: "Hilyat Al-Awliya, v.2/p.148",
  },
  {
    id: "sufyan-ath-thawri-reformer-intention",
    text: "Je n'ai rien traité de plus difficile à réformer que mon intention, car elle ne cesse de changer en moi.",
    author: "Sufyan Ath-Thawri رحمه الله",
    source: "Jami' Al-'Ulum wa Al-Hikam d'Ibn Rajab",
  },
  {
    id: "ash-shafii-occuper-son-ame",
    text: "Ton âme (nafs), si tu ne l'occupes pas par la vérité, elle t'occupera par le faux.",
    author: "L'Imam Ash-Shafi'i رحمه الله",
    source: "Madarij As-Salikin d'Ibn Al-Qayyim, v.3/p.129",
  },
  {
    id: "al-fudayl-sincerite-et-ostentation",
    text: "Délaisser une œuvre à cause des gens est de l'ostentation (riya), et accomplir une œuvre pour les gens est de l'association (shirk). La sincérité consiste à ce qu'Allah te préserve des deux.",
    author: "Al-Fudayl ibn 'Iyad رحمه الله",
    source: "Shu'ab Al-Iman d'Al-Bayhaqi n° 6879",
  },
  {
    id: "ibn-al-qayyim-dhikr-et-poisson",
    text: "L'évocation d'Allah (dhikr) est au cœur ce que l'eau est au poisson : quel est l'état du poisson lorsqu'il sort de l'eau ?",
    author: "Ibn Al-Qayyim رحمه الله",
    source: "Al-Wabil As-Sayyib, p. 42",
  },
  {
    id: "ibn-al-jawzi-peches-en-secret",
    text: "Méfie-toi des péchés commis en secret, car le Témoin est aussi le Juge.",
    author: "Ibn Al-Jawzi رحمه الله",
    source: "Sayd Al-Khatir",
  },

  // --- SAVANTS CONTEMPORAINS ---
  {
    id: "ibn-baz-besoin-du-rappel",
    text: "Tu as besoin du rappel, même si tu es le plus pieux et le plus savant des gens ; tu as besoin du rappel jusqu'à ta mort.",
    author: "Cheikh 'Abd Al-'Aziz Ibn Baz رحمه الله",
    source: "Majmu' Al-Fatawa, v.7/p.163",
  },
  {
    id: "ibn-uthaymin-coeur-sec-et-dhikr",
    text: "Si le cœur est sec et dur, rien ne l'attendrit autant que l'évocation d'Allah (dhikr) et la récitation du Coran avec méditation.",
    author: "Cheikh Muhammad Ibn Salih Al-'Uthaymin رحمه الله",
    source: "Sharh Riyad As-Salihin",
  },
  {
    id: "ar-rouhayli-coran-et-coeur",
    text: "La meilleure façon d'évoquer Allah est la lecture du Coran, car le Coran a un effet exceptionnel sur le cœur. Ne laisse pas passer une journée sans lire le Coran avec amour et méditation, en t'arrêtant sur ses versets.",
    author: "Cheikh Souleymane Ar-Rouhayli حفظه الله",
    source: "Exhortation sur les mérites du Coran",
  },
];

export const rappelDuJour = (date: Date): Rappel | null => itemOfTheDay(rappels, date);
