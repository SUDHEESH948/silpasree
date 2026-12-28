import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  verifyAdminFromToken,
  type AdminSessionPayload,
} from "@backend/lib/auth";

export async function requireAdmin(
  allowedRoles: Array<"super_admin" | "editor"> = ["super_admin", "editor"]
): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminFromToken(token, allowedRoles);
}
