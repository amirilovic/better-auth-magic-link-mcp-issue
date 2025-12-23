export function addCorsHeaders(headers: Headers) {
  if (process.env.NODE_ENV === "development") {
    headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set(
      "Access-Control-Allow-Headers",
      "authorization, content-type, mcp-protocol-version"
    );
  }
}

export function withCors(handler: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    const res = await handler(req);
    console.log("req.url", req.url);
    console.log("res", res);
    addCorsHeaders(res.headers);
    return res;
  };
}

export function withCorsOptions() {
  return () => {
    const headers = new Headers();
    addCorsHeaders(headers);
    return new Response(null, {
      headers,
    });
  };
}
