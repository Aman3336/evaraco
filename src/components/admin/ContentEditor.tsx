import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { refreshSiteContent } from "@/hooks/useSiteContent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { toast } from "sonner";

export type ContentField = { key: string; label: string; initial: string; multiline?: boolean };
export default function ContentEditor({ title, fields }: { title: string; fields: ContentField[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const fieldKeys = fields.map(field => field.key).join("\u0000");
  useEffect(() => {
    let active = true;
    supabase.from("site_content").select("key,value").in("key", fieldKeys.split("\u0000")).then(({ data, error }) => {
      if (error) toast.error("Could not load saved wording");
      if (active && data) setValues(Object.fromEntries(data.map(row => [row.key, row.value])));
    });
    return () => { active = false; };
  }, [fieldKeys]);
  async function save(field: ContentField) {
    setSaving(field.key);
    const value = values[field.key] ?? field.initial;
    try {
      const { data, error } = await supabase.from("site_content").upsert({ key: field.key, value, updated_at: new Date().toISOString() }, { onConflict: "key" }).select("key,value").single();
      if (error) throw error;
      if (data?.value !== value) throw new Error("The saved wording could not be verified. Please try again.");
      await refreshSiteContent();
      toast.success(`${field.label} saved`);
    } catch (error) {
      const message = error instanceof Error ? error.message : (error && typeof error === "object" && "message" in error ? String(error.message) : "Could not save. Please try again.");
      toast.error(/row-level|permission|jwt/i.test(message) ? "Owner access is required. Open /admin/login and sign in with your owner Google account." : message);
    } finally { setSaving(null); }
  }
  return <section className="space-y-5 border-t border-border py-8">
    <h3 className="font-display text-2xl">{title}</h3>
    <div className="grid gap-5 md:grid-cols-2">{fields.map(field => <div key={field.key} className="space-y-2 min-w-0">
      <Label htmlFor={`edit-${field.key}`}>{field.label}</Label>
      {field.multiline ? <Textarea id={`edit-${field.key}`} value={values[field.key] ?? field.initial} onChange={e => setValues(prev => ({...prev, [field.key]: e.target.value}))} /> : <Input id={`edit-${field.key}`} value={values[field.key] ?? field.initial} onChange={e => setValues(prev => ({...prev, [field.key]: e.target.value}))} />}
      <Button type="button" size="sm" variant="outline" disabled={saving === field.key} onClick={() => save(field)}><Save className="mr-2 size-4" />Save</Button>
    </div>)}</div>
  </section>;
}
