import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

export const isGoogleAuthConfigured = Boolean(googleClientId && googleClientSecret);

const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
const authSecret = process.env.BETTER_AUTH_SECRET?.trim();
if (
  process.env.NODE_ENV === "production" &&
  !isBuildPhase &&
  (!authSecret || authSecret.length < 32)
) {
  throw new Error("BETTER_AUTH_SECRET wajib diisi (minimal 32 karakter) di production.");
}

export const isEmailAuthEnabled =
  process.env.ENABLE_EMAIL_AUTH === "true" ||
  (!isGoogleAuthConfigured && process.env.NODE_ENV !== "production");

const trustedOrigins = [
  "http://localhost:3000",
  "https://myratecard.web.id",
  "https://www.myratecard.web.id",
  process.env.BETTER_AUTH_URL,
  process.env.NEXT_PUBLIC_APP_URL,
].filter((origin): origin is string => Boolean(origin && origin.trim().length > 0));

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret:
    authSecret ||
    "dev-only-insecure-secret-change-in-production-32chars",
  trustedOrigins,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: isEmailAuthEnabled,
    minPasswordLength: 8,
  },
  socialProviders: isGoogleAuthConfigured
    ? {
        google: {
          clientId: googleClientId!,
          clientSecret: googleClientSecret!,
        },
      }
    : undefined,
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  plugins: [nextCookies()],
});
