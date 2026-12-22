import { useState } from 'react';
import type { ComponentType } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers3,
  Sparkles,
} from 'lucide-react';
import { isValidExternalUrl } from '../data/profile';
import type { Project, ProjectIconKey } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const projectIcons: Record<ProjectIconKey, ComponentType<{ 'aria-hidden'?: boolean }>> = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  code: Code2,
  layers: Layers3,
  graduation: GraduationCap,
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  const Icon = projectIcons[project.icon];
  const formattedIndex = String(index + 1).padStart(2, '0');
  const statusClass = project.status === 'Featured' ? 'status featured' : 'status';
  const detailsId = `project-details-${project.id}`;

  const caseStudyEntries: Array<{ label: string; value: string }> = [
    { label: 'Problem statement', value: project.caseStudy.problemStatement?.trim() ?? '' },
    { label: 'Technical approach', value: project.caseStudy.technicalApproach?.trim() ?? '' },
    {
      label: 'Technology stack',
      value: project.stack.length > 0 ? project.stack.join(' · ') : '',
    },
    {
      label: 'Implementation details',
      value: project.caseStudy.implementationDetails?.trim() ?? '',
    },
    { label: 'Results', value: project.caseStudy.results?.trim() ?? '' },
  ].filter((entry) => entry.value.length > 0);

  const hasCaseStudyDetails = caseStudyEntries.some((entry) => entry.label !== 'Technology stack');
  const hasRepo = isValidExternalUrl(project.repo);
  const hasLiveLink = isValidExternalUrl(project.link);
  const showFooter = hasRepo || hasLiveLink || hasCaseStudyDetails;

  return (
    <article className={expanded ? 'project-card expanded' : 'project-card'}>
      <div className="project-top">
        <span className="project-index">{formattedIndex}</span>
        <span className={statusClass}>{project.status}</span>
      </div>

      <div className="project-icon">
        <Icon aria-hidden={true} />
      </div>

      <div className="project-type">{project.type}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      {project.stack.length > 0 && (
        <div className="stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      )}

      {expanded && hasCaseStudyDetails && (
        <div className="project-case-study" id={detailsId}>
          <dl>
            {caseStudyEntries.map((entry) => (
              <div key={entry.label}>
                <dt>{entry.label}</dt>
                <dd>{entry.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {showFooter && (
        <div className="project-bottom">
          {(hasRepo || hasLiveLink) && (
            <div className="project-links">
              {hasRepo && (
                <a href={project.repo!.trim()} target="_blank" rel="noopener noreferrer">
                  GitHub <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              {hasLiveLink && (
                <a href={project.link!.trim()} target="_blank" rel="noopener noreferrer">
                  Live demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {hasCaseStudyDetails && (
            <button
              type="button"
              className="case-study-toggle"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls={detailsId}
            >
              {expanded ? (
                <>
                  Hide details <ChevronUp size={14} aria-hidden="true" />
                </>
              ) : (
                <>
                  Case study <ChevronDown size={14} aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
