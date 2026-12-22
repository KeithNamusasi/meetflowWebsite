import { ArrowUpRight, Workflow } from "lucide-react";
import Link from "next/link";

const footerGroups = [
  { title: "Explore", links: [{ href: "/product", label: "Product" }, { href: "/how-it-works", label: "How it works" }, { href: "/solutions", label: "Solutions" }] },
  { title: "MeetFlow", links: [{ href: "/about", label: "About" }, { href: "/security", label: "Trust & security" }, { href: "/contact", label: "Contact" }] },
  { title: "Get involved", links: [{ href: "/early-access", label: "Early access" }, { href: "/contact", label: "Share feedback" }] },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark"><Workflow size={18} strokeWidth={2.2} /></span>
            MeetFlow
          </Link>
          <p>Turning meeting conversations into organized business context and meaningful next steps.</p>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="footer-heading">{group.title}</h2>
            <nav className="footer-links" aria-label={`${group.title} links`}>
              {group.links.map((link) => <Link key={link.href + link.label} href={link.href}>{link.label}</Link>)}
            </nav>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MeetFlow. Product concept.</span>
        <span className="footer-disclosure">MeetFlow is in development. Product views are conceptual; AI processing and CRM connections are not currently available.</span>
        <Link href="/early-access" aria-label="Request early access"><ArrowUpRight size={16} /></Link>
      </div>
    </footer>
  );
}