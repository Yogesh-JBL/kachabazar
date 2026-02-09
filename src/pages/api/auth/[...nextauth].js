import NextAuth from "next-auth";
import { getDynamicAuthOptions } from "@lib/next-auth-options";

export default async function auth(req, res) {
  try {
    const options = await getDynamicAuthOptions();
    return await NextAuth(req, res, options);
  } catch (err) {
    console.error("[NextAuth]", err?.message || err);
    if (!res.headersSent) {
      res.status(500).json({
        error: "Authentication error",
        message: err?.response?.data?.message || err?.message || "Service unavailable",
      });
    }
  }
}
