import type { Metadata } from "next";
import { ArrowRight, Compass, Link2, Sparkles } from "lucide-react";
import Link from "next/link";
import { ConceptNotice } from "@/components/concept-notice";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About MeetFlow",
  description: "Why MeetFlow is being designed to connect meeting conversations with structured business follow-through.",
};

const principles = [
  ["01", "Keep context connected", "Important customer detail should be useful after a meeting, not trapped in a recording or someone's memory."],
  ["02", "Make the next step visible", "Decisions, commitments, and ownership should be clear enough for a team to act on together."],
  ["03", "Put people in charge", "Automation should help people make better-informed decisions, with review and approval before records change."],
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero eyebrow="About MeetFlow" title="Business moves through conversations." description="MeetFlow is a product concept for helping teams carry the useful parts of a meeting into the work that follows." />
      <section className="page-content section-white">
        <div className="container content-columns">
          <div>
            <span className="eyebrow"><i className="eyebrow-dot" />Why we exist</span>
            <h2>Make the value of a conversation last beyond the call.</h2>
            <p>Businesses make decisions, discover customer needs, and make promises in meetings every day. Too often, those details are scattered across recordings, notes, inboxes, and CRM fields that never quite catch up.</p>
            <p>MeetFlow aims to connect those conversations to structured knowledge and thoughtful follow-through. The idea is simple: reduce the distance between what was said and what the business does next.</p>
            <ConceptNotice>MeetFlow is in development. This site describes the intended product direction; the service and its AI capabilities are not currently available.</ConceptNotice>
          </div>
          <div className="principle-list">
            {principles.map(([number, title, text]) => <article className="principle-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head"><span className="eyebrow"><i className="eyebrow-dot" />Mission & vision</span><h2>From conversation to execution, with care.</h2></div>
          <div className="feature-grid">
            <article className="feature-card"><span className="editorial-icon"><Compass size={18} /></span><h3>Our mission</h3><p>To help businesses turn conversations into structured knowledge and meaningful action.</p></article>
            <article className="feature-card"><span className="editorial-icon"><Link2 size={18} /></span><h3>Our vision</h3><p>A working world where important context travels with the customer relationship, and teams follow through with confidence.</p></article>
            <article className="feature-card"><span className="editorial-icon"><Sparkles size={18} /></span><h3>Our philosophy</h3><p>Technology can organize and suggest. People bring judgment, context, consent, and accountability.</p></article>
          </div>
        </div>
      </section>
      <section className="section section-white"><div className="container cta-band"><div><h2>Help shape the product direction.</h2><p>We’re interested in learning how teams keep meeting commitments from getting lost.</p></div><div className="cta-actions"><Link className="button button-primary" href="/early-access">Register interest <ArrowRight size={15} /></Link><Link className="button button-secondary" href="/contact">Contact</Link></div></div></section>
    </main>
  );
}