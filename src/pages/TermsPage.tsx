export default function TermsPage() {
  return (
    <div className="w-content-width mx-auto px-4 md:px-0 pt-28 md:pt-32 pb-12 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sm text-foreground/60">
          Last updated: December 2026 | Evlo Digital (ABN 74 576 360 949)
        </p>
      </div>

      <div className="card p-8 md:p-12 rounded-3xl border border-foreground/10 space-y-6 text-sm md:text-base text-foreground/80 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Evlo Digital website (evlodigital.com) or engaging our web design, photography, or Google Business Profile services, you agree to be bound by these Terms of Service. These terms are governed by the laws of Victoria, Australia.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">2. Services & Free Mock-Up Offer</h2>
          <p>
            Evlo Digital provides digital services including website development, art-directed photography, user-interface design, local SEO, and Google Business Profile management for local businesses.
          </p>
          <p>
            Our "Free Custom Mock-Up" offer is provided free of charge with no obligation to purchase. Evlo Digital retains copyright over design concepts created during the mock-up phase until a formal service agreement is executed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">3. Intellectual Property Rights</h2>
          <p>
            Upon full payment for completed projects, clients receive ownership rights to their custom website design, content, and delivered photography assets. Evlo Digital reserves the right to display completed projects in our digital portfolio and case studies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">4. Service Warranties & Guarantees</h2>
          <p>
            We build websites using industry best practices and optimize Google profiles according to current guidelines. While we implement strategies designed to maximize local visibility, search engine rankings and third-party platform algorithm changes cannot be guaranteed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">5. Contact Information</h2>
          <p>
            If you have any questions regarding these Terms of Service, please contact: <br />
            <strong>Evlo Digital</strong><br />
            Email: <a href="mailto:admin@evlodigital.com" className="underline">admin@evlodigital.com</a><br />
            ABN: 74 576 360 949<br />
            Melbourne, Victoria, Australia
          </p>
        </section>

      </div>
    </div>
  );
}
