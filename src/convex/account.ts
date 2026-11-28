import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation } from "./_generated/server";

// Suppression définitive du compte, depuis Paramètres : toutes les données
// de l'utilisatrice, ses rappels encore programmés, ses sessions et
// identifiants de connexion, puis le compte lui-même.
export const deleteAccount = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Connecte-toi pour supprimer ton compte.");

    const removeAll = async (documents: { _id: Parameters<typeof ctx.db.delete>[0] }[]) => {
      for (const document of documents) await ctx.db.delete(document._id);
    };

    // Données de l'app.
    await removeAll(await ctx.db.query("cycleDays").withIndex("by_user_date", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("cycleSettings").withIndex("by_user", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("personalNotes").withIndex("by_user_createdAt", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("adhkarProgress").withIndex("by_user_date", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("quranReadingLogs").withIndex("by_user_createdAt", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("scienceStudyLogs").withIndex("by_user_createdAt", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("scienceBooks").withIndex("by_user_position", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("scienceLearningItems").withIndex("by_user_createdAt", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("prayerPreferences").withIndex("by_user", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("adhkarPreferences").withIndex("by_user", (q) => q.eq("userId", userId)).collect());
    await removeAll(await ctx.db.query("pushSubscriptions").withIndex("by_user", (q) => q.eq("userId", userId)).collect());

    // Rappels (prière, adhkar) encore programmés pour elle.
    const pending = await ctx.db.system
      .query("_scheduled_functions")
      .filter((q) => q.eq(q.field("state.kind"), "pending"))
      .collect();
    for (const job of pending) {
      const jobUserId = (job.args[0] as { userId?: string } | undefined)?.userId;
      if (jobUserId === userId) await ctx.scheduler.cancel(job._id);
    }

    // Identifiants de connexion (e-mail, mot de passe, Google) et codes.
    const accounts = await ctx.db
      .query("authAccounts")
      .withIndex("userIdAndProvider", (q) => q.eq("userId", userId))
      .collect();
    for (const account of accounts) {
      await removeAll(
        await ctx.db
          .query("authVerificationCodes")
          .withIndex("accountId", (q) => q.eq("accountId", account._id))
          .collect(),
      );
      await ctx.db.delete(account._id);
    }

    // Sessions ouvertes (tous les appareils sont déconnectés).
    const sessions = await ctx.db
      .query("authSessions")
      .withIndex("userId", (q) => q.eq("userId", userId))
      .collect();
    for (const session of sessions) {
      await removeAll(
        await ctx.db
          .query("authRefreshTokens")
          .withIndex("sessionId", (q) => q.eq("sessionId", session._id))
          .collect(),
      );
      await removeAll(
        await ctx.db
          .query("authVerifiers")
          .filter((q) => q.eq(q.field("sessionId"), session._id))
          .collect(),
      );
      await ctx.db.delete(session._id);
    }

    await ctx.db.delete(userId);
  },
});
