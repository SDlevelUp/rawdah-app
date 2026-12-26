import { toutesRacines } from "@/data/jardin";

// ---------- Progression (gardée sur l'appareil, sans compte) ----------

const STORAGE_KEY = "rawdah-jardin-v1";
export const PAUSE_DAYS = 7;

export type Progress = {
  watered: Record<string, string>; // racine -> date du premier arrosage (ISO)
  lastVisit?: string;
};

export function readProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Progress>;
      return { ...parsed, watered: parsed.watered ?? {} };
    }
  } catch {
    // Stockage indisponible (navigation privée) : on repart d'un jardin vide.
  }
  return { watered: {} };
}

export function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Rien à faire : la progression reste en mémoire pour cette visite.
  }
}

// Plante du jour (première graine pas encore arrosée) et nombre de plantes poussées,
// pour les cartes d'entrée de l'onglet Coran et d'« Aujourd'hui ».
export function jardinResume() {
  const progress = readProgress();
  return {
    today: toutesRacines.find((item) => !progress.watered[item.root]) ?? null,
    grown: toutesRacines.filter((item) => progress.watered[item.root]).length,
    total: toutesRacines.length,
  };
}
