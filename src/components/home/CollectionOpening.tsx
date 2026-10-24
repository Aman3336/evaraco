import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Diamond, Crown, MapPin, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { useSiteContent } from "@/hooks/useSiteContent";
import homeExterior from "@/assets/evara-home-city.png.asset.json";
import type { HotelData } from "@/data/hotels";

/** One shared opening composition for the homepage and every hotel page. */
export default function CollectionOpening({ ready, hotel, target: targetOverride, action }: { ready: boolean; hotel?: HotelData; target?: string; action?: string }) {
  const content = useSiteContent();
  const fallback = hotel ? (hotel.id === "evara" ? homeExterior.url : hotel.heroImage) : homeExterior.url;
  const image = useMediaUrl(hotel?.id || "__site__", hotel ? "hero" : "home-legacy-hero", fallback);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const target = targetOverride || (hotel ? "#about" : "#properties");
  const title = hotel ? content(`hotel.${hotel.id}.name`, hotel.name) : "";
  const words = title.split(" ");
  const accent = words.length > 1 ? words.pop() : undefined;
  const k = (key: string, fb: string) => hotel ? content(`hotel.${hotel.id}.${key}`, fb) : fb;

  return (
    <section className={`evara-arrival evara-arrival--home ${hotel && hotel.id !== "evara" ? `evara-arrival--${hotel.id}` : ""}`} aria-label={hotel ? `${hotel.name} introduction` : "The Evara collection"}>
      <motion.img
        className="evara-arrival__image"
        src={failedImage === image ? homeExterior.url : image}
        onError={() => setFailedImage(image)}
        alt={hotel ? `${hotel.name} exterior` : "Hotel Evara at golden hour with illuminated windows and a red-carpet entrance"}
        width={1024}
        height={1920}
        fetchPriority="high"
        initial={{ scale: reduced ? 1 : 1.035 }}
        animate={ready ? { scale: 1 } : {}}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />
      <div className="evara-arrival__shade" aria-hidden="true" />
      <motion.div
        className="evara-arrival__identity"
        initial={{ opacity: 0, y: reduced ? 0 : 18 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: .9, delay: .15 }}
      >
        <span className="evara-arrival__eyebrow"><i aria-hidden="true" />{hotel ? "The Evara Collection" : content("home.legacy.eyebrow", "The Evara Collection")}</span>
        <h1>{hotel ? <><span>{words.join(" ")}</span>{accent && <em>{accent}</em>}</> : <><span>{content("home.legacy.title", "Where")}</span><em>{content("home.legacy.accent", "Luxury")}</em><span>{content("home.legacy.ending", "Meets Legacy")}</span></>}</h1>
        <i className="evara-arrival__copy-rule" aria-hidden="true" />
        <p className="evara-arrival__description">{hotel ? content(`hotel.${hotel.id}.tagline`, hotel.tagline) : content("home.legacy.description", "Three extraordinary hotels.\nOne timeless philosophy.")}</p>
        {hotel && <p className="evara-arrival__lede">{content(`hotel.${hotel.id}.hero.lede`, "Refined rooms, signature dining and graceful celebrations,\ncrafted with warm Evara hospitality.")}</p>}
        {hotel && hotel.id !== "evara" && <span className="evara-arrival__status">{content(`hotel.${hotel.id}.status`, "Coming Soon")}</span>}
        <Button asChild variant="outline" className="evara-arrival__explore">
          <a href={target}>{hotel ? (action || "Explore property") : content("home.legacy.action", "Explore our hotels")}<ArrowRight aria-hidden="true" /></a>
        </Button>
        {hotel && (
          <a className="evara-arrival__card" href="#rooms">
            <MapPin aria-hidden="true" />
            <span><strong>{content(`hotel.${hotel.id}.hero.card.title`, "Darbhanga, Bihar")}</strong></span>
            <ArrowRight aria-hidden="true" />
          </a>
        )}
      </motion.div>
      <a className="evara-arrival__rail" href={hotel ? "#about" : target}><i aria-hidden="true" /><span>{hotel ? "Discover" : "Our destinations"}</span><b aria-hidden="true" /></a>
      <div className="evara-arrival__arc" aria-hidden="true" />
      <ul className="evara-arrival__amenities" aria-label="The Evara experience">
        {[
          { Icon: Diamond, label: k("hero.feature.0", "World class\nhospitality") },
          { Icon: Crown, label: k("hero.feature.1", "Curated\nexperiences") },
          { Icon: MapPin, label: k("hero.feature.2", "Prime\nlocations") },
          { Icon: Leaf, label: k("hero.feature.3", "Wellness\n& relaxation") },
        ].map(({ Icon, label }, i) => <li key={i}><Icon aria-hidden="true" /><span>{label}</span><i aria-hidden="true" /></li>)}
      </ul>
    </section>
  );
}
