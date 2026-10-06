import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const cache: Record<string, string> = {};
const listeners = new Set<() => void>();
let pendingRefresh: Promise<void> | undefined;
let revision = 0;
export function applySiteContent(key: string, value: string) {
  revision += 1;
  cache[key] = value;
  listeners.forEach(listener => listener());
}
export async function refreshSiteContent() {
  if (pendingRefresh) return pendingRefresh;
  const startedRevision = revision;
  pendingRefresh = (async () => {
    const { data, error } = await supabase.from("site_content").select("key,value");
    if (!error && data && startedRevision === revision) {
      for (const key of Object.keys(cache)) delete cache[key];
      for (const row of data) cache[row.key] = row.value;
      listeners.forEach((listener) => listener());
    }
  })();
  try { await pendingRefresh; }
  finally { pendingRefresh = undefined; }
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
