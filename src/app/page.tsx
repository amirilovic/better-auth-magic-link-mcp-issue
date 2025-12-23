"use client";

import { useSession, signOut } from "@/lib/auth-client";

export default function Home() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  if (!session?.user) {
    return (
      <div style={{ padding: 20, fontFamily: "system-ui" }}>
        <h1>MCP + Magic Link Bug Reproduction</h1>
        <p>You are not signed in.</p>
        <p>
          <a href="/sign-in">Go to Sign In</a>
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h1>MCP + Magic Link Bug Reproduction</h1>
      <p>Signed in as: {session.user.email}</p>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  );
}
