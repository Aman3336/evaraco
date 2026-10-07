import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "@/lib/router-compat";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hotels } from "@/data/hotels";
import { ArrowLeft, Star, X, Waves, Sparkles, UtensilsCrossed, TreePalm, Dumbbell, Wine, Car, Phone, Wifi, ArrowRight, Mail, Instagram, Coffee, Gamepad2, ParkingCircle, Droplets, Scissors, Menu, ArrowUpRight, Clock, CheckCircle2, CalendarIcon, User, Send, BedDouble, Flower2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import constructionImg from "@/assets/construction-coming-soon.png";
import SectionHeader from "@/components/SectionHeader";
import BotanicalDivider from "@/components/BotanicalDivider";
import ReserveFlow from "@/components/ReserveFlow";
import MediaGallery from "@/components/MediaGallery";
import LoopVideo from "@/components/LoopVideo";
import RoomSection from "@/components/RoomSection";
import BrandLogo from "@/components/BrandLogo";
import HotelEvaraLogo from "@/components/HotelEvaraLogo";
import SiteHeader from "@/components/SiteHeader";
import CustomSections from "@/components/CustomSections";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useGallery, useMediaUrl } from "@/hooks/useHotelMedia";
import goldenHourHotel from "@/assets/hotel-evara-golden-hour.jpg";
import evaraVideoPoster from "@/assets/evara-video-poster.jpg.asset.json";
import evaraCompatibleVideo from "@/assets/evara-video.webm.asset.json";


gsap.registerPlugin(ScrollTrigger);

const amenityIcons: Record<string, React.ReactNode> = {
  "Infinity Pool": <Waves className="w-4 h-4" />,
  "Cliffside Pool": <Waves className="w-4 h-4" />,
  "Natural Pool": <Waves className="w-4 h-4" />,
  "Swimming Pool": <Waves className="w-4 h-4" />,
  "Spa & Wellness": <Sparkles className="w-4 h-4" />,
  "Mediterranean Spa": <Sparkles className="w-4 h-4" />,
  "Luxury Spa": <Sparkles className="w-4 h-4" />,
  "Jungle Spa": <Sparkles className="w-4 h-4" />,
  "Spa & Salon": <Scissors className="w-4 h-4" />,
  "Fine Dining": <UtensilsCrossed className="w-4 h-4" />,
  "Gourmet Restaurant": <UtensilsCrossed className="w-4 h-4" />,
  "Michelin Restaurant": <UtensilsCrossed className="w-4 h-4" />,
  "Farm-to-Table Restaurant": <UtensilsCrossed className="w-4 h-4" />,
  "CHAUKAA Restaurant": <UtensilsCrossed className="w-4 h-4" />,
  "Multi-Cuisine Restaurant": <UtensilsCrossed className="w-4 h-4" />,
  "Coffee Shop": <Coffee className="w-4 h-4" />,
  "Private Beach": <TreePalm className="w-4 h-4" />,
  "Fitness Center": <Dumbbell className="w-4 h-4" />,
  "Wine Cellar": <Wine className="w-4 h-4" />,
  "Valet Parking": <Car className="w-4 h-4" />,
  "Car Parking": <ParkingCircle className="w-4 h-4" />,
  "Concierge": <Phone className="w-4 h-4" />,
  "Rain Dance Area": <Droplets className="w-4 h-4" />,
  "Kids Zone": <Gamepad2 className="w-4 h-4" />,
};

const toSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");

// Fade-in section wrapper
const FadeSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
};

const ParallaxImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className || ""}`}>
      <motion.img src={src} alt={alt} className="w-full h-[115%] object-cover" style={{ y }} loading="lazy" />
    </div>
  );
};

// RoomSection now lives in src/components/RoomSection.tsx

// Per-highlight card on hotel page — uses admin override image when present.
const HighlightCard = ({
  hotelId,
  highlight,
  index,
  onNavigate,
}: {
  hotelId: string;
  highlight: any;
  index: number;
  onNavigate: () => void;
}) => {
  const mainImage = useMediaUrl(hotelId, `highlight-${highlight.key}-main`, highlight.image);
  return (
    <FadeSection delay={0.1}>
      <div className="section-padding">
        <div className={`max-w-6xl mx-auto flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-6 md:gap-14 items-center`}>
          <div className="flex-1 w-full relative group">
            <ParallaxImage src={mainImage} alt={highlight.title} className="rounded-xl md:rounded-2xl aspect-[4/3]" />
            <div className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center text-xs font-display" style={{ background: "hsl(var(--background) / 0.9)", border: "1px solid hsl(var(--gold) / 0.2)" }}>
              <span style={{ color: "hsl(var(--gold))" }}>0{index + 1}</span>
            </div>
          </div>
          <div className="flex-1">
            <span className="text-[9px] tracking-[0.3em] uppercase text-primary/70 font-body" style={{ fontWeight: 300 }}>Experience</span>
            <h3 className="text-lg sm:text-xl md:text-3xl font-display mt-1 text-foreground tracking-wide" style={{ fontWeight: 500 }}>{highlight.title}</h3>
            <div className="w-10 h-px mt-2 mb-3" style={{ background: "hsl(var(--gold) / 0.4)" }} />
            <p className="text-muted-foreground font-body leading-relaxed text-sm" style={{ fontWeight: 300 }}>{highlight.description}</p>
            <button
              onClick={onNavigate}
              className="mt-5 group inline-flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-primary font-body hover:gap-3 transition-all"
              style={{ fontWeight: 400 }}
            >
              Explore <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </FadeSection>
  );
};

// The Evara experience sequence follows the hotel's editorial feature layout.
const EvaraExperience = ({
  hotelId,
  highlight,
  index,
  premiumImage,
  onNavigate,
}: {
  hotelId: string;
  highlight: (typeof hotels)[number]["highlights"][number];
  index: number;
  premiumImage: string;
  onNavigate: () => void;
}) => {
  const content = useSiteContent();
  const image = useMediaUrl(hotelId, `highlight-${highlight.key}-main`, index === 2 ? premiumImage : highlight.image);
  const feature = [
    { label: "Experience", first: "CHAUKAA", second: "Restaurant", description: "A multi-cuisine restaurant with a warm ambience, perfect for family dining and celebrations.", action: "Explore" },
    { label: "Experience", first: "Mandap", second: "Banquet Hall", description: "An elegant space for weddings, engagements, birthday parties and corporate events.", action: "Explore" },
    { label: "Rooms & Suites", first: "Premium", second: "Room", description: "Spacious interiors, hand-finished textures and a serene retreat with city views.", action: "Explore room" },
  ][index];
  const field = (key: string, fallback: string) => content(`hotel.${hotelId}.experience.${index}.${key}`, fallback);

  return (
    <article
      className={`evara-experience ${index % 2 === 1 ? "evara-experience--reverse" : ""}`}
    >
      <div className="evara-experience__copy">
        <div className="evara-experience__line-art" aria-hidden="true">
          {index === 0 ? <UtensilsCrossed /> : index === 1 ? <Sparkles /> : <BedDouble />}
        </div>
        <div className="evara-experience__eyebrow">{field("label", feature.label)}<span aria-hidden="true" /></div>
        <h3 className="evara-experience__title">{field("first", feature.first)}<br /><em>{field("second", feature.second)}</em></h3>
        <span className="evara-experience__rule" aria-hidden="true" />
        <p className="evara-experience__description">{field("description", feature.description)}</p>
        <Button variant="ghost" onClick={onNavigate} className="evara-experience__action" aria-label={`${feature.action} ${highlight.title}`}>
          <span className="evara-experience__action-icon"><ArrowRight aria-hidden="true" /></span>
          <span className="evara-experience__action-label">{field("action", feature.action)}</span>
        </Button>
        <div className="evara-experience__index" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
      </div>
      <div className="evara-experience__visual">
        <div className="evara-experience__frame" aria-hidden="true" />
        <img src={image} alt={highlight.title} loading="lazy" />
      </div>
    </article>
  );
};








const HotelPage = () => {
  const { id } = useParams();
  const content = useSiteContent();
  const welcomeBackground = useMediaUrl(id || "", "welcome-background", "");
  const edit = (key: string, fallback: string) => content(`hotel.${id}.${key}`, fallback);
  const navigateTo = useNavigate();
  const navigateWithTransition = (path: string) => navigateTo(path);
  const hotel = hotels.find((h) => h.id === id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroAtTop, setHeroAtTop] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const heroRef = useRef(null);
  useEffect(() => {
    const update = () => setHeroAtTop(window.scrollY < 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Admin overrides for main page media (always called — safe defaults when hotel missing)
  const heroImageOverride = useMediaUrl(id || "", "hero", hotel?.id === "evara" ? goldenHourHotel : hotel?.heroImage || "");
  const journeyFirstImage = useMediaUrl(id || "", "journey-first", hotel?.gallery[1] || hotel?.heroImage || "");
  const journeySecondImage = useMediaUrl(id || "", "journey-second", hotel?.gallery[2] || hotel?.heroImage || "");
  const galleryItems = useGallery(id || "", "main-gallery", hotel?.gallery || []);
  const stepIntoVideoItems = useGallery(id || "", "evara-loop-video", [], evaraCompatibleVideo.url);
  const stepIntoVideoUrl = stepIntoVideoItems[0]?.url || evaraCompatibleVideo.url;

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-display text-foreground" style={{ fontWeight: 300 }}>Hotel not found</h1>
          <button onClick={() => navigateWithTransition("/")} className="mt-4 text-muted-foreground underline font-body">Return home</button>
        </div>
      </div>
    );
  }

  const isComingSoon = hotel.id === "evara-exotica" || hotel.id === "dallan-resort";

  if (isComingSoon) {
    return (
      <div className="min-h-screen bg-background text-foreground">
      <SiteHeader property links={[{ label: "Information", href: "#about" }]} />
      <div className="min-h-[90svh] flex flex-col items-center justify-center section-padding text-center overflow-hidden relative">
        {/* Subtle gold pattern backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30Z' fill='none' stroke='%23B8860B' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }} />

        <motion.img
          src={constructionImg}
          alt="Under Construction"
          className="w-56 md:w-80 mb-8 opacity-80 relative z-10"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.85, scale: 1, y: [0, -8, 0] }}
          transition={{ opacity: { duration: 0.8 }, scale: { duration: 0.8 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        />

        <div className="relative z-10 flex items-center gap-3 mb-4">
          <span className="h-px w-10" style={{ background: "hsl(var(--gold) / 0.6)" }} />
          <span className="text-[10px] tracking-[0.45em] uppercase font-body" style={{ color: "hsl(var(--gold))", fontWeight: 400 }}>Under Construction</span>
          <span className="h-px w-10" style={{ background: "hsl(var(--gold) / 0.6)" }} />
        </div>

        <h1 className="text-3xl md:text-5xl font-display text-foreground relative z-10" style={{ fontWeight: 300 }}>{edit("name", hotel.name)}</h1>

        {/* Animated shimmering Coming Soon */}
        <div className="relative z-10 mt-5 overflow-hidden">
          <motion.p
            className="text-base md:text-xl font-display tracking-[0.4em] uppercase"
            style={{
              backgroundImage: "linear-gradient(90deg, hsl(var(--gold) / 0.4) 0%, hsl(var(--gold)) 50%, hsl(var(--gold) / 0.4) 100%)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              fontWeight: 400,
            }}
            animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
           >
             {edit("status", "Coming Soon")}
          </motion.p>
        </div>

        <motion.div
          className="relative z-10 flex gap-1.5 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "hsl(var(--gold))" }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
            />
          ))}
        </motion.div>

        <button
          onClick={() => navigateWithTransition("/")}
          className="relative z-10 mt-10 group inline-flex items-center gap-2 border border-primary/30 text-primary px-7 py-2.5 text-[9px] tracking-[0.25em] uppercase font-body hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 rounded-full"
          style={{ fontWeight: 400 }}
        >
          Back to Home <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <section id="about" className="evara-welcome evara-welcome--upcoming" style={welcomeBackground ? { backgroundImage: `url(${welcomeBackground})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
        <div className="evara-welcome__content">
          <span className="evara-welcome__eyebrow">{edit("welcome.eyebrow", "Welcome to")}</span>
          <h2><span>{edit("name", hotel.name)}</span></h2>
          <p className="evara-welcome__motto">{edit("tagline", hotel.tagline)}</p>
          {edit("description", hotel.description) !== "Opening Soon" && <p className="evara-welcome__description">{edit("description", hotel.description)}</p>}
          <div className="evara-welcome__amenities">
            {edit("address", hotel.address) !== "Coming Soon" && edit("address", hotel.address) && <div><i><Car aria-hidden="true" strokeWidth={1.5} /></i><strong>Address</strong><small>{edit("address", hotel.address)}</small></div>}
            {edit("phone", "") && <div><i><Phone aria-hidden="true" strokeWidth={1.5} /></i><strong>Phone</strong><small><a href={`tel:${edit("phone", "").replace(/[^+\d]/g, "")}`}>{edit("phone", "")}</a></small></div>}
            {edit("hours", "") && <div><i><Clock aria-hidden="true" strokeWidth={1.5} /></i><strong>Opening hours</strong><small>{edit("hours", "")}</small></div>}
          </div>
        </div>
      </section>
      <section className="section-padding text-center bg-background">
        <div className="max-w-xl mx-auto">
          <span className="evara-welcome__eyebrow">Information</span>
          <h2>{edit("info.title", "Plan your visit")}</h2>
          <p className="mt-4 text-muted-foreground">{edit("info.description", "Details for your visit will be shared as the property prepares to open.")}</p>
        </div>
      </section>
      <CustomSections scope={`hotel.${hotel.id}`} />
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-background text-foreground font-body relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
    >
      {/* Navigation */}
      <SiteHeader property links={[{ label: "About", href: "#about" }, { label: "Experience", href: "#experience" }, { label: "Rooms", href: "#rooms" }, { label: "Gallery", href: "#gallery" }, { label: "Reserve", href: "#booking" }]} />

      {/* Hotel Evara editorial hero */}
      <section ref={heroRef} className="evara-hero" aria-label={`${hotel.name} introduction`}>
        <div className="evara-hero__visual">
          <img className="evara-hero__image" src={heroImageOverride || goldenHourHotel} alt={`${hotel.name} exterior at golden hour`} loading="eager" decoding="async" />

          <motion.div className="evara-hero__copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <span className="evara-hero__top-line" aria-hidden="true" />
            <h1>{edit("name", hotel.name) === "Hotel Evara" ? <><span>Hotel</span> <em>Evara</em></> : edit("name", hotel.name)}</h1>
            <p>{edit("tagline", "WHERE COMFORT MEETS ELEGANCE")}</p>
            <p className="evara-hero__description">{edit("hero.description", "Thoughtfully designed rooms, inviting dining and warm hospitality for a memorable stay in Darbhanga.")}</p>
            <div className="evara-hero__ornament" aria-hidden="true"><span /><span>✦</span><span /></div>
            <Button asChild variant="outline" className="evara-hero__reserve"><a href="#booking">Reserve <ArrowRight aria-hidden="true" /></a></Button>
          </motion.div>
        </div>
        <div className="evara-hero__details">
          <div className="evara-hero__features">
            {[
              { icon: Star, label: edit("hero.feature.0", "Luxury Hotel") },
              { icon: BedDouble, label: edit("hero.feature.1", "Premium Rooms") },
              { icon: UtensilsCrossed, label: edit("hero.feature.2", "Fine Dining") },
              { icon: Flower2, label: edit("hero.feature.3", "Modern Amenities") },
            ].map(({ icon: Icon, label }) => (
              <div className="evara-hero__feature" key={label}><Icon aria-hidden="true" strokeWidth={1.3} /><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome */}
      <FadeSection>
        <section id="about" className="evara-welcome" style={welcomeBackground ? { backgroundImage: `url(${welcomeBackground})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
          <div className="evara-welcome__content">
            <span className="evara-welcome__eyebrow">{edit("welcome.eyebrow", "Welcome to")}</span>
            <h2>{edit("name", hotel.name) === "Hotel Evara" ? <><span>Hotel</span><em>Evara</em></> : <span>{edit("name", hotel.name)}</span>}</h2>
            <p className="evara-welcome__motto">{edit("welcome.motto", "Stay · Dine · Celebrate")}</p>
            <p className="evara-welcome__description">{edit("description", hotel.description)}</p>
            <div className="evara-welcome__amenities">
              {[{ icon: Wifi, label: "High-Speed WiFi", value: "Complimentary" }, { icon: Car, label: "Valet Parking", value: "Available" }, { icon: Phone, label: "Concierge", value: "24/7" }].map(({ icon: Icon, label, value }, index) => <div key={index}><i><Icon aria-hidden="true" strokeWidth={1.5} /></i><strong>{edit(`welcome.amenity.${index}.label`, label)}</strong><small>{edit(`welcome.amenity.${index}.value`, value)}</small></div>)}
            </div>
            <div className="evara-welcome__actions">
              <Button asChild><a href="#booking">{edit("welcome.reserve", "Reserve a stay")} <ArrowRight aria-hidden="true" /></a></Button>
              <Button asChild variant="outline"><a href="#experience">{edit("welcome.explore", "Explore experiences")} <ArrowUpRight aria-hidden="true" /></a></Button>
            </div>
          </div>
        </section>
      </FadeSection>


      {/* ===== Looping Cinematic Video (replaces old static picture after Explore Experiences) ===== */}
      {hotel.id === "evara" && (
        <FadeSection>
          <section className="section-padding relative overflow-hidden evara-step">
            <div className="evara-step__grid">
              <div className="evara-step__copy">
                <span className="evara-step__kicker">A glimpse inside</span>
                {(() => { const t = edit("video.title", "Step Into Evara").trim(); const i = t.lastIndexOf(" "); return <h2>{i > 0 ? <>{t.slice(0, i)} <em>{t.slice(i + 1)}</em></> : t}</h2>; })()}
              </div>
              <div className="relative evara-step__media">
                <span className="evara-step__corner evara-step__corner--tl" aria-hidden="true" />
                <span className="evara-step__corner evara-step__corner--br" aria-hidden="true" />
                <LoopVideo src={stepIntoVideoUrl} poster={evaraVideoPoster.url} className="evara-step__video" aspectRatio="4 / 5" />
              </div>
            </div>
          </section>
        </FadeSection>
      )}




      {/* Highlights */}
      <section id="experience" className={hotel.id === "evara" ? "evara-experiences" : "bg-secondary"}>
        {hotel.highlights.map((highlight, i) => (
          hotel.id === "evara" ? (
            <EvaraExperience
              key={highlight.key || i}
              hotelId={hotel.id}
              highlight={{...highlight, title: edit(`highlight.${highlight.key}.title`, highlight.title), description: edit(`highlight.${highlight.key}.description`, highlight.description)}}
              index={i}
              premiumImage={hotel.rooms[0]?.image || highlight.image}
              onNavigate={() => navigateTo(`/hotel/${id}/${toSlug(highlight.title)}`)}
            />
          ) : (
            <HighlightCard
              key={highlight.key || i}
              hotelId={hotel.id}
              highlight={{...highlight, title: edit(`highlight.${highlight.key}.title`, highlight.title), description: edit(`highlight.${highlight.key}.description`, highlight.description)}}
              index={i}
              onNavigate={() => navigateTo(`/hotel/${id}/${toSlug(highlight.title)}`)}
            />
          )
        ))}
      </section>

      {/* Plan Your Stay Section — inspired by reference pic 4 */}
      <FadeSection>
         <section className="section-padding relative overflow-hidden" style={{ background: "hsl(var(--background))" }}>
           <div aria-hidden className="absolute inset-0 pointer-events-none">
             <div className="absolute -top-40 -left-52 w-[42rem] h-[42rem] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold) / 0.15) 0%, transparent 65%)" }} />
             <div className="absolute bottom-12 -left-20 w-52 h-52 rotate-45 border" style={{ borderColor: "hsl(var(--gold) / 0.14)" }} />
           </div>
           <div className="relative max-w-6xl mx-auto">
            <SectionHeader eyebrow={edit("journey.eyebrow", "The Journey")} title={edit("journey.title", "Plan Your")} accent={edit("journey.accent", "Stay")} className="mb-10" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Images stack */}
              <div className="relative h-[300px] sm:h-[380px] md:h-[420px]">
                <motion.div
                  className="absolute top-0 left-0 w-[65%] h-[85%] rounded-2xl overflow-hidden shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img src={journeyFirstImage} alt="Hotel interior" className="w-full h-full object-cover" loading="lazy" />
                </motion.div>
                <motion.div
                  className="absolute bottom-0 right-0 w-[55%] h-[65%] rounded-2xl overflow-hidden shadow-2xl"
                  style={{ border: "4px solid hsl(var(--background))" }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img src={journeySecondImage} alt="Hotel room" className="w-full h-full object-cover" loading="lazy" />
                </motion.div>
                {/* Arrow accent */}
                <div className="absolute top-[10%] right-[38%] w-10 h-10 rounded-full bg-background shadow-lg flex items-center justify-center z-10">
                  <ArrowUpRight className="w-4 h-4" style={{ color: "hsl(var(--gold))" }} />
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {[
                  { title: edit("journey.step.0.title", "Explore Our Spaces"), desc: edit("journey.step.0.description", "Discover our restaurants, banquet halls, and luxury rooms.") },
                  { title: edit("journey.step.1.title", "Choose Your Room"), desc: edit("journey.step.1.description", "Select from Twin Deluxe, Deluxe, or Suite rooms for the perfect stay.") },
                  { title: edit("journey.step.2.title", "Book Securely"), desc: edit("journey.step.2.description", "Reserve instantly via phone or in-person. Best rates guaranteed.") },
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-4 items-start"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                  >
                    <div className="w-px h-full min-h-[60px] relative">
                      <div className="w-px h-full" style={{ background: "hsl(var(--gold) / 0.3)" }} />
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-display text-foreground tracking-wide" style={{ fontWeight: 400 }}>{step.title}</h4>
                      <p className="text-xs text-muted-foreground font-body mt-1 leading-relaxed" style={{ fontWeight: 300 }}>{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* Mosaic Gallery — inspired by Atlantis Royal reference pic 5 */}
      <FadeSection>
        <section id="gallery" className="section-padding bg-secondary">
          <SectionHeader eyebrow={edit("gallery.eyebrow", "Gallery")} title={edit("gallery.title", "Moments &")} accent={edit("gallery.accent", "Spaces")} className="mb-10" />

          <div className="max-w-6xl mx-auto">
            {/* Atlantis-style scattered mosaic gallery */}
            <div className="relative w-full" style={{ minHeight: "clamp(400px, 60vw, 700px)" }}>
              {galleryItems.filter(item => item.type === "image").map(({ url: img }, i) => {
                // Atlantis-style scattered layout positions
                const positions = [
                  { top: "0%", left: "5%", width: "28%", height: "45%", rotate: -2 },
                  { top: "0%", left: "36%", width: "22%", height: "35%", rotate: 1 },
                  { top: "0%", right: "5%", width: "32%", height: "55%", rotate: 2 },
                  { top: "50%", left: "0%", width: "30%", height: "48%", rotate: 1 },
                  { top: "40%", left: "33%", width: "26%", height: "38%", rotate: -1 },
                  { top: "58%", right: "8%", width: "24%", height: "40%", rotate: -2 },
                ];
                const pos = positions[i % positions.length];
                return (
                  <motion.div
                    key={i}
                    className="absolute overflow-hidden rounded-xl md:rounded-2xl group cursor-pointer shadow-lg"
                    style={{
                      top: pos.top,
                      left: (pos as any).left,
                      right: (pos as any).right,
                      width: pos.width,
                      height: pos.height,
                    }}
                    initial={{ opacity: 0, scale: 0.85, rotate: pos.rotate }}
                    whileInView={{ opacity: 1, scale: 1, rotate: pos.rotate }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
                    whileHover={{ scale: 1.05, rotate: 0, zIndex: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
                    onClick={() => setLightboxImage(img)}
                  >
                    <img
                      src={img}
                      alt={`${hotel.name} gallery ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-background text-[9px] tracking-[0.2em] uppercase font-body bg-foreground/50 backdrop-blur-sm px-4 py-2 rounded-full">View</span>
                    </div>
                  </motion.div>
                );
              })}
              {/* Brand card in center */}
              <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 bg-background rounded-xl px-6 py-5 flex flex-col items-center justify-center shadow-lg z-10" style={{ border: "1px solid hsl(var(--border) / 0.3)" }}>
                <span className="text-sm sm:text-base md:text-xl tracking-[0.15em] uppercase font-display text-foreground" style={{ fontWeight: 400 }}>{hotel.name}</span>
                <span className="text-[8px] tracking-[0.3em] uppercase mt-1" style={{ color: "hsl(var(--gold) / 0.6)" }}>{hotel.city}</span>
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      <BotanicalDivider spacing="md" width={200} label="Suites & Sanctuary" />

      {/* Rooms & Suites — full per-room editorial sections */}
      {hotel.rooms.length > 0 && (
        <FadeSection>
           <section id="rooms" className="section-padding relative overflow-hidden">
             <div aria-hidden className="absolute inset-0 pointer-events-none">
               <div className="absolute top-16 -right-48 w-[40rem] h-[40rem] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold) / 0.12) 0%, transparent 65%)" }} />
               <div className="absolute top-24 -right-16 w-64 h-64 rounded-full border" style={{ borderColor: "hsl(var(--gold) / 0.14)" }} />
             </div>
             <div className="relative">
            <SectionHeader
              eyebrow={edit("rooms.eyebrow", "Accommodations")}
              title={edit("rooms.title", "Rooms &")}
              accent={edit("rooms.accent", "Suites")}
              subtitle={edit("rooms.subtitle", "Premium, Deluxe, Executive, Twin Deluxe and Suite residences — each thoughtfully composed.")}
              className="mb-12"
            />
            <div className="max-w-6xl mx-auto space-y-20">
              {hotel.rooms.map((room, i) => (
                <RoomSection key={room.key} hotelId={hotel.id} room={{...room, name: edit(`room.${room.key}.name`, room.name), description: edit(`room.${room.key}.description`, room.description), amenities: edit(`room.${room.key}.amenities`, (room.amenities || []).join("\n")).split("\n").map(item => item.trim()).filter(Boolean)}} index={i} />
              ))}
            </div>
            <div className="text-center mt-14">
              <button
                onClick={() => navigateTo(`/hotel/${id}/comfortable-rooms-suites`)}
                className="btn-lux-forest"
              >
                Explore All Rooms <ArrowRight className="w-3 h-3" />
              </button>
            </div>
             </div>
          </section>
        </FadeSection>
      )}


      <BotanicalDivider spacing="sm" width={180} />

      {/* Amenities */}
      <FadeSection>
        <section id="amenities" className="section-padding bg-secondary relative overflow-hidden">
          {/* Faint ornaments behind the amenity grid */}
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 right-[10%] w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold) / 0.15) 0%, transparent 65%)" }} />
            <div className="absolute -bottom-28 left-[6%] w-80 h-80 rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold) / 0.12) 0%, transparent 65%)" }} />
            <div className="absolute top-10 left-[4%] w-32 h-32 rounded-full border" style={{ borderColor: "hsl(var(--gold) / 0.16)" }} />
            <div className="absolute bottom-12 right-[5%] w-24 h-24 rotate-45 border" style={{ borderColor: "hsl(var(--gold) / 0.14)" }} />
          </div>
          <div className="relative">
          <SectionHeader eyebrow={edit("amenities.eyebrow", "Curated Experience")} title={edit("amenities.title", "Hotel")} accent={edit("amenities.accent", "Amenities")} className="mb-10" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 md:gap-3 max-w-4xl mx-auto">
            {edit("amenities.items", hotel.amenities.join("\n")).split("\n").map(item => item.trim()).filter(Boolean).map((amenity, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-1.5 p-3 md:p-4 glass-card rounded-lg hover-gold-border luxe-fog text-center transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                whileHover={{ y: -3 }}
              >
                <div className="text-primary/75 transition-transform duration-300 group-hover:scale-110">
                  {amenityIcons[amenity] || <Wifi className="w-4 h-4" />}
                </div>
                <span className="text-[9px] sm:text-[10px] text-muted-foreground font-body" style={{ fontWeight: 300 }}>{amenity}</span>
              </motion.div>

            ))}
          </div>
          </div>
        </section>
      </FadeSection>

      {/* Stats Section */}
      <FadeSection>
        <section className="section-padding">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { value: hotel.rooms.length + "+", label: "Room Types" },
              { value: edit("amenities.items", hotel.amenities.join("\n")).split("\n").filter(Boolean).length + "+", label: "Amenities" },
              { value: hotel.highlights.length, label: "Experiences" },
              { value: "5.0", label: "Rating" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <span className="text-3xl md:text-4xl font-display text-foreground" style={{ fontWeight: 300 }}>{stat.value}</span>
                <span className="block text-[9px] tracking-[0.2em] uppercase text-muted-foreground/75 mt-1 font-body">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </section>
      </FadeSection>

      {/* Reserve Flow */}
      <FadeSection>
        <section id="booking" className="section-padding scroll-mt-16">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              eyebrow={edit("booking.eyebrow", "Reservations")}
              title={edit("booking.title", "Reserve Your")}
              accent={edit("booking.accent", "Stay")}
              subtitle={edit("booking.subtitle", "Three quiet steps. Our team will contact you to confirm availability.")}
              className="mb-10"
            />
            <ReserveFlow hotelId={hotel.id} hotelName={hotel.name} rooms={hotel.rooms} />
          </div>
        </section>
      </FadeSection>

      <section className="section-padding text-center" style={{ background: "hsl(var(--foreground))" }}>
        <FadeSection>
          <SectionHeader
            eyebrow={edit("closing.eyebrow", "Ready to Experience")}
            title={edit("name", hotel.name)}
            tone="light"
            className="mb-2"
          />
          <p className="text-background/55 font-body max-w-sm mx-auto text-sm mt-3" style={{ fontWeight: 300 }}>
            {edit("closing.description", "Reserve your stay and discover unparalleled luxury.")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-7">
            <a
              href="#booking"
              className="luxe-shimmer px-8 py-3 text-[10px] tracking-[0.28em] uppercase font-body inline-flex items-center gap-2 transition-all duration-300"
              style={{ background: "hsl(var(--gold))", color: "hsl(var(--foreground))", fontWeight: 500 }}
            >
              {edit("closing.action", "Reserve Now")} <ArrowRight className="w-3 h-3" />
            </a>
            <a href={`tel:${content("site.contact.phone", "+91 9031027961").replace(/\s/g, "")}`} className="px-7 py-3 text-[10px] tracking-[0.28em] uppercase font-body inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors" style={{ border: "1px solid hsl(var(--background) / 0.25)", fontWeight: 400 }}>
              <Phone className="w-3 h-3" /> {content("site.contact.phone", "+91 9031027961")}
            </a>
          </div>
        </FadeSection>

      </section>

      <CustomSections scope={`hotel.${hotel.id}`} />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground/90 backdrop-blur-md cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.img
              src={lightboxImage}
              alt="Gallery fullscreen"
              className="max-w-[92vw] max-h-[88vh] object-contain rounded-lg shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Footer */}
      <footer className="relative overflow-hidden" style={{ background: "hsl(var(--foreground))" }}>
        <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)" }} />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-12 pb-8 md:pt-16 md:pb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <HotelEvaraLogo light className="hotel-evara-logo--footer" />
            <div className="flex gap-3">
              {[
                { href: "https://instagram.com", icon: Instagram },
                { href: `mailto:${content("site.contact.email", "info@hotelevara.in")}`, icon: Mail },
                { href: `tel:${content("site.contact.phone", "+91 9031027961").replace(/\s/g, "")}`, icon: Phone },
              ].map((link, i) => (
                <a key={i} href={link.href} className="w-9 h-9 rounded-full flex items-center justify-center text-background/50 hover:text-background/70 transition-all duration-300" style={{ border: "1px solid hsl(var(--gold) / 0.15)" }}>
                  <link.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-5 text-center" style={{ borderTop: "1px solid hsl(var(--gold) / 0.08)" }}>
            <p className="text-[9px] text-background/40 font-body" style={{ fontWeight: 300 }}>© 2025 EVARA Co. All rights reserved.</p>
          </div>
        </div>
        <div className="absolute top-6 left-6 w-10 h-10 border-l border-t opacity-[0.14]" style={{ borderColor: "hsl(var(--gold))" }} />
        <div className="absolute top-6 right-6 w-10 h-10 border-r border-t opacity-[0.14]" style={{ borderColor: "hsl(var(--gold))" }} />
      </footer>
    </motion.div>
  );
};

import RoyalHotelPage from "./royal/RoyalHotelPage";
import { useTheme as useTheme_ } from "@/hooks/useTheme";

const HotelPageWithTheme = () => {
  const [theme] = useTheme_();
  return theme === "royal" ? <RoyalHotelPage /> : <HotelPage />;
};

export default HotelPageWithTheme;
