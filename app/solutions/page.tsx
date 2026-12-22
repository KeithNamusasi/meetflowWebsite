import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import NextLink from "next/link";

export const metadata: Metadata = {
  title: "Solutions",
  description: "See how MeetFlow is being designed for sales, consulting, real estate, customer success, agency, and business development teams.",
};

const solutions = [
  ["Sales teams", "Keep discovery context, buying requirements, and agreed follow-ups together so handoffs and next steps are easier to track.", "A clearer record of what the customer asked for and what the team committed to."],
  ["Consultants", "Connect workshop discussions and client decisions to responsibilities, scope questions, and the next delivery milestone.", "Less context lost between the conversation and the work plan."],
  ["Real estate businesses", "Keep client preferences, property requirements, and promised follow-ups visible across conversations and team handoffs.", "More continuity in relationship-led work."],
  ["Customer success teams", "Capture customer goals, concerns, and agreed success actions so the next check-in can start with useful context.", "A more dependable thread from customer conversation to service follow-through."],
  ["Agencies", "Organize feedback, approvals, creative decisions, and client commitments from recurring project discussions.", "Fewer details buried in notes when teams move between accounts."],
  ["Business development", "Structure partner discussions, opportunity signals, and ownership so promising conversations have a clear next step.", "A practical record of intent, commitments, and follow-up."],
];

export default function SolutionsPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Solutions" title="For teams where the details of a conversation matter." description="MeetFlow is being shaped for relationship-led work across industries. The common challenge: carry useful meeting context into follow-through without adding another memory burden." />
      <section className="page-content section-white"><div className="container">
        {solutions.map(([title, text, payoff], index) => <article className="solution-row" key={title}><span className="solution-index">0{index + 1}</span><div><h2>{title}</h2><p>{text}</p><small>{payoff}</small></div></article>)}
        <p style={{ maxWidth: 720, color: "var(--muted)", fontSize: 12, lineHeight: 1.7, marginTop: 26 }}>These are intended use cases, not customer results or active deployments. MeetFlow is a product concept and is not currently available for business use.</p>
      </div></section>
      <section className="section"><div className="container cta-band"><div><h2>Does this sound like your team&apos;s day?</h2><p>We’re learning which post-meeting workflows matter most.</p></div><div className="cta-actions"><NextLink className="button button-primary" href="/early-access">Register interest</NextLink><NextLink className="button button-secondary" href="/contact">Contact</NextLink></div></div></section>
    </main>
  );
}