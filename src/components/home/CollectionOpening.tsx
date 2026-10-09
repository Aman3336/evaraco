import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { useSiteContent } from "@/hooks/useSiteContent";
import exterior from "@/assets/evara-legacy-opening.jpg";
import type { HotelData } from "@/data/hotels";

export default function CollectionOpening({ ready, hotel }: { ready: boolean; hotel?: HotelData }) {
  const content = useSiteContent();
  const image = useMediaUrl(hotel?.id || "__site__", hotel ? "hero" : "home-legacy-hero", hotel?.heroImage || exterior);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const target = hotel ? "#about" : "#properties";
  const title = hotel ? content(`hotel.${hotel.id}.name`, hotel.name) : "";
  const words = title.split(" ");
  const accent = words.pop();

  return (
    <section className={`evara-arrival ${hotel ? "evara-arrival--property" : ""}`} aria-label={hotel ? `${hotel.name} introduction` : "The Evara collection"}>
      <motion.img
        className="evara-arrival__image"
        src={failedImage === image ? exterior : image}
        onError={() => setFailedImage(image)}
        alt={hotel ? `${hotel.name} property preview` : "Architectural concept of a gold-lit resort beside a reflecting pool"}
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
        <h1>{hotel ? <><span>{words.join(" ")}</span><em>{accent}</em></> : <><span>{content("home.legacy.title", "Where")}</span><em>{content("home.legacy.accent", "Luxury")}</em><span>{content("home.legacy.ending", "Meets Legacy")}</span></>}</h1>
        <p className="evara-arrival__description">{hotel ? content(`hotel.${hotel.id}.tagline`, hotel.tagline) : content("home.legacy.description", "Three extraordinary hotels, one defining philosophy — every stay is a story written in gold, silence, and pure indulgence.")}</p>
        {hotel && <span className="evara-arrival__status">{content(`hotel.${hotel.id}.status`, "Coming Soon")}</span>}
        <Button asChild variant="outline" className="evara-arrival__explore">
          <a href={target}>{hotel ? "Explore property" : content("home.legacy.action", "Explore hotels")}<ArrowRight aria-hidden="true" /></a>
        </Button>
        <Button asChild variant="link" className="evara-arrival__discover"><a href={target}>{hotel ? "Property information" : "Discover more"}<ArrowRight aria-hidden="true" /></a></Button>
      </motion.div>
      <a className="evara-arrival__rail" href={target}><i aria-hidden="true" /><span>{hotel ? "The next chapter" : "Our destinations"}</span><b aria-hidden="true" /></a>
      <a className="evara-arrival__scroll" href={target}><ArrowDown aria-hidden="true" /><span>Scroll to discover</span><i aria-hidden="true" /></a>
    </section>
  );
}