function ProjectCard({ title, description, technologies, image, link }) {
  return (
    <div className="project-card">
      <img src={image} alt={`${title} screenshot`} />

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="tech-stack">
        {technologies.map((tech, index) => (
          <span className="tech-badge" key={index}>
            {tech}
          </span>
        ))}
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Project
      </a>
    </div>
  );
}

export default ProjectCard;