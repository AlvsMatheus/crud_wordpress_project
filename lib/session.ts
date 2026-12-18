import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const lifetime = 60 * 60;
const cookieName = "registration_session";

function config() {
  const password = process.env.MANAGEMENT_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  const origin = process.env.APP_ORIGIN;
  if (!password || password.length < 24 || !secret || secret.length < 32 || !origin) return;
  return { password, secret, origin };
}

function equal(left: string, right: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(left), digest(right));
}

function sign(value: string, settings: NonNullable<ReturnType<typeof config>>) {
  return createHmac("sha256", settings.secret).update(settings.password)
    .update("\0").update(value).digest("base64url");
}

export function validOrigin(request: Request) {
  const origin = config()?.origin;
  return !!origin && request.headers.get("origin") === origin;
}

export async function hasSession() {
  const settings = config();
  const token = (await cookies()).get(cookieName)?.value;
  if (!settings || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expiry, nonce, signature] = parts;
  return Number(expiry) > Date.now() && equal(signature, sign(`${expiry}.${nonce}`, settings));
}

export async function setSession(password: string | null) {
  const settings = config();
  if (!settings || (password !== null && !equal(password, settings.password))) return false;

  const store = await cookies();
  const value = `${Date.now() + lifetime * 1000}.${randomBytes(24).toString("base64url")}`;
  store.set(cookieName, password === null ? "" : `${value}.${sign(value, settings)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: settings.origin.startsWith("https://"),
    path: "/api",
    maxAge: password === null ? 0 : lifetime,
  });
  return true;
}
