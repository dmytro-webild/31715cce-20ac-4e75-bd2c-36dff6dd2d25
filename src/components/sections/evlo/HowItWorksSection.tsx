import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";

const steps = [
  {
    num: "1",
    title: "Free mock-up",
    desc: "Tell us about your business; we design a full custom website preview for free with zero obligation.",
  },
  {
    num: "2",
    title: "We build it",
    desc: "We write all the website copy, format your photos, and craft a clean site tailored to your local services.",
  },
  {
    num: "3",
    title: "Google sorted",
    desc: "We set up and optimize your Google Business Profile so local homeowners find your listing on Google Maps.",
  },
  {
    num: "4",
    title: "Ongoing care",
    desc: "We look after the technical side once you are live, so your website and Google profile stay up to date while you get on with the job.",
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function HowItWorksSection() {
  const reduce = useReducedMotion();

  return (
    <section id="how-it-works" data-section="how-it-works" data-tone="card" className="bg-[#F4F4F2] py-24 md:py-32">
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
            <span>4-Step Process</span>
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Simple from start to finish."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-tight"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-base md:text-lg text-[#121211]/70 max-w-xl mx-auto"
          >
            No technical hassle, no lengthy questionnaires. We get your business up and running online in 4 straightforward steps.
          </motion.p>
        </div>

        {/* 4 Steps Container */}
        <div className="relative">
          
          {/* Horizontal Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-12 right-12 h-0.5 bg-[#121211]/10 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: idx * 0.1 }}
                className="bg-white rounded-[28px] p-8 border border-black/5 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-xl hover:border-[#1F5BFF]/30 transition-all duration-300"
              >
                <div className="space-y-4">
                  
                  {/* Blue Numbered Circle */}
                  <div className="size-12 rounded-full bg-[#1F5BFF] text-white font-extrabold text-xl flex items-center justify-center shadow-md shrink-0">
                    {step.num}
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#121211]/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
