import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ContactSection() {
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section id="contact" data-section="contact" data-tone="deep" className="bg-[#121211] text-white py-24 md:py-32 relative overflow-hidden">
      
      {/* Blue Radial Glow Background */}
      <div className="absolute top-0 right-0 size-96 sm:size-[500px] bg-[#1F5BFF] opacity-20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 size-80 bg-[#1F5BFF] opacity-10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-[var(--container)] mx-auto px-4 md:px-0 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#1F5BFF]"
            >
              <Sparkles className="size-3.5 text-[#1F5BFF]" />
              <span>Free Custom Mock-Up & Zero Obligation</span>
            </motion.div>

            <MakroTitle
              tag="h2"
              text="See it before you pay a thing."
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight"
            />

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.15 }}
              className="text-base md:text-lg text-white/70 leading-relaxed"
            >
              Tell us a little bit about your local business. We will build a custom visual mockup of what your site could look like on mobile & desktop — completely free.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.25 }}
              className="pt-4 space-y-4 text-sm font-semibold text-white/80"
            >
              <a
                href="mailto:admin@evlodigital.com"
                className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-[#1F5BFF] hover:text-[#1F5BFF] transition-all duration-300"
              >
                <div className="size-8 rounded-xl bg-[#1F5BFF]/20 flex items-center justify-center">
                  <Mail className="size-4 text-[#1F5BFF]" />
                </div>
                <span>admin@evlodigital.com</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.2 }}
            className="lg:col-span-7 bg-[#1C1C1A] rounded-[28px] p-8 md:p-10 border border-white/10 shadow-2xl space-y-6"
          >
            {form.sent ? (
              <div className="p-8 rounded-2xl bg-[#1F5BFF]/15 border border-[#1F5BFF]/40 text-center space-y-4">
                <div className="size-16 rounded-full bg-[#1F5BFF] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Mock-Up Request Received!</h3>
                <p className="text-sm text-white/80 max-w-md mx-auto">
                  Thanks for reaching out. We will review your details and send through your custom website mockup preview shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-4">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Mark Vance"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium"
                    />
                  </div>

                  {/* Business Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      name="business"
                      required
                      placeholder="e.g. Vance Electrical"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 0400 000 000"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. "
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium"
                    />
                  </div>
                </div>

                {/* Trade Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                    Trade / Industry *
                  </label>
                  <select
                    name="trade"
                    required
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#222220] border border-white/15 text-white focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium"
                  >
                    <option value="">Select your trade category...</option>
                    <option value="Landscaping">Landscaping & Garden Design</option>
                    <option value="Electrical">Electrical & Solar</option>
                    <option value="Plumbing">Plumbing & Gasfitting</option>
                    <option value="Car Detailing">Car Detailing & Ceramic Coating</option>
                    <option value="Carpentry">Carpentry & Building</option>
                    <option value="HVAC">HVAC & Heating / Cooling</option>
                    <option value="Other">Other Local Trade / Business</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-wider">
                    Message / Notes (Optional)
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Do you have an existing site or social media page? Tell us your primary service suburbs..."
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#1F5BFF] transition-colors text-sm font-medium resize-none"
                  />
                </div>

                {form.failed && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{form.error || "Submission failed. Please check your details and try again."}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full h-12 px-8 rounded-full bg-[#1F5BFF] hover:bg-white text-white hover:text-[#121211] font-bold text-base transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>{form.sending ? "Sending Request..." : "Get a Free Mock-Up"}</span>
                    <Sparkles className="size-4 text-white group-hover:text-[#121211] transition-colors" />
                  </button>
                </div>
              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
