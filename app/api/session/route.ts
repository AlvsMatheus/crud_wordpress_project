import { reply } from "@/lib/registrations";
import { setSession, validOrigin } from "@/lib/session";

let attempts = 0;
let resetAt = 0;

export async function POST(request: Request) {
  if (!validOrigin(request)) return reply(403);
  if (request.headers.get("content-type") !== "application/json") return reply(415);
  const body = await request.json().catch(() => null);
  if (typeof body?.password !== "string" || body.password.length > 512) return reply(400);

  if (Date.now() >= resetAt) {
    attempts = 0;
    resetAt = Date.now() + 60_000;
  }
  if (attempts >= 10) return reply(429);
  attempts += 1;
  if (!(await setSession(body.password))) return reply(401);
  attempts = 0;
  return reply(204);
}

export async function DELETE(request: Request) {
  if (!validOrigin(request)) return reply(403);
  await setSession(null);
  return reply(204);
}
