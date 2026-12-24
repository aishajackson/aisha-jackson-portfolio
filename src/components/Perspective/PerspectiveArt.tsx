type PerspectiveArtProps = {
  variant: "engineer" | "creative" | "community";
  photo: string;
  caption: string;
};

// The photos are illustrative, so the caption identifies them instead of alt text.
const PerspectiveArt = ({ variant, photo, caption }: PerspectiveArtProps) => (
  <figure className={`art art-${variant}`}>
    <div className="art-stage">
      <span className="art-accent" aria-hidden="true" />
      <span className="art-orbit" aria-hidden="true" />
      <img className="art-photo" src={photo} alt="" width={674} height={444} />
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
);

export default PerspectiveArt;
