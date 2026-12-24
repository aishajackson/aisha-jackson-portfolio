import type { ReactNode } from "react";
import ArrowIcon from "./ArrowIcon";

type ExternalLinkProps = {
  href?: string;
  className?: string;
  children: ReactNode;
};

const ExternalLink = ({ href, className, children }: ExternalLinkProps) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">
    <span>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </span>
    <ArrowIcon />
  </a>
);

export default ExternalLink;
