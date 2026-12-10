import { isValidElement, type ReactNode } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

interface ProjectProps {
  imageUrl: string[];
  title: string;
  alt: string;
  description: string;
  list: string[];
  id: number;
  icon: ReactNode[];
  projectUrl?: string;
  githubUrl?: string;
}

function Projects({
  imageUrl,
  title,
  alt,
  description,
  list,
  id,
  icon,
  projectUrl,
  githubUrl,
}: ProjectProps) {
  const technologies = icon
    .flatMap((technologyIcon) => {
      if (
        !isValidElement<{ title?: string }>(technologyIcon) ||
        !technologyIcon.props.title
      ) {
        return [];
      }

      return [{ icon: technologyIcon, name: technologyIcon.props.title }];
    })
    .filter(
      (technology, index, allTechnologies) =>
        allTechnologies.findIndex(
          (item) => item.name === technology.name,
        ) === index,
    );

  return (
    <article className="projects portfolio-card">
      <div className="project-image-container">
        <img src={imageUrl[0]} alt={alt} loading="lazy" decoding="async" />
        <span className="project-card-index">
          PROJECT {String(id).padStart(2, "0")}
        </span>
      </div>
      <div className="project-description-container">
        <div className="project-card-heading">
          <span className="project-card-eyebrow">Featured work</span>
          <h3 className="project-title">{title}</h3>
        </div>
        <p className="project-description">{description}</p>

        <div className="project-technologies" aria-label="Technologies used">
          {technologies.map(({ icon: technologyIcon, name }) => (
            <span className="project-technology" key={name}>
              {technologyIcon}
              <span>{name}</span>
            </span>
          ))}
        </div>

        <ul className="project-highlights" aria-label="Project highlights">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-actions">
          {githubUrl && (
            <a
              className="project-action-button project-repository-button"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          )}
          {projectUrl && (
            <a
              className="project-action-button project-demo-button"
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live demo</span>
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default Projects;
