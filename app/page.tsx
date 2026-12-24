import { ArrowRight, BriefcaseBusiness, Building2, Check, ClipboardCheck, Handshake, Headphones, Lightbulb, LockKeyhole, MessageSquareText, Mic2, Rocket, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import { ProductPreview } from "@/components/product-preview";
import { SectionHeading } from "@/components/section-heading";

const painPoints = [
  { icon: MessageSquareText, title: "Good context slips away", text: "Customer needs and important details get buried in recordings, notes, and busy inboxes." },
  { icon: ClipboardCheck, title: "Follow-through takes effort", text: "Owners, promises, and next steps are easy to miss when everyone moves to the next meeting." },
  { icon: Target, title: "Systems fall out of date", text: "CRM records rarely reflect the full conversation unless someone has time to update them." },
];

const capabilities = [
  { icon: Mic2, title: "Meeting understanding", text: "A planned workflow for bringing recordings into one place and finding the details that matter." },
  { icon: Sparkles, title: "Structured insights", text: "Designed to organize summaries, decisions, customer needs, commitments, and follow-ups." },
  { icon: ClipboardCheck, title: "Review before action", text: "Suggested updates are intended to be checked and edited by a person before CRM sync." },
];

const aiHelp = [
  { icon: Mic2, title: "Find the important details", text: "AI would help identify decisions, customer needs, promises, risks, and questions across a meeting instead of leaving them buried in a recording." },
  { icon: Sparkles, title: "Turn conversation into structure", text: "It would draft a readable summary and organize useful details into owners, next steps, opportunities, and CRM-ready suggestions." },
  { icon: ClipboardCheck, title: "Reduce manual follow-through", text: "By preparing the first draft of meeting notes and updates, AI would save routine work while people remain responsible for checking and approving what moves forward." },
];

const steps = [
  ["Bring it in", "Add a meeting recording to the workflow."],
  ["Find the signal", "Conversation details are organized into useful context."],
  ["Shape the follow-up", "Review suggested owners, dates, and CRM changes."],
  ["Approve the update", "A person decides what is ready to move forward."],
  ["Keep work moving", "Approved details can inform the next business step."],
];

const industries = [
  [BriefcaseBusiness, "Sales teams"], [Lightbulb, "Consultants"], [Building2, "Real estate"],
  [Headphones, "Customer success"], [Rocket, "Agencies"], [Handshake, "Business development"],
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i className="eyebrow-dot" />Meeting intelligence, with human oversight</span>
            <h1>Turn every meeting into <span>meaningful business action.</span></h1>
            <p>MeetFlow is being designed to turn meeting conversations into organized insights, customer commitments, and actionable follow-ups, with people reviewing every suggested CRM change.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/early-access">Request early access <ArrowRight size={16} /></Link>
              <Link className="button button-secondary" href="/product">Explore the product</Link>
            </div>
            <div className="honesty-note"><Check size={14} />MeetFlow is in development. This website shows the product direction, not a live transcription or CRM service.</div>
          </div>
          <ProductPreview />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading eyebrow="The overlooked work after a meeting" title="The conversation ends. The work doesn't." description="Every customer conversation creates context the business needs. But turning that context into dependable follow-through is still manual, fragmented work." />
          <div className="problem-grid">
            {painPoints.map(({ icon: Icon, title, text }) => <article className="editorial-item" key={title}><span className="editorial-icon"><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="A clearer path from talk to action" title="Meeting context, made useful." description="MeetFlow's planned capabilities connect what was discussed with what needs to happen next, while keeping people responsible for the final call." />
          <div className="feature-grid">
            {capabilities.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><span className="editorial-icon"><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div style={{ marginTop: 28 }}><Link className="button button-secondary" href="/product">See the planned product <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading eyebrow="How AI helps" title="Do less manual sorting. Keep more useful context." description="AI is intended to handle the repetitive work between a meeting and the next action—then put the results in front of people for review." />
          <div className="feature-grid">
            {aiHelp.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}><span className="editorial-icon"><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The MeetFlow workflow" title="From recording to reviewed next step." description="A simple five-stage concept keeps the meeting connected to the business system, without taking judgment away from the team." centered />
          <div className="workflow">
            {steps.map(([title, text], index) => <article className="workflow-step" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}><Link className="button button-secondary" href="/how-it-works">Explore each step <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Built for conversation-led work" title="Useful wherever relationships move business forward." description="MeetFlow is being shaped around teams that rely on the details behind a conversation, not just the calendar invite." />
          <div className="industry-list">{industries.map(([Icon, label]) => <div className="industry" key={label as string}><Icon size={16} />{label as string}</div>)}</div>
          <div style={{ marginTop: 21 }}><Link className="button button-secondary" href="/solutions">Find your team&apos;s use case <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container trust-band">
          <div><span className="eyebrow" style={{ color: "var(--cyan)" }}><i className="eyebrow-dot" style={{ background: "var(--cyan)" }} />People stay in control</span><h2>Helpful intelligence. Human decisions.</h2><p>MeetFlow&apos;s core product principle is review before sync. AI-generated insights and CRM changes are intended to be suggestions for a person to check, edit, and approve, not actions that happen behind the scenes.</p></div>
          <div className="trust-points">
            <div className="trust-point"><Check size={16} />Review and edit suggested updates before approval.</div>
            <div className="trust-point"><Check size={16} />Choose which customer information moves forward.</div>
            <div className="trust-point"><LockKeyhole size={16} />Security and privacy practices are being defined; no certifications or live integrations are claimed.</div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container cta-band">
          <div><h2>Help shape what comes next.</h2><p>We’re gathering interest from teams who want more reliable follow-through after meetings.</p></div>
          <div className="cta-actions"><Link className="button button-primary" href="/early-access">Register your interest <ArrowRight size={15} /></Link><Link className="button button-secondary" href="/about">Meet MeetFlow</Link></div>
        </div>
      </section>
    </main>
  );
}
