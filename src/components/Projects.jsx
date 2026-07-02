import ProjectCard from "./ProjectCard";
import viciousCycles from "../assets/vicious-cycles.png";
import muddyPaws from "../assets/muddy-paws.png";
import personalPortfolio from "../assets/personal-portfolio.png";

function Projects() {
  const projects = [
    {
      title: "Vicious Cycles",
      description:
        "A responsive website created for a fictional bicycle company focusing on clean design and usability.",
      technologies: ["HTML", "CSS"],
      image: viciousCycles,
      link: "https://github.com/shanmorgan1/ViciousCyclesProject"
    },
    {
      title: "Muddy Paws Rescue",
      description:
        "A responsive website promoting a pet rescue organization with accessibility and user-friendly navigation.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: muddyPaws,
      link: "https://github.com/shanmorgan1"
    },
    {
      title: "Personal Portfolio",
      description:
        "A personal portfolio website showcasing web development projects, technical skills, and professional experience.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: personalPortfolio,
      link: "https://wcet.waketech.edu/srmorgan1/WEB287/personal-portfolio/index.html"
    }
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            image={project.image}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;