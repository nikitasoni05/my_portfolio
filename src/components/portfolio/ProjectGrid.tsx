import type { Project } from '../../types/project'
import ProjectCard from './ProjectCard'

interface ProjectGridProps {
  projects: Project[]
}

function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="projects-grid grid grid-cols-2 gap-[54px_27px] max-[640px]:grid-cols-1 max-[640px]:gap-[37px]">
      {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  )
}

export default ProjectGrid
