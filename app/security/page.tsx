import type { Metadata } from "next";
import { Database, Eye, KeyRound, LockKeyhole, ShieldCheck, Trash2, UserCheck } from "lucide-react";
import { ConceptNotice } from "@/components/concept-notice";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Trust & security",
  description: "MeetFlow's intended privacy and security principles, with transparent disclosure of controls that are not yet implemented.",
};

const principles = [
  [UserCheck, "User-controlled access", "Access controls are a design requirement. No live account or workspace access system is currently available."],
  [Eye, "Participant consent", "Organizations should obtain appropriate participant consent and follow applicable recording rules before capturing a meeting."],
  [LockKeyhole, "Careful recording handling", "Secure handling is a requirement for any future service. There is no live recording storage or processing service today."],
  [Database, "Customer information protection", "Customer data protection must be defined before the product handles real business information. No production data flow is currently available."],
  [KeyRound, "Controlled CRM permissions", "Any future CRM connection should use appropriately scoped permissions. No CRM connection is currently implemented."],
  [ShieldCheck, "Human approval", "The product direction requires people to review and approve proposed CRM changes before synchronization."],
  [Trash2, "Retention and deletion", "Retention and deletion policies must be established and communicated before real customer data is accepted."],
];

export default function SecurityPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Trust & security" title="Trust starts with being precise about what exists." description="MeetFlow is still in development. We are not claiming certifications, compliance status, production security controls, or live integrations that have not been verified and implemented." />
      <section className="page-content section-white"><div className="container">
        <div style={{ maxWidth: 850, marginBottom: 36 }}><ConceptNotice>Do not upload recordings or sensitive customer information to this website. There is no live product service or data submission system connected here.</ConceptNotice></div>
        <div className="security-grid">{principles.map(([Icon, title, text]) => <article className="security-item" key={title as string}><Icon size={19} /><div><h3>{title as string}</h3><p>{text as string}</p></div></article>)}</div>
        <div style={{ marginTop: 30, color: "var(--muted)", fontSize: 12, lineHeight: 1.75 }}>Before a production launch, MeetFlow&apos;s data flows, access model, retention schedule, deletion process, and any applicable legal or regulatory commitments need to be documented and reviewed.</div>
      </div></section>
    </main>
  );
}