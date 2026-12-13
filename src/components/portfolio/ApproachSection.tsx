import ProcessSteps from './ProcessSteps'

function ApproachSection() {
  return (
    <section className="relative isolate w-full bg-[#0B0F19] text-[#E2E8F0] pt-24 pb-20 md:pb-24 overflow-hidden">

      {/* Background Subtle Glow — content ke peeche */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none -z-10"
      ></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">

        {/* Center Aligned Heading Section */}
        <div className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto">

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-purple-400 text-lg">✳</span>
            <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
              How I approach development
            </span>
          </div>

          {/* Main Heading — nowrap hata diya, mobile pe wrap hoga */}
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight">
            Clear interfaces.{' '}
            <span className="text-purple-400 italic font-serif font-medium ml-2">
              Reliable builds.
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-base md:text-[17px] max-w-2xl leading-relaxed mt-2">
            From reusable UI components and API integration to validation, debugging, and continuous improvement.
          </p>
        </div>

        {/* Process Steps Component */}
        <div className="relative z-10 mt-12 md:mt-16">
          <ProcessSteps />
        </div>

        {/* Toolkit Section */}
        <div className="relative z-10 mt-16 pt-8 border-t border-white/10 flex flex-col items-center lg:flex-row lg:justify-center gap-4 lg:gap-8">
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-500 uppercase shrink-0">
            In my toolkit
          </span>

          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-sm md:text-[15px] font-medium text-gray-300">
            {['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'SQL', 'Postman', 'Git'].map((skill, index, array) => (
              <span key={skill} className="flex items-center gap-x-3">
                <span className="hover:text-white transition-colors cursor-default">{skill}</span>
                {index !== array.length - 1 && (
                  <span className="text-purple-400 text-xs md:text-sm">✳</span>
                )}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default ApproachSection