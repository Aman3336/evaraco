import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hotels } from "@/data/hotels";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { Button } from "@/components/ui/button";
import evaraFallback from "@/assets/hotel-evara.jpg";
import BrandLogo from "@/components/BrandLogo";
import { useSiteContent } from "@/hooks/useSiteContent";

type Hotel = (typeof hotels)[number];

// Minimal sentence-case hotel titles: first letter uppercase, rest lowercase.
const minimalTitle = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

const presentation = [
  { name: "The Evara", tagline: "A refined urban escape" },
  { name: "The Dalaan Resort", tagline: "Nature meets luxury" },
  { name: "Evara Exotica", tagline: "Where elegance lives" },
];

function HotelEditorialRow({
  hotel,
  index,
  onClickHotel,
  onPreload,
}: {
  hotel: Hotel;
  index: number;
  onClickHotel: (hotel: Hotel) => void;
  onPreload?: (hotel: Hotel) => void;
}) {
  const content = useSiteContent();
  const rowRef = useRef<HTMLElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "-12% 0px" });
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [18, -18]);
  const mediaUrl = useMediaUrl(hotel.id, "homepage-card", hotel.cardImage);
  const [imageFailed, setImageFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const localFallback = hotel.id === "evara" ? evaraFallback : hotel.cardImage;
  const imageSrc = imageFailed && mediaUrl !== localFallback ? localFallback : mediaUrl;
  const copy = presentation[index] ?? { name: hotel.name, tagline: hotel.tagline };
  const name = content(`home.hotel.${hotel.id}.title`, copy.name);
  const tagline = content(`home.hotel.${hotel.id}.tagline`, copy.tagline);
  const description = content(`home.hotel.${hotel.id}.description`, hotel.description === "Opening Soon" ? "A new chapter of hospitality is on its way." : "A considered place for stays, dining and celebrations.");
  void imageY;
  const open = () => onClickHotel(hotel);

  return (
    <motion.article
      ref={rowRef}
      className={`dest-card ${index === 1 ? "dest-card--lifted" : ""}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        role="button"
        tabIndex={0}
        className="dest-card__frame"
        onClick={open}
        onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } }}
        aria-label={`Open ${name}`}
      >
        {!fallbackFailed ? (
          <img
            src={imageSrc}
            alt={name}
            onError={() => imageSrc === localFallback ? setFallbackFailed(true) : setImageFailed(true)}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ) : (
          <div className="hotel-editorial-placeholder" aria-label={`${copy.name} image unavailable`}><span aria-hidden>E</span><small>{copy.name}</small></div>
        )}
      </div>
      <div className="dest-card__copy">
        <span className="dest-card__eyebrow">{tagline}</span>
        <h3>{minimalTitle(name)}</h3>
        <p>{description}</p>
        <Button type="button" variant="outline" className="dest-card__explore" onClick={open} onMouseEnter={() => onPreload?.(hotel)} onFocus={() => onPreload?.(hotel)}>
          <span>{hotel.id === "evara-exotica" ? "Coming soon" : "Explore hotel"}</span>
          <i aria-hidden><ArrowRight /></i>
        </Button>
      </div>
    </motion.article>
  );
}

export default function HotelShowcase({ onClickHotel, onPreload }: { onClickHotel: (hotel: Hotel) => void; onPreload?: (hotel: Hotel) => void }) {
  const content = useSiteContent();
  return (
    <section id="properties" className="hotel-editorial-section">
      <div className="hotel-editorial-intro">
        <span><i aria-hidden />{content("home.destinations.eyebrow", "Our destinations")}<i aria-hidden /></span>
        <h2>{content("home.destinations.title", "Three expressions of")} <em>{content("home.destinations.accent", "Evara")}</em></h2>
        <p>{content("home.destinations.description", "City refinement, restorative nature, and a new chapter of modern hospitality.")}</p>
      </div>
      <div className="dest-list">
        {hotels.map((hotel, index) => (
          <HotelEditorialRow key={hotel.id} hotel={hotel} index={index} onClickHotel={onClickHotel} onPreload={onPreload} />
        ))}
      </div>
      <div className="hotel-editorial-signature" aria-label="The Evara Group">
        <BrandLogo symbolOnly className="hotel-editorial-signature-logo" />
        <span><strong>The Evara Group</strong><small>Hotels · Resorts · Experiences</small></span>
        <i aria-hidden />
        <small>A brighter tomorrow</small>
      </div>
    </section>
  );
}