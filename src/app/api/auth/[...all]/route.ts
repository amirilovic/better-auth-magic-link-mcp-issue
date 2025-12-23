import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { withCors, withCorsOptions } from "@/lib/with-cors";

const handler = toNextJsHandler(auth);

export const GET = withCors(handler.GET);
export const POST = withCors(handler.POST);
export const OPTIONS = withCorsOptions();
