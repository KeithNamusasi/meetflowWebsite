import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ConceptNotice } from "@/components/concept-notice";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "How it works",
  description: "A five-stage overview of the intended MeetFlow meeting review and human-approved CRM workflow.",
};

const steps = [
  ["Upload a meeting recording", "The intended workflow begins with a recording provided by a team member, with the right to record and share confirmed first."],
  ["Process and analyze the conversation", "A planned analysis stage would organize the meeting content. Audio processing and AI analysis are not available in the current concept."],
  ["Generate a summary and insights", "A reviewable draft is intended to highlight customer needs, decisions, opportunities, commitments, and follow-up tasks."],
  ["Review and edit suggested changes", "People check the generated information, correct mistakes, and decide which CRM fields or follow-ups should change."],
  ["Approve before synchronization", "Only changes explicitly approved by a person are intended to move to a connected CRM. CRM synchronization is not currently implemented."],
];

export default function HowItWorksPage() {
  return (
    <main id="main">
      <PageHero eyebrow="How MeetFlow is intended to work" title="A clear path from a conversation to a considered next step." description="MeetFlow is planned as a five-stage workflow. Human review is built into the concept before any customer record is changed." />
      <section className="page-content section-white"><div className="container">
        <div className="steps-list">{steps.map(([title, text], index) => <article className="large-step" key={title}><span className="large-step-number">0{index + 1}</span><div><h2>{title}</h2><p>{text}</p>{index === 0 && <small>Participant consent and applicable recording rules remain the responsibility of the organization.</small>}</div></article>)}</div>
        <div style={{ maxWidth: 870, margin: "0 auto" }}><ConceptNotice>Illustrative workflow only. MeetFlow does not currently upload or transcribe recordings, generate AI insights, or synchronize CRM data.</ConceptNotice></div>
      </div></section>
      <section className="section"><div className="container cta-band"><div><h2>Explore the product concept.</h2><p>See how meeting insights and approval are intended to fit together.</p></div><div className="cta-actions"><Link className="button button-primary" href="/product">Explore product <ArrowRight size={15} /></Link><Link className="button button-secondary" href="/early-access">Register interest</Link></div></div></section>
    </main>
  );
}