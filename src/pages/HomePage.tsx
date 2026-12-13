import { useState } from 'react'
import { Link } from 'react-router-dom'
import ArrowIcon from '../components/ui/ArrowIcon'
import AboutPage from './AboutPage'
import ApproachPage from './ApproachPage'
import ContactPage from './ContactPage'
import EducationPage from './EducationPage'
import ExperiencePage from './ExperiencePage'
import ProjectsPage from './ProjectsPage'
import SkillsPage from './SkillsPage'
import Ticker from '../components/portfolio/Ticker'

function HomePage() {
  const [imgError, setImgError] = useState(false)

  return (
    <>
      {/* Hero Section */}
      <section className="hero section-wrap relative min-h-[690px] grid grid-cols-1 items-center pt-10 pb-[70px] gap-10 min-[901px]:grid-cols-[1.35fr_0.65fr] min-[901px]:gap-12 max-[900px]:min-h-[620px] max-[900px]:gap-[25px] max-[640px]:min-h-0 max-[640px]:grid-cols-1 max-[640px]:gap-10 max-[640px]:pt-[61px] max-[640px]:pb-[68px]">
        
        {/* ================= LEFT SIDE (TEXT) ================= */}
        <div className="hero-copy relative z-[1] py-4 pb-[34px] max-[640px]:p-0">
          
          {/* Availability pill */}
          <div className="availability inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm">
            <span className="status-dot" />
            Hello, I&apos;m Nikita Soni
          </div>

          {/* Headline */}
          <h1 className="mt-8 mb-7 font-serif text-[clamp(58px,6.8vw,92px)] font-medium leading-[0.92] tracking-[-0.06em] max-[900px]:text-[clamp(56px,8.5vw,78px)] max-[640px]:mt-6 max-[640px]:mb-5 max-[640px]:text-[clamp(52px,14vw,84px)] min-[1500px]:text-[100px]">
            Frontend
            <br />
            Developer
            <br />
            <span className="relative inline-block">
              <em>2+ years&apos;</em>
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-current opacity-30" />
            </span>
            <br />
            <span className="opacity-90">experience</span>
            <span className="title-period text-[0.55em] align-top">.</span>
          </h1>

          {/* Description + Buttons */}
          
{/* Description + Buttons */}
<div className="w-full max-w-[650px]">

  <p className="w-full max-w-[620px] text-[15px] leading-7 text-white/70 max-[640px]:text-[14px]">
    Passionate Frontend Developer building modern, responsive web
    experiences with <span className="font-medium text-white/90">React</span>,{' '}
    <span className="font-medium text-white/90">TypeScript</span> and modern UI.
  </p>

  {/* Buttons */}
  <div className="mt-6 flex flex-row flex-wrap items-center gap-4 max-[640px]:gap-3">

    <Link
      to="/projects"
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] px-6 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/20 whitespace-nowrap"
    >
      View My Work
      <span className="flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
        <ArrowIcon />
      </span>
    </Link>

    <a
      href="/Nikita_Soni_Resume.pdf"
      download
      className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-[13px] font-medium text-white/85 transition-all duration-300 hover:border-purple-400 hover:bg-purple-500/10 whitespace-nowrap"
    >
      Download Resume
      <span className="flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowIcon diagonal />
      </span>
    </a>

  </div>
</div>

        </div>

        {/* ================= RIGHT SIDE (PHOTO) ================= */}
        <div className="relative flex flex-col items-center justify-center w-full max-w-[340px] justify-self-end mt-10 md:mt-0">
          
          {/* Portrait Card */}
          <div className="hero-art relative w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0a0a0a] shadow-2xl shadow-black/40 [aspect-ratio:0.85]">
            
            {/* Soft Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#c084fc]/10 to-[#22d3ee]/10 blur-2xl pointer-events-none" />

            {/* Main Photo */}
            {!imgError ? (
              <img
                src="/image.png"
                alt="Nikita Soni"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/5">
                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                  Add your photo
                </span>
              </div>
            )}

            {/* Chota sa status badge */}
            <div className="absolute top-3 left-3 z-10 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-md border border-white/10 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-white">Available</span>
            </div>

            {/* Bottom Gradient & Caption */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            
          </div>

          {/* Caption below card */}
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
            Based in India
          </p>
        </div>

        <a className="scroll-cue" href="#about">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      <Ticker />
      <AboutPage />
      <ApproachPage />
      <EducationPage />
      <SkillsPage />
      <ProjectsPage />
      <ExperiencePage />
      <ContactPage />
    </>
  )
}

export default HomePage