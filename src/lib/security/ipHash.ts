import "server-only";
import { createHash } from "node:crypto";

export function clientIp(headers: Headers) {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export function hashIp(ip: string, salt = process.env.IP_HASH_SALT) {
  if (!salt) throw new Error("IP_HASH_SALT is not set");
  return createHash("sha256")
    .update(ip + salt)
    .digest("hex");
}
