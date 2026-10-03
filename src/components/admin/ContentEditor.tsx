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
    const { error } = await supabase.from("site_content").upsert({ key: field.key, value });
    setSaving(null);
    if (error) toast.error(error.message);
    else { refreshSiteContent(); toast.success(`${field.label} saved`); }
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
