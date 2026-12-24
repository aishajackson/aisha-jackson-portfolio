import type { CommunityItem } from "../../data/content";
import ExternalLink from "../Shell/ExternalLink";

const CommunityContent = ({ community }: { community: CommunityItem[] }) => (
  <>
    <h2 className="content-title">People first.</h2>
    <ul className="entries">
      {community.map((item) => (
        <li key={item.title}>
          <h3 className="item-title">
            {item.link ? (
              <ExternalLink className="entry-link" href={item.link}>
                {item.title}
              </ExternalLink>
            ) : (
              item.title
            )}
          </h3>
          <p className="label">
            {item.role} · {item.timeframe}
          </p>
          <p>{item.summary}</p>
        </li>
      ))}
    </ul>
  </>
);

export default CommunityContent;
