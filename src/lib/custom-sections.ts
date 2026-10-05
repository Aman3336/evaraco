import { z } from "zod";

export const customSectionSchema = z.object({
  id: z.string().max(80),
  type: z.enum(["text", "image", "video", "link"]),
  title: z.string().max(180),
  body: z.string().max(5000),
  url: z.string().max(2000),
  label: z.string().max(160),
});

export type CustomSection = z.infer<typeof customSectionSchema>;

export function readCustomSections(value: string): CustomSection[] {
  try {
    const parsed = z.array(customSectionSchema).max(100).safeParse(JSON.parse(value));
    return parsed.success ? parsed.data.filter(section => !section.url || safeSectionUrl(section.url)) : [];
  } catch { return []; }
}

export function safeSectionUrl(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try { const parsed = new URL(url); return parsed.protocol === "https:" || parsed.protocol === "http:"; }
  catch { return false; }
}