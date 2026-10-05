import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useNavigate } from "@/lib/router-compat";
import { hotels } from "@/data/hotels";
import { Phone, Mail, Instagram, Menu, X, ArrowRight, BedDouble, UtensilsCrossed, Sparkles } from "lucide-react";
import LuxuryOrnament from "@/components/LuxuryOrnament";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import HotelShowcase from "@/components/home/HotelShowcase";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import heroArch from "@/assets/evara-hero-arch.png.asset.json";
import BrandLogo from "@/components/BrandLogo";
import SiteHeader from "@/components/SiteHeader";
import CustomSections from "@/components/CustomSections";

// Staggered card component with scroll-triggered animation
const HotelCard = ({ hotel, index, onClickHotel }: { hotel: typeof hotels[0]; index: number; onClickHotel: (hotel: typeof hotels[0]) => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const cardImage = useMediaUrl(hotel.id, "homepage-card", hotel.cardImage);
  const [imgFailed, setImgFailed] = useState(false);
  const displayImage = imgFailed ? hotel.cardImage : cardImage;

  return (
    <motion.div
      ref={ref}
      className="cursor-pointer group"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={() => onClickHotel(hotel)}
    >
      {/* Image shown directly on background — no box/shadow/border */}
      <div className="relative mb-5 md:mb-6">
        <motion.img
          src={displayImage}
          alt={hotel.name}
          className="w-full object-contain"
          loading="lazy"
          onError={() => setImgFailed(true)}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>

      {/* Name + Reserve button — clean layout like reference */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-display tracking-wide text-foreground uppercase" style={{ fontWeight: 600, letterSpacing: "0.08em" }}>
            {hotel.name}
          </h3>
          {hotel.id !== "evara-exotica" && (
            <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground/75 font-body mt-0.5 block" style={{ fontWeight: 300 }}>
              {hotel.city}
            </span>
          )}
        </div>

        <motion.button
          className="px-5 py-2 border border-foreground/20 rounded-full text-[9px] tracking-[0.2em] uppercase font-body text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          style={{ fontWeight: 400 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {hotel.id === "evara-exotica" ? "Coming Soon" : "Explore"}
        </motion.button>
      </div>
    </motion.div>
  );
};

const Index = () => {
  const navigate = useNavigate();
  const content = useSiteContent();
  const homeImage = useMediaUrl("__site__", "home-hero", heroArch.url);
  const [menuOpen, setMenuOpen] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [introPhase, setIntroPhase] = useState(0);
  const [scrolled, setScrolled] = useState(false);



  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intro sequence
  // Only show intro on direct homepage visit, not when navigating back
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("evara-intro-seen");
    if (hasSeenIntro) {
      setIntroPhase(4);
      setIntroComplete(true);
      return;
    }
    const timers = [
      setTimeout(() => setIntroPhase(1), 200),
      setTimeout(() => setIntroPhase(2), 600),
      setTimeout(() => setIntroPhase(3), 1200),
      setTimeout(() => setIntroPhase(4), 2000),
      setTimeout(() => {
        setIntroComplete(true);
        sessionStorage.setItem("evara-intro-seen", "true");
      }, 2800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleClickHotel = useCallback((hotel: typeof hotels[0]) => {
    navigate(`/hotel/${hotel.id}`);
    window.scrollTo(0, 0);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      {/* ===== INTRO LOADER ===== */}
      <AnimatePresence mode="wait">
        {!introComplete && (
          <motion.div
            className="fixed inset-0 z-[9998] flex items-center justify-center"
            style={{ background: "hsl(var(--foreground))" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 2 + i * 0.5,
                  height: 2 + i * 0.5,
                  background: `hsl(var(--gold) / ${0.15 + i * 0.05})`,
                  left: `${20 + i * 12}%`,
                  top: `${30 + (i % 3) * 15}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  opacity: [0, 0.6, 0],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: 3 + i * 0.4,
                  delay: i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            <div className="flex flex-col items-center gap-6 z-10">
              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={introPhase >= 1 ? { opacity: 1, scaleX: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="w-8 h-px" style={{ background: "hsl(var(--gold) / 0.3)" }} />
                <motion.div
                  className="w-1.5 h-1.5 rotate-45"
                  style={{ border: "1px solid hsl(var(--gold) / 0.4)" }}
                  animate={{ rotate: [45, 225, 405] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <div className="w-8 h-px" style={{ background: "hsl(var(--gold) / 0.3)" }} />
              </motion.div>

              <div className="flex items-center gap-[0.15em]">
                {"EVARA".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.8rem, 10vw, 5rem)",
                      fontWeight: 300,
                      letterSpacing: "0.35em",
                      color: "hsl(var(--gold-light))",
                    }}
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={introPhase >= 2 ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.08,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              <motion.div
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={introPhase >= 3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "10px",
                    letterSpacing: "0.6em",
                    color: "hsl(var(--gold) / 0.5)",
                    fontWeight: 400,
                    textTransform: "uppercase",
                  }}
                >
                  Luxury Hospitality
                </span>
                <motion.div
                  className="h-px"
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.5), transparent)" }}
                  initial={{ width: 0 }}
                  animate={introPhase >= 3 ? { width: 80 } : {}}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                />
              </motion.div>

              <motion.div
                className="relative overflow-hidden rounded-full mt-4"
                style={{ width: 120, height: 2, background: "hsl(var(--gold) / 0.1)" }}
                initial={{ opacity: 0 }}
                animate={introPhase >= 3 ? { opacity: 1 } : {}}
              >
                <motion.div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{ background: "hsl(var(--gold) / 0.6)" }}
                  initial={{ width: "0%" }}
                  animate={introPhase >= 3 ? { width: "100%" } : {}}
                  transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== NAVIGATION — White theme, matching reference ===== */}
      <SiteHeader links={[{ label: "Destinations", href: "#properties" }]} />

      {/* ===== COLLECTION HERO ===== */}
      <motion.section
        className="collection-hero"
        initial={{ opacity: 0 }}
        animate={introComplete ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img className="collection-hero__image" src={homeImage} alt="Hotel Evara beyond a gilded arch" width={940} height={1672} fetchPriority="high" />
        <div className="collection-hero__pattern" aria-hidden="true"><span /><span /><span /></div>
        <div className="collection-hero__content">
          <motion.div
            className="collection-hero__copy"
            initial={{ opacity: 0, y: 30 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          >
            <h1 className="collection-hero__title">
              <span>{content("home.hero.title", "Experience the")}</span>
              <em>{content("home.hero.accent", "Luxury")}</em>
            </h1>
            <p className="collection-hero__description">
              {content("home.hero.description", "Three extraordinary stays, one refined experience.")}
            </p>
            <div className="collection-hero__amenities" aria-label="Collection highlights">
              <span><i><BedDouble aria-hidden="true" /></i><b>{content("home.hero.amenity.0", "Refined stays")}</b></span>
              <span><i><UtensilsCrossed aria-hidden="true" /></i><b>{content("home.hero.amenity.1", "Fine dining")}</b></span>
              <span><i><Sparkles aria-hidden="true" /></i><b>{content("home.hero.amenity.2", "Curated experiences")}</b></span>
            </div>
            <Button asChild variant="outline" className="collection-hero__cta">
              <a href="#properties">{content("home.hero.action", "Explore the collection")} <ArrowRight aria-hidden="true" /></a>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* ===== PROPERTIES SECTION — futuristic luxury showcase ===== */}
      <main>
        <HotelShowcase onClickHotel={handleClickHotel} />
        <CustomSections scope="home" />
      </main>

      {/* ===== LUXURY FOOTER ===== */}
      <footer className="relative overflow-hidden" style={{ background: "hsl(var(--foreground))" }}>
        {/* Decorative top border */}
        <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)" }} />
        
        <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-14 pb-8 md:pt-20 md:pb-10">
          {/* Logo section */}
          <div className="text-center mb-12">
            <BrandLogo light className="brand-logo--footer mx-auto mb-2" />
            <span className="text-[8px] tracking-[0.5em] uppercase font-body" style={{ fontWeight: 300, color: "hsl(var(--gold) / 0.5)" }}>{content("site.footer.tagline", "Luxury Hospitality")}</span>
            <LuxuryOrnament width={160} className="mx-auto mt-4" tone="light" />
          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Properties */}
            <div className="text-center md:text-left">
              <span className="text-[8px] tracking-[0.4em] uppercase text-background/50 font-body block mb-4" style={{ fontWeight: 500 }}>Our Properties</span>
              {hotels.map((h) => (
                <a key={h.id} onClick={() => navigate(`/hotel/${h.id}`)} className="block text-[11px] text-background/55 hover:text-background/70 transition-colors font-body mb-2 cursor-pointer" style={{ fontWeight: 300, letterSpacing: "0.05em" }}>
                  {h.name}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="text-center">
              <span className="text-[8px] tracking-[0.4em] uppercase text-background/50 font-body block mb-4" style={{ fontWeight: 500 }}>Get in Touch</span>
              <a href={`tel:${content("site.contact.phone", "+91 9031027961").replace(/\s/g, "")}`} className="block text-[11px] text-background/55 hover:text-background/70 transition-colors font-body mb-2" style={{ fontWeight: 300 }}>{content("site.contact.phone", "+91 9031027961")}</a>
              <a href={`mailto:${content("site.contact.email", "info@hotelevara.in")}`} className="block text-[11px] text-background/55 hover:text-background/70 transition-colors font-body mb-2" style={{ fontWeight: 300 }}>{content("site.contact.email", "info@hotelevara.in")}</a>
              <p className="text-[10px] text-background/45 font-body mt-3 max-w-xs mx-auto leading-relaxed" style={{ fontWeight: 300 }}>{content("site.footer.location", "Darbhanga, Bihar, India")}</p>
            </div>

            {/* Social */}
            <div className="text-center md:text-right">
              <span className="text-[8px] tracking-[0.4em] uppercase text-background/50 font-body block mb-4" style={{ fontWeight: 500 }}>Follow Us</span>
              <div className="flex gap-3 justify-center md:justify-end">
                {[
                  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
                  { href: "mailto:info@hotelevara.in", icon: Mail, label: "Email" },
                  { href: "tel:+919031027961", icon: Phone, label: "Phone" },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    {...(link.label === "Instagram" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-background/50 hover:text-background/70 transition-all duration-300"
                    style={{ border: "1px solid hsl(var(--gold) / 0.15)" }}
                  >
                    <link.icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderTop: "1px solid hsl(var(--gold) / 0.08)" }}>
            <p className="text-[9px] text-background/40 font-body" style={{ fontWeight: 300 }}>© 2025 EVARA Co. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="text-[9px] text-background/40 hover:text-background/55 transition-colors cursor-pointer font-body" style={{ fontWeight: 300 }}>Privacy Policy</span>
              <span className="text-[9px] text-background/40 hover:text-background/55 transition-colors cursor-pointer font-body" style={{ fontWeight: 300 }}>Terms of Service</span>
            </div>
          </div>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-6 left-6 w-12 h-12 border-l border-t opacity-[0.06]" style={{ borderColor: "hsl(var(--gold))" }} />
        <div className="absolute top-6 right-6 w-12 h-12 border-r border-t opacity-[0.06]" style={{ borderColor: "hsl(var(--gold))" }} />
        <div className="absolute bottom-6 left-6 w-12 h-12 border-l border-b opacity-[0.06]" style={{ borderColor: "hsl(var(--gold))" }} />
        <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b opacity-[0.06]" style={{ borderColor: "hsl(var(--gold))" }} />
      </footer>
    </div>
  );
};

import RoyalIndex from "./royal/RoyalIndex";
import { useTheme } from "@/hooks/useTheme";

const IndexWithTheme = () => {
  const [theme] = useTheme();
  return theme === "royal" ? <RoyalIndex /> : <Index />;
};

export default IndexWithTheme;
