import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import { InterestFormPreview } from "@/components/interest-form-preview";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Early access",
  description: "Learn about the MeetFlow early access program and its currently non-submitting registration form preview.",
};

export default function EarlyAccessPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Early access" title="Help us build a better follow-through workflow." description="MeetFlow is not yet available. This page outlines the information an early access registration will request once a secure submission service is ready." />
      <section className="page-content section-white"><div className="container form-layout">
        <div className="form-intro">
          <h2>Registering interest</h2>
          <p>We plan to learn about your team, the systems you use, and what tends to fall through the cracks after a meeting. Your details will only be requested when we can handle them through a working, secure channel.</p>
          <div className="contact-options">
            <div className="contact-option"><Check size={17} /><div><strong>Business context</strong><span>Organization, industry, and team size.</span></div></div>
            <div className="contact-option"><Check size={17} /><div><strong>Workflow context</strong><span>Current CRM and your biggest follow-up challenge.</span></div></div>
            <div className="contact-option"><Info size={17} /><div><strong>No data is collected here</strong><span>This preview is disabled and does not transmit or store information.</span></div></div>
          </div>
        </div>
        <InterestFormPreview mode="early-access" />
      </div></section>
    </main>
  );
}