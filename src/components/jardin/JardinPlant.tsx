// Une plante du jardin : les trois lettres de la racine poussent sous la terre,
// chaque mot appris est une feuille, et la fleur s'ouvre quand la racine a été
// retrouvée dans une autre sourate.

export type JardinStage = "graine" | "pousse" | "jeune" | "feuillue" | "fleur";

const STAGES: JardinStage[] = [
  "graine",
  "pousse",
  "jeune",
  "feuillue",
  "fleur",
];

// Feuilles dans l'ordre d'apparition : gauche, droite, gauche, droite.
const LEAVES = [
  {
    d: "M60 84 C52 91 29 87 19 69 C34 63 54 69 60 84 Z",
    vein: "M59 83 Q40 78 22 70.5",
    text: { x: 40, y: 81, rotate: 20 },
    side: "left",
  },
  {
    d: "M60 68 C68 75 92 71 101 51 C86 46 66 53 60 68 Z",
    vein: "M61 67 Q80 62 98 52.5",
    text: { x: 80, y: 65, rotate: -24 },
    side: "right",
  },
  {
    d: "M60 52 C52 59 31 55 21 35 C36 29 54 37 60 52 Z",
    vein: "M59 51 Q42 46 24 36.5",
    text: { x: 41, y: 48, rotate: 24 },
    side: "left",
  },
  {
    d: "M60 36 C67 43 89 39 97 19 C83 14 65 21 60 36 Z",
    vein: "M61 35 Q78 30 94 20.5",
    text: { x: 78, y: 33, rotate: -26 },
    side: "right",
  },
] as const;

