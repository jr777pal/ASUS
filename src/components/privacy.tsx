import React from "react";

const PrivacyPolicy = () => (
  <section className="min-h-screen bg-gradient-dark py-20 px-6 text-white">
    <div className="max-w-3xl mx-auto bg-card/60 rounded-xl p-10 shadow-lg border border-border">
      <h1 className="text-4xl font-bold mb-6 text-rgb-primary">Privacy Policy</h1>
      <p className="mb-4 text-muted-foreground">
        <strong>Last updated:</strong> October 5, 2025
      </p>
      <p className="mb-4">
        At ASUS Gaming Service Center, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Information We Collect</h2>
      <ul className="list-disc ml-6 mb-4 text-muted-foreground">
        <li>Personal identification information (Name, email address, phone number, etc.)</li>
        <li>Laptop details and service requests</li>
        <li>Usage data and cookies</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">How We Use Your Information</h2>
      <ul className="list-disc ml-6 mb-4 text-muted-foreground">
        <li>To provide and improve our services</li>
        <li>To contact you regarding your service requests</li>
        <li>To send important updates and promotional offers</li>
        <li>To comply with legal obligations</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Information Sharing</h2>
      <p className="mb-4">
        We do not sell or share your personal information with third parties except as required by law or to provide our services (such as with authorized service partners).
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Your Rights</h2>
      <p className="mb-4">
        You have the right to access, update, or delete your personal information. To exercise these rights, please contact us at <a href="mailto:service@asus-gaming.in" className="text-rgb-primary underline">service@asus-gaming.in</a>.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Security</h2>
      <p className="mb-4">
        We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Changes to This Policy</h2>
      <p className="mb-4">
        We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-2 text-rgb-secondary">Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:service@asus-gaming.in" className="text-rgb-primary underline">service@asus-gaming.in</a>.
      </p>
    </div>
  </section>
);

export default PrivacyPolicy;