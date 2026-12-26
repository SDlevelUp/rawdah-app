import { ArrowLeft, Droplet, Pause, Play, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  invocationSoir,
  jardinSource,
  nomsSourates,
  parterres,
  toutesRacines,
  type JardinRacine,
  type JardinVerset,
} from "@/data/jardin";
import { JardinPlant, type JardinStage } from "./JardinPlant";
import { playVerse, type VersePlayer } from "./jardinAudio";
import {
  PAUSE_DAYS,
  readProgress,
  saveProgress,
  type Progress,
} from "./jardinProgress";
import "./jardin.css";

// Mots de la racine qu'on apprend en l'arrosant : ceux du verset d'Al-Fatiha,
// puis ceux retrouvés dans l'autre sourate (sans doublon).
function wordsOf(racine: JardinRacine) {
  const list: { ar: string; fr: string; surah: number; ayah: number }[] = [];
  for (const verset of [racine.ecoute, racine.retrouve]) {
    for (const index of verset.cible) {
      const word = verset.words[index];
      if (!list.some((item) => item.ar === word.ar)) {
        list.push({
          ...word,
          fr: cleanFr(word.fr),
          surah: verset.surah,
          ayah: verset.ayah,
        });
      }
    }
  }
  return list;
}

function stageOf(racine: JardinRacine, watered: boolean): JardinStage {
  // Chaque arrosage fait fleurir la plante ; ses feuilles portent les mots appris.
  void racine;
  return watered ? "fleur" : "graine";
}

function leafCount(stage: JardinStage) {
  return { graine: 0, pousse: 0, jeune: 2, feuillue: 4, fleur: 4 }[stage];
}

// Ponctuation finale retirée du mot isolé, la traduction reste celle de l'auteur.
function cleanFr(text: string) {
  return text.replace(/[\s,.;:!»]+$/u, "");
}

// Signes de pause retirés du mot isolé ; ils restent dans le verset.
function cleanAr(text: string) {
  return text.replace(/[ۖ-ۜ]/gu, "");
}

function verseArabic(verset: JardinVerset) {
  return verset.words.map((word) => word.ar).join(" ");
}

function verseFrench(verset: JardinVerset) {
  return verset.words.map((word) => word.fr).join(" ");
}

function reference(surah: number, ayah: number) {
  return `Sourate ${surah}${nomsSourates[surah] ? ` (${nomsSourates[surah]})` : ""}, verset ${ayah}`;
}

// ---------- Lecture audio ----------

function useVersePlayer() {
  const player = useRef<VersePlayer | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stop = () => {
    player.current?.stop();
    player.current = null;
    setPlaying(null);
  };

  const toggle = async (surah: number, ayah: number) => {
    const key = `${surah}:${ayah}`;
    if (playing === key) {
      stop();
      return;
    }
    stop();
    setError(null);
    setPlaying(key);
    try {
      player.current = await playVerse(surah, ayah, () =>
        setPlaying((current) => (current === key ? null : current)),
      );
    } catch (cause) {
      setPlaying(null);
      setError(
        cause instanceof Error ? cause.message : "Récitation indisponible.",
      );
    }
  };

  useEffect(() => () => player.current?.stop(), []);

  return { playing, error, toggle, stop };
}

function PlayButton({
  surah,
  ayah,
  audio,
  size = 56,
  label,
}: {
  surah: number;
  ayah: number;
  audio: ReturnType<typeof useVersePlayer>;
  size?: number;
  label?: string;
}) {
  const isPlaying = audio.playing === `${surah}:${ayah}`;
  return (
    <button
      type="button"
      onClick={() => void audio.toggle(surah, ayah)}
      aria-label={
        isPlaying ? "Arrêter la récitation" : `Écouter ${label ?? "le verset"}`
      }
      className="flex shrink-0 items-center justify-center rounded-full bg-(--n-sage-dark) text-(--n-on-dark)"
      style={{ width: size, height: size }}
    >
      {isPlaying ? (
        <Pause size={size * 0.38} />
      ) : (
        <Play size={size * 0.38} className="translate-x-[1px]" />
      )}
    </button>
  );
}

// ---------- Composant principal ----------

const SOIR_VARS = {
  "--n-bg": "#2b2530",
  "--n-paper": "#3a3240",
  "--n-ink": "#f5f0f7",
  "--n-muted": "#d4c8db",
  "--n-line": "#4d4454",
  "--n-sage-tint": "#3a3240",
  "--n-sage-dark": "#e2d6ea",
  "--n-sage": "#e2d6ea",
  "--n-on-dark": "#2b2530",
} as React.CSSProperties;

