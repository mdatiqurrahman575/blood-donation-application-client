// import { betterAuth } from "better-auth";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import { MongoClient } from "mongodb";

// const client = new MongoClient(
//   process.env.MONGODB_URI || "mongodb://localhost:27017",
// );
// const db = client.db("bloodDonationDB");

// const liveDomain = [
//   "https://",
//   "blood-donation-application-client-red",
//   ".vercel.app",
// ].join("");

// const appBaseUrl = process.env.BETTER_AUTH_URL || liveDomain;

// export const auth = betterAuth({
//   database: mongodbAdapter(db),
//   emailAndPassword: {
//     enabled: true,
//     requireEmailVerification: false,
//   },
//   account: {
//     accountLinking: {
//       enabled: true,
//       trustedProviders: ["google", "github"],
//     },
//   },
//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID || "",
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
//     },
//     github: {
//       clientId: process.env.GITHUB_CLIENT_ID || "",
//       clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
//     },
//   },
//   secret:
//     process.env.BETTER_AUTH_SECRET || "blood_donation_better_auth_secret_2026",
//   baseURL: appBaseUrl,
//   trustedOrigins: ["http://localhost:3000", liveDomain],
// });

import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(
  process.env.MONGODB_URI || "mongodb://localhost:27017",
);
const db = client.db("bloodDonationDB");

const liveDomain = [
  "https://",
  "blood-donation-application-client-red",
  ".vercel.app",
].join("");

const appBaseUrl = process.env.BETTER_AUTH_URL || liveDomain;

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "github"],
      allowDifferentEmails: true,
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    },
  },
  secret:
    process.env.BETTER_AUTH_SECRET || "blood_donation_better_auth_secret_2026",
  baseURL: appBaseUrl,
  trustedOrigins: ["http://localhost:3000", liveDomain],
});
