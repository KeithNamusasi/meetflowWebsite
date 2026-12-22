import type { Metadata } from "next";
import { Info, MessageSquareText } from "lucide-react";
import { InterestFormPreview } from "@/components/interest-form-preview";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for MeetFlow and a transparent preview of the planned contact form.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Contact" title="Start a conversation with MeetFlow." description="We want to hear what gets lost after your team's meetings. A public company email and connected contact channel have not been established yet." />
      <section className="page-content section-white"><div className="container form-layout">
        <div className="form-intro">
          <h2>Get in touch</h2>
          <p>MeetFlow is in development, and we’re shaping the product around real business workflows. The form shown here is a preview only.</p>
          <div className="contact-options">
            <div className="contact-option"><MessageSquareText size={17} /><div><strong>Product feedback</strong><span>Tell us what your team needs from a meeting follow-up workflow.</span></div></div>
            <div className="contact-option"><Info size={17} /><div><strong>No public inbox yet</strong><span>No company email, phone number, or office address has been published.</span></div></div>
          </div>
        </div>
        <InterestFormPreview mode="contact" />
      </div></section>
    </main>
  );
}