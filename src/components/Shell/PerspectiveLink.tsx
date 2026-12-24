import type { MouseEvent, ReactNode } from "react";
import { perspectives, type PerspectiveId } from "../../data/perspectives";

type PerspectiveLinkProps = {
  to: PerspectiveId;
  onNavigate: (id: PerspectiveId) => void;
  className?: string;
  isCurrent?: boolean;
  children: ReactNode;
};

const PerspectiveLink = ({
  to,
  onNavigate,
  className,
  isCurrent,
  children,
}: PerspectiveLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab and other modified clicks to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <a
      href={perspectives[to].path}
      className={className}
      aria-current={isCurrent ? "page" : undefined}
      onClick={handleClick}
    >
      {children}
    </a>
  );
};

export default PerspectiveLink;
