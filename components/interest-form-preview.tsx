import { ArrowRight } from "lucide-react";

type InterestFormPreviewProps = {
  mode: "contact" | "early-access";
};

export function InterestFormPreview({ mode }: InterestFormPreviewProps) {
  const isEarlyAccess = mode === "early-access";

  return (
    <section className="form-preview" aria-labelledby="form-title">
      <h2 id="form-title">{isEarlyAccess ? "Early access registration" : "Contact MeetFlow"}</h2>
      <p>This form preview is not connected to a submission service. Nothing entered here is sent or saved.</p>
      <div className="form-grid form-disabled" aria-disabled="true">
        {isEarlyAccess ? <label className="field">Business name<input disabled placeholder="Your organization" /></label> : null}
        <label className="field">{isEarlyAccess ? "Full name" : "Name"}<input disabled placeholder="Your name" /></label>
        <label className="field full">Business email<input disabled type="email" placeholder="you@company.com" /></label>
        {isEarlyAccess && <>
          <label className="field">Industry<select disabled defaultValue=""><option value="">Select an industry</option><option>Sales</option><option>Consulting</option><option>Real estate</option><option>Customer success</option><option>Agency</option><option>Other</option></select></label>
          <label className="field">Team size<select disabled defaultValue=""><option value="">Select team size</option><option>1-10</option><option>11-50</option><option>51-200</option><option>201+</option></select></label>
          <label className="field">Current CRM<input disabled placeholder="Optional" /></label>
          <label className="field full">Biggest meeting follow-up challenge<textarea disabled placeholder="What tends to get lost after a meeting?" /></label>
        </>}
        {!isEarlyAccess && <label className="field full">Message<textarea disabled placeholder="How can we help?" /></label>}
      </div>
      <button className="button button-primary form-submit" type="button" disabled><span>{isEarlyAccess ? "Register interest" : "Send message"}</span><ArrowRight size={15} /></button>
      <p className="form-note">{isEarlyAccess ? "Early access is not open yet. Registration will be enabled when a secure submission channel is available." : "There is no public company email or address at this time. The contact form will be enabled when a secure submission channel is available."}</p>
    </section>
  );
}