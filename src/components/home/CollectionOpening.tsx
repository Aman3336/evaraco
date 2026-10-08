import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, BedDouble, Sparkles, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { useSiteContent } from "@/hooks/useSiteContent";
import exterior from "@/assets/hotel-evara-golden-hour.jpg";

export default function CollectionOpening({ ready }: { ready: boolean }) {
  const content = useSiteContent();
  const image = useMediaUrl("__site__", "home-hero", exterior);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section className="evara-arrival" aria-label="The Evara collection">
      <motion.img
        className="evara-arrival__image"
        src={failedImage === image ? exterior : image}
        onError={() => setFailedImage(image)}
        alt="The Hotel Evara exterior in warm evening light"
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
        <span className="evara-arrival__eyebrow">Hotels · Resorts · Experiences</span>
        <h1>{content("site.brand", "Evara")}<span className="evara-arrival__full-stop">.</span></h1>
        <p className="evara-arrival__headline">{content("home.hero.title", "Experience the")} <em>{content("home.hero.accent", "Luxury")}</em></p>
      </motion.div>
      <motion.div
        className="evara-arrival__invitation"
        initial={{ opacity: 0, y: reduced ? 0 : 12 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: .8, delay: .4 }}
      >
        <p>{content("home.hero.description", "Three extraordinary stays, one refined experience.")}</p>
        <Button asChild variant="outline" className="evara-arrival__explore">
          <a href="#properties">{content("home.hero.action", "Explore the collection")}<ArrowUpRight aria-hidden="true" /></a>
        </Button>
      </motion.div>
      <div className="evara-arrival__foot">
        <div className="evara-arrival__highlights" aria-label="Collection highlights">
          {[
            { Icon: BedDouble, fallback: "Refined stays" },
            { Icon: UtensilsCrossed, fallback: "Fine dining" },
            { Icon: Sparkles, fallback: "Curated experiences" },
          ].map(({ Icon, fallback }, index) => (
            <span key={fallback}><Icon aria-hidden="true" /><b>{content(`home.hero.amenity.${index}`, fallback)}</b></span>
          ))}
        </div>
        <Button asChild variant="ghost" size="icon" className="evara-arrival__scroll">
          <a href="#properties" aria-label="Discover Evara destinations"><ArrowDown aria-hidden="true" /></a>
        </Button>
      </div>
    </section>
  );
}