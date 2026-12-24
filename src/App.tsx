import CommunityArt from "./components/Community/CommunityArt";
import CommunityContent from "./components/Community/CommunityContent";
import CreativeArt from "./components/Creative/CreativeArt";
import CreativeContent from "./components/Creative/CreativeContent";
import EngineerArt from "./components/Engineer/EngineerArt";
import EngineerContent from "./components/Engineer/EngineerContent";
import Home from "./components/Perspective/Home";
import PerspectiveArt from "./components/Perspective/PerspectiveArt";
import PerspectiveSpread from "./components/Perspective/PerspectiveSpread";
import PortfolioShell from "./components/Shell/PortfolioShell";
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
            <PerspectiveArt variant="engineer">
              <EngineerArt />
            </PerspectiveArt>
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
            <PerspectiveArt variant="creative">
              <CreativeArt />
            </PerspectiveArt>
          }
        >
          <CreativeContent experiments={experiments} />
        </PerspectiveSpread>
      )}
      {perspective === "community" && (
        <PerspectiveSpread
          perspective={perspectives.community}
          art={
            <PerspectiveArt variant="community">
              <CommunityArt />
            </PerspectiveArt>
          }
        >
          <CommunityContent community={community} />
        </PerspectiveSpread>
      )}
    </PortfolioShell>
  );
}

export default App;
