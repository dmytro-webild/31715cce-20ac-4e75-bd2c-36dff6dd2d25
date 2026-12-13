export default function PrivacyPage() {
  return (
    <div className="w-content-width mx-auto px-4 md:px-0 pt-28 md:pt-32 pb-12 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-foreground/60">
          Last updated: December 2026 | Evlo Digital (ABN 74 576 360 949)
        </p>
      </div>

      <div className="card p-8 md:p-12 rounded-3xl border border-foreground/10 space-y-6 text-sm md:text-base text-foreground/80 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">1. Commitment to Privacy</h2>
          <p>
            Evlo Digital (ABN 74 576 360 949) is committed to protecting the privacy of our website visitors and clients in Melbourne, Victoria, and throughout Australia. This Privacy Policy outlines how we collect, use, manage, and safeguard personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">2. Information We Collect</h2>
          <p>We may collect personal information that you voluntarily provide to us when submitting enquiries or requesting a free website mock-up. This includes:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Full Name</li>
            <li>Business Name & Trade/Industry Category</li>
            <li>Contact Phone Number & Email Address</li>
            <li>Melbourne Service Region & Suburb Details</li>
            <li>Information regarding your current website or online presence</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">3. How We Use Your Information</h2>
          <p>The information we collect is used solely for the following business purposes:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Designing and delivering your requested custom website mock-up</li>
            <li>Communicating with you regarding your enquiry and our digital services</li>
            <li>Providing web design, photography, and Google Business Profile management services</li>
            <li>Fulfilling legal and administrative requirements under Australian law</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">4. Disclosure & Data Security</h2>
          <p>
            We strictly do not sell, rent, or trade your personal information to third parties or data brokers. Your information is stored securely in password-protected systems. Access is restricted to authorized personnel who require the information to perform their duties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">5. Your Rights & Contact Information</h2>
          <p>
            You have the right to request access to any personal information we hold about you or ask us to update or delete your information at any time.
          </p>
          <p className="pt-2">
            For privacy inquiries or requests, please email us directly at: <br />
            <strong>Evlo Digital</strong><br />
            Email: <a href="mailto:admin@evlodigital.com" className="underline">admin@evlodigital.com</a><br />
            ABN: 74 576 360 949<br />
            Location: Melbourne, Victoria, Australia
          </p>
        </section>

      </div>
    </div>
  );
}
