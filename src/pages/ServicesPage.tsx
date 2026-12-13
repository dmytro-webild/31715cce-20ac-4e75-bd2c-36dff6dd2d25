import Button from "@/components/ui/Button";
import { Camera, Layout, Search, Globe, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const detailedServices = [
    {
      id: "photography",
      title: "Art-Directed Photography & Shoots",
      subtitle: "Showcase your real craft, team, and projects",
      description: "Generic stock photography kills trust. We come to your job site or workshop to shoot high-impact, art-directed photography. From crisp close-ups of your workmanship to professional team portraits and action shots of your machinery in action, custom imagery immediately positions your business as the premium choice in Melbourne.",
      deliverables: [
        "On-site half-day or full-day photography shoot",
        "High-resolution color-graded image library",
        "Optimized web-ready images for instant page load",
        "Social media & Google profile visual assets"
      ],
      icon: Camera,
      imageSrc: "https://img.b2bpic.net/free-photo/front-view-artist-apron-holding-retro-camera_23-2148372208.jpg"
    },
    {
      id: "web-design",
      title: "User-Centered Interfaces & Web Design",
      subtitle: "Turn site visitors into phone calls & quote forms",
      description: "Your website is your 24/7 sales representative. We build custom, mobile-first websites designed specifically around customer behavior. Fast loading, clear trade service descriptions, prominent click-to-call buttons, and simple quote request forms ensure local Melbourne clients get the info they need and contact you immediately.",
      deliverables: [
        "100% custom mobile-first responsive web design",
        "1-click phone & SMS contact integration",
        "Clear service breakdowns & job gallery layouts",
        "Ultra-fast performance & Melbourne hosting"
      ],
      icon: Layout,
      imageSrc: "https://img.b2bpic.net/free-photo/laptop-calculator-pencil-scissor-cell-phone-wireless-speaker-ebook-reader-wooden-desk_23-2147916438.jpg"
    },
    {
      id: "google-profile",
      title: "Google Business Profile Setup & Care",
      subtitle: "Get found first on Google Maps & local searches",
      description: "When Melbourne homeowners search 'electrician near me' or 'landscaper Bayside', the Google Map Pack is where they click. We setup, verify, optimize, and manage your Google Business Profile with targeted categories, job photos, service areas, and review generation strategies.",
      deliverables: [
        "Profile creation, verification & setup",
        "Targeted suburb & service area mapping",
        "Optimized business description & service tags",
        "Review request system & ongoing profile updates"
      ],
      icon: Search,
      imageSrc: "https://img.b2bpic.net/free-photo/high-angle-friends-holding-smartphones_23-2150233621.jpg"
    },
    {
      id: "local-seo",
      title: "Melbourne Suburbs Local SEO",
      subtitle: "Rank for high-intent Melbourne trade searches",
      description: "We optimize your site structure and page copy for the specific Melbourne suburbs and trade keywords your ideal customers search for. No spammy tricks—just clean, search-engine-friendly structure that builds long-term organic visibility.",
      deliverables: [
        "Melbourne trade keyword research",
        "On-page meta tags & schema markups",
        "Suburb landing page structure",
        "Google Search Console & analytics tracking"
      ],
      icon: Globe,
      imageSrc: "https://img.b2bpic.net/free-vector/seo-control-panel-concept-hand-presses-button-control-panel-seo_1284-42051.jpg"
    },
    {
      id: "ongoing-care",
      title: "Ongoing Website Care & Maintenance",
      subtitle: "Zero stress maintenance & unlimited updates",
      description: "You have a business to run—you shouldn't have to worry about software updates, server uptime, or fixing broken links. Our ongoing care plan covers hosting, security monitoring, regular backups, and content updates whenever you add a new project or service.",
      deliverables: [
        "Fast Australian cloud hosting & SSL certificate",
        "Daily automated backups & security protection",
        "Content & photo updates included",
        "Direct email & phone support in Melbourne"
      ],
      icon: ShieldCheck,
      imageSrc: "https://img.b2bpic.net/free-photo/it-employees-startup-office-working-computer-desks_482257-125003.jpg"
    }
  ];

  return (
    <div className="w-content-width mx-auto px-4 md:px-0 py-12 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-7xl font-extrabold text-foreground tracking-tight">
          Services Built to Win Jobs
        </h1>
        <p className="text-lg text-foreground/75 leading-relaxed">
          From art-directed photo shoots to user-centered website interfaces and Google Business Profile management, we provide everything local Melbourne businesses need to grow.
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-16">
        {detailedServices.map((service, idx) => (
          <div 
            key={service.id} 
            className={`card p-8 md:p-12 rounded-3xl border border-foreground/10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-foreground/10 text-xs font-bold text-foreground">
                <service.icon className="size-4 text-foreground" />
                <span>{service.subtitle}</span>
              </div>
              
              <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                {service.title}
              </h2>
              
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                {service.description}
              </p>

              <div className="pt-2 space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-bold text-foreground/60">Key Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-foreground">
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-foreground shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button text="Get a Free Mock-Up" href="/contact" variant="primary" animate={false} />
              </div>
            </div>

            <div className="h-72 md:h-96 rounded-2xl overflow-hidden bg-foreground/5 border border-foreground/10">
              <img 
                src={service.imageSrc} 
                alt={service.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="p-10 md:p-16 rounded-3xl bg-foreground text-background text-center space-y-6">
        <h2 className="text-3xl md:text-5xl font-extrabold text-background tracking-tight">
          Not sure which service you need?
        </h2>
        <p className="text-base md:text-lg text-background/80 max-w-xl mx-auto">
          Request a free website mock-up. We will assess your current online presence and show you exactly what your business could look like online.
        </p>
        <div className="pt-4 flex justify-center">
          <Button text="Claim Your Free Mock-Up" href="/contact" variant="secondary" animate={false} />
        </div>
      </div>

    </div>
  );
}
