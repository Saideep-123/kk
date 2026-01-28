import { supabase } from "./supabaseClient";

type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type OrderAttemptPayload = {
  source?: string; // e.g., "checkout"
  cart_items?: Json;
  cart_total?: number;
  shipping?: Json;
  validation_errors?: Json;
};

/**
 * Saves whatever the user entered to Supabase, even if the form is invalid.
 *
 * Requires a table named `order_attempts` with a jsonb `payload` column.
 * (SQL provided in the answer.)
 */
export async function saveOrderAttempt(payload: OrderAttemptPayload) {
  // Guest supported (user_id may be null)
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id ?? null;

  const { data, error } = await supabase
    .from("order_attempts")
    .insert({
      user_id: userId,
      payload,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data?.id as string;
}
