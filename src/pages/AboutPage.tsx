import Button from "@/components/ui/Button";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-content-width mx-auto px-4 md:px-0 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-foreground/10 text-xs font-bold text-foreground">
          <MapPin className="size-3.5" />
          <span>Melbourne, Victoria, Australia</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold text-foreground tracking-tight">
          About Evlo Digital
        </h1>
        
        <p className="text-lg text-foreground/75 leading-relaxed">
          We help local Melbourne service businesses evolve beyond word of mouth with professional websites and optimized Google Business Profiles.
        </p>
      </div>

      {/* Main Story & Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
            Word of mouth has a ceiling. Marketing doesn’t.
          </h2>

          <p className="text-base text-foreground/80 leading-relaxed">
            Most local trade and service businesses build their reputation on great craftsmanship and personal recommendations. Word of mouth is essential—but relying on it alone sets an artificial ceiling on your growth.
          </p>

          <p className="text-base text-foreground/80 leading-relaxed">
            When potential clients in Melbourne search for an electrician, plumber, landscaper, or detailer, they look on Google. Without a fast, professional website and a verified Google Business Profile, those high-paying local jobs go straight to competitors who are easier to find.
          </p>

          <p className="text-base text-foreground/80 leading-relaxed">
            That's why Evlo Digital exists: to break that ceiling. We take care of everything—from art-directed photography shoots on location to custom user-centered interfaces and Google Maps rankings—so you can focus on delivering great work.
          </p>

          <div className="pt-2">
            <Button text="Get a Free Mock-Up" href="/#contact" variant="primary" animate={false} />
          </div>
        </div>

        <div className="rounded-3xl card p-8 border border-foreground/10 space-y-8">
          <div className="p-8 rounded-2xl bg-linear-to-br from-foreground text-background via-foreground/95 to-foreground space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-background/60">
              <span>Evlo Digital Guarantee</span>
              <ShieldCheck className="size-5 text-background" />
            </div>
            <h3 className="text-2xl font-black text-background tracking-tight">
              Built Specifically for Melbourne Local Service Businesses
            </h3>
            <p className="text-xs text-background/80 leading-relaxed">
              Fast loading, mobile-first websites designed to turn local search traffic into real enquiries.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Why Melbourne Businesses Work With Us</h3>
            
            <ul className="space-y-3 text-sm text-foreground/80">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-foreground shrink-0 mt-0.5" />
                <span><strong>No Jargon, No Fluff:</strong> Direct, simple communication in plain Australian English.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-foreground shrink-0 mt-0.5" />
                <span><strong>Risk-Free Start:</strong> Free custom mockup before you spend a single dollar.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-foreground shrink-0 mt-0.5" />
                <span><strong>Ongoing Local Support:</strong> We host, maintain, and update your site continuously.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-foreground shrink-0 mt-0.5" />
                <span><strong>Verified Australian Business:</strong> Fully registered under ABN 74 576 360 949.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Business Details Grid */}
      <div className="card p-8 md:p-12 rounded-3xl border border-foreground/10 space-y-6">
        <h3 className="text-2xl font-bold text-foreground">Business Information</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div className="p-4 rounded-xl bg-background border border-foreground/10 space-y-1">
            <span className="text-xs font-semibold text-foreground/60 uppercase">Business Name</span>
            <p className="font-bold text-foreground">Evlo Digital</p>
          </div>
          
          <div className="p-4 rounded-xl bg-background border border-foreground/10 space-y-1">
            <span className="text-xs font-semibold text-foreground/60 uppercase">Service Area</span>
            <p className="font-bold text-foreground">Melbourne, VIC, Australia</p>
          </div>

          <div className="p-4 rounded-xl bg-background border border-foreground/10 space-y-1">
            <span className="text-xs font-semibold text-foreground/60 uppercase">Email Contact</span>
            <p className="font-bold text-foreground">admin@evlodigital.com</p>
          </div>

          <div className="p-4 rounded-xl bg-background border border-foreground/10 space-y-1">
            <span className="text-xs font-semibold text-foreground/60 uppercase">Australian Business No.</span>
            <p className="font-bold text-foreground">74 576 360 949</p>
          </div>
        </div>
      </div>

    </div>
  );
}
