import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function isAllowed(
  db: SupabaseClient,
  table: string,
  ipHash: string,
) {
  const { data, error } = await db.rpc("check_rate_limit", {
    p_table: table,
    p_ip_hash: ipHash,
    p_window: "1 hour",
    p_max: 5,
  });
  if (error) throw new Error(`Rate limit check failed: ${error.message}`);
  return data === true;
}
