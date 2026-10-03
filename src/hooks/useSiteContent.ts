import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const cache: Record<string, string> = {};
const listeners = new Set<() => void>();
export function refreshSiteContent() {
  supabase.from("site_content").select("key,value").then(({ data }) => {
    if (data) {
      for (const key of Object.keys(cache)) delete cache[key];
      for (const row of data) cache[row.key] = row.value;
      listeners.forEach((listener) => listener());
    }
  });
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
    return () => { listeners.delete(listener); };
  }, []);
  return (key: string, fallback: string) => cache[key] ?? fallback;
}
