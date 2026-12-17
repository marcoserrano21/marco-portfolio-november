import type { Project } from "@/content/projects";
import { uiCopy } from "@/content/conversation";

export function CaseStudyView({
  project,
  onBack,
  onContact,
  heading = "h2",
}: {
  project: Project;
  onBack?: () => void;
  onContact?: () => void;
  heading?: "h1" | "h2";
}) {
  const { story } = project;
  const Title = heading;

  return (
    <article className="case-study">
      {onBack ? (
        <button type="button" onClick={onBack} className="case-back">
          ‹ Back to projects
        </button>
      ) : null}

      <header className="case-header">
        <p className="case-kicker">Case study</p>
        <Title>{project.title}</Title>
        <p className="case-lede">{story.lede}</p>
        <div className="case-meta-row">
          <div className="case-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.href ? (
            <a className="case-live-btn" href={project.href} target="_blank" rel="noopener noreferrer">
              {project.hrefLabel ?? "View live project"} ↗
            </a>
          ) : null}
        </div>
      </header>

      {story.metrics && story.metrics.length > 0 ? (
        <div className="case-metrics">
          {story.metrics.map((item) => (
            <div key={item.label}>
              <strong className="tabular-nums">{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      ) : null}

      <section>
        <h3>The friction</h3>
        <p>{story.friction}</p>
      </section>

      <section>
        <h3>What shipped</h3>
        <p>{story.shipped}</p>
      </section>

      <section className="case-wide">
        <h3>Key decisions</h3>
        <div className="case-decisions">
          {story.decisions.map((item) => (
            <div key={item.title} className="case-decision">
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Outcome</h3>
        <p>{story.changed}</p>
      </section>

      <section>
        <h3>What is next</h3>
        <p>{story.next}</p>
      </section>

      <div className="case-actions">
        {onContact ? (
          <button type="button" className="lime-chip-btn" onClick={onContact}>
            Message me
          </button>
        ) : (
          <a className="lime-chip-btn inline-flex items-center justify-center" href={`mailto:${uiCopy.email}`}>
            Message me
          </a>
        )}
        {project.href ? (
          <a className="case-secondary-btn" href={project.href} target="_blank" rel="noopener noreferrer">
            {project.hrefLabel ?? "Open live app"} ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
