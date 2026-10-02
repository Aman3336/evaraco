import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hotels } from "@/data/hotels";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { Button } from "@/components/ui/button";
import evaraFallback from "@/assets/hotel-evara.jpg";

type Hotel = (typeof hotels)[number];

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
  const reverse = index % 2 === 1;

  return (
    <motion.article
      ref={rowRef}
      className={`hotel-editorial-row ${reverse ? "hotel-editorial-row--reverse" : ""}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 34 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="hotel-editorial-copy"
        initial={{ opacity: 0, x: reducedMotion ? 0 : reverse ? 18 : -18 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hotel-editorial-number">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <i aria-hidden />
        </div>
        <span className="hotel-editorial-overline">Evara destination / {String(index + 1).padStart(2, "0")}</span>
        <h3>{copy.name}</h3>
        <p className="hotel-editorial-tagline">{copy.tagline}</p>
        <p className="hotel-editorial-description">{hotel.id === "evara" ? "An address for exceptional stays, memorable gatherings and the pleasure of feeling at home." : hotel.id === "dallan-resort" ? "A considered retreat where open landscapes and thoughtful hospitality come together." : "A new expression of the Evara experience is on its way."}</p>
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
        initial={{ opacity: 0, clipPath: reducedMotion ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
        animate={inView ? { opacity: 1, clipPath: "inset(0 0 0 0)" } : {}}
        transition={{ duration: 0.95, delay: 0.08 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
    </motion.article>
  );
}

export default function HotelShowcase({ onClickHotel }: { onClickHotel: (hotel: Hotel) => void }) {
  return (
    <section id="properties" className="hotel-editorial-section">
      <div className="hotel-editorial-intro">
        <span>Our destinations</span>
        <h2>Three expressions of <em>Evara</em></h2>
        <p>City refinement, restorative nature, and a new chapter of modern hospitality.</p>
      </div>
      <div className="hotel-editorial-list">
        {hotels.map((hotel, index) => (
          <HotelEditorialRow key={hotel.id} hotel={hotel} index={index} onClickHotel={onClickHotel} />
        ))}
      </div>
      <div className="hotel-editorial-signature" aria-label="The Evara Group">
        <span className="hotel-editorial-monogram" aria-hidden>Є</span>
        <span><strong>The Evara Group</strong><small>Hotels · Resorts · Experiences</small></span>
        <i aria-hidden />
        <small>A brighter tomorrow</small>
      </div>
    </section>
  );
}