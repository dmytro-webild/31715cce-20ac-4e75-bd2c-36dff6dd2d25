import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, MapPin, ShieldCheck, CheckCircle2, ArrowRight, Check } from "lucide-react";

export default function ContactPage() {
  const form = useSiteForm();

  return (
    <div className="w-content-width mx-auto px-4 md:px-0 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-7xl font-extrabold text-foreground tracking-tight">
          Get in Touch
        </h1>
        <p className="text-lg text-foreground/75 leading-relaxed">
          Request a free custom website mock-up or send us an enquiry. We respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Contact Information Sidebar */}
        <div className="space-y-6 lg:col-span-1">
          <div className="card p-8 rounded-3xl border border-foreground/10 space-y-6">
            <h3 className="text-xl font-bold text-foreground">Evlo Digital Details</h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-foreground shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-foreground">Service Area</strong>
                  <span className="text-foreground/70">Melbourne, Victoria, Australia</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="size-5 text-foreground shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-foreground">Direct Email</strong>
                  <a href="mailto:admin@evlodigital.com" className="text-foreground/70 underline hover:text-foreground">
                    admin@evlodigital.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="size-5 text-foreground shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-foreground">Australian Business Number</strong>
                  <span className="text-foreground/70">ABN 74 576 360 949</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-foreground/10 space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Suburbs We Cover</h4>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Inner City Melbourne, Bayside & South East, Eastern Suburbs, Northern Suburbs, Western Suburbs, Mornington Peninsula.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-foreground/10 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>What happens after you submit?</span>
            </div>
            <p className="text-xs text-foreground/70 leading-relaxed">
              1. We review your trade/business details.<br />
              2. We prepare a tailored, visual mobile/desktop mock-up.<br />
              3. We send you the interactive link—free, no sales pressure.
            </p>
          </div>
        </div>

        {/* Mock-Up Form */}
        <div className="lg:col-span-2 card p-8 md:p-12 rounded-3xl border border-foreground/10">
          <div className="mb-8 space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
              Request Your Free Website Mock-Up
            </h2>
            <p className="text-sm text-foreground/70">
              Fill out the form below. We will build a visual layout preview tailored specifically for your business.
            </p>
          </div>

          {form.sent ? (
            <div className="p-10 text-center space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="size-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <Check className="size-6" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-900">Thank you! Request Sent</h3>
              <p className="text-sm text-emerald-800 max-w-md mx-auto">
                We have received your business info. Our team will review your trade services and send over your free visual mockup shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-6">
              {form.honeypot}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. David Miller"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    required
                    placeholder="e.g. Miller Electrical"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Trade / Service Category *
                  </label>
                  <input
                    type="text"
                    name="tradeCategory"
                    required
                    placeholder="e.g. Electrician, Landscaper, Plumber"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Melbourne Suburb / Region
                  </label>
                  <input
                    type="text"
                    name="region"
                    placeholder="e.g. Bayside, Northern Suburbs"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="0400 000 000"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder=""
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                  Estimated Budget *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { value: "Under $2k", label: "Under $2k" },
                    { value: "$2k-$5k", label: "$2k - $5k" },
                    { value: "$5k-$10k", label: "$5k - $10k" },
                    { value: "$10k+", label: "$10k+" },
                  ].map((budget) => (
                    <label key={budget.value} className="cursor-pointer group">
                      <input
                        type="radio"
                        name="budget"
                        value={budget.value}
                        required
                        className="peer sr-only"
                      />
                      <div className="w-full py-3 px-3 text-center rounded-xl bg-background border border-foreground/15 text-foreground text-xs sm:text-sm font-semibold peer-checked:bg-[#1F5BFF] peer-checked:text-white peer-checked:border-[#1F5BFF] group-hover:border-[#1F5BFF]/50 transition-all duration-200 select-none">
                        {budget.label}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">
                  Tell us about your business or current setup
                </label>
                <textarea
                  name="details"
                  rows={4}
                  placeholder="e.g. Currently operating by word of mouth and Facebook. Need a clean website and Google profile to attract more local clients..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/15 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
              </div>

              <button
                type="submit"
                disabled={form.sending}
                className="w-full py-4 px-8 rounded-full primary-button text-primary-cta-text font-bold text-base flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-90 disabled:opacity-50"
              >
                {form.sending ? "Submitting Request..." : "Request Free Custom Mock-Up"}
                <ArrowRight className="size-5" />
              </button>

              {form.failed && (
                <p className="text-xs text-red-600 text-center">
                  Could not send form. Please email admin@evlodigital.com directly.
                </p>
              )}
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
