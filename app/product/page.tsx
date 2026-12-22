import type { Metadata } from "next";
import { AudioLines, Check, Clock3, FileText, ListChecks, Sparkles } from "lucide-react";
import Link from "next/link";
import { ConceptNotice } from "@/components/concept-notice";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Product",
  description: "Explore MeetFlow's planned meeting intake, insight review, action extraction, and human-approved CRM workflow.",
};

const capabilities = [
  [AudioLines, "Recording intake", "A planned starting point for bringing meeting recordings into a consistent review workflow."],
  [FileText, "Transcription and summary", "Intended to make the conversation easier to scan, with a summary that preserves key context."],
  [Sparkles, "Decisions and insights", "Designed to surface requirements, opportunities, decisions, and customer details for review."],
  [ListChecks, "Actions and commitments", "A structured view of follow-ups, owners, promises, and target dates discussed in the meeting."],
  [Clock3, "Suggested CRM changes", "Potential updates are organized as suggestions, rather than silently written into a customer record."],
  [Check, "Human approval", "A person should be able to review, edit, and approve changes before any future synchronization."],
] as const;

export default function ProductPage() {
  return (
    <main id="main">
      <PageHero eyebrow="MeetFlow product" title="A meeting workspace built around what happens next." description="The product vision connects meeting understanding with customer follow-through: clear context, useful suggestions, and deliberate approval before CRM changes." />
      <section className="section section-white"><div className="container product-showcase">
        <div><span className="eyebrow"><i className="eyebrow-dot" />A considered review experience</span><h2>One place to make sense of the conversation.</h2><p>MeetFlow is intended to give a team a readable summary of a meeting, the commitments made, and the changes that might belong in a CRM. The review step remains visible and deliberate.</p>
          <ul className="product-list">{["Meeting summaries", "Decisions and customer needs", "Owners and target dates", "Reviewable CRM suggestions"].map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
        </div>
        <div className="product-mock" aria-label="Conceptual meeting summary preview">
          <div className="mock-top"><strong>Meeting overview</strong><span className="mock-label"><Sparkles size={11} />Conceptual preview</span></div>
          <div className="mock-section"><h3><FileText size={13} />Summary</h3><p>The customer is exploring a coordinated rollout across three offices and needs a proposal that accounts for different team workflows.</p></div>
          <div className="mock-section"><h3><Sparkles size={13} />Decision & customer context</h3><p>Prepare a tailored proposal. Current process involves several disconnected tools.</p></div>
          <div className="mock-section"><h3><ListChecks size={13} />Suggested follow-up</h3><p>Send proposal draft · Suggested owner: account lead · Target: Friday</p></div>
          <div className="mock-section"><h3><Check size={13} />CRM update review</h3><p>Sample customer note · Needs human review before any future sync</p></div>
        </div>
      </div></section>
      <section className="section"><div className="container"><div className="section-head"><span className="eyebrow"><i className="eyebrow-dot" />Planned capabilities</span><h2>Designed around useful meeting intelligence.</h2><p>These are intended product capabilities, not currently available features.</p></div>
        <div className="feature-grid">{capabilities.map(([Icon, title, text]) => <article className="feature-card" key={title}><span className="editorial-icon"><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
        <div style={{ marginTop: 26 }}><ConceptNotice>No live audio upload, transcription, AI analysis, or CRM integration is currently available. The interface shown here is illustrative.</ConceptNotice></div>
      </div></section>
      <section className="section section-white"><div className="container cta-band"><div><h2>Interested in the product direction?</h2><p>Share what your team needs from the meeting-to-CRM workflow.</p></div><div className="cta-actions"><Link className="button button-primary" href="/early-access">Request early access</Link><Link className="button button-secondary" href="/how-it-works">How it works</Link></div></div></section>
    </main>
  );
}