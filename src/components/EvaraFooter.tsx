import { Link } from "@tanstack/react-router";
import { EvaraBrand } from "@/components/EvaraBrand";
import { hotels } from "@/data/hotels";
import { Mail, Phone } from "lucide-react";

export default function EvaraFooter() {
  return <footer className="evara-footer">
    <div className="evara-footer__inner">
      <Link to="/" aria-label="Evara home"><EvaraBrand /></Link>
      <nav aria-label="Properties" className="evara-footer__links">{hotels.map(h => <Link key={h.id} to="/hotel/$id/" params={{ id: h.id }}>{h.name}</Link>)}</nav>
      <div className="evara-footer__contact"><a href="tel:+919031027961"><Phone size={14} /> +91 9031027961</a><a href="mailto:info@hotelevara.in"><Mail size={14} /> info@hotelevara.in</a></div>
    </div>
    <div className="evara-footer__base"><span>© {new Date().getFullYear()} The Evara Group</span><span>Darbhanga, Bihar, India</span></div>
  </footer>;
}
