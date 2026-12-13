import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import {
  Search,
  Phone,
  MapPin,
  Globe,
  Star,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MessageSquare,
  Building2,
} from "lucide-react";

const searchQueries = [
  "electrician near me",
  "plumber near me",
  "landscaper melbourne",
  "car detailing near me",
];

const trustPoints = [
  {
    title: "Melbourne Owned & Operated",
    desc: "Local team supporting Victorian trade businesses.",
    icon: Building2,
  },
  {
    title: "Fast 7-Day Turnaround",
    desc: "From free mock-up to live website in one week.",
    icon: Clock,
  },
  {
    title: "No Hidden Fees",
    desc: "Clear upfront pricing with no locked-in contracts.",
    icon: ShieldCheck,
  },
  {
    title: "Direct Communication",
    desc: "Talk straight to the builder without account managers.",
    icon: MessageSquare,
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function HeroSection() {
  const reduce = useReducedMotion();
  const [queryIndex, setQueryIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCard, setShowCard] = useState(true);

  useEffect(() => {
    const currentFullText = searchQueries[queryIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentFullText) {
      setShowCard(true);
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setShowCard(false);
      setQueryIndex((prev) => (prev + 1) % searchQueries.length);
    } else {
      const speed = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentFullText.substring(0, displayText.length - 1)
          : currentFullText.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, queryIndex]);

  return (
    <section id="hero" data-section="hero" className="relative isolate overflow-hidden bg-background pt-28 pb-16 md:pt-36 md:pb-24 text-foreground">
      <div className="w-[var(--container)] mx-auto px-4 md:px-0">
        
        {/* Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Pill Badge with Pulsing Orange Dot */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121211]/5 border border-[#121211]/10 text-xs font-semibold text-[#121211]"
            >
              <span className="relative flex size-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1F5BFF] opacity-75" />
                <span className="relative inline-flex rounded-full size-2.5 bg-[#1F5BFF]" />
              </span>
              <span>Websites & Google for Local Businesses</span>
            </motion.div>

            {/* Huge Heading */}
            <MakroTitle
              tag="h1"
              text="Evolve your business online."
              immediate
              byLine
              delay={0.12}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#121211] tracking-tight leading-[1.05]"
            />

            {/* Intro Copy */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.35 }}
              className="text-lg md:text-xl text-[#121211]/80 max-w-xl leading-relaxed"
            >
              We build professional websites and sort your Google profile, so local customers can find you, trust you and contact you.
            </motion.p>

            {/* Buttons Row */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a href="#contact" className="btn-primary btn-lg">
                Get a Free Mock-Up
              </a>
              <a href="#work" className="btn-secondary btn-lg">
                See Our Work
              </a>
            </motion.div>

            {/* Small Footer Text */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.65 }}
              className="text-xs md:text-sm font-medium text-[#121211]/60 pt-2 flex items-center gap-2"
            >
              <span className="size-1.5 rounded-full bg-[#1F5BFF]" />
              Built for Melbourne local businesses. No jargon. No complicated process.
            </motion.p>
          </div>

          {/* Right Column: Glowing Orange Circle & Tilted Phone Mockup */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: 0.4 }}
            className="lg:col-span-5 relative flex justify-center py-6"
          >
            
            {/* Glowing Orange Circle Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-72 sm:size-96 rounded-full bg-gradient-to-tr from-[#1F5BFF] to-[#1F5BFF] opacity-35 blur-3xl pointer-events-none" />

            {/* Tilted Phone Container */}
            <div className="relative w-full max-w-[340px] bg-[#121211] rounded-[42px] p-3 shadow-2xl border-4 border-[#121211] transform md:-rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
              
              {/* Phone Inner Frame */}
              <div className="bg-[#F7F7F6] rounded-[34px] overflow-hidden p-4 space-y-4 min-h-[460px] flex flex-col justify-between border border-black/5">
                
                {/* Phone Top Notch / Header Bar */}
                <div className="flex items-center justify-between text-[11px] font-bold text-[#121211]/60 px-1 pt-1">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#121211]/40" />
                    <span className="size-2 rounded-full bg-[#121211]/40" />
                    <div className="w-5 h-2.5 rounded-sm border border-[#121211]/60 p-0.5">
                      <div className="h-full w-3 bg-[#121211]/60 rounded-2xs" />
                    </div>
                  </div>
                </div>

                {/* Google-Style Search Bar */}
                <div className="space-y-4">
                  <div className="bg-white rounded-full px-4 py-3 shadow-md border border-black/10 flex items-center gap-3">
                    <Search className="size-4 text-[#1F5BFF] shrink-0" />
                    <div className="flex-1 font-medium text-xs text-[#121211] truncate">
                      {displayText}
                      <span className="inline-block w-0.5 h-3.5 ml-0.5 bg-[#1F5BFF] animate-pulse align-middle" />
                    </div>
                  </div>

                  {/* Typing State Subtitle */}
                  <div className="text-center text-[11px] font-medium text-[#121211]/50">
                    Google Search preview
                  </div>
                </div>

                {/* 'Your Business' Result Card Sliding Up */}
                <div
                  className={`transition-all duration-500 transform ${
                    showCard ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <div className="bg-white rounded-2xl p-4 border-2 border-[#1F5BFF] shadow-xl space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#1F5BFF] uppercase tracking-wider">
                          <CheckCircle2 className="size-3.5 fill-[#1F5BFF] text-white" />
                          <span>Top Result · Your Business</span>
                        </div>
                        <h4 className="text-sm font-extrabold text-[#121211] mt-0.5">
                          Local Trade Specialist
                        </h4>
                        <p className="text-[11px] font-medium text-[#121211]/70">
                          Melbourne Suburbs & Surrounds
                        </p>
                      </div>
                      <span className="bg-[#1F5BFF]/10 text-[#1F5BFF] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-[#121211]/80 font-semibold">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span>5.0</span>
                      <span className="text-[#121211]/40 font-normal">(48 Google reviews)</span>
                    </div>

                    {/* Action Buttons in Card */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <div className="bg-[#121211] text-white text-[10px] font-bold py-2 rounded-xl flex items-center justify-center gap-1">
                        <Globe className="size-3 text-[#1F5BFF]" />
                        <span>Website</span>
                      </div>
                      <div className="bg-[#1F5BFF] text-white text-[10px] font-bold py-2 rounded-xl flex items-center justify-center gap-1">
                        <Phone className="size-3 text-white" />
                        <span>Call</span>
                      </div>
                      <div className="bg-[#F7F7F6] text-[#121211] text-[10px] font-bold py-2 rounded-xl flex items-center justify-center gap-1 border border-black/5">
                        <MapPin className="size-3 text-[#1F5BFF]" />
                        <span>Directions</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-2" />
              </div>

              {/* Floating Tag 1: Found on Google */}
              <div className="absolute -top-3 -left-4 bg-white shadow-xl border border-black/10 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#121211] flex items-center gap-2">
                <Search className="size-3.5 text-[#1F5BFF]" />
                <span>Found on Google</span>
              </div>

              {/* Floating Tag 2: Your work on show */}
              <div className="absolute top-1/2 -right-6 -translate-y-1/2 bg-[#121211] text-white shadow-xl rounded-full px-3.5 py-1.5 text-xs font-bold flex items-center gap-2 border border-white/10">
                <CheckCircle2 className="size-3.5 text-[#1F5BFF]" />
                <span>Your work on show</span>
              </div>

              {/* Floating Tag 3: One tap to call */}
              <div className="absolute -bottom-3 -left-2 bg-[#1F5BFF] text-white shadow-xl rounded-full px-3.5 py-1.5 text-xs font-bold flex items-center gap-2">
                <Phone className="size-3.5 text-white" />
                <span>One tap to call</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Under Hero: 4 Trust Points with Orange Icons */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-16 border-t border-[#121211]/10 mt-16"
        >
          {trustPoints.map((point) => {
            const IconComponent = point.icon;
            return (
              <div key={point.title} className="flex items-start gap-4 p-5 rounded-[28px] bg-card border border-black/5 shadow-xs">
                <div className="size-10 rounded-xl bg-[#1F5BFF]/10 flex items-center justify-center shrink-0">
                  <IconComponent className="size-5 text-[#1F5BFF]" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#121211]">{point.title}</h3>
                  <p className="text-xs text-[#121211]/70 leading-relaxed mt-1">{point.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
