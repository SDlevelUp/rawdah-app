/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as account from "../account.js";
import type * as adhkarData from "../adhkarData.js";
import type * as adhkarProgress from "../adhkarProgress.js";
import type * as auth from "../auth.js";
import type * as auth_emailOtp from "../auth/emailOtp.js";
import type * as cycleTracking from "../cycleTracking.js";
import type * as http from "../http.js";
import type * as personalNotes from "../personalNotes.js";
import type * as prayerReminders from "../prayerReminders.js";
import type * as prayerRemindersNode from "../prayerRemindersNode.js";
import type * as quranProgress from "../quranProgress.js";
import type * as scienceBooks from "../scienceBooks.js";
import type * as scienceLearning from "../scienceLearning.js";
import type * as scienceProgress from "../scienceProgress.js";
import type * as users from "../users.js";
import type * as zonedTime from "../zonedTime.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  account: typeof account;
  adhkarData: typeof adhkarData;
  adhkarProgress: typeof adhkarProgress;
  auth: typeof auth;
  "auth/emailOtp": typeof auth_emailOtp;
  cycleTracking: typeof cycleTracking;
  http: typeof http;
  personalNotes: typeof personalNotes;
  prayerReminders: typeof prayerReminders;
  prayerRemindersNode: typeof prayerRemindersNode;
  quranProgress: typeof quranProgress;
  scienceBooks: typeof scienceBooks;
  scienceLearning: typeof scienceLearning;
  scienceProgress: typeof scienceProgress;
  users: typeof users;
  zonedTime: typeof zonedTime;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
