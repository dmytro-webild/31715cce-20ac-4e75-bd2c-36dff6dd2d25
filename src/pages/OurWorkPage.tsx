import Button from "@/components/ui/Button";
import { TrendingUp, CheckCircle } from "lucide-react";

export default function OurWorkPage() {
  const projects = [
    {
      title: "Landscaping & Outdoor Living Showcase",
      location: "Brighton & Bayside Melbourne",
      category: "Landscaping & Garden Design",
      challenge: "Relying purely on Instagram DMs and word of mouth. Quotes were disorganized and high-value Melbourne homeowners were hard to capture.",
      solution: "Art-directed shoot of completed paving, timber decking, and garden transformations, combined with a user-centered instant project cost calculator.",
      results: [
        "+240% increase in Google Map enquiries",
        "Average project lead value doubled",
        "#1 Google ranking for local landscaping keywords"
      ]
    },
    {
      title: "Electrical & Solar Solutions Showcase",
      category: "Electricians & Solar Installers",
      location: "Cheltenham & South East Melbourne",
      challenge: "No website. Competitors were winning all local Google searches for emergency switchboard upgrades and EV charger installations.",
      solution: "High-speed mobile website with 1-tap call button, Google Profile verification, and suburb landing pages covering 14 South East Melbourne suburbs.",
      results: [
        "From 0 to 45+ organic monthly job calls",
        "Top 3 Google Map Pack in service area",
        "Streamlined online booking system"
      ]
    },
    {
      title: "Auto Detailing & Paint Protection Showcase",
      category: "Car Detailers & Ceramic Coating",
      location: "Richmond & Inner East Melbourne",
      challenge: "Word of mouth reached a plateau. Hard to demonstrate why premium ceramic coating packages were worth 3x cheap car washes.",
      solution: "Visual photography shoot capturing glossy paint reflections, user-centered package breakdown, and direct online slot booking.",
      results: [
        "Booked out 3 weeks in advance",
        "+180% growth in high-end ceramic packages",
        "Professional brand presence trusted by luxury car owners"
      ]
    },
    {
      title: "Carpentry & Home Building Showcase",
      category: "Carpentry & Renovations",
      location: "Northcote & Northern Suburbs Melbourne",
      challenge: "Relying on builder referrals. Wanted direct homeowner renovation jobs for higher profit margins.",
      solution: "Clean portfolio showcase featuring high-res before/after project sliders and clear process explanation.",
      results: [
        "12 direct homeowner extension enquiries in Month 1",
        "Zero reliance on third-party subcontractor brokers"
      ]
    },
    {
      title: "Plumbing & Emergency Gasfitters Showcase",
      category: "Plumbers & Gasfitters",
      location: "Hawthorn & Eastern Suburbs Melbourne",
      challenge: "Losing out on high-urgency local Google searches for hot water replacements and blocked drains to big corporate plumbing networks.",
      solution: "Ultra-fast mobile site with 1-tap emergency dispatch button, online quote request, and automated SMS confirmation.",
      results: [
        "+190% boost in high-margin emergency service calls",
        "Top 3 rank across 12 Eastern suburbs"
      ]
    },
    {
      title: "HVAC & Air Conditioning Showcase",
      category: "HVAC & Air Conditioning",
      location: "Essendon & North West Melbourne",
      challenge: "Outdated brand online. Difficulty converting seasonal split-system HVAC enquiries into booked installations.",
      solution: "Custom web app with interactive seasonal cooling/heating selector, Google Business Profile optimization, and automated review collection.",
      results: [
        "5.0 star rating maintained across 60+ Google reviews",
        "#1 local map ranking for split-system installation"
      ]
    }
  ];

  return (
    <div className="w-content-width mx-auto px-4 md:px-0 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl md:text-7xl font-extrabold text-foreground tracking-tight">
          Our Recent Melbourne Work
        </h1>
        <p className="text-lg text-foreground/75 leading-relaxed">
          See how local Melbourne tradies, landscapers, electricians, and detailers evolved beyond word of mouth with custom websites and Google profiles.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-12">
        {projects.map((project, idx) => (
          <div key={idx} className="card p-8 md:p-12 rounded-3xl border border-foreground/10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-foreground/60">{project.location}</span>
                </div>

                <h2 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
                  {project.title}
                </h2>

                <div className="space-y-3 text-sm text-foreground/80">
                  <p><strong>The Challenge:</strong> {project.challenge}</p>
                  <p><strong>Our Solution:</strong> {project.solution}</p>
                </div>

                <div className="pt-2 space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-foreground/60 flex items-center gap-1.5">
                    <TrendingUp className="size-4 text-emerald-600" />
                    <span>Real Measured Results</span>
                  </h4>
                  <ul className="space-y-2">
                    {project.results.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <CheckCircle className="size-4 text-emerald-600 shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Button text="Get a Similar Mock-Up" href="/contact" variant="primary" animate={false} />
                </div>
              </div>

              <div className="lg:col-span-5 h-72 md:h-96 rounded-2xl p-8 border border-foreground/10 bg-linear-to-br from-card via-foreground/5 to-card flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-primary-cta text-primary-cta-text font-bold text-xs uppercase tracking-wider">
                    Case Study 0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-foreground/50">{project.location}</span>
                </div>

                <div className="space-y-3 my-auto">
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/50">Key Measured Impact</p>
                  <p className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
                    {project.results[0]}
                  </p>
                </div>

                <div className="pt-4 border-t border-foreground/10 flex items-center justify-between text-xs text-foreground/60">
                  <span>Evlo Digital Build</span>
                  <span>Melbourne VIC</span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="p-10 md:p-14 rounded-3xl bg-card border border-foreground/10 text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
          Ready to put your Melbourne business on the map?
        </h2>
        <p className="text-base text-foreground/75 max-w-xl mx-auto">
          We will build a free, custom website preview for your business so you can see the quality before deciding.
        </p>
        <div className="pt-2 flex justify-center">
          <Button text="Get Your Free Mock-Up" href="/contact" variant="primary" animate={false} />
        </div>
      </div>

    </div>
  );
}
