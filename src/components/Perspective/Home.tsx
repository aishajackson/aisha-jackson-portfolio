import headshotSmall from "../../assets/headshot-480.webp";
import headshot from "../../assets/headshot-800.webp";
import type { TimelineItem } from "../../data/content";
import type { Perspective } from "../../data/perspectives";
import Headline from "./Headline";
import "./Perspective.css";

type HomeProps = {
  perspective: Perspective;
  currentRole?: TimelineItem;
};

const Home = ({ perspective, currentRole }: HomeProps) => (
  <div className="home">
    <div className="home-title">
      <Headline perspective={perspective} />
    </div>
    <div className="home-art">
      <span className="home-disc" aria-hidden="true" />
      <span className="home-orbit" aria-hidden="true" />
      <img
        src={headshot}
        srcSet={`${headshotSmall} 480w, ${headshot} 800w`}
        sizes="(max-width: 649px) 280px, 440px"
        fetchPriority="high"
        alt="Portrait of Aisha Jackson smiling"
        width={800}
        height={800}
      />
    </div>
    <div className="home-details">
      <p className="intro">{perspective.intro}</p>
      {currentRole && (
        <div className="home-current">
          <h2 className="label">Currently</h2>
          <p>
            {currentRole.role} at {currentRole.company}
          </p>
        </div>
      )}
    </div>
  </div>
);

export default Home;
