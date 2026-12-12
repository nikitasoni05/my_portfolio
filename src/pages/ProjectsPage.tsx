import { Link } from 'react-router-dom'
import ArrowIcon from '../components/ui/ArrowIcon'
import { projects } from '../data/projects'
import type { Project, ProjectTone } from '../types/project'

// ==========================================
// 1. PROJECT ARTWORK (Exact Size Images)
// ==========================================
interface ProjectArtworkProps {
  tone: ProjectTone
}

function ProjectArtwork({ tone }: ProjectArtworkProps) {
  const imageUrl = tone === 'library' 
    ? 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1000&auto=format&fit=crop'
    : 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop';

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0F19]">
      <img 
        alt="Project Cover" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        src={imageUrl} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
    </div>
  )
}

// ==========================================
// 2. PROJECT CARD (Minimal + Tech Stack)
// ==========================================
interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="premium-card-border group flex flex-col h-full transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_-15px_rgba(139,92,246,0.3)]">
      
      <Link to="/contact" className="bg-[#0b0e17] rounded-2xl overflow-hidden flex flex-col h-full border border-white/5 cursor-pointer">
        
        {/* Image Section */}
        <div className="relative w-full h-[220px] overflow-hidden border-b border-white/10">
          <ProjectArtwork tone={project.tone} />
          <div className="absolute top-4 left-4 z-10">
             <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-semibold tracking-wider text-gray-300 uppercase">
               {project.type}
             </span>
          </div>
        </div>

        {/* Text Content */}
        <div className="p-6 md:p-8 flex flex-col flex-1">
          
          <div className="flex justify-between items-center mb-3">
            
             <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
               {project.year}
             </span>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 leading-tight group-hover:text-purple-200 transition-colors">
            {project.name}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
            {project.description}
          </p>

          {/* Tech Stack (Naya Section - Icons ke saath) */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06] mt-auto">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mr-1">Tech:</span>
            
            {/* Java Icon */}
            <div className="flex items-center gap-1 text-xs font-medium text-orange-400 bg-orange-400/10 px-2.5 py-1 rounded-md border border-orange-400/20 group-hover:border-orange-400/40 transition-colors" title="Java">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M14.25 15.75c-.86.93-2.41 1.57-3.52 1.57-1.13 0-1.84-.37-1.84-1.08 0-.65.63-1.14 1.73-1.23-.87-.39-1.4-1.08-1.4-1.89 0-1.44 1.44-2.59 3.32-2.59 1.88 0 3.32 1.15 3.32 2.59 0 .81-.53 1.5-1.4 1.89 1.1.09 1.73.58 1.73 1.23 0 .71-.71 1.08-1.84 1.08-1.11 0-2.66-.64-3.52-1.57zM12.5 21c3.5 0 5-1.5 5-3 0-1.5-1.5-3-5-3s-5 1.5-5 3c0 1.5 1.5 3 5 3z"/>
              </svg>
              Java
            </div>

            {/* NetBeans Icon */}
            <div className="flex items-center gap-1 text-xs font-medium text-blue-400 bg-blue-400/10 px-2.5 py-1 rounded-md border border-blue-400/20 group-hover:border-blue-400/40 transition-colors" title="NetBeans">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M2 12h20v2H2zM4 8h16v2H4zM6 4h12v2H6z"/>
              </svg>
              NetBeans
            </div>

            {/* MySQL Icon */}
            <div className="flex items-center gap-1 text-xs font-medium text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-md border border-cyan-400/20 group-hover:border-cyan-400/40 transition-colors" title="MySQL">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              MySQL
            </div>
          </div>

        </div>
      </Link>
    </article>
  )
}

// ==========================================
// 3. MAIN PAGE
// ==========================================
function ProjectsPage() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#03050c] py-24 text-[#E2E8F0]">
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-700/20 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/20 blur-[150px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-purple-500/50"></div>
            <div className="flex items-center gap-2 text-purple-400 font-bold tracking-[0.2em] text-[10px] uppercase">
              <span className="text-sm">✳</span> Projects & Selected Work
            </div>
            <div className="h-[1px] w-12 bg-purple-500/50"></div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 font-serif tracking-tight">
            Work built with <span className="text-purple-400 italic">purpose</span>
          </h1>

          <p className="text-gray-400 max-w-xl text-sm md:text-base leading-relaxed mb-4">
            Professional frontend development alongside academic projects in Java and MySQL.
          </p>

        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProjectsPage