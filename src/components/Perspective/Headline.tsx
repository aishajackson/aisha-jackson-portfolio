import type { Perspective } from "../../data/perspectives";

const Headline = ({ perspective }: { perspective: Perspective }) => (
  <>
    <p className="eyebrow">{perspective.eyebrow}</p>
    <h1 className="headline">
      <span className="headline-display">{perspective.headline[0]}</span>{" "}
      <span className="headline-expressive">{perspective.headline[1]}</span>
    </h1>
  </>
);

export default Headline;
