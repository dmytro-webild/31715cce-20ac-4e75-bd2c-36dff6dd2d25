import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MessageSquareCode, Zap, MapPin, HeartHandshake } from "lucide-react";

const aboutBoxes = [
  {
    title: "Plain English",
    desc: "No tech jargon, confusing metrics, or complicated sales pitches.",
    icon: MessageSquareCode,
  },
  {
    title: "Simple process",
    desc: "From initial mockup to live launch in just 7 business days.",
    icon: Zap,
  },
  {
    title: "Local",
    desc: "Melbourne-based team supporting Victorian local businesses.",
    icon: MapPin,
  },
  {
    title: "Looked after",
    desc: "Ongoing hosting, domain security, and content updates included.",
    icon: HeartHandshake,
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" data-section="about" data-tone="card" className="bg-white py-24 md:py-32">
      <div className="w-[var(--container)] mx-auto px-4 md:px-0 space-y-16">
        
        {/* Quote & About Text */}
        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121211]/5 border border-[#121211]/10 text-xs font-semibold text-[#121211]"
          >
            <span>About Evlo Digital</span>
          </motion.div>

          <MakroTitle
            tag="h2"
            text="Word of mouth has a ceiling. Marketing doesn’t."
            highlight="Marketing doesn’t."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#121211] tracking-tight leading-tight"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.15 }}
            className="text-lg md:text-xl text-[#121211]/80 leading-relaxed font-normal"
          >
            Evlo Digital is a Melbourne digital team dedicated to helping trade and local service businesses build high-converting online foundations. We take care of design, copywriting, Google Business Profile optimization, and hosting—so you get more local enquiries without stress.
          </motion.p>
        </div>

        {/* 4 Small Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutBoxes.map((box, idx) => {
            const IconComp = box.icon;
            return (
              <motion.div
                key={box.title}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...spring, delay: idx * 0.1 }}
                className="bg-[#F7F7F6] rounded-[28px] p-8 border border-black/5 space-y-4 hover:shadow-lg hover:border-[#1F5BFF]/30 transition-all duration-300"
              >
                <div className="size-12 rounded-2xl bg-[#1F5BFF]/10 flex items-center justify-center">
                  <IconComp className="size-6 text-[#1F5BFF]" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#121211] tracking-tight">{box.title}</h3>
                <p className="text-sm text-[#121211]/75 leading-relaxed">{box.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
