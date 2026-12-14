import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { hotels } from "@/data/hotels";
import { useSiteContent } from "@/hooks/useSiteContent";

function Opening({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="info-opening">
      <img src={image} alt="" className="info-opening__img" />
      <div className="info-opening__copy">
        <span className="info-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <i className="info-rule" aria-hidden="true" />
        <p>{text}</p>
      </div>
    </section>
  );
}

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="info-page"><SiteHeader property />{children}
    <footer className="info-footer"><span>EVARA <em>Co.</em></span><nav><Link to="/about">About</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></nav></footer>
  </div>
);

export function AboutPage() {
  const c = useSiteContent();
  return <Shell>
    <Opening eyebrow={c("about.eyebrow", "Our story")} title={c("about.title", "The Evara Group")} text={c("about.intro", "A family of hotels in Darbhanga, Bihar, bringing warm hospitality, refined rooms and graceful celebrations together.")} image={hotels[0].heroImage} />
    <section className="info-section info-about">
      <div><span className="info-eyebrow">{c("about.philosophy.eyebrow", "Philosophy")}</span><h2>{c("about.philosophy.title", "Hospitality, quietly perfected")}</h2></div>
      <p>{c("about.philosophy.text", "Every Evara property is shaped around attentive service, comfortable rooms and spaces for life's important moments. We bring the same care to every stay, every meal and every celebration.")}</p>
    </section>
    <section className="info-section info-dark">
      <span className="info-eyebrow">Our properties</span>
      <div className="info-props">{hotels.map(h => (
        <Link key={h.id} to="/hotel/$id" params={{ id: h.id }} className="info-prop">
          <img src={h.cardImage} alt={h.name} loading="lazy" /><h3>{h.name}</h3><p>{h.city || h.address}</p>
        </Link>))}</div>
    </section>
  </Shell>;
}

export function GalleryPage() {
  const c = useSiteContent();
  const imgs = Array.from(new Set(hotels.flatMap(h => [h.heroImage, ...h.gallery, ...h.highlights.map(x => x.image)]))).filter(Boolean);
  return <Shell>
    <Opening eyebrow={c("gallery.eyebrow", "Gallery")} title={c("gallery.title", "Moments at Evara")} text={c("gallery.intro", "A glimpse of our hotels, rooms, dining and celebration spaces.")} image={hotels[2]?.heroImage ?? hotels[0].heroImage} />
    <section className="info-section"><div className="info-gallery">{imgs.map((src, i) => (
      <figure key={src} className={i % 5 === 0 ? "info-gallery__wide" : ""}><img src={src} alt="Evara hotel photograph" loading="lazy" /></figure>))}</div></section>
  </Shell>;
}

export function ContactPage() {
  const c = useSiteContent();
  const email = c("site.contact.email", "info@hotelevara.in");
  return <Shell>
    <Opening eyebrow={c("contact.eyebrow", "Contact")} title={c("contact.title", "We would love to hear from you")} text={c("contact.intro", "Reach the Evara team for stays, dining and celebrations.")} image={hotels[1]?.heroImage ?? hotels[0].heroImage} />
    <section className="info-section"><div className="info-contacts">{hotels.map(h => {
      const phone = c(`contact.${h.id}.phone`, ""); const mail = c(`contact.${h.id}.email`, h.id === "evara" ? email : "");
      return <article key={h.id} className="info-contact">
        <h3>{h.name}</h3>
        <p><MapPin aria-hidden="true" /> {c(`contact.${h.id}.address`, h.address)}</p>
        {phone && <p><Phone aria-hidden="true" /> <a href={`tel:${phone}`}>{phone}</a></p>}
        {mail && <p><Mail aria-hidden="true" /> <a href={`mailto:${mail}`}>{mail}</a></p>}
      </article>; })}</div></section>
  </Shell>;
}
