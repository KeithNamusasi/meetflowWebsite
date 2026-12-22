import { Info } from "lucide-react";

export function ConceptNotice({ children }: { children: React.ReactNode }) {
  return <div className="status-banner"><Info size={17} />{children}</div>;
}