type View =
  | { name: "home" }
  | { name: "plante"; root: string }
  | { name: "arroser"; root: string };

export function Jardin({
  soir = false,
  onClose,
  closeLabel = "Coran",
  allowReset = false,
}: {
  // Pendant les règles : lumière du soir, écoute et invocation.
  soir?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  allowReset?: boolean;
}) {
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [view, setView] = useState<View>({ name: "home" });
  const [pauseDays] = useState(() => {
    const last = readProgress().lastVisit;
    if (!last) return 0;
    return Math.floor((Date.now() - new Date(last).getTime()) / 86_400_000);
  });
  const audio = useVersePlayer();

  useEffect(() => {
    const next = { ...readProgress(), lastVisit: new Date().toISOString() };
    saveProgress(next);
  }, []);

  useEffect(() => {
    audio.stop();
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  const water = (root: string) => {
    setProgress((current) => {
      if (current.watered[root]) return current;
      const next = {
        ...current,
        watered: { ...current.watered, [root]: new Date().toISOString() },
      };
      saveProgress(next);
      return next;
    });
  };

  const reset = () => {
    const next = { watered: {}, lastVisit: new Date().toISOString() };
    saveProgress(next);
    setProgress(next);
  };

  const racine =
    view.name === "home"
      ? null
      : (toutesRacines.find((item) => item.root === view.root) ?? null);

  return (
    <div
      className="min-h-full bg-(--n-bg) text-(--n-ink)"
      style={soir ? SOIR_VARS : undefined}
    >
      <div
        className={`mx-auto w-full px-4 pb-16 pt-4 sm:px-6 ${view.name === "home" ? "max-w-[560px] lg:max-w-[1080px] lg:px-10 lg:pt-8" : "max-w-[560px] lg:pt-8"}`}
      >
        {view.name === "home" && (
          <JardinHome
            progress={progress}
            soir={soir}
            pauseDays={pauseDays}
            audio={audio}
            onClose={onClose}
            closeLabel={closeLabel}
            onOpen={(root) => setView({ name: "plante", root })}
            onWater={(root) => setView({ name: "arroser", root })}
            onReset={allowReset ? reset : undefined}
          />
        )}
        {view.name === "plante" && racine && (
          <JardinPlante
            racine={racine}
            watered={Boolean(progress.watered[racine.root])}
            soir={soir}
            audio={audio}
            onBack={() => setView({ name: "home" })}
            onWater={() => setView({ name: "arroser", root: racine.root })}
          />
        )}
        {view.name === "arroser" && racine && (
          <JardinArrosage
            key={racine.root}
            racine={racine}
            wasWatered={Boolean(progress.watered[racine.root])}
            soir={soir}
            audio={audio}
            onWatered={() => water(racine.root)}
            onClose={() => setView({ name: "home" })}
            onOpenPlant={() => setView({ name: "plante", root: racine.root })}
          />
        )}
      </div>
    </div>
  );
}

// ---------- Accueil du jardin ----------

function JardinHome({
  progress,
  soir,
  pauseDays,
  audio,
  onClose,
  closeLabel,
  onOpen,
  onWater,
  onReset,
}: {
  progress: Progress;
  soir: boolean;
  pauseDays: number;
  audio: ReturnType<typeof useVersePlayer>;
  onClose?: () => void;
  closeLabel: string;
  onOpen: (root: string) => void;
  onWater: (root: string) => void;
  onReset?: () => void;
}) {
  const tone = soir ? "soir" : "sauge";
  const today =
    toutesRacines.find((item) => !progress.watered[item.root]) ?? null;
  const wordCount = toutesRacines
    .filter((item) => progress.watered[item.root])
    .reduce((sum, item) => sum + wordsOf(item).length, 0);
  const grown = toutesRacines.filter(
    (item) => progress.watered[item.root],
  ).length;
  const showReturn = pauseDays >= PAUSE_DAYS && wordCount > 0;

  return (
    <div className="flex flex-col gap-6">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 items-center gap-1.5 self-start text-[16px] font-semibold text-(--n-sage-dark)"
        >
          <ArrowLeft size={18} /> {closeLabel}
        </button>
      )}

      <div className="grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-10">
        <header className="flex flex-col gap-2.5">
          <span className="n-label">
            {soir ? "Pendant tes règles" : "Apprendre"}
          </span>
          <div className="flex items-end justify-between gap-3">
            <h1 className="n-display m-0 text-[36px] leading-tight">
              {soir ? "Lumière du soir" : "Mon jardin"}
            </h1>
            <span
              className="font-['Amiri'] text-[30px] leading-tight text-(--n-sage)"
              lang="ar"
              dir="rtl"
            >
              رَوْضَة
            </span>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-(--n-muted)">
            {soir
              ? "Ton jardin se repose avec toi. Ces jours-ci, on écoute et on invoque, à ton rythme."
              : "Rawdah veut dire « jardin ». Ici, chaque racine arabe du Coran pousse sous la terre, et chaque mot appris devient une feuille."}
          </p>
          <p className="m-0 text-[14px] text-(--n-muted)">
            {grown} plante{grown > 1 ? "s" : ""} sur {toutesRacines.length} ·{" "}
            {wordCount} mot{wordCount > 1 ? "s" : ""} appris
          </p>
        </header>

        <div className="flex flex-col gap-5">
          {showReturn && (
            <div className="n-card n-card-tint jd-pop">
              <p className="n-display m-0 text-[20px]">
                Ton jardin t’attendait.
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-(--n-muted)">
                Tu étais partie {pauseDays} jours. Tes {wordCount} mots sont
                toujours là, bien enracinés. Pas de série perdue, on reprend là
                où tu t’étais arrêtée.
              </p>
            </div>
          )}

          {today ? (
            <div className="n-card n-card-tint flex flex-col gap-3">
              <span className="n-label">
                {soir ? "Écoute du jour · 3 min" : "Arrosage du jour · 3 min"}
              </span>
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="m-0 text-[21px] font-semibold leading-snug">
                    {titrePlante(today.sens, today.letters)}
                  </p>
                  <p className="m-0 text-[15px] leading-relaxed text-(--n-muted)">
                    Un verset à écouter, un mot à découvrir, puis à retrouver
                    ailleurs.
                  </p>
                </div>
                <JardinPlant
                  stage="graine"
                  letters={today.letters}
                  size={72}
                  tone={tone}
                  crop
                  animate="balance"
                />
              </div>
              <button
                type="button"
                onClick={() => onWater(today.root)}
                className="n-btn n-btn-sage self-start"
                style={{ height: 50 }}
              >
                <Droplet size={18} /> Arroser
              </button>
            </div>
          ) : (
            <div className="n-card n-card-tint">
              <span className="n-label">Parterre complet</span>
              <p className="n-display mt-3 text-[20px]">
                Ton jardin a fleuri, ma sha Allah.
              </p>
              <p className="mt-1 text-[15px] text-(--n-muted)">
                Tu peux réécouter chaque plante. Le prochain parterre arrive
                bientôt.
              </p>
            </div>
          )}
        </div>
      </div>

      {soir && (
        <section
          className="n-card flex flex-col gap-3"
          aria-label="Invocation du jour"
        >
          <span className="n-label">Invocation du jour</span>
          <p className="n-arabic m-0 text-[24px] leading-[1.9]" lang="ar">
            {invocationSoir.arabic}
          </p>
          <p className="m-0 text-[15px] leading-relaxed">
            {invocationSoir.translation}
          </p>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-(--n-muted)">
              Sourate 2, verset 201 (extrait) · Saad Al-Ghamdi
            </span>
            <PlayButton
              surah={2}
              ayah={201}
              audio={audio}
              size={48}
              label="l’invocation"
            />
          </div>
          <p className="m-0 border-t border-(--n-line) pt-3 text-[14px] text-(--n-muted)">
            Tu connais{" "}
            <span className="font-['Amiri'] text-[19px]" lang="ar">
              {invocationSoir.motConnu}
            </span>{" "}
            : il vient de la racine ر ب ب, comme رَبِّ dans Al-Fatiha.
          </p>
          {audio.error && (
            <p className="m-0 text-[13px] text-(--n-danger)">{audio.error}</p>
          )}
        </section>
      )}

      {!soir && <VersetDuJour progress={progress} audio={audio} />}

      <ParterresSection
        progress={progress}
        tone={tone}
        todayRoot={today?.root}
        onOpen={onOpen}
      />

      <div className="flex flex-col items-center gap-3 text-center">
        <p className="m-0 text-[14px] leading-relaxed text-(--n-muted)">
          Ce que tu apprends reste planté en toi, même après une longue pause.
        </p>
        <SourceLine />
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="self-center text-[13px] text-(--n-muted) underline"
          >
            Remettre le jardin à zéro (test)
          </button>
        )}
      </div>
    </div>
  );
}

