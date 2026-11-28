import type { ReactNode } from "react";

// Politique de confidentialité, écrite d'après ce que l'app fait réellement
// (tables Convex, services contactés, stockage sur l'appareil).

const UPDATED_AT = "28 novembre 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="n-display text-[22px] leading-tight text-(--n-ink)">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-(--n-ink)">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <main className="dashboard-shell min-h-screen bg-(--n-bg)">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <a href="/" className="text-[14px] font-semibold text-(--n-muted) hover:text-(--n-ink)">
          ← Rawdah
        </a>
        <h1 className="n-display mt-6 text-[34px] leading-tight text-(--n-ink)">
          Politique de confidentialité
        </h1>
        <p className="mt-2 text-[14px] text-(--n-muted)">Mise à jour le {UPDATED_AT}.</p>

        <Section title="En bref">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Pas de publicité, pas de mesure d’audience, pas de revente de données.</li>
            <li>Tes données servent uniquement à faire fonctionner Rawdah pour toi.</li>
            <li>Tu peux supprimer ton compte et toutes ses données à tout moment, depuis Paramètres.</li>
          </ul>
        </Section>

        <Section title="Qui est responsable de tes données">
          <p>Rawdah App, 92160 Antony (France).</p>
          <p>
            Contact pour toute question sur tes données :{" "}
            <a href="mailto:contact.rawdah@sdlevelup.fr" className="underline underline-offset-2">
              contact.rawdah@sdlevelup.fr
            </a>
            .
          </p>
        </Section>

        <Section title="Ce qui est enregistré dans ton compte">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <b>Connexion :</b> ton adresse e-mail, ton mot de passe (enregistré haché, jamais en clair)
              ou ton compte Google (nom, adresse e-mail et photo transmis par Google si tu choisis cette
              connexion).
            </li>
            <li>
              <b>Ce que tu écris ou enregistres :</b> notes, lectures du Coran, séances, livres et fiches
              de Science bénéfique, progression des adhkar.
            </li>
            <li>
              <b>Suivi du cycle :</b> jours de règles, symptômes, notes et jours de jeûne à rattraper. Ce
              sont des données de santé. Elles ne sont enregistrées que si tu utilises le suivi du cycle,
              servent uniquement à afficher ton suivi, et tu peux les supprimer à tout moment.
            </li>
            <li>
              <b>Rappels :</b> si tu actives les rappels de prière, la position choisie (coordonnées et
              nom de la ville ou de la mosquée), l’école de l’Asr, les prières à rappeler et le délai. Si
              tu actives les rappels d’adhkar, leurs heures. L’adresse technique d’envoi des notifications
              fournie par ton navigateur.
            </li>
          </ul>
        </Section>

        <Section title="Ce qui reste sur ton appareil">
          <p>
            Sans être envoyés à Rawdah : la position et les réglages des horaires de prière (tant que les
            rappels ne sont pas activés), le mode nuit, les modules affichés sur « Aujourd’hui », le
            dernier verset écouté, le mode d’affichage du Coran et les annonces déjà lues. Ils s’effacent
            avec les données de ton navigateur.
          </p>
        </Section>

        <Section title="Où sont hébergées tes données">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <b>Convex</b> : base de données et serveur de l’app (région eu-west-1, Irlande).
            </li>
            <li>
              <b>Vercel</b> : hébergement du site.
            </li>
            <li>
              <b>Hostinger</b> : envoi des e-mails de code (confirmation d’adresse, mot de passe oublié).
            </li>
          </ul>
        </Section>

        <Section title="Services extérieurs utilisés par l’app">
          <p>
            Pour afficher certains contenus, ton appareil contacte directement ces services. Comme tout
            site web, ils reçoivent alors ton adresse IP.
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <b>AlAdhan</b> : calcul des horaires de prière, à partir des coordonnées du lieu choisi. Le
              serveur de Rawdah l’utilise aussi pour programmer les rappels.
            </li>
            <li>
              <b>Open-Meteo</b> : recherche de ville (le texte que tu tapes).
            </li>
            <li>
              <b>Photon (komoot, données OpenStreetMap)</b> : recherche des mosquées proches.
            </li>
            <li>
              <b>Quran.com et mp3quran.net</b> : texte du Coran, mise en page du mushaf, polices et
              récitations audio. <b>Al Quran Cloud</b> : phonétique. <b>GitHub</b> : texte et traduction
              du mode lecture.
            </li>
            <li>
              <b>Google Fonts</b> : polices d’écriture.
            </li>
            <li>
              <b>Service de notifications de ton navigateur</b> (Google, Apple ou Mozilla selon ton
              appareil) : acheminement des rappels.
            </li>
          </ul>
        </Section>

        <Section title="Durée de conservation">
          <p>
            Tes données sont conservées tant que ton compte existe. Quand tu supprimes ton compte, elles
            sont effacées immédiatement. Des copies de sauvegarde techniques peuvent subsister chez
            l’hébergeur (Convex) jusqu’à 14 jours, puis sont effacées automatiquement.
          </p>
        </Section>

        <Section title="Supprimer ton compte">
          <p>
            Dans Paramètres, « Supprimer mon compte » efface définitivement ton compte et toutes ses
            données : notes, lectures, suivi du cycle, progression des adhkar, réglages et rappels
            programmés. Tous tes appareils sont déconnectés. Les données restées sur ton appareil
            s’effacent avec les données de ton navigateur.
          </p>
        </Section>

        <Section title="Tes droits">
          <p>
            Tu peux demander l’accès à tes données, leur rectification, leur suppression, leur
            portabilité, ou t’opposer à leur traitement, en écrivant à{" "}
            <a href="mailto:contact.rawdah@sdlevelup.fr" className="underline underline-offset-2">
              contact.rawdah@sdlevelup.fr
            </a>
            . Tu peux aussi adresser une réclamation à la CNIL (cnil.fr).
          </p>
        </Section>
      </div>
    </main>
  );
}
