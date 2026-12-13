import { education } from '../data/education'

function EducationPage() {
  return (
    <section className="relative isolate min-h-screen text-[#E2E8F0] pt-24 pb-24 overflow-hidden">

      {/* Background Subtle Glow — content ke peeche */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none -z-10"
      ></div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">

        {/* Center Aligned Heading Section */}
        <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto mb-14">

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-purple-400 text-lg">✳</span>
            <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
              Education & Certifications
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-tight">
            Learning <span className="text-purple-400 italic font-serif font-medium">by doing</span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-base md:text-[17px] max-w-2xl leading-relaxed mt-2">
            Computer applications, practical software projects, and continued learning.
          </p>
        </div>

        {/* Side-by-Side Education Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {education.map((item) => (
            <article
              key={item.qualification}
              className="group relative z-10 flex flex-col justify-between p-6 md:p-8 bg-[#17152A] rounded-2xl border border-white/5 hover:border-purple-400/50 hover:bg-[#211B36] transition-all duration-300 shadow-lg hover:-translate-y-1"
            >
              <div className="flex flex-col gap-4">
                {/* Period Badge */}
                <span className="inline-block w-fit px-3 py-1 bg-[#0B0F19] text-purple-300 text-xs font-bold tracking-wider rounded-md border border-purple-400/20">
                  {item.period}
                </span>

                {/* Details */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-purple-400 transition-colors leading-snug">
                    {item.qualification}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {item.institution}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Certificate Note */}
        <div className="relative z-10 mt-12 bg-[#17152A] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-purple-400/30 transition-colors">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-purple-400">✳</span>
              <span className="text-xs font-bold tracking-[0.2em] text-purple-400 uppercase">
                Certificates
              </span>
            </div>
            <p className="text-white font-medium text-lg">
              YUVA AI for ALL · IndiaAI
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="text-sm text-gray-300 bg-[#0B0F19] px-4 py-2 rounded-lg border border-white/10">
              Coursera
            </span>
            <span className="text-sm text-gray-300 bg-[#0B0F19] px-4 py-2 rounded-lg border border-white/10">
              TCS iON
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default EducationPage