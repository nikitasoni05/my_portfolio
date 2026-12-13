import { Link } from 'react-router-dom'
import ArrowIcon from '../components/ui/ArrowIcon'

function AboutPage() {
  return (
    <section className="relative min-h-screen bg-[#0B0F19] text-[#E2E8F0] font-sans selection:bg-[#06B6D4] selection:text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Top Label */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[2px] w-8 bg-purple-400"></div>
          <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">About Nikita Soni</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-16 lg:gap-20 items-start">
          
          {/* Left Column: Heading & Stamp */}
          <div className="flex flex-col gap-8">
            <h1 className="text-5xl md:text-6xl lg:text-[64px] font-bold leading-[1.05] text-white">
              Frontend<br />
              developer<br />
              <span className="text-purple-400 italic font-serif">by practice.</span>
            </h1>
            
            {/* Stamp / Badge */}
            <div className="inline-flex items-center gap-3 bg-[#1E293B] border border-white/5 rounded-full px-5 py-2.5 w-fit shadow-lg">
              <span className="text-xs font-bold text-gray-300 tracking-wider">2+ YEARS</span>
              <span className="text-[#06B6D4]">↗</span>
              <span className="text-xs font-bold text-gray-300 tracking-wider">BHOPAL, INDIA</span>
            </div>
          </div>

          {/* Right Column: Description & Links */}
          <div className="flex flex-col gap-8 pt-2">
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.2] text-white">
              Building useful interfaces with <span className="text-purple-400">React</span> and a strong foundation in data.
            </h2>
            
            <div className="flex flex-col gap-6 text-gray-400 text-[15px] leading-relaxed">
              <p>
                I’m Nikita Soni, a frontend developer with 2+ years of experience creating responsive web applications, dashboard interfaces, reusable components, and reporting experiences.
              </p>
              <p>
                My day-to-day work includes integrating REST APIs, validating data, debugging issues, and improving existing application features. My experience with SQL, reporting, and ETL workflows helps me work confidently with data-driven products.
              </p>
              <p>
                I hold an MCA and BCA from Govt. Geetanjali Girls College in Bhopal. I enjoy learning new tools, solving problems, and collaborating with teams to deliver practical software.
              </p>
            </div>

            {/* Action Links */}
            <div className="flex flex-col gap-4 mt-4">
              <Link to="/contact" className="group flex items-center gap-2 text-white font-medium hover:text-[#06B6D4] transition-colors w-fit">
                Let's work together 
                <span className="group-hover:translate-x-1 transition-transform"><ArrowIcon /></span>
              </Link>
              
              <div className="flex flex-wrap items-center gap-6 mt-2 border-t border-white/10 pt-6">
                <Link to="/approach" className="group flex items-center gap-2 text-sm text-gray-400 hover:text-[#06B6D4] transition-colors">
                  My approach 
                  <span className="group-hover:translate-x-1 transition-transform"><ArrowIcon /></span>
                </Link>
                <Link to="/education" className="group flex items-center gap-2 text-sm text-gray-400 hover:text-[#06B6D4] transition-colors">
                  Education & certificates 
                  <span className="group-hover:translate-x-1 transition-transform"><ArrowIcon /></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage