import { experience } from '../../data/experience'

// Technology ke hisaab se colors (Same as Projects Page)
const getTechStyle = (tech: string) => {
  const t = tech.toLowerCase();
  
  if (t.includes('react')) return 'text-[#61DAFB] bg-[#61DAFB]/10 border-[#61DAFB]/30';
  if (t.includes('type')) return 'text-[#3178C6] bg-[#3178C6]/10 border-[#3178C6]/30';
  if (t.includes('java') && !t.includes('script')) return 'text-[#f89820] bg-[#f89820]/10 border-[#f89820]/30';
  if (t.includes('sql')) return 'text-[#00a8cc] bg-[#00a8cc]/10 border-[#00a8cc]/30'; 
  if (t.includes('postman')) return 'text-[#FF6C37] bg-[#FF6C37]/10 border-[#FF6C37]/30';
  
  if (t.includes('api')) return 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30'; 
  if (t.includes('dash')) return 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30'; 
  if (t.includes('data') || t.includes('valid')) return 'text-[#EC4899] bg-[#EC4899]/10 border-[#EC4899]/30'; 
  
  return 'text-gray-300 bg-[#1E293B] border-white/[0.08]'; 
}

function ExperienceTimeline() {
  return (
    <div className="experience-list grid gap-[14px]">
      {experience.map((entry) => (
        <article className="experience-entry grid grid-cols-[minmax(140px,0.3fr)_1fr] gap-7 max-[900px]:grid-cols-[minmax(120px,0.3fr)_1fr] max-[900px]:gap-[18px] max-[640px]:grid-cols-1 max-[640px]:gap-2" key={entry.company}>
          
          {/* PERIOD (Date) */}
          <div className="experience-period sticky top-6 mt-[22px] self-start rounded-[10px] border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-center font-mono text-[11px] tracking-wide text-white max-[640px]:static max-[640px]:mt-0 max-[640px]:ml-[18px] max-[640px]:justify-self-start">
            {entry.period}
          </div>

          <div className="experience-content rounded-2xl border border-white/10 bg-gradient-to-r from-[#171a30] to-[#101326] px-6 py-5 transition duration-200 hover:-translate-x-1 hover:border-violet-400/50 hover:shadow-lg">
            <div className="experience-heading">
              <div className="experience-company">
                <span className="company-monogram grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[13px] border border-violet-300/35 bg-gradient-to-br from-violet-500/25 to-cyan-400/10 font-serif text-xl font-bold" aria-hidden="true">{entry.company.charAt(0)}</span>
                <div>
                  <h3 className="font-sans text-[17px] font-bold tracking-[-0.02em]">{entry.company}</h3>
                  <p className="text-[13px] text-gray-300 mt-0.5">{entry.role}</p>
                </div>
              </div>
            </div>
            <ul className="mt-[17px] grid gap-[7px]">
              {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            
            {/* SIRF YAHAN CHANGE KIYA HAI - COLORFUL TAGS */}
            <div className="experience-technologies mt-5 flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]" aria-label="Technologies used">
              {entry.technologies.map((technology) => (
                <span 
                  key={technology}
                  className={`px-3 py-1 rounded-md border text-[10px] font-semibold tracking-wider uppercase shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-default ${getTechStyle(technology)}`}
                >
                  {technology}
                </span>
              ))}
            </div>

          </div>
        </article>
      ))}
    </div>
  )
}

export default ExperienceTimeline