// Lecture d'un verset par Saad Al-Ghamdi (choix de Sarah pour le jardin).
// Même source que le lecteur Coran : fichier de la sourate sur mp3quran.net
// et minutage verset par verset, pour jouer seulement le verset voulu.

const TIMING_API = "https://www.mp3quran.net/api/v3/ayat_timing";
const AUDIO_BASE = "https://cdn.mp3quran.net/audio/saad-ghamdi/r1/";
const READ_ID = "30";

type Timing = { ayah: number; start_time: number; end_time: number };

const timingCache = new Map<number, Promise<Timing[]>>();

function loadTimings(surah: number) {
  let pending = timingCache.get(surah);
  if (!pending) {
    pending = fetch(`${TIMING_API}?surah=${surah}&read=${READ_ID}`)
      .then((response) => {
        if (!response.ok)
          throw new Error("Récitation indisponible pour le moment.");
        return response.json() as Promise<Timing[]>;
      })
      .catch((error) => {
        timingCache.delete(surah);
        throw error;
      });
    timingCache.set(surah, pending);
  }
  return pending;
}

export type VersePlayer = { stop: () => void };

// Joue le verset et appelle onEnd à la fin (ou en cas d'arrêt).
export async function playVerse(
  surah: number,
  ayah: number,
  onEnd: () => void,
): Promise<VersePlayer> {
  const timings = await loadTimings(surah);
  const verses = timings
    .filter((item) => item.ayah >= 1)
    .sort((a, b) => a.ayah - b.ayah);
  const timing = verses.find((item) => item.ayah === ayah);
  if (!timing) throw new Error("Récitation indisponible pour ce verset.");
  // Le premier verset démarre au début du fichier, comme dans le lecteur Coran.
  const from = ayah === verses[0]?.ayah ? 0 : timing.start_time / 1000;
  const to = timing.end_time / 1000;
  const audio = new Audio(`${AUDIO_BASE}${String(surah).padStart(3, "0")}.mp3`);
  audio.preload = "auto";
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    audio.pause();
    audio.removeEventListener("timeupdate", onTime);
    onEnd();
  };
  const onTime = () => {
    if (audio.currentTime >= to) finish();
  };
  audio.addEventListener("timeupdate", onTime);
  audio.addEventListener("ended", finish);
  audio.addEventListener("error", finish);
  await new Promise<void>((resolve, reject) => {
    const start = () => {
      audio.currentTime = from;
      audio.play().then(resolve, reject);
    };
    if (audio.readyState >= 1) start();
    else audio.addEventListener("loadedmetadata", start, { once: true });
    audio.addEventListener(
      "error",
      () => reject(new Error("Récitation indisponible.")),
      { once: true },
    );
  });
  return { stop: finish };
}
