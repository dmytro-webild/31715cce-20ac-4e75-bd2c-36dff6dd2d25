import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";

// 5 trade-inspired shape card themes (shapes only, no words, no text, no photos)
const cardThemes = [
  {
    bg: "bg-[#E8F5E9]",
    border: "border-[#2E7D32]/30",
    headerBg: "bg-[#C8E6C9]",
    imgBlock: "bg-[#2E7D32]",
    lineColor: "bg-[#2E7D32]",
    btnColor: "bg-[#4CAF50]",
  },
  {
    bg: "bg-[#FEF9C3]",
    border: "border-[#EAB308]/40",
    headerBg: "bg-[#FEF08A]",
    imgBlock: "bg-[#EAB308]",
    lineColor: "bg-[#CA8A04]",
    btnColor: "bg-[#CA8A04]",
  },
  {
    bg: "bg-[#E0F2FE]",
    border: "border-[#0284C7]/40",
    headerBg: "bg-[#BAE6FD]",
    imgBlock: "bg-[#0284C7]",
    lineColor: "bg-[#0369A1]",
    btnColor: "bg-[#38BDF8]",
  },
  {
    bg: "bg-white",
    border: "border-black/15",
    headerBg: "bg-slate-200",
    imgBlock: "bg-slate-300",
    lineColor: "bg-slate-400",
    btnColor: "bg-[#1F5BFF]",
  },
  {
    bg: "bg-[#F4F3EF]",
    border: "border-slate-300",
    headerBg: "bg-slate-200",
    imgBlock: "bg-[#1F5BFF]",
    lineColor: "bg-[#121211]/60",
    btnColor: "bg-[#121211]",
  },
];

// Drawn website mock-up card component (pure shapes)
function WebsiteMockupCard({ themeIdx }: { themeIdx: number }) {
  const theme = cardThemes[themeIdx % cardThemes.length];
  return (
    <div
      className={`w-36 sm:w-44 h-24 sm:h-28 rounded-xl p-2.5 ${theme.bg} ${theme.border} border shadow-xl flex flex-col justify-between overflow-hidden pointer-events-none select-none`}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-1.5 border-b border-black/10">
        <div className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-red-400/80" />
          <span className="size-1.5 rounded-full bg-amber-400/80" />
          <span className="size-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="h-1.5 w-12 rounded-full bg-black/20" />
      </div>

      {/* Center Layout: Coloured Image Block & Heading Lines */}
      <div className="flex gap-2 items-center my-auto">
        <div className={`size-9 sm:size-11 rounded-lg ${theme.imgBlock} shrink-0 shadow-inner`} />
        <div className="flex-1 space-y-1.5">
          <div className={`h-2 w-full rounded-full ${theme.lineColor}`} />
          <div className={`h-1.5 w-3/4 rounded-full ${theme.lineColor} opacity-70`} />
          <div className={`h-1.5 w-1/2 rounded-full ${theme.lineColor} opacity-40`} />
        </div>
      </div>

      {/* Bottom Button Shape & Footer Line */}
      <div className="flex items-center justify-between pt-1">
        <div className={`h-3 w-10 sm:w-12 rounded-full ${theme.btnColor}`} />
        <div className="h-1 w-6 rounded-full bg-black/20" />
      </div>
    </div>
  );
}

// 5 Rings configuration
const ringsConfig = [
  { z: 120, radius: 420, cardsCount: 8, duration: 32, dir: 1 },
  { z: -220, radius: 370, cardsCount: 8, duration: 38, dir: -1 },
  { z: -560, radius: 320, cardsCount: 8, duration: 44, dir: 1 },
  { z: -900, radius: 270, cardsCount: 8, duration: 50, dir: -1 },
  { z: -1240, radius: 220, cardsCount: 8, duration: 56, dir: 1 },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function HeroSection() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Camera flies forward through tunnel on scroll
  const cameraZ = useTransform(scrollY, [0, 800], [0, 850]);

  return (
    <section
      id="hero"
      data-section="hero"
      className="relative isolate overflow-hidden bg-white min-h-[92vh] md:min-h-screen flex items-center justify-center py-20 text-foreground"
    >
      {/* 3D Tunnel Perspective Container */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
        style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}
      >
        {/* Camera flight forward transform layer */}
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
            z: reduce ? 0 : cameraZ,
          }}
        >
          {/* Soft Electric Blue (#1F5BFF) Glow in distant center */}
          <div
            className="absolute size-96 sm:size-[500px] rounded-full bg-[#1F5BFF] opacity-50 blur-[130px] pointer-events-none"
            style={{ transform: "translateZ(-1400px)" }}
          />

          {/* 5 Receding 3D Rings */}
          {ringsConfig.map((ring, ringIdx) => {
            return (
              <motion.div
                key={ringIdx}
                className="absolute flex items-center justify-center"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateZ(${ring.z}px)`,
                }}
                animate={
                  reduce
                    ? {}
                    : {
                        rotateZ: ring.dir === 1 ? [0, 360] : [360, 0],
                      }
                }
                transition={
                  reduce
                    ? {}
                    : {
                        repeat: Infinity,
                        duration: ring.duration,
                        ease: "linear",
                      }
                }
              >
                {Array.from({ length: ring.cardsCount }).map((_, cardIdx) => {
                  const angle = (360 / ring.cardsCount) * cardIdx;
                  const themeIdx = ringIdx + cardIdx;

                  return (
                    <div
                      key={cardIdx}
                      className="absolute"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: `rotateZ(${angle}deg) translateY(-${ring.radius}px) rotateZ(-${angle}deg) rotateX(15deg)`,
                      }}
                    >
                      <WebsiteMockupCard themeIdx={themeIdx} />
                    </div>
                  );
                })}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Central White Frosted Panel with Main Copy & Buttons */}
      <div className="relative z-20 w-[var(--container)] mx-auto px-4 md:px-0 flex justify-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="max-w-2xl w-full bg-white/90 backdrop-blur-xl border border-white/70 rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl text-center space-y-6 shadow-black/40"
        >
          {/* Pill Badge with Pulsing Blue Dot */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121211]/5 border border-[#121211]/10 text-xs font-semibold text-[#121211] mx-auto"
          >
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1F5BFF] opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-[#1F5BFF]" />
            </span>
            <span>Websites & Google for Local Businesses</span>
          </motion.div>

          {/* Heading */}
          <MakroTitle
            tag="h1"
            text="Evolve your business online."
            immediate
            byLine
            delay={0.3}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-[1.08]"
          />

          {/* Intro Copy */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.4 }}
            className="text-base sm:text-lg text-[#121211]/80 max-w-lg mx-auto leading-relaxed"
          >
            Helping local businesses in Australia to evolve online with high-converting websites that actually converts attention into revenue.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <a href="/#contact" className="btn-primary btn-lg">
              Get a Free Mock-Up
            </a>
          </motion.div>

          {/* Footer Subtext */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.6 }}
            className="text-xs font-medium text-[#121211]/60 pt-1 flex items-center justify-center gap-2"
          >
            <span className="size-1.5 rounded-full bg-[#1F5BFF]" />
            Built for local businesses Australia wide. No jargon. No complicated process.
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Right Corner Tag */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.7 }}
        className="absolute bottom-4 right-4 md:bottom-6 md:right-6 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-xs font-semibold text-[#121211]/80 shadow-md pointer-events-none"
      >
        <span className="size-1.5 rounded-full bg-[#1F5BFF]" />
        <span>Built for local businesses Australia wide</span>
      </motion.div>
    </section>
  );
}
