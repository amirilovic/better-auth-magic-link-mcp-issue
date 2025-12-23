"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const result = await authClient.signIn.magicLink({
        email,
        callbackURL: "/",
      });

      if (result.error) {
        setError(result.error.message || "Failed to send magic link");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch (err) {
      setError("An unexpected error occurred");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div style={{ padding: 20, fontFamily: "system-ui" }}>
        <h1>Check your email!</h1>
        <p>A magic link has been sent to {email}</p>
        <p>
          <strong>Check the server console for the magic link URL.</strong>
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label htmlFor="email">Email:</label>
          <br />
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: 8, width: 300 }}
          />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" disabled={status === "loading"} style={{ padding: "8px 16px" }}>
          {status === "loading" ? "Sending..." : "Send Magic Link"}
        </button>
      </form>
    </div>
  );
}
