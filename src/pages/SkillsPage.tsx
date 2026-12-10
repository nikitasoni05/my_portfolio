import SectionHeading from '../components/portfolio/SectionHeading'
import SkillsGrid from '../components/portfolio/SkillsGrid'

function SkillsPage() {
  return (
    <section className="relative min-h-screen bg-[#0B0F19] text-[#E2E8F0] pt-24 pb-24 overflow-hidden">
      
      {/* Background Subtle Glow (Isko Purple kar diya hai) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Center Aligned Heading Section */}
        <div className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto mb-12 md:mb-16">
          
          {/* Eyebrow (Purple) */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-purple-400 text-lg">✳</span>
            <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
              Technical Skills
            </span>
          </div>
          
          {/* Main Heading - 'toolkit' is now Purple */}
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight">
            My development <span className="text-purple-400 italic font-serif font-medium">toolkit</span>
          </h2>
          
          {/* Description */}
          <p className="text-gray-400 text-base md:text-[17px] max-w-2xl leading-relaxed mt-2">
            Frontend frameworks, API integration, developer tools, databases, and data technologies used across my work.
          </p>
        </div>

        {/* Skills Grid Component */}
        <SkillsGrid />

        {/* Core Concepts - Clean Monospace Design */}
       

      </div>
    </section>
  )
}

export default SkillsPage