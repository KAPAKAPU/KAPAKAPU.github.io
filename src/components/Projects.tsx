import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section className="section wrap" id="projects">
      <div className="section-kicker">03 / SELECTED WORK</div>
      <div className="section-heading">
        <h2>
          Projects with a <em>purpose.</em>
        </h2>
        <p>A mix of AI experiments, full-stack applications and academic work.</p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
