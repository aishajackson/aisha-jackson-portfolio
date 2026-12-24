import type { ReactNode } from "react";
import type { Perspective } from "../../data/perspectives";
import Headline from "./Headline";
import "./Perspective.css";

type PerspectiveSpreadProps = {
  perspective: Perspective;
  art?: ReactNode;
  children: ReactNode;
};

const PerspectiveSpread = ({
  perspective,
  art,
  children,
}: PerspectiveSpreadProps) => (
  <div className="spread">
    <div className="spread-intro">
      <div>
        <Headline perspective={perspective} />
        <p className="intro">{perspective.intro}</p>
      </div>
      {art}
    </div>
    <div className="spread-content">
      <svg
        className="spread-arcs"
        viewBox="0 0 320 420"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="250" cy="230" rx="170" ry="225" transform="rotate(18 250 230)" />
        <ellipse cx="235" cy="300" rx="215" ry="165" transform="rotate(-24 235 300)" />
      </svg>
      {children}
    </div>
  </div>
);

export default PerspectiveSpread;
