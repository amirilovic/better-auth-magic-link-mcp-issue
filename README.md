# Better-Auth MCP + Magic Link Bug Reproduction

This is a minimal reproduction of a bug in better-auth where the MCP plugin fails to work correctly with magic link authentication.

## Bug Description

When using the MCP plugin with magic link authentication, the OAuth flow fails with `invalid_client` error after the user clicks the magic link.

### Root Cause

The MCP plugin's `after` hook reads the `oidc_login_prompt` cookie (which contains OAuth params) but **never restores its value to `ctx.query`** before calling `authorizeMCPOAuth`. This causes the authorize function to fail because `ctx.query.client_id` is undefined.

### Expected Flow

1. MCP client triggers OAuth: `/api/auth/mcp/authorize?client_id=...&redirect_uri=...`
2. MCP plugin stores OAuth params in `oidc_login_prompt` cookie
3. MCP plugin redirects to `/sign-in?{OAuth params}`
4. User enters email, receives magic link
5. User clicks magic link → session is created
6. MCP `after` hook fires, reads cookie, **restores OAuth params to ctx.query**
7. `authorizeMCPOAuth` generates code and redirects to MCP client

### Actual Behavior

Step 6 is broken: the hook reads the cookie but never restores it to `ctx.query`. The authorize function receives `{token, callbackURL}` (magic link params) instead of OAuth params.

## Steps to Reproduce

1. Install dependencies:

```bash
npm install
```

2. Setup the database:

```bash
npm run db:migrate
```

3. Start the dev server:

```bash
npm run dev
```

4. Install and run MCP Inspector:

```bash
npm run inspector
```

5. In MCP Inspector, connect to `HTTP streamable server`: `http://localhost:3007/api/mcp-server/mcp`

6. You'll be redirected to the sign-in page with OAuth params in URL

7. Enter your email and submit

8. Copy the magic link from the **server console** and open it in your browser

9. **BUG**: You'll be redirected to `/api/auth/error?error=invalid_client` instead of back to MCP Inspector

## The Fix

Run `npm run patch-package` to apply the patch.

The patch is doing the following:

In `packages/better-auth/src/plugins/mcp/index.ts`, adds one line after clearing the cookie:

```typescript
ctx.setCookie("oidc_login_prompt", "", { maxAge: 0 });

// THIS LINE - restore OAuth params from cookie to ctx.query
ctx.query = JSON.parse(cookie);

const sessionToken = ...
```

Delete `.next` and run `npm run dev` repeat steps 4-8 => **You should see the redirect back to MCP Inspector working correctly.**

## Environment

- better-auth: 1.4.7
- Next.js: 15.x
- Node.js: 20+
