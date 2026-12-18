import "server-only";
import { UserFormSchema } from "@/types/User";
import { hasSession, validOrigin } from "@/lib/session";
import { RecordNotFound, wordpress } from "@/lib/wordpress";

export function reply(status: number, data?: unknown) {
  const headers = { "Cache-Control": "no-store" };
  return data === undefined
    ? new Response(null, { status, headers })
    : Response.json(data, { status, headers });
}

export async function registrations(
  request: Request,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  rawId?: string,
) {
  if (!(await hasSession())) return reply(401, { error: "Entre para continuar." });
  if (method !== "GET" && !validOrigin(request)) return reply(403);

  const id = rawId === undefined ? undefined : Number(rawId);
  if (rawId !== undefined && (!/^[1-9]\d*$/.test(rawId) || !Number.isSafeInteger(id))) {
    return reply(400, { error: "Identificador inválido." });
  }

  let data;
  if (method === "POST" || method === "PATCH") {
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415);
    const parsed = UserFormSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return reply(400, { error: "Dados inválidos." });
    data = parsed.data;
  }

  try {
    const result = await wordpress(method, id, data);
    return method === "GET" ? reply(200, result) : reply(method === "POST" ? 201 : 204);
  } catch (error) {
    if (error instanceof RecordNotFound) return reply(404);
    return reply(502, { error: "Não foi possível acessar os cadastros." });
  }
}
