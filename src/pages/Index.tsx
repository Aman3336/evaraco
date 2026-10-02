import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useNavigate } from "@/lib/router-compat";
import { hotels } from "@/data/hotels";
import { Phone, Mail, Instagram, Menu, X, ArrowRight, BedDouble, UtensilsCrossed, Sparkles } from "lucide-react";
import EvaraFooter from "@/components/EvaraFooter";
import { EvaraBrand } from "@/components/EvaraBrand";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import HotelShowcase from "@/components/home/HotelShowcase";
import StayMatcher from "@/components/home/StayMatcher";
import { Button } from "@/components/ui/button";
import collectionArchitecture from "@/assets/evara-collection-architecture.jpg";
import stoneFloor from "@/assets/evara-stone-floor.png.asset.json";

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
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
           background: scrolled ? "hsl(var(--background) / 0.97)" : "transparent",
           backdropFilter: scrolled ? "blur(20px)" : "none",
           WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid hsl(var(--border) / 0.3)" : "1px solid transparent",
        }}
        initial={{ y: -80 }}
        animate={introComplete ? { y: 0 } : { y: -80 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
      >
         <div className="relative max-w-7xl mx-auto px-5 sm:px-8 md:px-10 flex items-center justify-end h-14 md:h-16">
           <div className="absolute left-1/2 -translate-x-1/2"><EvaraBrand compact /></div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+919031027961" className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors font-body flex items-center gap-1.5" style={{ fontWeight: 400 }}>
              <Phone className="w-3.5 h-3.5" /> Contact
            </a>
            <a href="mailto:info@hotelevara.in" className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors font-body flex items-center gap-1.5" style={{ fontWeight: 400 }}>
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors font-body flex items-center gap-1.5" style={{ fontWeight: 400 }}>
              <Instagram className="w-3.5 h-3.5" /> Follow
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-foreground p-2 -mr-2"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="md:hidden absolute top-full left-0 right-0 border-t border-border/30 shadow-lg"
              style={{ background: "hsl(var(--background) / 0.98)", backdropFilter: "blur(24px)" }}
            >
              <div className="px-6 py-6 flex flex-col gap-5">
                <span className="text-[8px] tracking-[0.5em] uppercase text-muted-foreground/65 font-body">Menu</span>
                {[
                  { href: "tel:+919031027961", icon: Phone, label: "Contact Us" },
                  { href: "mailto:info@hotelevara.in", icon: Mail, label: "Send Email" },
                  { href: "https://instagram.com", icon: Instagram, label: "Follow Us", external: true },
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    {...((item as any).external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 text-foreground/70 hover:text-foreground transition-colors group py-1"
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06 }}
                  >
                    <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-foreground/30 transition-colors">
                      <item.icon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                    <span className="text-sm tracking-[0.1em] uppercase font-body" style={{ fontWeight: 400 }}>{item.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ===== COLLECTION HERO ===== */}
      <motion.section
        className="collection-hero"
        initial={{ opacity: 0 }}
        animate={introComplete ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img className="collection-hero__image" src={collectionArchitecture} alt="Modern Evara-inspired architecture beyond a gilded arch" width={1024} height={1536} fetchPriority="high" />
        <div className="collection-hero__pattern" aria-hidden="true"><span /><span /></div>
         <img className="collection-hero__stone" src={stoneFloor.url} alt="" aria-hidden="true" width={685} height={550} />
        <div className="collection-hero__content">
          <motion.div
            className="collection-hero__copy"
            initial={{ opacity: 0, y: 30 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          >
            <div className="collection-hero__eyebrow">
              <span aria-hidden="true" /> The Evara Collection
            </div>
            <h1 className="collection-hero__title">
              <span>Experience the</span>
              <em>Luxury</em>
            </h1>
            <span className="collection-hero__rule" aria-hidden="true" />
            <p className="collection-hero__description">
              A collection of considered stays, gracious spaces and memorable moments in Darbhanga.
            </p>
            <div className="collection-hero__amenities" aria-label="Collection highlights">
              <span><BedDouble aria-hidden="true" /> Refined stays</span>
              <span><UtensilsCrossed aria-hidden="true" /> Fine dining</span>
              <span><Sparkles aria-hidden="true" /> Curated experiences</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ===== PROPERTIES SECTION — futuristic luxury showcase ===== */}
      <main>
        <HotelShowcase onClickHotel={handleClickHotel} />
        <StayMatcher />
      </main>

      <EvaraFooter />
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
