/**
 * OAuth Protected Resource Metadata
 *
 * Exposes protected resource metadata for MCP clients.
 * Helps MCP clients understand how to access protected resources.
 */

import { oAuthProtectedResourceMetadata } from "better-auth/plugins";
import { auth } from "@/lib/auth";
import { withCors, withCorsOptions } from "@/lib/with-cors";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const GET = withCors(oAuthProtectedResourceMetadata(auth as any));
export const OPTIONS = withCorsOptions();
