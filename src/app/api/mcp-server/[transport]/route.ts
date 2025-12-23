import { createMcpHandler } from "mcp-handler";
import { auth } from "@/lib/auth";
import { withMcpAuth } from "better-auth/plugins";
import { withCors, withCorsOptions } from "@/lib/with-cors";

const handler = withMcpAuth(auth as any, (req, session) => {
  console.log("session", session);

  return createMcpHandler(
    (server) => {
      server.registerTool(
        "say_hello",
        {
          description: "Say hello to the world",
          title: "Say hello",
        },
        async () => {
          return {
            content: [{ type: "text", text: `Hello, world!` }],
          };
        }
      );
    },
    {},
    {
      disableSse: true,
      basePath: "/api/mcp-server",
      maxDuration: 60,
      verboseLogs: true,
    }
  )(req);
});

// Wrap with better-auth MCP authentication
export const GET = withCors(handler);
export const POST = withCors(handler);
export const OPTIONS = withCorsOptions();
