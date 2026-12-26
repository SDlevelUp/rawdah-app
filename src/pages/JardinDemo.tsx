import { Jardin } from "@/components/jardin/Jardin";
import { useState } from "react";

// Page publique /jardin : permet de tester le jardin sans compte (progression
// gardée sur l'appareil). Le même jardin s'ouvre depuis l'onglet Coran.
export default function JardinDemo() {
  const [soir, setSoir] = useState(false);
  return (
    <div className="dashboard-shell min-h-dvh bg-(--n-bg) font-sans">
      <div className="mx-auto flex max-w-[560px] lg:max-w-[1080px] lg:px-10 items-center justify-between gap-3 px-4 pt-3 text-[13px] text-(--n-muted) sm:px-6">
        <span>Aperçu de test</span>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={soir}
            onChange={(event) => setSoir(event.target.checked)}
          />
          Voir en lumière du soir (règles)
        </label>
      </div>
      <Jardin soir={soir} allowReset />
    </div>
  );
}
