import ExperienceTimeline from '../components/portfolio/ExperienceTimeline'

function ExperiencePage() {
  return (
    <section className="page-section work-section section-wrap">
      
      {/* Center Aligned Heading Section — Skills/Projects jaisa */}
      <div className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto mb-12 md:mb-16">
        
        {/* Eyebrow (Purple) */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-purple-400 text-lg">✳</span>
          <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
            Professional Experience
          </span>
        </div>

        {/* Main Heading — emphasis purple italic serif */}
        <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight">
          Growing through <span className="text-purple-400 italic font-serif font-medium">hands-on work</span>
        </h2>

        {/* Description / Subheading — settled, centered */}
        <p className="text-gray-400 text-base md:text-[17px] max-w-2xl leading-relaxed mt-2">
          Frontend development, reporting interfaces, dashboards, and data workflows across three companies, plus an ETL internship.
        </p>
      </div>

      <ExperienceTimeline />

      <div className="experience-summary mt-[26px] flex items-baseline justify-between gap-[18px] border-t border-white/10 py-[18px] font-mono text-[11px] tracking-[0.08em] max-[640px]:items-start max-[640px]:flex-col max-[640px]:gap-[10px]">
        <span>2+ YEARS IN FRONTEND DEVELOPMENT</span>
        <span>REACT · TYPESCRIPT · JAVASCRIPT · SQL</span>
      </div>
    </section>
  )
}

export default ExperiencePage