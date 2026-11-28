import { useAuthActions } from "@convex-dev/auth/react";
import { useMutation } from "convex/react";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api";

const CONFIRMATION_WORD = "SUPPRIMER";

// Paramètres : politique de confidentialité et suppression définitive du compte.
export function DeleteAccountCard() {
  const deleteAccount = useMutation(api.account.deleteAccount);
  const { signOut } = useAuthActions();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const isConfirmed = confirmation.trim().toUpperCase() === CONFIRMATION_WORD;

  const handleDelete = async () => {
    if (!isConfirmed) return;
    setIsDeleting(true);
    try {
      await deleteAccount({});
      // Les sessions sont déjà supprimées côté serveur ; on vide l'appareil.
      try {
        await signOut();
      } catch {
        // Session déjà fermée.
      }
      toast.success("Ton compte et tes données ont été supprimés.");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Impossible de supprimer le compte. Réessaie.",
      );
      setIsDeleting(false);
    }
  };

  return (
    <article className="n-card">
      <h2 className="n-display text-[22px]">Confidentialité et compte</h2>
      <p className="mt-2 text-[14px] leading-6 text-(--n-muted)">
        Ce que Rawdah enregistre, où et pourquoi :{" "}
        <a href="/confidentialite" className="font-semibold text-(--n-ink) underline underline-offset-2">
          politique de confidentialité
        </a>
        .
      </p>

      <div className="mt-5 border-t border-(--n-line) pt-5">
        <h3 className="text-[16px] font-semibold">Supprimer mon compte</h3>
        <p className="mt-1 text-[14px] leading-6 text-(--n-muted)">
          Efface définitivement ton compte et toutes ses données : notes, lectures, suivi du cycle,
          progression des adhkar, réglages et rappels. Tous tes appareils sont déconnectés. Cette
          action ne peut pas être annulée.
        </p>
        {!isOpen ? (
          <button
            type="button"
            className="n-btn n-btn-ghost mt-4 px-4! py-2.5! text-sm! text-(--n-danger)!"
            onClick={() => setIsOpen(true)}
          >
            <Trash2 className="size-4" /> Supprimer mon compte
          </button>
        ) : (
          <div className="mt-4 space-y-3">
            <label className="grid gap-1.5 text-[14px]">
              <span>
                Pour confirmer, écris <b>{CONFIRMATION_WORD}</b> :
              </span>
              <input
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                className="n-input"
                autoComplete="off"
                aria-label={`Écris ${CONFIRMATION_WORD} pour confirmer`}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="n-btn n-btn-danger px-4! py-2.5! text-sm! disabled:opacity-50"
                onClick={() => void handleDelete()}
                disabled={!isConfirmed || isDeleting}
              >
                {isDeleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                {isDeleting ? "Suppression…" : "Supprimer définitivement"}
              </button>
              <button
                type="button"
                className="n-btn n-btn-ghost px-4! py-2.5! text-sm!"
                onClick={() => {
                  setIsOpen(false);
                  setConfirmation("");
                }}
                disabled={isDeleting}
              >
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
