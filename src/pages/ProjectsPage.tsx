import ProjectGrid from '../components/portfolio/ProjectGrid'
import { projects } from '../data/projects'

function ProjectsPage() {
  return (
    <section className="page-section work-section section-wrap border-t border-white/10 pt-[90px] max-[900px]:pt-[70px]">
      
      {/* Center Aligned Heading Section — Skills page jaisa */}
      <div className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto mb-12 md:mb-16">
        
        {/* Eyebrow (Purple) */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-purple-400 text-lg">✳</span>
          <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
            Projects &amp; Selected Work
          </span>
        </div>

        {/* Main Heading — 'purpose' purple italic serif */}
        <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight">
          Work built with <span className="text-purple-400 italic font-serif font-medium">purpose</span>
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-base md:text-[17px] max-w-2xl leading-relaxed mt-2">
          Professional frontend development alongside academic projects in Java and MySQL.
        </p>
      </div>

      <ProjectGrid projects={projects} />

    </section>
  )
}

export default ProjectsPage