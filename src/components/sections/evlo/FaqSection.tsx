import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How does the free mock-up work?",
    a: "Tell us your trade and business details, and we will build a visual mobile and desktop website preview for free, with zero payment required and no obligation.",
  },
  {
    q: "How long does a website build take?",
    a: "Most local business sites are launched within 7 business days once we receive your initial service details and photos.",
  },
  {
    q: "Are there any hidden costs or locked-in contracts?",
    a: "No hidden fees and no locked-in contracts. You pay a clear, transparent price for your website build and simple ongoing care.",
  },
  {
    q: "Do I need to supply photos or write text?",
    a: "We handle all copywriting for your site and format your project photos so your business looks professional without extra effort from you.",
  },
  {
    q: "What is included in Google Business Profile setup?",
    a: "We set up, verify, and optimize your Google profile for your primary Melbourne service suburbs so nearby homeowners find you when searching Google Maps.",
  },
  {
    q: "What does Ongoing Care cover?",
    a: "Ongoing care includes fast Australian cloud hosting, domain security, SSL certificates, and regular updates whenever you need to add photos or new services.",
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const openSpring = { type: "spring", stiffness: 500, damping: 60, mass: 1 } as const;

export default function FaqSection() {
  const reduce = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" data-section="faq" className="bg-[#F4F4F2] py-24 md:py-32">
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
            <span>Frequently Asked Questions</span>
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Got questions? We have answers."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-tight"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-base md:text-lg text-[#121211]/70 max-w-xl mx-auto"
          >
            Everything you need to know about our free mockup process, website builds, and ongoing care.
          </motion.p>
        </div>

        {/* 6 Accordion Cards */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={faq.q}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: Math.min(idx, 4) * 0.06 }}
                className="bg-white rounded-[28px] border border-black/5 overflow-hidden transition-all duration-300 shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  className="w-full p-6 md:p-8 text-left flex items-center justify-between gap-4 font-extrabold text-xl text-[#121211] hover:text-[#FF5A1F] transition-colors cursor-pointer"
                >
                  <span className="text-lg md:text-xl">{faq.q}</span>
                  <Plus
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={`size-6 shrink-0 text-[#121211]/60 transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-[#FF5A1F]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={openSpring}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 text-sm md:text-base text-[#121211]/75 leading-relaxed border-t border-black/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
