import { useRef, type KeyboardEvent } from "react";
import type { Project, TimelineItem } from "../../data/content";
import type { EngineerTab } from "../../hooks/usePerspective";
import ExternalLink from "../Shell/ExternalLink";
import "./EngineerContent.css";

type EngineerContentProps = {
  timeline: TimelineItem[];
  projects: Project[];
  tab: EngineerTab;
  onTabChange: (tab: EngineerTab) => void;
};

const tabs: { id: EngineerTab; label: string }[] = [
  { id: "career", label: "Career" },
  { id: "builds", label: "Selected builds" },
];

const EngineerContent = ({
  timeline,
  projects,
  tab,
  onTabChange,
}: EngineerContentProps) => {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleKeyDown = (event: KeyboardEvent) => {
    const index = tabs.findIndex((item) => item.id === tab);
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const target = tabs[targets[event.key]];
    if (!target) return;

    event.preventDefault();
    onTabChange(target.id);
    tabRefs.current[target.id]?.focus();
  };

  return (
    <>
      <h2 className="content-title">Where I’ve built.</h2>
      <div className="tabs" role="tablist" aria-label="Engineering work">
        {tabs.map((item) => (
          <button
            key={item.id}
            ref={(node) => {
              tabRefs.current[item.id] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-controls={`panel-${item.id}`}
            aria-selected={tab === item.id}
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => onTabChange(item.id)}
            onKeyDown={handleKeyDown}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="panel-career"
        aria-labelledby="tab-career"
        tabIndex={0}
        hidden={tab !== "career"}
      >
        <ol className="career">
          {timeline.map((item) => (
            <li
              key={`${item.year}-${item.company}`}
              className={item.current ? "is-current" : undefined}
            >
              <p className="label">
                {item.current && "Current · "}
                {item.year}
              </p>
              <h3 className="item-title">{item.company}</h3>
              <p className="item-role">{item.role}</p>
              <p>{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="tabpanel"
        id="panel-builds"
        aria-labelledby="tab-builds"
        tabIndex={0}
        hidden={tab !== "builds"}
      >
        <ul className="entries">
          {projects.map((project) => (
            <li key={project.title}>
              <h3 className="item-title">
                <ExternalLink className="entry-link" href={project.link}>
                  {project.title}
                </ExternalLink>
              </h3>
              <p>{project.description}</p>
              {project.tags.length > 0 && (
                <p className="item-meta">{project.tags.join(" · ")}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default EngineerContent;
