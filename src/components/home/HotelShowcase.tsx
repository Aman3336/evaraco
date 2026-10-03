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
}: {
  hotel: Hotel;
  index: number;
  onClickHotel: (hotel: Hotel) => void;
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
  const reverse = index % 2 === 1;

  return (
    <motion.article
      ref={rowRef}
      className={`hotel-editorial-row ${reverse ? "hotel-editorial-row--reverse" : ""}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 54 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="hotel-editorial-copy"
        initial={{ opacity: 0, x: reducedMotion ? 0 : reverse ? 26 : -26 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hotel-editorial-number">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <i aria-hidden />
        </div>
        <h3>{minimalTitle(name)}</h3>
        <p className="hotel-editorial-tagline">{tagline}</p>
        <p className="hotel-editorial-description">{description}</p>
        <div className="hotel-editorial-action">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hotel-editorial-arrow"
            onClick={() => onClickHotel(hotel)}
            aria-label={`Explore ${copy.name}`}
          >
            <ArrowRight aria-hidden />
          </Button>
          <Button className="hotel-editorial-link" type="button" variant="link" onClick={() => onClickHotel(hotel)}>
            {hotel.id === "evara-exotica" ? "Coming soon" : "Explore hotel"}
          </Button>
          <i aria-hidden />
        </div>
      </motion.div>

      <motion.div
        role="button"
        tabIndex={0}
        className="hotel-editorial-media"
        onClick={() => onClickHotel(hotel)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") onClickHotel(hotel);
        }}
        aria-label={`Open ${copy.name}`}
        initial={{ clipPath: reverse ? "polygon(0 0, 0 0, 0 100%, 0 100%)" : "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
        animate={inView ? {
          clipPath: reverse
            ? "polygon(0 0, 86% 0, 100% 100%, 0 100%)"
            : "polygon(14% 0, 100% 0, 100% 100%, 0 100%)",
        } : {}}
        transition={{ duration: 1.05, delay: 0.08 + index * 0.08, ease: [0.76, 0, 0.24, 1] }}
      >
        {!fallbackFailed ? (
          <motion.img
            src={imageSrc}
            alt={copy.name}
            onError={() => imageSrc === localFallback ? setFallbackFailed(true) : setImageFailed(true)}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes="(max-width: 700px) 56vw, (max-width: 1024px) 52vw, 60vw"
            style={{ y: imageY }}
          />
        ) : (
          <div className="hotel-editorial-placeholder" aria-label={`${copy.name} image unavailable`}>
            <span aria-hidden>E</span>
            <small>{copy.name}</small>
          </div>
        )}
        <span className="hotel-editorial-sheen" aria-hidden />
      </motion.div>
      <span className="hotel-editorial-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    </motion.article>
  );
}

export default function HotelShowcase({ onClickHotel }: { onClickHotel: (hotel: Hotel) => void }) {
  const content = useSiteContent();
  return (
    <section id="properties" className="hotel-editorial-section">
      <div className="hotel-editorial-intro">
        <span>{content("home.destinations.eyebrow", "Our destinations")}</span>
        <h2>{content("home.destinations.title", "Three expressions of")} <em>{content("home.destinations.accent", "Evara")}</em></h2>
        <p>{content("home.destinations.description", "City refinement, restorative nature, and a new chapter of modern hospitality.")}</p>
      </div>
      <div className="hotel-editorial-list">
        {hotels.map((hotel, index) => (
          <HotelEditorialRow key={hotel.id} hotel={hotel} index={index} onClickHotel={onClickHotel} />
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