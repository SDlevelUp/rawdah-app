import { Droplet } from "lucide-react";
import { useState } from "react";
import { jardinResume } from "./jardinProgress";
import { JardinPlant } from "./JardinPlant";

// Carte d'entrée du jardin (onglet Coran, sous « Mot du Coran », et page Aujourd'hui).
export function JardinEntryCard({
  onOpen,
  soir = false,
  variant = "coran",
  hidden,
}: {
  onOpen: () => void;
  soir?: boolean;
  variant?: "coran" | "today";
  hidden?: boolean;
}) {
  // Relu à chaque affichage : la progression change quand on revient du jardin.
  const [resume] = useState(jardinResume);
  const { today, grown, total } = resume;
  const label =
    variant === "today"
      ? soir
        ? "Écoute du jour · 3 min"
        : "Arrosage du jour · 3 min"
      : "Mon jardin";
  return (
    <article
      className="n-card n-card-tint n-rise flex flex-col gap-3"
      aria-label="Mon jardin"
      hidden={hidden}
    >
      <span className="n-label">{label}</span>
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="n-display m-0 text-[21px] leading-snug">
            {today
              ? `Racine ${today.letters} · ${today.sens}`
              : "Ma salat a fleuri"}
          </p>
          <p className="m-0 text-[15px] leading-relaxed text-(--n-muted)">
            {variant === "coran"
              ? `Les mots d’Al-Fatiha, une racine après l’autre. ${grown} plante${grown > 1 ? "s" : ""} sur ${total}.`
              : "Un verset à écouter, un mot à découvrir, puis à retrouver ailleurs."}
          </p>
        </div>
        <JardinPlant
          stage={today ? "graine" : "fleur"}
          letters={today?.letters ?? "ر ح م"}
          size={60}
          tone={soir ? "soir" : "sauge"}
          animate="balance"
        />
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="n-btn n-btn-sage self-start"
      >
        <Droplet size={17} />{" "}
        {variant === "coran"
          ? "Ouvrir mon jardin"
          : today
            ? "Arroser"
            : "Voir mon jardin"}
      </button>
    </article>
  );
}
