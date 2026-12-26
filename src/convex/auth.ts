import { convexAuth } from "@convex-dev/auth/server";
import { Anonymous } from "@convex-dev/auth/providers/Anonymous";
import { Password } from "@convex-dev/auth/providers/Password";
import Google from "@auth/core/providers/google";
import { ConvexError } from "convex/values";
import { emailOtp, passwordReset, passwordVerify } from "./auth/emailOtp";

const google = Google({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
});

// E-mail + mot de passe (choix de Sarah, 2026-10-28) : un code à l'inscription pour
// confirmer l'adresse, puis plus de code ; « Mot de passe oublié » par code.
// Une adresse déjà vérifiée (code ou Google) est reliée au même espace.
const passwordBase = Password({
  verify: passwordVerify,
  reset: passwordReset,
  profile(params) {
    const email = (params.email as string).trim().toLowerCase();
    const name = typeof params.name === "string" ? params.name.trim() : "";
    const result: Record<string, string> & { email: string } = { email };
    if (name) result.name = name;
    return result;
  },
  validatePasswordRequirements(value: string) {
    if (value.length < 8 || value.length > 128) {
      throw new ConvexError("Ton mot de passe doit contenir entre 8 et 128 caractères.");
    }
  },
});

// Inscription avec une adresse qui a déjà un mot de passe (souvent une inscription
// commencée sans valider le code, puis refaite avec un autre mot de passe) : la
// bibliothèque lève « Account … already exists », que la page ne sait pas expliquer.
// On le traduit en message clair qui oriente vers « Mot de passe oublié ».
const passwordOptions = (passwordBase as unknown as {
  options: { authorize: (params: Record<string, unknown>, ctx: unknown) => Promise<unknown> };
}).options;
const authorizePassword = passwordOptions.authorize;
passwordOptions.authorize = async (params, ctx) => {
  try {
    return await authorizePassword(params, ctx);
  } catch (error) {
    if (
      params.flow === "signUp" &&
      error instanceof Error &&
      /already exists/i.test(error.message)
    ) {
      throw new ConvexError(
        "Un espace existe déjà avec cette adresse, peut-être une inscription commencée sans valider le code. Clique sur « Mot de passe oublié » pour recevoir un code et choisir un nouveau mot de passe.",
      );
    }
    throw error;
  }
};
const password = passwordBase;

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers:
    process.env.NOUR_DEMO_MODE === "true"
      ? [Anonymous]
      : [google, password, emailOtp, Anonymous],
});
