import { useSiteContent } from "@/hooks/useSiteContent";
import { readCustomSections } from "@/lib/custom-sections";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CustomSections({ scope }: { scope: string }) {
  const content = useSiteContent();
  const sections = readCustomSections(content(`${scope}.custom-sections`, "[]"));
  if (!sections.length) return null;
  return <div className="custom-sections">
    {sections.map(section => <section key={section.id} className="custom-section">
      <div className="custom-section__inner">
        {section.title && <h2>{section.title}</h2>}
        {section.body && <p>{section.body}</p>}
        {(section.type === "image" || section.type === "video") && section.url && <div className="custom-section__media">
          {section.type === "image" ? <img src={section.url} alt={section.title || "Property image"} loading="lazy" /> : <video controls playsInline preload="metadata" src={section.url} aria-label={section.title || "Property video"} />}
        </div>}
        {section.type === "link" && section.url && <Button asChild variant="outline"><a href={section.url} target={section.url.startsWith("http") ? "_blank" : undefined} rel={section.url.startsWith("http") ? "noopener noreferrer" : undefined}>{section.label || "Explore"}<ArrowUpRight aria-hidden="true" className="ml-2 size-4" /></a></Button>}
      </div>
    </section>)}
  </div>;
}