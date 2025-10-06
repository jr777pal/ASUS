import React from "react";

const TermsOfService = () => (
  <section className="min-h-screen bg-gradient-dark py-20 px-6 text-white">
    <div className="max-w-3xl mx-auto bg-card/60 rounded-xl p-10 shadow-lg border border-border">
      <h1 className="text-4xl font-bold mb-6 text-rgb-primary">Terms of Service</h1>
      <p className="mb-4 text-muted-foreground">
        Welcome to ASUS Gaming Service Center. By accessing or using our website and services, you agree to the following terms and conditions.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">1. Service Eligibility</h2>
      <p className="mb-4 text-muted-foreground">
        Our services are available to users who are at least 18 years old. By using our services, you confirm that you meet this requirement.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">2. Service Process</h2>
      <p className="mb-4 text-muted-foreground">
        All repairs and upgrades are performed by certified technicians using genuine parts. Service timelines may vary depending on the issue.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">3. User Responsibilities</h2>
      <ul className="list-disc pl-6 mb-4 text-muted-foreground">
        <li>Provide accurate information during booking and communication.</li>
        <li>Backup your data before submitting your device for service.</li>
        <li>Collect your device within the specified time after service completion.</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">4. Warranty & Liability</h2>
      <p className="mb-4 text-muted-foreground">
        We offer a limited warranty on repairs and parts as specified at the time of service. We are not responsible for data loss or damages not related to our service.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">5. Changes to Terms</h2>
      <p className="mb-4 text-muted-foreground">
        We reserve the right to update these terms at any time. Continued use of our services constitutes acceptance of the revised terms.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">6. Contact</h2>
      <p className="mb-4 text-muted-foreground">
        For any questions regarding these Terms of Service, please contact us at <a href="mailto:service@asus-gaming.in" className="text-rgb-primary underline">service@asus-gaming.in</a>.
      </p>
      <p className="mt-8 text-sm text-muted-foreground">Last updated: October 5, 2025</p>
    </div>
  </section>
);

export default TermsOfService;