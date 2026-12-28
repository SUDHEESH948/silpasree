import crypto from "crypto";

export const ADMIN_COOKIE_NAME = "silpasree_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string;
  role: "super_admin" | "editor";
  exp: number;
}

function getSecret(): string {
  return (
    process.env.ADMIN_JWT_SECRET ||
    "silpasree-wayanad-1985-fallback-secret-key"
  );
}

export function signSessionToken(
  payload: Omit<AdminSessionPayload, "exp">
): string {
  const fullPayload: AdminSessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined | null
): AdminSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;

  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as AdminSessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function verifyAdminFromToken(
  token: string | undefined | null,
  allowedRoles: Array<"super_admin" | "editor"> = ["super_admin", "editor"]
): AdminSessionPayload | null {
  const session = verifySessionToken(token);
  if (!session) return null;
  if (!allowedRoles.includes(session.role)) return null;
  return session;
}
