import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { PhoneOff, LayoutGrid, ShieldAlert, TrendingUp } from "lucide-react";

const problemCards = [
  {
    title: "Missing enquiries",
    desc: "Local homeowners search Google first. Without a website, search traffic flows straight to your competitors.",
    icon: PhoneOff,
  },
  {
    title: "Nowhere to show your work",
    desc: "Mobile phone photos don't convert fast. A clean, structured project gallery builds confidence instantly.",
    icon: LayoutGrid,
  },
  {
    title: "Harder to build trust",
    desc: "Modern clients verify your online presence before agreeing to quotes or inviting you onto their property.",
    icon: ShieldAlert,
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ProblemSection() {
  const reduce = useReducedMotion();

  return (
    <section id="problem" data-section="problem" className="bg-white text-[#121211] py-24 md:py-32 relative overflow-hidden">
      <div className="w-[var(--container)] mx-auto px-4 md:px-0 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121211]/5 border border-[#121211]/10 text-xs font-semibold text-[#1F5BFF]"
          >
            <TrendingUp className="size-3.5 text-[#1F5BFF]" />
            <span>The Growth Limitation</span>
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Word of mouth has a ceiling."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-[#121211]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-lg md:text-xl text-[#121211]/75 leading-relaxed"
          >
            Relying on referrals alone caps your business growth. When local homeowners search for trades online, missing a professional website means leaving jobs on the table.
          </motion.p>
        </div>

        {/* Animated Line Graph Diagram */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="bg-[#F4F3EF] rounded-[28px] p-6 md:p-10 border border-black/5 space-y-6 shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#121211]/70">
              Growth Trajectory Comparison
            </h3>
            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
              <span className="flex items-center gap-2 text-[#121211]/60">
                <span className="w-4 h-0.5 border-t border-dashed border-black/40" />
                Word of mouth only (Flattens)
              </span>
              <span className="flex items-center gap-2 text-[#1F5BFF]">
                <span className="w-4 h-1 bg-[#1F5BFF] rounded-full" />
                Word of mouth + website + Google
              </span>
            </div>
          </div>

          {/* Graphic SVG Container */}
          <div className="relative h-64 md:h-80 w-full pt-8">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 800 240"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="blueGlow" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#1F5BFF" stopOpacity="0.0" />
                  <stop offset="100%" stopColor="#1F5BFF" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Ceiling Dashed Line */}
              <line
                x1="0"
                y1="130"
                x2="800"
                y2="130"
                stroke="#121211"
                strokeOpacity="0.2"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <text
                x="16"
                y="122"
                fill="#121211"
                fillOpacity="0.6"
                fontSize="12"
                fontWeight="700"
              >
                THE CEILING (Word of mouth limit)
              </text>

              {/* Grey Flattening Line (Word of mouth only) */}
              <path
                d="M 0 220 Q 200 170 350 135 T 800 135"
                fill="none"
                stroke="#121211"
                strokeOpacity="0.4"
                strokeWidth="3"
                strokeDasharray="4 4"
              />

              {/* Blue Rising Line Area Fill */}
              <path
                d="M 0 220 Q 200 170 350 135 T 800 20 L 800 240 L 0 240 Z"
                fill="url(#blueGlow)"
              />

              {/* Blue Rising Line (Website + Google) */}
              <path
                d="M 0 220 Q 200 170 350 135 Q 550 90 800 20"
                fill="none"
                stroke="#1F5BFF"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Pulsing End Dot on Blue Line */}
              <circle cx="800" cy="20" r="7" fill="#1F5BFF" className="animate-pulse" />
              <circle cx="800" cy="20" r="14" fill="#1F5BFF" fillOpacity="0.3" className="animate-ping" />
            </svg>
          </div>
        </motion.div>

        {/* 3 Light Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problemCards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: idx * 0.12 }}
                className="bg-[#F4F3EF] rounded-[28px] p-8 border border-black/5 space-y-4 hover:border-[#1F5BFF]/30 transition-all duration-300"
              >
                <div className="size-12 rounded-2xl bg-[#1F5BFF]/10 flex items-center justify-center">
                  <IconComp className="size-6 text-[#1F5BFF]" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight">{card.title}</h3>
                <p className="text-sm text-[#121211]/75 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
