import { Link } from 'react-router-dom'
import type { Project } from '../../types/project'
import ArrowIcon from '../ui/ArrowIcon'
import ProjectArtwork from './ProjectArtwork'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link className="project-visual-link" to="/contact" aria-label={`Discuss a project like ${project.name}`}>
        <ProjectArtwork tone={project.tone} />
        <span className="project-open"><ArrowIcon diagonal /></span>
      </Link>
      <div className="project-meta flex justify-between gap-3 pt-[18px]">
        <div>
          <span className="project-type">{project.number} / {project.type}</span>
          <h3 className="mt-[7px] mb-1 font-serif text-[28px] font-medium tracking-[-0.035em]">{project.name}</h3>
          <p className="text-[13px]">{project.description}</p>
        </div>
        <span className="project-year">{project.year}</span>
      </div>
      <div className="project-tags mt-[14px] flex gap-[7px]">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </article>
  )
}

export default ProjectCard
