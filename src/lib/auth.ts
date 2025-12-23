import { betterAuth } from "better-auth";
import { magicLink, mcp } from "better-auth/plugins";
import Database from "better-sqlite3";

const db = new Database("./auth.db");

export const auth = betterAuth({
  database: db,
  emailAndPassword: {
    enabled: false,
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        // Log the magic link to console instead of sending email
        console.log("\n========================================");
        console.log("MAGIC LINK EMAIL");
        console.log("To:", email);
        console.log("Link:", url);
        console.log("========================================\n");
      },
    }),
    mcp({
      loginPage: "/sign-in",
    }),
  ],
  secret: "super-secret-key-for-testing-only",
  baseURL: process.env.APP_URL,
  trustedOrigins: [process.env.APP_URL!],
});
