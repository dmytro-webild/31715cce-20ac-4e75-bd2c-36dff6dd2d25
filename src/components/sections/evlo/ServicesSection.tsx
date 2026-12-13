import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { CheckCircle2, Star, MapPin, Globe, Shield } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section id="services" data-section="services" className="bg-white py-24 md:py-32">
      <div className="w-[var(--container)] mx-auto px-4 md:px-0 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121211]/5 border border-[#121211]/10 text-xs font-semibold text-[#121211]"
          >
            <span>Complete Digital Setup</span>
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Everything your business needs to look professional online."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-tight"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-base md:text-lg text-[#121211]/70 max-w-2xl mx-auto"
          >
            We take care of the technical work so you get a high-converting digital presence built specifically for local trade & service businesses.
          </motion.p>
        </div>

        {/* 3 Drawn Illustration Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Website Design */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0 }}
            className="bg-[#F7F7F6] rounded-[28px] p-8 border border-black/5 flex flex-col justify-between space-y-8 hover:shadow-xl hover:border-[#1F5BFF]/30 transition-all duration-300 group"
          >
            {/* Drawn Illustration Top: Mini Browser Window */}
            <div className="bg-white rounded-2xl p-4 shadow-md border border-black/10 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-black/5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-400" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="bg-[#F7F7F6] rounded-full px-3 py-1 text-[10px] font-mono text-[#121211]/60 flex items-center gap-1">
                  <Globe className="size-2.5 text-[#1F5BFF]" />
                  <span>yourbusiness.com.au</span>
                </div>
              </div>

              {/* Drawn UI Layout Elements */}
              <div className="space-y-2 pt-1">
                <div className="h-4 w-3/4 bg-[#121211] rounded-md" />
                <div className="h-2.5 w-1/2 bg-[#121211]/20 rounded-md" />
                <div className="pt-2 flex items-center gap-2">
                  <div className="h-6 w-24 bg-[#1F5BFF] rounded-full" />
                  <div className="h-6 w-16 bg-[#121211]/10 rounded-full" />
                </div>
                <div className="grid grid-cols-3 gap-1.5 pt-3">
                  <div className="h-12 bg-[#F7F7F6] rounded-lg border border-black/5" />
                  <div className="h-12 bg-[#F7F7F6] rounded-lg border border-black/5" />
                  <div className="h-12 bg-[#F7F7F6] rounded-lg border border-black/5" />
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight group-hover:text-[#1F5BFF] transition-colors">
                Website Design
              </h3>
              <p className="text-sm text-[#121211]/75 leading-relaxed">
                Custom-built, fast-loading mobile & desktop website engineered around trade clients. Clear call-to-actions, work galleries, and quote forms.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Google Business Profile */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.12 }}
            className="bg-[#F7F7F6] rounded-[28px] p-8 border border-black/5 flex flex-col justify-between space-y-8 hover:shadow-xl hover:border-[#1F5BFF]/30 transition-all duration-300 group"
          >
            {/* Drawn Illustration Top: Mini Map-Pin Listing */}
            <div className="bg-white rounded-2xl p-4 shadow-md border border-black/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-[#1F5BFF]/10 flex items-center justify-center shrink-0">
                  <MapPin className="size-5 text-[#1F5BFF]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#121211]">Google Maps Listing</div>
                  <div className="flex items-center gap-1 text-[11px] text-amber-500 font-semibold">
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                    <span>Verified Profile</span>
                  </div>
                </div>
              </div>

              {/* Status & Suburb Pills */}
              <div className="p-2.5 rounded-xl bg-[#F7F7F6] border border-black/5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#121211]/70">Profile Status</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="size-3" /> Verified & Active
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[9px] font-semibold bg-white px-2 py-0.5 rounded-md border border-black/5 text-[#121211]/70">
                    Suburbs Targeted
                  </span>
                  <span className="text-[9px] font-semibold bg-[#1F5BFF]/10 text-[#1F5BFF] px-2 py-0.5 rounded-md">
                    Google Maps
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight group-hover:text-[#1F5BFF] transition-colors">
                Google Business Profile
              </h3>
              <p className="text-sm text-[#121211]/75 leading-relaxed">
                Setup, verification, and local optimization so your trade business ranks prominently on Google Search and Google Maps when local clients look for help.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Ongoing Care */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.24 }}
            className="bg-[#F7F7F6] rounded-[28px] p-8 border border-black/5 flex flex-col justify-between space-y-8 hover:shadow-xl hover:border-[#1F5BFF]/30 transition-all duration-300 group"
          >
            {/* Drawn Illustration Top: Status Rows Ticked Good */}
            <div className="bg-white rounded-2xl p-4 shadow-md border border-black/10 space-y-2.5">
              <div className="flex items-center justify-between pb-1 text-xs font-bold text-[#121211]">
                <span className="flex items-center gap-1.5">
                  <Shield className="size-3.5 text-[#1F5BFF]" />
                  System Health
                </span>
                <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>

              {/* Status Rows */}
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#F7F7F6]">
                  <span className="font-semibold text-[#121211]/80">Reliable Web Hosting</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="size-3" /> Active
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#F7F7F6]">
                  <span className="font-semibold text-[#121211]/80">SSL Security Certificate</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="size-3" /> Active
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#F7F7F6]">
                  <span className="font-semibold text-[#121211]/80">Monthly Content Updates</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="size-3" /> Included
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight group-hover:text-[#1F5BFF] transition-colors">
                Ongoing Care
              </h3>
              <p className="text-sm text-[#121211]/75 leading-relaxed">
                We look after the technical side once you are live, so your website and Google profile stay up to date while you get on with the job.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Also Available Row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="pt-10 border-t border-[#121211]/10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <span className="text-sm font-bold text-[#121211]/70 uppercase tracking-wider">
            Also available:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-5 py-2.5 rounded-full bg-[#1F5BFF]/10 border border-[#1F5BFF]/30 text-sm font-extrabold text-[#1F5BFF] hover:bg-[#1F5BFF] hover:text-white transition-all duration-300 shadow-xs cursor-default">
              Google Ads
            </span>
            <span className="px-5 py-2.5 rounded-full bg-[#1F5BFF]/10 border border-[#1F5BFF]/30 text-sm font-extrabold text-[#1F5BFF] hover:bg-[#1F5BFF] hover:text-white transition-all duration-300 shadow-xs cursor-default">
              Meta Ads
            </span>
            <span className="px-5 py-2.5 rounded-full bg-[#1F5BFF]/10 border border-[#1F5BFF]/30 text-sm font-extrabold text-[#1F5BFF] hover:bg-[#1F5BFF] hover:text-white transition-all duration-300 shadow-xs cursor-default">
              SEO
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
