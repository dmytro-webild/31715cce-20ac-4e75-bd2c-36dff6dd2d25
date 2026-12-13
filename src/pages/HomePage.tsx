import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import FaqTabbedAccordion from "@/components/sections/faq/FaqTabbedAccordion";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Hero Work Scroll Stack */}
      <HeroWorkScrollStack
        tag="Websites & Google for Local Businesses"
        title="Evolve your business"
        titleHighlight="online"
        description="We build professional websites and sort your Google profile, so local customers can find you, trust you and contact you."
        descriptionMuted="Built for Melbourne local businesses. No jargon. No complicated process."
        primaryButton={{
          text: "Get a Free Mock-Up",
          href: "/contact"
        }}
        secondaryButton={{
          text: "See Our Work",
          href: "/our-work"
        }}
        sectionTag="Trust Points & Proof"
        sectionTitle="Melbourne Based. Websites Built for Local Businesses."
        sectionDescription="Google Profile sorted & ongoing care included so you can focus on running your business."
        items={[
          {
            title: "Landscaping & Garden Design",
            description: "Brighton & Bayside Melbourne. +240% Google Map Enquiries with instant quote estimator.",
            tag: "Landscaping",
            location: "Brighton, VIC",
            metric: "+240% Google Leads",
            feature: "Instant Estimator"
          },
          {
            title: "Electrical & Solar Solutions",
            description: "South East Melbourne. Top 3 Google Map Pack with 1-tap call button and suburb landing pages.",
            tag: "Electricians",
            location: "Cheltenham, VIC",
            metric: "Top 3 Google Rank",
            feature: "1-Tap Call Button"
          },
          {
            title: "Car Detailing & Paint Protection",
            description: "Richmond VIC. 35+ monthly web leads with user-centered ceramic coating package gallery.",
            tag: "Car Detailers",
            location: "Richmond, VIC",
            metric: "35+ Monthly Leads",
            feature: "Package Gallery"
          },
          {
            title: "Plumbing & Gasfitting",
            description: "Hawthorn & Eastern Suburbs. +190% local search leads with instant emergency booking.",
            tag: "Plumbers",
            location: "Hawthorn, VIC",
            metric: "+190% Search Leads",
            feature: "Online Booking"
          },
          {
            title: "Carpentry & Home Building",
            description: "Northcote & Northern Suburbs. 12 direct homeowner renovation jobs per month.",
            tag: "Carpentry & Builders",
            location: "Northcote, VIC",
            metric: "12 Direct Jobs/mo",
            feature: "Project Portfolio"
          },
          {
            title: "HVAC & Air Conditioning",
            description: "Essendon & North West Melbourne. 5.0 Google rating & suburb-focused landing pages.",
            tag: "HVAC & Air Con",
            location: "Essendon, VIC",
            metric: "#1 Suburb Ranking",
            feature: "Suburb Landing Pages"
          }
        ]}
        textAnimation="fade"
      />

      {/* 2. Testimonial / Problem Trust Card */}
      <TestimonialTrustCard
        quote="“Word of mouth has a ceiling. Marketing doesn’t.”"
        rating={5}
        author="Word of mouth is a great way to grow, but relying on it alone limits how many people can find your business. Without a website, customers searching on Google have nowhere to see your work, learn about your services or easily contact you."
        avatars={[
          { name: "Tradies & Builders" },
          { name: "Landscapers" },
          { name: "Electricians" },
          { name: "Plumbers" },
          { name: "Detailers" }
        ]}
        textAnimation="fade"
      />

      {/* 3. Features Bento Grid CTA */}
      <FeaturesBentoGridCta
        tag="Services Built for Local Growth"
        title="Art-Directed Shoots & User-Centered Interfaces"
        description="Everything your trade or local business needs to establish a strong online presence, build instant customer trust, and win consistent jobs."
        features={[
          {
            title: "Art-Directed Photography & Shoots",
            description: "High-impact visual shoots of your real work, crew, equipment, and finished job sites. Custom imagery builds immediate trust so you stand out from generic stock photos."
          },
          {
            title: "User-Centered Interfaces & Web Design",
            description: "Custom-built, fast-loading websites engineered around local customer behavior. Clear call-to-actions, effortless mobile navigation, and seamless quote request forms."
          },
          {
            title: "Google Business Profile Setup & Care",
            description: "We setup, verify, and continuously optimize your Google Business Profile so local homeowners searching on Google Maps find your business first."
          },
          {
            title: "Melbourne Suburbs Local SEO",
            description: "Targeted local search optimization designed for Melbourne trade & service keywords so you rank in your primary service areas."
          }
        ]}
        ctaButton={{
          text: "Explore All Services",
          href: "/services"
        }}
        textAnimation="fade"
      />

      {/* 4. FAQ Tabbed Accordion */}
      <FaqTabbedAccordion
        tag="FAQ"
        title="Frequently Asked Questions"
        description="Got questions about our website builds, Google Business Profile care, or free mockup process? We have simple answers."
        categories={[
          {
            name: "Free Mock-Up",
            items: [
              {
                question: "How does the free mockup work?",
                answer: "Tell us a bit about your business, trade, and service areas. We design a visual mobile and desktop website preview for free, with no obligation to purchase."
              },
              {
                question: "Are there any hidden fees?",
                answer: "No hidden fees. We provide simple, transparent pricing for site creation and ongoing care with no long-term lock-in."
              }
            ]
          },
          {
            name: "Websites & Care",
            items: [
              {
                question: "What is included in ongoing care?",
                answer: "Fast Australian cloud hosting, SSL security, daily backups, and regular content updates whenever you need them."
              },
              {
                question: "Do I need to supply my own photos?",
                answer: "We offer art-directed photography shoots on location in Melbourne, so you don't need stock photos or low-quality phone snapshots."
              }
            ]
          },
          {
            name: "Google Profile",
            items: [
              {
                question: "How do you help with Google Maps?",
                answer: "We set up, verify, and optimize your Google Business Profile for Melbourne service suburbs so nearby customers find you when searching for local trades."
              }
            ]
          }
        ]}
        cta={{
          name: "Evlo Digital",
          role: "Melbourne VIC",
          buttonText: "Get a Free Mock-Up",
          buttonHref: "/contact"
        }}
        textAnimation="fade"
      />

      {/* 5. Contact Split Form Parallax */}
      <ContactSplitFormParallax
        tag="100% Free & No Obligation"
        title="Get Your Free Website Mock-Up"
        description="Tell us a little bit about your local business. We will design a custom visual mockup of what your new site could look like on mobile & desktop — completely free."
        inputs={[
          { name: "name", type: "text", placeholder: "Your Name", required: true },
          { name: "businessName", type: "text", placeholder: "Business Name", required: true },
          { name: "tradeIndustry", type: "text", placeholder: "Trade / Industry (e.g. Plumber)", required: true },
          { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
          { name: "email", type: "email", placeholder: "Email Address", required: true }
        ]}
        textarea={{
          name: "details",
          placeholder: "Do you have an existing website or social page? Tell us about your service suburbs...",
          rows: 3,
          required: false
        }}
        buttonText="Request Free Mock-Up"
        ctaLinks={[
          { label: "admin@evlodigital.com", icon: "mail", href: "mailto:admin@evlodigital.com" },
          { label: "Melbourne, VIC", icon: "map-pin", href: "/contact" }
        ]}
        textAnimation="fade"
      />
    </div>
  );
}
