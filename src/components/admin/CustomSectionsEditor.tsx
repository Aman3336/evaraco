import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { applySiteContent, refreshSiteContent } from "@/hooks/useSiteContent";
import { customSectionSchema, readCustomSections, safeSectionUrl, type CustomSection } from "@/lib/custom-sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowDown, ArrowUp, ImagePlus, Link2, Save, Trash2, Type, Video } from "lucide-react";
import { toast } from "sonner";

export default function CustomSectionsEditor({ scope, title }: { scope: string; title: string }) {
  const key = `${scope}.custom-sections`;
  const [sections, setSections] = useState<CustomSection[]>([]);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true); setDirty(false); setSections([]);
    supabase.from("site_content").select("value").eq("key", key).maybeSingle().then(({ data, error }) => {
      if (!active) return;
      if (error) toast.error("Could not load custom sections. Reload before editing.");
      else { setSections(readCustomSections(data?.value || "[]")); setLoading(false); }
    });
    return () => { active = false; };
  }, [key]);
  function change(index: number, patch: Partial<CustomSection>) {
    setSections(items => items.map((item, i) => i === index ? { ...item, ...patch } : item)); setDirty(true);
  }
  function add(type: CustomSection["type"]) {
    setSections(items => [...items, { id: crypto.randomUUID(), type, title: "", body: "", url: "", label: "" }]); setDirty(true);
  }
  function move(index: number, direction: number) {
    const next = [...sections], other = index + direction;
    if (other < 0 || other >= next.length) return;
    [next[index], next[other]] = [next[other], next[index]];
    setSections(next); setDirty(true);
  }
  async function upload(index: number, file?: File) {
    if (!file) return;
    const type = sections[index]?.type;
    if (!type || (type === "image" && !file.type.startsWith("image/")) || (type === "video" && !file.type.startsWith("video/"))) { toast.error("Choose the correct media file"); return; }
    setBusy(true);
    try {
      const path = `${scope.replace(/[^a-z0-9-]/gi, "-")}/custom/${crypto.randomUUID()}-${file.name.replace(/[^a-z0-9.]/gi, "-")}`;
      const { error } = await supabase.storage.from("hotel-media").upload(path, file, { contentType: file.type });
      if (error) throw error;
      const { data, error: signError } = await supabase.storage.from("hotel-media").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (signError || !data?.signedUrl) throw signError || new Error("Could not display uploaded file");
      change(index, { url: data.signedUrl });
      toast.success("Uploaded — save sections to publish");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); }
    finally { setBusy(false); }
  }
  async function save() {
    if (busy || loading) return;
    if (sections.length > 100 || sections.some(section => !customSectionSchema.safeParse(section).success)) { toast.error("Check your sections: some text or links exceed the allowed length."); return; }
    if (sections.some(section => section.url && !safeSectionUrl(section.url))) { toast.error("Use a secure web address or a site path starting with /"); return; }
    if (sections.some(section => (section.type === "image" || section.type === "video") && !section.url)) { toast.error("Upload media for every image and video section before publishing"); return; }
    setBusy(true);
    const value = JSON.stringify(sections);
    try {
      const { data, error } = await supabase.from("site_content").upsert({ key, value }, { onConflict: "key" }).select("key,value").single();
      if (error) throw error;
      if (!data || data.value !== value) throw new Error("Publication could not be verified. Please retry.");
      const { data: saved, error: readError } = await supabase.from("site_content").select("value").eq("key", key).single();
      if (readError) throw readError;
      if (saved?.value !== value) throw new Error("Saved sections did not match. Please retry.");
      applySiteContent(key, value);
      setDirty(false);
      await refreshSiteContent();
      toast.success("Sections published to the hotel page");
    } catch (error) {
      const message = error instanceof Error ? error.message : (error as { message?: string })?.message || "Publication failed";
      toast.error(/row-level|permission|JWT/i.test(message) ? "Sign in with the verified owner Google account before publishing." : message);
    } finally { setBusy(false); }
  }
  return <section className="border-t border-border py-8 space-y-5">
    <h3 className="font-display text-2xl">{title}</h3>
    {loading && <p role="status" className="text-sm text-muted-foreground">Loading saved sections…</p>}
    <fieldset disabled={busy || loading} className="space-y-5">
    <div className="flex flex-wrap gap-2">
      {([{ type: "text", icon: Type }, { type: "image", icon: ImagePlus }, { type: "video", icon: Video }, { type: "link", icon: Link2 }] as const).map(({ type, icon: Icon }) => <Button key={type} variant="outline" size="sm" onClick={() => add(type)}><Icon className="size-4 mr-2" />Add {type}</Button>)}
    </div>
    {sections.map((section, index) => <div key={section.id} className="border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between gap-2"><strong className="font-display text-lg capitalize">{section.type} · {index + 1}</strong><div className="flex gap-1">
        <Button variant="ghost" size="icon" aria-label="Move up" title="Move up" disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp className="size-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="Move down" title="Move down" disabled={index === sections.length - 1} onClick={() => move(index, 1)}><ArrowDown className="size-4" /></Button>
        <Button variant="ghost" size="icon" aria-label="Remove section" title="Remove section" onClick={() => { setSections(items => items.filter((_, i) => i !== index)); setDirty(true); }}><Trash2 className="size-4" /></Button>
      </div></div>
      <div><Label htmlFor={`custom-title-${section.id}`}>Heading</Label><Input id={`custom-title-${section.id}`} value={section.title} onChange={e => change(index, { title: e.target.value })} maxLength={180} /></div>
      <div><Label htmlFor={`custom-body-${section.id}`}>Description</Label><Textarea id={`custom-body-${section.id}`} value={section.body} onChange={e => change(index, { body: e.target.value })} maxLength={5000} /></div>
      {(section.type === "image" || section.type === "video") && <div className="space-y-2"><Label htmlFor={`custom-file-${section.id}`}>Upload {section.type}</Label><Input id={`custom-file-${section.id}`} type="file" accept={`${section.type}/*`} disabled={busy} onChange={e => upload(index, e.target.files?.[0])} />{section.url && <p className="text-xs text-muted-foreground">Media ready to publish</p>}</div>}
      {section.type === "link" && <><div><Label htmlFor={`custom-link-${section.id}`}>Link address</Label><Input id={`custom-link-${section.id}`} value={section.url} onChange={e => change(index, { url: e.target.value })} placeholder="https://... or /hotel/evara" /></div><div><Label htmlFor={`custom-label-${section.id}`}>Button label</Label><Input id={`custom-label-${section.id}`} value={section.label} onChange={e => change(index, { label: e.target.value })} /></div></>}
    </div>)}
    <Button onClick={save} disabled={busy || loading || !dirty}><Save className="size-4 mr-2" />{busy ? "Publishing…" : "Publish sections"}</Button>
    </fieldset>
  </section>;
}