// Verset du jour : un verset où apparaît une racine déjà arrosée, qui change chaque jour.
// Avant le premier arrosage, une invocation du Coran.
function VersetDuJour({
  progress,
  audio,
}: {
  progress: Progress;
  audio: ReturnType<typeof useVersePlayer>;
}) {
  const [day] = useState(() => Math.floor(Date.now() / 86_400_000));
  const choix = useMemo(() => {
    const versets = toutesRacines
      .filter((item) => progress.watered[item.root])
      .flatMap((item) => [
        { racine: item, verset: item.ecoute },
        { racine: item, verset: item.retrouve },
      ]);
    if (versets.length === 0) return null;
    return versets[day % versets.length];
  }, [progress, day]);

  if (!choix) {
    return (
      <section
        className="n-card flex flex-col gap-3"
        aria-label="Invocation du jour"
      >
        <span className="n-label">Invocation du jour</span>
        <p className="n-arabic m-0 text-[24px] leading-[1.9]" lang="ar">
          {invocationSoir.arabic}
        </p>
        <p className="m-0 text-[15px] leading-relaxed">
          {invocationSoir.translation}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] text-(--n-muted)">
            Sourate 2, verset 201 (extrait) · Saad Al-Ghamdi
          </span>
          <PlayButton
            surah={2}
            ayah={201}
            audio={audio}
            size={48}
            label="l’invocation"
          />
        </div>
        <p className="m-0 border-t border-(--n-line) pt-3 text-[14px] text-(--n-muted)">
          Arrose ta première plante : demain, ce verset viendra de tes mots.
        </p>
      </section>
    );
  }

  const { racine, verset } = choix;
  const connus = verset.cible.map((index) => verset.words[index]);
  return (
    <section className="n-card flex flex-col gap-3" aria-label="Verset du jour">
      <span className="n-label">Verset du jour · avec tes mots</span>
      <p className="n-arabic m-0 text-[24px] leading-[1.9]" lang="ar" dir="rtl">
        {verset.words.map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span
              className={
                verset.cible.includes(index)
                  ? "rounded-md bg-(--n-sage-tint) px-1 text-(--n-sage-dark)"
                  : undefined
              }
            >
              {word.ar}
            </span>
          </span>
        ))}
      </p>
      <p className="m-0 text-[15px] leading-relaxed">
        {verset.words.map((word) => word.fr).join(" ")}
      </p>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] text-(--n-muted)">
          {reference(verset.surah, verset.ayah)} · Saad Al-Ghamdi
        </span>
        <PlayButton
          surah={verset.surah}
          ayah={verset.ayah}
          audio={audio}
          size={48}
          label="le verset"
        />
      </div>
      <p className="m-0 border-t border-(--n-line) pt-3 text-[14px] text-(--n-muted)">
        Tu reconnais{" "}
        <span className="font-['Amiri'] text-[19px]" lang="ar">
          {connus.map((word) => cleanAr(word.ar)).join(" · ")}
        </span>{" "}
        : racine{" "}
        <span lang="ar" className="font-['Amiri'] text-[17px]">
          {racine.letters}
        </span>
        , {idee(racine.sens)}.
      </p>
      {audio.error && (
        <p className="m-0 text-[13px] text-(--n-danger)">{audio.error}</p>
      )}
    </section>
  );
}

