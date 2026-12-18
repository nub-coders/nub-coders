import { projects } from "@/data/projects";
import { getTechLink } from "@/data/techStack";
import type { ProjectSignature } from "@/data/types";
import "./work.css";

const productDetails: Record<ProjectSignature, { category: string }> = {
  terminal: { category: "Application hosting" },
  mail: { category: "Business email" },
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="work" className="work-section section-shell" aria-labelledby="work-title">
      <header className="work-heading">
        <div>
          <h2 className="section-title" id="work-title">Our Work</h2>
        </div>
        <p className="section-intro work-intro">
          Useful software, built from the ground up. A selection of the tools we make, ship, and keep improving.
        </p>
      </header>

      <div className="work-grid">
        {projects.map((project) => {
          const details = productDetails[project.signature];

          return (
            <article className="work-card" key={project.idx}>
              <div className="work-card-header">
                <h3 className="work-project-title">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : project.name}
                </h3>
                <p className="work-category">
                  <span>{details.category}</span>
                  <span className="work-index" aria-hidden="true">/{project.idx}</span>
                </p>

                {project.liveUrl && (
                  <div className="work-actions">
                    <a
                      className="work-live-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live app`}
                    >
                      Open live app <ArrowIcon />
                    </a>
                  </div>
                )}
              </div>

              <div className="work-card-body">
                <p className="work-description">{project.desc}</p>

                <ul className="work-tags" aria-label={`${project.name} technologies`}>
                  {project.tags.map((tag) => {
                    const techLink = getTechLink(tag);

                    return (
                      <li key={tag}>
                        {techLink ? (
                          <a
                            href={techLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open the official website for ${techLink.label}`}
                          >
                            {tag}
                          </a>
                        ) : <span>{tag}</span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
