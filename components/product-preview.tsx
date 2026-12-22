import { AudioLines, Check, CircleHelp, Clock3, FileText, ListChecks, ShieldCheck, Sparkles } from "lucide-react";

export function ProductPreview() {
  return (
    <div className="preview-wrap" aria-label="Conceptual preview of a MeetFlow meeting review screen">
      <div className="preview-orbit" aria-hidden="true" />
      <div className="product-window">
        <div className="window-bar">
          <div className="window-brand"><span className="brand-mark"><AudioLines size={12} /></span>MeetFlow <span style={{ color: "#8794a8", fontWeight: 450 }}>concept</span></div>
          <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className="preview-body">
          <aside className="preview-sidebar" aria-label="Conceptual product navigation">
            <p className="side-label">Workspace</p>
            <div className="side-item"><FileText size={12} /> Meetings</div>
            <div className="side-item active"><Sparkles size={12} /> Review queue</div>
            <div className="side-item"><ListChecks size={12} /> Follow-ups</div>
            <p className="side-label" style={{ marginTop: 22 }}>Workspace</p>
            <div className="side-item"><ShieldCheck size={12} /> Approvals</div>
          </aside>
          <div className="preview-content">
            <div className="preview-kicker">MEETING REVIEW · SAMPLE</div>
            <h2 className="preview-title">Northstar discovery</h2>
            <div className="meeting-row">
              <div className="meeting-meta"><span className="meeting-icon"><AudioLines size={13} /></span><span>Customer discovery · 32 min</span></div>
              <span className="status-pill">Needs your review</span>
            </div>
            <div className="insight-grid">
              <div className="insight-tile">
                <div className="tile-heading"><FileText size={11} /> Summary</div>
                <div className="tile-copy">Team is evaluating options for a multi-office rollout.</div>
              </div>
              <div className="insight-tile">
                <div className="tile-heading"><Sparkles size={11} /> Decision</div>
                <div className="tile-copy">Share a tailored proposal for 3 locations.</div>
              </div>
              <div className="insight-tile wide">
                <div className="tile-heading"><ListChecks size={11} /> Suggested follow-up</div>
                <div className="action-line"><span>Send rollout proposal</span><span><Clock3 size={9} /> Due Friday</span></div>
                <div className="action-line"><span>Owner: Morgan Lee</span><span>Review before sync</span></div>
              </div>
            </div>
            <div className="preview-footnote"><CircleHelp size={10} style={{ verticalAlign: "-2px" }} /> Sample content for illustration. No recording or CRM is connected.</div>
          </div>
        </div>
      </div>
      <div className="floating-note"><Check size={14} /> Human approval stays in control</div>
    </div>
  );
}