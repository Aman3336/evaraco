import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";

type SiteHeaderProps = { property?: boolean; cinematic?: boolean; home?: boolean; links?: { label: string; href: string }[] };

export default function SiteHeader({ property = false, cinematic = false, home = false, links = [] }: SiteHeaderProps) {
  const content = useSiteContent();
  const brand = content("site.brand", "Evara");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // The homepage header presentation is shared by every page so navigation looks identical site-wide.
  void home; void cinematic;
  return (
    <header className={`site-header site-header--home site-header--cinematic ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <Link to="/" className="site-header__name" aria-label="Evara home">{brand.toUpperCase()} <em>Co.</em></Link>
        <nav className="site-header__links" aria-label="Page navigation">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <Button type="button" variant="ghost" size="icon" className="site-header__toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {open && <nav className="site-header__menu" aria-label="Menu">
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        {property && <Link to="/hotel/$id" params={{ id: "evara" }} onClick={() => setOpen(false)}>Hotel Evara</Link>}
        {links.map(({ label, href }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
        <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
      </nav>}
    </header>
  );
}