import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { invalidateMedia } from "@/hooks/useHotelMedia";
import { Button } from "@/components/ui/button";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
export default function HomeMediaEditor() {
  const [busy, setBusy] = useState(false);
  async function upload(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast.error("Choose an image"); return; }
    setBusy(true);
    try {
      const path = `__site__/home-legacy-hero/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "-")}`;
      const { error } = await supabase.storage.from("hotel-media").upload(path, file, { contentType: file.type });
      if (error) throw error;
      const { data, error: signedError } = await supabase.storage.from("hotel-media").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (signedError || !data?.signedUrl) throw signedError || new Error("Could not display image");
      const { data: existing, error: readError } = await supabase.from("hotel_media").select("id").eq("hotel_id", "__site__").eq("section_key", "home-legacy-hero").limit(1);
      if (readError) throw readError;
      const first = existing?.[0];
      const result = first
        ? await supabase.from("hotel_media").update({ url: data.signedUrl }).eq("id", first.id)
        : await supabase.from("hotel_media").insert({ hotel_id: "__site__", section_key: "home-legacy-hero", media_type: "image", url: data.signedUrl, sort_order: 0 });
      if (result.error) throw result.error;
      invalidateMedia("__site__");
      toast.success("Homepage picture updated");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); }
    finally { setBusy(false); }
  }
  return <section className="border-t border-border py-8 space-y-3"><h3 className="font-display text-2xl">Homepage background picture</h3><p className="text-sm text-muted-foreground">Replace the opening image.</p><label className="inline-flex cursor-pointer"><input type="file" className="sr-only" accept="image/*" onChange={e => upload(e.target.files?.[0])} /><Button type="button" variant="outline" asChild disabled={busy}><span><ImagePlus className="mr-2 size-4" />{busy ? "Uploading…" : "Choose picture"}</span></Button></label></section>;
}
