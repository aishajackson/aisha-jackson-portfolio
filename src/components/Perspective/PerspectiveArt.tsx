import type { ReactNode } from "react";

type PerspectiveArtProps = {
  variant: "engineer" | "creative" | "community";
  children: ReactNode;
};

const PerspectiveArt = ({ variant, children }: PerspectiveArtProps) => (
  <div className={`art art-${variant}`}>
    <span className="art-accent" aria-hidden="true" />
    <span className="art-orbit" aria-hidden="true" />
    <div className="art-frame">{children}</div>
  </div>
);

export default PerspectiveArt;
