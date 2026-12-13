import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { Phone, Calculator, Star } from "lucide-react";

const tradeCards = [
  {
    trade: "Landscaping",
    tagline: "Custom outdoor living & garden design showcase with instant quote estimator.",
    bg: "bg-[#E8F5E9]",
    border: "border-[#A5D6A7]",
    accentText: "text-[#1B5E20]",
    accentBg: "bg-[#2E7D32]",
    badgeBg: "bg-[#C8E6C9]",
    chips: ["Instant Estimator", "Project Gallery", "Suburb Targeting"],
    mockupHeader: "Garden & Outdoor Living Specialist",
    mockupDesc: "Suburbs: Bayside, Eastern & Mornington Peninsula",
    heroTone: "bg-[#2E7D32]",
    cardAccent: "bg-[#81C784]",
  },
  {
    trade: "Electrical",
    tagline: "High-conversion electrical & solar service platform with 1-tap call actions.",
    bg: "bg-[#FEF9C3]",
    border: "border-[#FDE047]",
    accentText: "text-[#854D0E]",
    accentBg: "bg-[#EAB308]",
    badgeBg: "bg-[#FEF08A]",
    chips: ["1-Tap Call Button", "Emergency Booking", "Commercial & Domestic"],
    mockupHeader: "Licensed Electricians & Solar Installation",
    mockupDesc: "Suburbs: Inner City, Northern & Eastern Melbourne",
    heroTone: "bg-[#1E3A8A]",
    cardAccent: "bg-[#EAB308]",
  },
  {
    trade: "Plumbing",
    tagline: "Mobile-optimised gasfitting & plumbing site with fast quote request forms.",
    bg: "bg-[#E0F2FE]",
    border: "border-[#7DD3FC]",
    accentText: "text-[#0369A1]",
    accentBg: "bg-[#0284C7]",
    badgeBg: "bg-[#BAE6FD]",
    chips: ["Online Booking", "Drainage & Gas", "Suburbs List"],
    mockupHeader: "Emergency Plumbing & Hot Water Repairs",
    mockupDesc: "Suburbs: Western Suburbs, Geelong & Northern VIC",
    heroTone: "bg-[#0284C7]",
    cardAccent: "bg-[#38BDF8]",
  },
  {
    trade: "Car Detailing",
    tagline: "Interactive paint protection & ceramic coating package gallery.",
    bg: "bg-[#EFF6FF]",
    border: "border-[#93C5FD]",
    accentText: "text-[#1E40AF]",
    accentBg: "bg-[#1F5BFF]",
    badgeBg: "bg-[#DBEAFE]",
    chips: ["Package Gallery", "Before / After View", "Quote Calculator"],
    mockupHeader: "Prestige Detailing & Ceramic Coating Studio",
    mockupDesc: "Suburbs: South Yarra, Brighton & Metropolitan VIC",
    heroTone: "bg-[#1F5BFF]",
    cardAccent: "bg-[#1F5BFF]",
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function OurWorkStackSection() {
  const reduce = useReducedMotion();

  return (
    <section id="work" data-section="work" className="bg-white py-24 md:py-32">
      <div className="w-[var(--container)] mx-auto px-4 md:px-0 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="inline-block bg-[#1F5BFF]/10 border border-[#1F5BFF]/30 text-[#1F5BFF] font-semibold text-xs px-4 py-2 rounded-full"
          >
            Concept designs showing the style we build for each trade. Not client projects.
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Built for local trades."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-tight"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-base md:text-lg text-[#121211]/70 leading-relaxed"
          >
            Every trade has different customer questions. We craft tailored website visual designs focused on clear service options and rapid lead conversion.
          </motion.p>
        </div>

        {/* Stacking Trade Cards */}
        <div className="space-y-8 pb-12">
          {tradeCards.map((card, idx) => (
            <motion.div
              key={card.trade}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: idx * 0.1 }}
              className="sticky top-28 transition-transform duration-300"
              style={{ zIndex: idx + 10 }}
            >
              <div
                className={`${card.bg} ${card.border} rounded-[28px] p-8 md:p-12 border shadow-xl flex flex-col lg:flex-row gap-8 lg:gap-12 justify-between items-stretch`}
              >
                
                {/* Left Trade Information */}
                <div className="lg:w-1/2 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full ${card.badgeBg} ${card.accentText} text-xs font-bold`}>
                        Trade Concept 0{idx + 1}
                      </span>
                      <span className="text-xs font-bold text-[#121211]/50 uppercase tracking-wider">
                        Custom Layout
                      </span>
                    </div>

                    <h3 className={`text-4xl sm:text-5xl font-extrabold ${card.accentText} tracking-tight`}>
                      {card.trade}
                    </h3>

                    <p className="text-base sm:text-lg text-[#121211]/80 leading-relaxed font-medium">
                      {card.tagline}
                    </p>
                  </div>

                  {/* Chips Row */}
                  <div className="space-y-4 pt-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#121211]/60">
                      Included Design Features
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {card.chips.map((chip) => (
                        <span
                          key={chip}
                          className="px-3.5 py-1.5 rounded-full bg-white/80 border border-black/10 text-xs font-semibold text-[#121211] shadow-xs"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Drawn Browser Mockup */}
                <div className="lg:w-1/2 bg-white rounded-2xl border border-black/10 p-4 shadow-lg space-y-3 flex flex-col justify-between">
                  
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between pb-2 border-b border-black/5">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-red-400" />
                      <span className="size-2.5 rounded-full bg-amber-400" />
                      <span className="size-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="bg-[#F7F7F6] rounded-full px-3 py-1 text-[10px] font-mono text-[#121211]/60">
                      {card.trade.toLowerCase().replace(/\s+/g, "")}melbourne.com.au
                    </div>
                  </div>

                  {/* Mockup Hero Banner */}
                  <div className={`${card.heroTone} text-white rounded-xl p-4 space-y-2`}>
                    <div className="flex items-center gap-1 text-[10px] text-[#1F5BFF] font-bold">
                      <Star className="size-3 fill-[#1F5BFF] text-[#1F5BFF]" />
                      <span>Verified Local Trade</span>
                    </div>
                    <div className="text-sm font-extrabold leading-tight">
                      {card.mockupHeader}
                    </div>
                    <div className="text-[10px] text-white/70">
                      {card.mockupDesc}
                    </div>
                  </div>

                  {/* Mockup Features Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-[#F7F7F6] border border-black/5 space-y-1">
                      <div className="font-bold text-[#121211] flex items-center gap-1">
                        <Phone className="size-3 text-[#1F5BFF]" /> 1-Tap Booking
                      </div>
                      <div className="text-[10px] text-[#121211]/60">Direct SMS & Call actions</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F7F7F6] border border-black/5 space-y-1">
                      <div className="font-bold text-[#121211] flex items-center gap-1">
                        <Calculator className="size-3 text-[#1F5BFF]" /> Quote Estimator
                      </div>
                      <div className="text-[10px] text-[#121211]/60">Instant price estimate</div>
                    </div>
                  </div>

                  {/* Mockup Footer Bar */}
                  <div className="flex items-center justify-between pt-1 text-[10px] text-[#121211]/50 font-semibold border-t border-black/5">
                    <span>Google Business Linked</span>
                    <span className="text-emerald-600 font-bold">Fast Mobile Load</span>
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
