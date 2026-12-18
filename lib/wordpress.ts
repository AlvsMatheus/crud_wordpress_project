import "server-only";
import { z } from "zod";
import { UserForm, UserSchema } from "@/types/User";

const record = UserSchema.extend({ id: z.number().int().positive() });

export class RecordNotFound extends Error {}

export async function wordpress(
  method: "GET" | "POST" | "PATCH" | "DELETE",
  id?: number,
  data?: UserForm,
) {
  const base = process.env.WP_API_URL;
  const username = process.env.WP_USERNAME;
  const password = process.env.WP_APP_PASSWORD;
  if (!base || !username || !password) throw new Error("WordPress unavailable");

  const url = new URL(base);
  // Query routing also works when WordPress pretty permalinks are disabled.
  url.searchParams.set("rest_route", `/registrations/v1/records${id ? `/${id}` : ""}`);
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });

  if (response.status === 404 && id) throw new RecordNotFound();
  if (!response.ok) throw new Error("WordPress unavailable");
  if (method !== "GET") return;
  const payload: unknown = await response.json();
  if (id) return record.parse(payload);
  return z.array(z.unknown()).parse(payload).flatMap((entry) => {
    const parsed = record.safeParse(entry);
    return parsed.success ? [parsed.data] : [];
  });
}
