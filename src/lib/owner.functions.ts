import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const connectOwner = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: { user }, error: userError } = await context.supabase.auth.getUser();
    if (userError || !user || user.id !== context.userId || !user.email_confirmed_at || user.email?.toLowerCase() !== "codewitharrow@gmail.com") {
      throw new Error("This account is not authorized as the Evara owner.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("admins").upsert({ user_id: user.id, email: user.email.toLowerCase() }, { onConflict: "user_id" });
    if (error) throw new Error("Could not connect owner account.");
    return { connected: true };
  });
