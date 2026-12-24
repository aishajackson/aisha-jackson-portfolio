import type { Experiment } from "../../data/content";
import ExternalLink from "../Shell/ExternalLink";

const CreativeContent = ({ experiments }: { experiments: Experiment[] }) => (
  <>
    <h2 className="content-title">The playground.</h2>
    <ul className="entries">
      {experiments.map((item) => (
        <li key={item.title}>
          <p className="label">In exploration · {item.topic}</p>
          <h3 className="item-title">
            {item.link ? (
              <ExternalLink className="entry-link" href={item.link}>
                {item.title}
              </ExternalLink>
            ) : (
              item.title
            )}
          </h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ul>
  </>
);

export default CreativeContent;
