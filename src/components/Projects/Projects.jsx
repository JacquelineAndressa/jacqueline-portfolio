import styles from "./Projects.module.css";
import ProjectCard from "../ProjectCard/ProjectCard";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <div className={styles.sectionHead}>
        <span className="kicker">Portfolio</span>
        <h2 className="section-title">Projects</h2>
      </div>

      <div className={styles.featuredGrid}>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} featured reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