export function JardinPlant({
  stage,
  letters,
  words = [],
  size = 90,
  tone = "sauge",
  animate = "aucune",
  fromLeaves = 0,
  crop = false,
  className,
}: {
  stage: JardinStage;
  letters: string;
  // Mots écrits sur les feuilles (grandes plantes seulement).
  words?: string[];
  size?: number;
  tone?: "sauge" | "soir";
  // « pousse » : arrosage (gouttes, nouvelle feuille, fleur) ; « balance » : plante du jour.
  animate?: "aucune" | "pousse" | "balance";
  // Nombre de feuilles déjà là avant l'arrosage : les suivantes poussent une à une.
  fromLeaves?: number;
  // Coupe le ciel vide au-dessus des petites plantes (grilles de parterre).
  crop?: boolean;
  className?: string;
}) {
  const i = Math.max(0, STAGES.indexOf(stage));
  const soir = tone === "soir";
  const [l1 = "", l2 = "", l3 = ""] = letters.split(/\s+/).filter(Boolean);
  const leafCount = [0, 0, 2, 4, 4][i];
  const stemTop = [97, 78, 62, 32, 30][i];
  const c = {
    soil: soir ? "#3f3546" : "#ebe1cd",
    root: soir ? "#8c7a99" : "#b49c78",
    letter: soir ? "#efe6f3" : "#4d3d27",
    stem: soir ? "#b9a6c6" : "#5d7c65",
    leafA: soir ? "#a693b5" : "#a8c7ad",
    leafB: soir ? "#c7b6d3" : "#c6dbc8",
    vein: soir ? "#8c7a99" : "#7fa287",
    petal: soir ? "#efe3f3" : "#d6c3df",
    heart: soir ? "#f3d9a4" : "#eccf8e",
    word: "#1f2a22",
  };
  const grow = animate === "pousse";
  const fc = 21;
  const top = crop ? [84, 60, 36, 0, 0][i] : 0;

  return (
    <svg
      viewBox={`0 ${top} 120 ${160 - top}`}
      width={size}
      height={Math.round((size * (160 - top)) / 120)}
      aria-hidden="true"
      className={className}
      style={{ display: "block", overflow: "visible" }}
    >
      <rect x="0" y="96" width="120" height="64" rx="14" fill={c.soil} />
      <path
        d="M6 97 L114 97"
        stroke={c.root}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <g opacity={i === 0 ? 0.55 : 1}>
        <path
          d="M60 97 C60 106 84 108 92 116"
          stroke={c.root}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M60 97 C60 106 60 112 60 118"
          stroke={c.root}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M60 97 C60 106 36 108 28 116"
          stroke={c.root}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Première lettre à droite : l'arabe se lit de droite à gauche. */}
        <text
          x="94"
          y="140"
          fontFamily="Amiri, serif"
          fontSize="28"
          fontWeight="700"
          textAnchor="middle"
          fill={c.letter}
        >
          {l1}
        </text>
        <text
          x="60"
          y="143"
          fontFamily="Amiri, serif"
          fontSize="28"
          fontWeight="700"
          textAnchor="middle"
          fill={c.letter}
        >
          {l2}
        </text>
        <text
          x="26"
          y="140"
          fontFamily="Amiri, serif"
          fontSize="28"
          fontWeight="700"
          textAnchor="middle"
          fill={c.letter}
        >
          {l3}
        </text>
      </g>

      <g
        className={
          grow
            ? "jd-sway jd-after"
            : animate === "balance"
              ? "jd-sway"
              : undefined
        }
      >
        {i === 0 && <ellipse cx="60" cy="103" rx="6" ry="4" fill={c.root} />}
        {i >= 1 && (
          <path
            d={`M60 97 C57.5 82 62.5 66 60 ${stemTop}`}
            stroke={c.stem}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {i === 1 && (
          <>
            <path
              d="M60 84 C55 87 45 85 41 75 C49 72 57 76 60 84 Z"
              fill={c.leafA}
            />
            <path
              d="M60 84 C65 87 75 85 79 75 C71 72 63 76 60 84 Z"
              fill={c.leafB}
            />
          </>
        )}
        {LEAVES.slice(0, leafCount).map((leaf, index) => {
          const isNew = grow && index >= fromLeaves;
          const delay = isNew
            ? { animationDelay: `${1.5 + (index - fromLeaves) * 0.4}s` }
            : undefined;
          const wordDelay = isNew
            ? { animationDelay: `${2 + (index - fromLeaves) * 0.4}s` }
            : undefined;
          const word = words[index];
          return (
            <g key={index}>
              <g
                className={
                  isNew
                    ? leaf.side === "left"
                      ? "jd-leaf-l"
                      : "jd-leaf-r"
                    : undefined
                }
                style={delay}
              >
                <path d={leaf.d} fill={index % 2 ? c.leafB : c.leafA} />
                <path
                  d={leaf.vein}
                  stroke={c.vein}
                  strokeWidth="0.9"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              {word && (
                <text
                  className={isNew ? "jd-word" : undefined}
                  style={wordDelay}
                  x={leaf.text.x}
                  y={leaf.text.y}
                  transform={`rotate(${leaf.text.rotate} ${leaf.text.x} ${leaf.text.y})`}
                  fontFamily="Amiri, serif"
                  fontSize="10"
                  textAnchor="middle"
                  fill={c.word}
                >
                  {word}
                </text>
              )}
            </g>
          );
        })}
        {i === 4 && (
          <g
            className={grow ? "jd-flower" : undefined}
            style={
              grow
                ? {
                    animationDelay: `${2.2 + Math.max(0, leafCount - fromLeaves) * 0.4}s`,
                  }
                : undefined
            }
          >
            <circle cx="60" cy={fc - 7.5} r="6" fill={c.petal} />
            <circle cx="67.1" cy={fc - 2.3} r="6" fill={c.petal} />
            <circle cx="64.4" cy={fc + 6} r="6" fill={c.petal} />
            <circle cx="55.6" cy={fc + 6} r="6" fill={c.petal} />
            <circle cx="52.9" cy={fc - 2.3} r="6" fill={c.petal} />
            <circle cx="60" cy={fc} r="4.4" fill={c.heart} />
          </g>
        )}
      </g>

      {grow && (
        <g>
          <path
            className="jd-drop"
            d="M50 2 C48 6 46.5 8 46.5 9.5 a3.5 3.5 0 0 0 7 0 C53.5 8 52 6 50 2 Z"
            fill="#8fb3c9"
          />
          <path
            className="jd-drop jd-d2"
            d="M62 0 C60 4 58.5 6 58.5 7.5 a3.5 3.5 0 0 0 7 0 C65.5 6 64 4 62 0 Z"
            fill="#8fb3c9"
          />
          <path
            className="jd-drop jd-d3"
            d="M72 4 C70 8 68.5 10 68.5 11.5 a3.5 3.5 0 0 0 7 0 C75.5 10 74 8 72 4 Z"
            fill="#8fb3c9"
          />
        </g>
      )}
    </svg>
  );
}
