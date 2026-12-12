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
  return (
    <>
      <section className="hero section-wrap grid min-h-[690px] grid-cols-1 items-center gap-[clamp(35px,7vw,100px)] pt-10 pb-[70px] min-[901px]:grid-cols-[1fr_0.93fr] max-[900px]:min-h-[620px] max-[900px]:gap-[25px] max-[640px]:min-h-0 max-[640px]:grid-cols-1 max-[640px]:gap-7 max-[640px]:pt-[61px] max-[640px]:pb-[68px]">
        
        {/* LEFT SIDE: Text and Title */}
        <div className="hero-copy relative z-[1] py-4 pb-[34px] max-[640px]:p-0">
          <div className="availability inline-flex items-center gap-[9px] font-mono text-[12px] font-medium tracking-[0.1em]">
            <span className="status-dot" /> HELLO, I’M NIKITA SONI
          </div>
          <h1 className="mt-7 mb-6 -ml-[5px] font-serif text-[clamp(63px,7.3vw,99px)] font-medium leading-[0.91] tracking-[-0.075em] max-[900px]:text-[clamp(62px,9vw,82px)] max-[640px]:mt-6 max-[640px]:mb-[19px] max-[640px]:-ml-0.5 max-[640px]:text-[clamp(63px,15vw,90px)] min-[1500px]:text-[105px]">
            Frontend<br />Developer<br /><em>2+ years’</em><br />experience<span className="title-period">.</span>
          </h1>
          
          <div className="hero-bottom max-w-[520px]">
            {/* Original text wapas laga diya */}
 <p className="text-[15px] leading-relaxed opacity-80 max-w-[460px]">
  Passionate Frontend Developer building modern, responsive web apps with React, TypeScript &amp; modern UI.
</p>      </div>
        </div>

        {/* RIGHT SIDE: Image and Buttons */}
        <div className="relative flex flex-col items-center justify-center w-full max-w-[490px] justify-self-end">
          
          {/* Hero Artwork / Portrait */}
          <div className="hero-art relative w-full overflow-hidden [aspect-ratio:0.93]">
            <div className="hero-glow glow-one" />
            <div className="hero-glow glow-two" />
            <div className="hero-glow glow-three" />
            <div className="portrait-frame" role="img" aria-label="Stylized portrait placeholder for Nikita Soni">
              <div className="portrait-background" />
              <div className="portrait-person">
                <div className="portrait-hair" />
                <div className="portrait-head" />
                <div className="portrait-neck" />
                <div className="portrait-body" />
              </div>
              <span className="portrait-caption">NIKITA SONI · FRONTEND DEVELOPER</span>
            </div>
            <span className="tech-badge tech-react"><b>⚛</b> React</span>
            <span className="tech-badge tech-typescript"><b>TS</b> TypeScript</span>
            <span className="tech-badge tech-javascript"><b>JS</b> JavaScript</span>
            <span className="hero-art-orbit orbit-a" />
            <span className="hero-art-orbit orbit-b" />
          </div>

          {/* BUTTONS: Chote aur Single Line (Text + Icon sath) */}
          <div className="hero-actions flex items-center justify-center gap-5 mt-6 w-full">
            
            {/* Download Resume Button */}
            <a 
              className="contact-button flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-medium transition-all" 
              href="/Nikita_Soni_Resume.pdf" 
              download
            >
              <span>Download Resume</span>
              <span className="flex items-center justify-center scale-75 origin-center"><ArrowIcon diagonal /></span>
            </a>

            {/* View My Work Button */}
            <Link 
              className="text-link flex items-center justify-center gap-1.5 text-[13px] font-medium transition-all" 
              to="/projects"
            >
              <span>View My Work</span>
              <span className="flex items-center justify-center scale-75 origin-center"><ArrowIcon /></span>
            </Link>
            
          </div>

        </div>

        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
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