const PROCHAINS = ["Les 300 racines", "Invocations", "Mes sourates"];

function ParterresSection({
  progress,
  tone,
  todayRoot,
  onOpen,
}: {
  progress: Progress;
  tone: "sauge" | "soir";
  todayRoot?: string;
  onOpen: (root: string) => void;
}) {
  const defaultId =
    parterres.find((parterre) =>
      parterre.racines.some((item) => item.root === todayRoot),
    )?.id ?? parterres[0].id;
  const [activeId, setActiveId] = useState(defaultId);
  const [showAll, setShowAll] = useState(false);
  const active =
    parterres.find((parterre) => parterre.id === activeId) ?? parterres[0];
  const hidden = active.racines.length - PREVIEW_COUNT;
  const visible =
    showAll || hidden <= 0
      ? active.racines
      : active.racines.slice(0, PREVIEW_COUNT);

  return (
    <section className="n-card flex flex-col gap-4" aria-label="Mes parterres">
      <span className="n-label">Mes parterres</span>
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        role="tablist"
        aria-label="Choisir un parterre"
      >
        {parterres.map((parterre) => {
          const grown = parterre.racines.filter(
            (item) => progress.watered[item.root],
          ).length;
          const selected = parterre.id === active.id;
          return (
            <button
              key={parterre.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveId(parterre.id);
                setShowAll(false);
              }}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] font-semibold transition-colors ${
                selected
                  ? "border-(--n-sage-dark) bg-(--n-sage-dark) text-(--n-on-dark)"
                  : "border-(--n-line) bg-(--n-paper) text-(--n-ink)"
              }`}
            >
              {parterre.nom}
              <span
                className={`text-[13px] font-medium ${selected ? "opacity-80" : "text-(--n-muted)"}`}
              >
                {grown}/{parterre.racines.length}
              </span>
            </button>
          );
        })}
        {PROCHAINS.map((name) => (
          <span
            key={name}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-dashed border-(--n-line) px-4 text-[15px] text-(--n-muted)"
          >
            {name}
            <span className="text-[12px]">Bientôt</span>
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <p className="m-0 text-[15px] text-(--n-muted)">{active.description}</p>
        <p className="m-0 text-[12px] text-(--n-muted)">
          Sous la terre : les 3 lettres · Feuille : un mot appris · Fleur :
          racine arrosée
        </p>
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-4 gap-x-2 gap-y-4 rounded-2xl bg-(--n-bg) px-2 py-4 sm:grid-cols-6 lg:grid-cols-8"
      >
        {visible.map((item) => (
          <button
            key={item.root}
            type="button"
            onClick={() => onOpen(item.root)}
            className="flex min-h-11 flex-col items-center gap-1 rounded-xl py-1 transition-colors hover:bg-(--n-paper)"
            aria-label={`Plante ${item.letters}, ${item.sens}`}
          >
            <span className="flex flex-1 items-end">
              <JardinPlant
                stage={stageOf(item, Boolean(progress.watered[item.root]))}
                letters={item.letters}
                size={72}
                tone={tone}
                crop
                animate={todayRoot === item.root ? "balance" : "aucune"}
              />
            </span>
            <span className="line-clamp-2 min-h-[2.5em] px-0.5 text-center text-[12px] leading-tight text-(--n-muted)">
              {item.sens}
            </span>
          </button>
        ))}
      </div>
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="n-btn n-btn-ghost self-center"
        >
          {showAll ? "Voir moins" : `Voir les ${hidden} autres plantes`}
        </button>
      )}
    </section>
  );
}

const PREVIEW_COUNT = 16;

// Titre de la carte du jour : « La plante de la miséricorde » pour Al-Fatiha,
// sinon la racine et son sens.
function titrePlante(sens: string, letters: string) {
  const nom = deLa(sens);
  return nom ? `La plante ${nom}` : `La racine ${letters} · ${sens}`;
}

// Sens court, entre guillemets quand ce n'est pas un nom simple.
function idee(sens: string) {
  return ["adorer", "guider"].includes(sens) || !deLa(sens)
    ? `« ${sens} »`
    : sens;
}

function deLa(sens: string): string | null {
  const map: Record<string, string> = {
    miséricorde: "de la miséricorde",
    louange: "de la louange",
    maître: "du Maître",
    savoir: "du savoir",
    royauté: "de la royauté",
    adorer: "de l’adoration",
    aide: "de l’aide",
    guider: "de la guidance",
  };
  return map[sens] ?? null;
}

function SourceLine() {
  return (
    <p className="m-0 text-[12px] leading-relaxed text-(--n-muted)">
      {jardinSource.traduction},{" "}
      <a
        href={jardinSource.lien}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        {jardinSource.auteur}
      </a>
      . Racines : {jardinSource.racines}. Récitation : Saad Al-Ghamdi.
    </p>
  );
}

// ---------- Page d'une plante ----------

function JardinPlante({
  racine,
  watered,
  soir,
  audio,
  onBack,
  onWater,
}: {
  racine: JardinRacine;
  watered: boolean;
  soir: boolean;
  audio: ReturnType<typeof useVersePlayer>;
  onBack: () => void;
  onWater: () => void;
}) {
  const stage = stageOf(racine, watered);
  const words = wordsOf(racine);
  return (
    <div className="flex flex-col gap-5">
      <button
        type="button"
        onClick={onBack}
        className="flex h-11 items-center gap-1.5 self-start text-[16px] font-semibold text-(--n-sage-dark)"
      >
        <ArrowLeft size={18} /> Mon jardin
      </button>
      <div className="flex flex-col items-center gap-2 rounded-[22px] bg-(--n-sage-tint) px-5 py-5">
        <JardinPlant
          stage={stage}
          letters={racine.letters}
          words={watered ? words.map((word) => cleanAr(word.ar)) : []}
          size={230}
          tone={soir ? "soir" : "sauge"}
        />
        <p className="m-0 text-center text-[16px] text-(--n-muted)">
          Racine{" "}
          <span lang="ar" className="font-['Amiri'] text-[19px]">
            {racine.letters}
          </span>{" "}
          · l’idée de {idee(racine.sens)}
        </p>
        <span className="n-chip">
          Présente {racine.count} fois dans le Coran
        </span>
      </div>

      {watered ? (
        <section className="flex flex-col gap-2.5">
          <span className="n-label">
            Ses feuilles · {words.length} mot{words.length > 1 ? "s" : ""}
          </span>
          {words.map((word) => (
            <div
              key={word.ar}
              className="flex items-center gap-3 rounded-2xl border border-(--n-line) bg-(--n-paper) px-4 py-3"
            >
              <PlayButton
                surah={word.surah}
                ayah={word.ayah}
                audio={audio}
                size={40}
                label={reference(word.surah, word.ayah)}
              />
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-[15px] leading-snug">{word.fr}</span>
                <span className="text-[13px] text-(--n-muted)">
                  {reference(word.surah, word.ayah)}
                </span>
              </div>
              <span
                lang="ar"
                className="font-['Amiri'] text-[27px] leading-normal text-(--n-sage-dark)"
              >
                {cleanAr(word.ar)}
              </span>
            </div>
          ))}
          {audio.error && (
            <p className="m-0 text-[13px] text-(--n-danger)">{audio.error}</p>
          )}
          <button
            type="button"
            onClick={onWater}
            className="n-btn n-btn-ghost mt-1"
            style={{ height: 48 }}
          >
            <Droplet size={18} /> Réarroser cette plante
          </button>
        </section>
      ) : (
        <section className="n-card n-card-tint flex flex-col gap-3">
          <p className="m-0 text-[16px] leading-relaxed">
            Cette graine attend son premier arrosage. En 3 minutes, tu découvres
            ses premiers mots.
          </p>
          <button
            type="button"
            onClick={onWater}
            className="n-btn n-btn-sage self-start"
            style={{ height: 50 }}
          >
            <Droplet size={18} /> Arroser cette plante
          </button>
        </section>
      )}
      <SourceLine />
    </div>
  );
}

// ---------- Séance d'arrosage (3 minutes) ----------

function JardinArrosage({
  racine,
  wasWatered,
  soir,
  audio,
  onWatered,
  onClose,
  onOpenPlant,
}: {
  racine: JardinRacine;
  wasWatered: boolean;
  soir: boolean;
  audio: ReturnType<typeof useVersePlayer>;
  onWatered: () => void;
  onClose: () => void;
  onOpenPlant: () => void;
}) {
  const [step, setStep] = useState(1);
  // État au début de la séance : l'arrosage enregistré à l'étape 3 ne doit pas
  // changer le texte ni l'animation de fin.
  const [dejaArrosee] = useState(wasWatered);
  const [picked, setPicked] = useState<number | null>(null);
  const tone = soir ? "soir" : "sauge";
  const { ecoute, retrouve } = racine;
  const focus = ecoute.words[ecoute.cible[0]];
  const others = ecoute.cible.slice(1).map((index) => ecoute.words[index]);
  const found = picked !== null && retrouve.cible.includes(picked);
  const missed = picked !== null && !found;
  const foundWord = found ? retrouve.words[picked] : null;
  const words = useMemo(() => wordsOf(racine), [racine]);
  const finalStage = stageOf(racine, true);
  const before = dejaArrosee ? leafCount(finalStage) : 0;
  const letters = racine.letters.split(" ");

  const next = () => {
    audio.stop();
    if (step === 3) onWatered();
    setStep((current) => current + 1);
  };

  return (
    <div className="flex min-h-[calc(100dvh-96px)] md:min-h-0 flex-col gap-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la séance"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-(--n-line)"
        >
          <X size={18} />
        </button>
        <div
          className="flex gap-2"
          aria-label={`Étape ${Math.min(step, 3)} sur 3`}
        >
          {[1, 2, 3].map((n) => (
            <Droplet
              key={n}
              size={18}
              className="text-(--n-sage-dark)"
              fill={n < step ? "currentColor" : "none"}
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="w-11 text-right text-[13px] text-(--n-muted)">
          3 min
        </span>
      </div>

      {step === 1 && (
        <div key="s1" className="jd-pop flex flex-1 flex-col gap-5">
          <span className="n-label">1 · Écoute</span>
          <h1 className="m-0 text-[25px] font-semibold leading-snug">
            Écoute ce verset, sans rien chercher à retenir.
          </h1>
          <div className="flex flex-col items-center gap-4 rounded-[22px] bg-(--n-sage-tint) px-5 py-6 text-center">
            <p
              lang="ar"
              dir="rtl"
              className="m-0 font-['Amiri'] text-[34px] leading-[1.7]"
            >
              {verseArabic(ecoute)}
            </p>
            <p className="m-0 text-[16px] leading-relaxed">
              {verseFrench(ecoute)}
            </p>
            <p className="m-0 text-[13px] text-(--n-muted)">
              {reference(ecoute.surah, ecoute.ayah)} · Saad Al-Ghamdi
            </p>
            <PlayButton
              surah={ecoute.surah}
              ayah={ecoute.ayah}
              audio={audio}
              size={64}
            />
            {audio.error && (
              <p className="m-0 text-[13px] text-(--n-danger)">{audio.error}</p>
            )}
          </div>
          <div className="flex-1" />
          <button
            type="button"
            onClick={next}
            className="n-btn n-btn-sage w-full"
            style={{ height: 52 }}
          >
            J’ai écouté
          </button>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className="jd-pop flex flex-1 flex-col gap-5">
          <span className="n-label">2 · Découvre</span>
          <h1 className="m-0 text-[25px] font-semibold leading-snug">
            Un mot de ce verset
          </h1>
          <div className="flex flex-col items-center gap-3 rounded-[22px] border border-(--n-line) bg-(--n-paper) px-5 py-6 text-center">
            <p
              lang="ar"
              className="m-0 font-['Amiri'] text-[50px] leading-[1.6] text-(--n-sage-dark)"
            >
              {cleanAr(focus.ar)}
            </p>
            <p className="m-0 text-[18px] font-semibold">{cleanFr(focus.fr)}</p>
            <div className="h-px w-full bg-(--n-line)" />
            <p className="m-0 text-[15px] text-(--n-muted)">
              Ses trois lettres racines
            </p>
            <div className="flex flex-row-reverse gap-3" lang="ar">
              {letters.map((letter, index) => (
                <span
                  key={index}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--n-sage-tint) font-['Amiri'] text-[30px]"
                >
                  {letter}
                </span>
              ))}
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-(--n-muted)">
              C’est la racine de l’idée de {idee(racine.sens)}.
              {others.length > 0 && (
                <>
                  {" "}
                  Tu la vois aussi dans{" "}
                  <span
                    lang="ar"
                    className="font-['Amiri'] text-[20px] text-(--n-ink)"
                  >
                    {others.map((word) => cleanAr(word.ar)).join(" ، ")}
                  </span>
                  , dans le même verset.
                </>
              )}
            </p>
          </div>
          <div className="flex-1" />
          <button
            type="button"
            onClick={next}
            className="n-btn n-btn-sage w-full"
            style={{ height: 52 }}
          >
            La retrouver ailleurs
          </button>
        </div>
      )}

      {step === 3 && (
        <div key="s3" className="jd-pop flex flex-1 flex-col gap-5">
          <span className="n-label">3 · Retrouve</span>
          <h1 className="m-0 text-[25px] font-semibold leading-snug">
            Touche le mot qui vient de{" "}
            <span lang="ar" className="font-['Amiri'] text-[27px]">
              {racine.letters}
            </span>
          </h1>
          <div className="flex flex-col gap-3 rounded-[22px] bg-(--n-sage-tint) px-4 py-5">
            <div dir="rtl" className="flex flex-wrap justify-center gap-2">
              {retrouve.words.map((word, index) => {
                const good = found && retrouve.cible.includes(index);
                const bad = picked === index && !found;
                return (
                  <button
                    key={index}
                    type="button"
                    lang="ar"
                    onClick={() => !found && setPicked(index)}
                    aria-pressed={picked === index}
                    className="min-h-[52px] rounded-[14px] border-[1.5px] px-3.5 font-['Amiri'] text-[26px] transition-colors"
                    style={{
                      background: good
                        ? "var(--n-sage-dark)"
                        : bad
                          ? "var(--n-mauve-tint)"
                          : "var(--n-paper)",
                      color: good ? "var(--n-on-dark)" : "var(--n-ink)",
                      borderColor: good
                        ? "var(--n-sage-dark)"
                        : bad
                          ? "var(--n-mauve)"
                          : "var(--n-line)",
                    }}
                  >
                    {word.ar}
                  </button>
                );
              })}
            </div>
            <p className="m-0 text-center text-[13px] text-(--n-muted)">
              {reference(retrouve.surah, retrouve.ayah)}
            </p>
          </div>
          {foundWord && (
            <div className="jd-pop flex flex-col gap-2 rounded-2xl border border-(--n-line) bg-(--n-paper) px-4 py-3.5">
              <p className="m-0 text-[16px] font-semibold text-(--n-sage-dark)">
                Bien vu :{" "}
                <span lang="ar" className="font-['Amiri'] text-[22px]">
                  {cleanAr(foundWord.ar)}
                </span>
                , {cleanFr(foundWord.fr)}
              </p>
              <p className="m-0 text-[15px] leading-relaxed">
                {verseFrench(retrouve)}
              </p>
              <div className="flex items-center gap-3">
                <PlayButton
                  surah={retrouve.surah}
                  ayah={retrouve.ayah}
                  audio={audio}
                  size={40}
                />
                <span className="text-[13px] text-(--n-muted)">
                  Écouter ce verset · Saad Al-Ghamdi
                </span>
              </div>
            </div>
          )}
          {missed && (
            <p className="m-0 rounded-2xl bg-(--n-mauve-tint) px-4 py-3 text-[15px] leading-relaxed text-(--n-mauve-text)">
              Pas celui-ci. Cherche le mot qui contient{" "}
              <span dir="rtl" className="n-arabic">
                {letters.join(" ")}
              </span>
              .
            </p>
          )}
          <div className="flex-1" />
          {found && (
            <button
              type="button"
              onClick={next}
              className="n-btn n-btn-sage w-full"
              style={{ height: 52 }}
            >
              <Droplet size={18} /> Arroser la plante
            </button>
          )}
        </div>
      )}

      {step === 4 && (
        <div
          key="s4"
          className="flex flex-1 flex-col items-center gap-3 text-center"
        >
          <div className="flex w-full justify-center rounded-[22px] bg-(--n-sage-tint) pb-4 pt-6">
            <JardinPlant
              stage={finalStage}
              letters={racine.letters}
              words={words.map((word) => cleanAr(word.ar))}
              size={200}
              tone={tone}
              animate="pousse"
              fromLeaves={before}
            />
          </div>
          <h1 className="m-0 mt-2 text-[27px] font-semibold">
            {finalStage === "fleur"
              ? "Ta plante a fleuri"
              : "Ta plante a poussé"}
          </h1>
          <p className="m-0 text-[16px] leading-relaxed text-(--n-muted)">
            {dejaArrosee ? (
              "Tu as réarrosé tes mots : ils s’enracinent encore un peu plus."
            ) : (
              <>
                {words.length} mots poussent maintenant sur ta plante :{" "}
                <span
                  lang="ar"
                  dir="rtl"
                  className="font-['Amiri'] text-[19px]"
                >
                  {words.map((word) => cleanAr(word.ar)).join(" ، ")}
                </span>
                .
              </>
            )}
          </p>
          <p className="m-0 text-[15px] text-(--n-muted)">
            3 minutes, c’est tout pour aujourd’hui.
          </p>
          <div className="flex-1" />
          <button
            type="button"
            onClick={onClose}
            className="n-btn n-btn-sage w-full"
            style={{ height: 52 }}
          >
            Retour au jardin
          </button>
          <button
            type="button"
            onClick={onOpenPlant}
            className="h-11 text-[15px] font-semibold text-(--n-sage-dark)"
          >
            Voir ma plante
          </button>
        </div>
      )}
    </div>
  );
}
