import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const cache: Record<string, string> = {};
const listeners = new Set<() => void>();
export async function refreshSiteContent() {
  const { data } = await supabase.from("site_content").select("key,value");
    if (data) {
      for (const key of Object.keys(cache)) delete cache[key];
      for (const row of data) cache[row.key] = row.value;
      listeners.forEach((listener) => listener());
    }
}
let initialized = false;
export function useSiteContent() {
  const [, update] = useState(0);
  useEffect(() => {
    const listener = () => update((v) => v + 1);
    listeners.add(listener);
    if (!initialized) {
      initialized = true;
      refreshSiteContent();
      supabase.channel("site-content-live").on("postgres_changes", { event: "*", schema: "public", table: "site_content" }, refreshSiteContent).subscribe();
    } else refreshSiteContent();
    const interval = window.setInterval(() => { if (document.visibilityState === "visible") refreshSiteContent(); }, 15000);
    const onFocus = () => { refreshSiteContent(); };
    window.addEventListener("focus", onFocus);
    return () => { listeners.delete(listener); window.clearInterval(interval); window.removeEventListener("focus", onFocus); };
  }, []);
  return (key: string, fallback: string) => cache[key] ?? fallback;
}
