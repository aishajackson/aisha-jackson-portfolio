import { useEffect, type ReactNode } from "react";
import { socials } from "../../data/content";
import { perspectives, type PerspectiveId } from "../../data/perspectives";
import ArrowIcon from "./ArrowIcon";
import ExternalLink from "./ExternalLink";
import PerspectiveLink from "./PerspectiveLink";
import "./PortfolioShell.css";

type PortfolioShellProps = {
  perspective: PerspectiveId;
  onNavigate: (id: PerspectiveId) => void;
  children: ReactNode;
};

// `before` and `after` are visually hidden on small screens.
const navItems: {
  id: PerspectiveId;
  before: string;
  label: string;
  after?: string;
}[] = [
  { id: "engineer", before: "The ", label: "engineer" },
  { id: "creative", before: "The ", label: "creative" },
  { id: "community", before: "The ", label: "community", after: " builder" },
];

const socialHref = (label: string) =>
  socials.find((social) => social.label === label)?.href;

const PortfolioShell = ({
  perspective,
  onNavigate,
  children,
}: PortfolioShellProps) => {
  useEffect(() => {
    // The previous site linked to a #contact section.
    if (window.location.hash === "#contact") {
      document.getElementById("contact")?.focus();
    }
  }, []);

  return (
    <div className="shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // Keep the URL hash, which records the selected Engineer tab.
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>

      <header>
        <div className="masthead gutter">
          <PerspectiveLink
            to="home"
            onNavigate={onNavigate}
            className="brand"
            isCurrent={perspective === "home"}
          >
            <svg
              className="brand-mark"
              viewBox="0 0 32 32"
              aria-hidden="true"
              focusable="false"
            >
              <ellipse cx="16" cy="16" rx="9.5" ry="14" transform="rotate(38 16 16)" />
              <ellipse
                className="brand-mark-accent"
                cx="16"
                cy="16"
                rx="9.5"
                ry="14"
                transform="rotate(-38 16 16)"
              />
            </svg>
            <span className="brand-name">
              Aisha <br />
              Jackson.
            </span>
          </PerspectiveLink>
          <div className="masthead-links">
            <ExternalLink
              className="masthead-link"
              href={socialHref("LinkedIn")}
            >
              LinkedIn
            </ExternalLink>
            <a
              id="contact"
              className="masthead-link masthead-contact"
              href={socialHref("Email")}
            >
              Let’s connect <ArrowIcon />
            </a>
          </div>
        </div>

        <nav className="perspective-nav gutter" aria-label="Perspectives">
          {navItems.map((item) => (
            <PerspectiveLink
              key={item.id}
              to={item.id}
              onNavigate={onNavigate}
              className="perspective-link"
              isCurrent={perspective === item.id}
            >
              <span>
                <span className="nav-extra">{item.before}</span>
                <span className="nav-label">{item.label}</span>
                {item.after && <span className="nav-extra">{item.after}</span>}
              </span>
              <ArrowIcon />
            </PerspectiveLink>
          ))}
        </nav>
      </header>

      <p className="sr-only" aria-live="polite">
        {perspectives[perspective].documentTitle}
      </p>

      <main id="main" className="shell-main gutter" tabIndex={-1}>
        {children}
      </main>

      <footer className="shell-footer gutter">
        <p>© Aisha Jackson · Atlanta, GA</p>
        <ExternalLink href={socialHref("GitHub")}>GitHub</ExternalLink>
      </footer>
    </div>
  );
};

export default PortfolioShell;
