import { Email } from "@convex-dev/auth/providers/Email";
import { ConvexError } from "convex/values";
import { RandomReader, generateRandomString } from "@oslojs/crypto/random";

// But de l'e-mail : le relais adapte le sujet et le texte (inscription, mot de
// passe oublié, connexion par code). Un relais plus ancien ignore ce champ.
type CodePurpose = "verify" | "reset" | "login";

// Envoie le code à six chiffres via le relais Hostinger (voir hostinger-mailer/README.md).
async function sendCodeByEmail(email: string, token: string, purpose: CodePurpose) {
  const mailerUrl = process.env.NOUR_MAILER_URL;
  const mailerApiKey = process.env.NOUR_MAILER_API_KEY;

  if (!mailerUrl || !mailerApiKey) {
    throw new Error(
      "NOUR_MAILER_URL and NOUR_MAILER_API_KEY must be configured in Convex.",
    );
  }

  const endpoint = new URL(mailerUrl);
  if (endpoint.protocol !== "https:") {
    throw new Error("NOUR_MAILER_URL must use HTTPS.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${mailerApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ to: email, otp: token, purpose }),
  });

  if (!response.ok) {
    throw new Error(`Nour email relay failed with HTTP ${response.status}.`);
  }

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("ok" in result) ||
    result.ok !== true
  ) {
    throw new Error("Nour email relay returned an invalid response.");
  }
}

// Même code à six chiffres (valable 15 minutes) pour chaque usage, seul l'identifiant change.
function emailCodeProvider(id: string, purpose: CodePurpose) {
  return Email({
    id,
    maxAge: 60 * 15, // 15 minutes
    async generateVerificationToken() {
      const random: RandomReader = {
        read(bytes: Uint8Array) {
          crypto.getRandomValues(bytes);
        },
      };
      return generateRandomString(random, "0123456789", 6);
    },
    async sendVerificationRequest({ identifier: email, token }) {
      try {
        await sendCodeByEmail(email, token, purpose);
      } catch (error) {
        // La cause technique reste dans les logs Convex ; l'utilisatrice voit un message clair.
        console.error("Envoi du code impossible :", error);
        throw new ConvexError(
          "Le code n’a pas pu être envoyé à cette adresse. Vérifie qu’elle est bien écrite, puis réessaie dans quelques minutes.",
        );
      }
    },
  });
}

// Connexion par code seul (anciennes inscrites ; plus proposée sur la page).
export const emailOtp = emailCodeProvider("email-otp", "login");
// Code envoyé une seule fois à l'inscription par mot de passe, pour confirmer l'adresse.
export const passwordVerify = emailCodeProvider("password-verify", "verify");
// Code de « Mot de passe oublié ».
export const passwordReset = emailCodeProvider("password-reset", "reset");
