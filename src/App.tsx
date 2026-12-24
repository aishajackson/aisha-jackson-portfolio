import CommunityContent from "./components/Community/CommunityContent";
import CreativeContent from "./components/Creative/CreativeContent";
import EngineerContent from "./components/Engineer/EngineerContent";
import Home from "./components/Perspective/Home";
import PerspectiveArt from "./components/Perspective/PerspectiveArt";
import PerspectiveSpread from "./components/Perspective/PerspectiveSpread";
import PortfolioShell from "./components/Shell/PortfolioShell";
import courtPhoto from "./assets/art/court.webp";
import handsPhoto from "./assets/art/hands.webp";
import turntablePhoto from "./assets/art/turntable.webp";
import { community, experiments, projects, timeline } from "./data/content";
import { perspectives } from "./data/perspectives";
import { usePerspective } from "./hooks/usePerspective";

function App() {
  const { perspective, engineerTab, navigate, selectEngineerTab } =
    usePerspective();

  return (
    <PortfolioShell perspective={perspective} onNavigate={navigate}>
      {perspective === "home" && (
        <Home
          perspective={perspectives.home}
          currentRole={timeline.find((item) => item.current)}
        />
      )}
      {perspective === "engineer" && (
        <PerspectiveSpread
          perspective={perspectives.engineer}
          art={
            <PerspectiveArt
              variant="engineer"
              photo={courtPhoto}
              caption="Sport · Concept imagery"
            />
          }
        >
          <EngineerContent
            timeline={timeline}
            projects={projects}
            tab={engineerTab}
            onTabChange={selectEngineerTab}
          />
        </PerspectiveSpread>
      )}
      {perspective === "creative" && (
        <PerspectiveSpread
          perspective={perspectives.creative}
          art={
            <PerspectiveArt
              variant="creative"
              photo={turntablePhoto}
              caption="Music · Concept imagery"
            />
          }
        >
          <CreativeContent experiments={experiments} />
        </PerspectiveSpread>
      )}
      {perspective === "community" && (
        <PerspectiveSpread
          perspective={perspectives.community}
          art={
            <PerspectiveArt
              variant="community"
              photo={handsPhoto}
              caption="Connection · Concept imagery"
            />
          }
        >
          <CommunityContent community={community} />
        </PerspectiveSpread>
      )}
    </PortfolioShell>
  );
}

export default App;
