import { experience } from '../../data/experience'

function ExperienceTimeline() {
  return (
    <div className="experience-list grid gap-[14px]">
      {experience.map((entry) => (
        <article className="experience-entry grid grid-cols-[minmax(140px,0.3fr)_1fr] gap-7 max-[900px]:grid-cols-[minmax(120px,0.3fr)_1fr] max-[900px]:gap-[18px] max-[640px]:grid-cols-1 max-[640px]:gap-2" key={entry.company}>
          
          {/* PERIOD (Date) - Yahan text size badhaya hai (text-[11px]) aur padding thodi badhai hai */}
          <div className="experience-period sticky top-6 mt-[22px] self-start rounded-[10px] border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-center font-mono text-[11px] tracking-wide text-white max-[640px]:static max-[640px]:mt-0 max-[640px]:ml-[18px] max-[640px]:justify-self-start">
            {entry.period}
          </div>

          <div className="experience-content rounded-2xl border border-white/10 bg-gradient-to-r from-[#171a30] to-[#101326] px-6 py-5 transition duration-200 hover:-translate-x-1 hover:border-violet-400/50 hover:shadow-lg">
            <div className="experience-heading">
              <div className="experience-company">
                <span className="company-monogram grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[13px] border border-violet-300/35 bg-gradient-to-br from-violet-500/25 to-cyan-400/10 font-serif text-xl font-bold" aria-hidden="true">{entry.company.charAt(0)}</span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold tracking-[-0.02em]">{entry.company}</h3>
                  {/* ROLE - Yahan text size badhaya hai (text-[13px] aur text-gray-300) */}
                  <p className="text-[13px] text-gray-300 mt-0.5">{entry.role}</p>
                </div>
              </div>
            </div>
            <ul className="mt-[17px] grid gap-[7px]">
              {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <div className="experience-technologies mt-4 flex flex-wrap gap-[7px]" aria-label="Technologies used">
              {entry.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ExperienceTimeline