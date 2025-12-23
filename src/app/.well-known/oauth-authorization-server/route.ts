/**
 * OAuth Authorization Server Metadata
 *
 * Exposes OAuth 2.0 discovery metadata for MCP clients.
 * Required by MCP clients to discover OAuth endpoints.
 */

import { oAuthDiscoveryMetadata } from "better-auth/plugins";
import { auth } from "@/lib/auth";
import { withCors, withCorsOptions } from "@/lib/with-cors";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const GET = withCors(oAuthDiscoveryMetadata(auth as any));
export const OPTIONS = withCorsOptions();
