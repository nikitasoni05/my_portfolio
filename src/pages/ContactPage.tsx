import { Link } from 'react-router-dom';

function ContactPage() {
  return (
    <section className="relative min-h-screen bg-[#0B0F19] text-[#E2E8F0] font-sans selection:bg-[#06B6D4] selection:text-white">
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left Side: Text & Info */}
        <div className="flex flex-col gap-8 pt-8">
          
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-8 bg-[#06B6D4]"></div>
            <span className="text-[#06B6D4] text-xs font-bold tracking-[0.2em] uppercase">Get In Touch</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] text-white">
            Let's Work <br /> Together
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed max-w-md">
            Have a project in mind? Want to collaborate on a frontend build? Or just want to say hello? I'd love to hear from you.
          </p>

          <div className="flex flex-col gap-6 mt-4">
            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1E293B] flex items-center justify-center text-[#06B6D4]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold mb-0.5 uppercase tracking-wider">Email</p>
                <a href="mailto:nsoni1027@gmail.com" className="text-white hover:text-[#06B6D4] transition">nsoni1027@gmail.com</a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1E293B] flex items-center justify-center text-[#06B6D4]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold mb-0.5 uppercase tracking-wider">Phone</p>
                <a href="tel:+91896580913" className="text-white hover:text-[#06B6D4] transition">+91 89659 80913</a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#1E293B] flex items-center justify-center text-[#06B6D4]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold mb-0.5 uppercase tracking-wider">Location</p>
                <p className="text-white">Bhopal, Madhya Pradesh, India</p>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-4">
            <p className="text-xs text-gray-500 font-bold mb-3 uppercase tracking-wider">Follow me</p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center text-gray-400 hover:text-[#06B6D4] hover:bg-[#1E293B]/80 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center text-gray-400 hover:text-[#06B6D4] hover:bg-[#1E293B]/80 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center text-gray-400 hover:text-[#06B6D4] hover:bg-[#1E293B]/80 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Explore Projects Link */}
          <div className="mt-6">
            <Link to="/projects" className="inline-flex items-center gap-2 text-[#06B6D4] font-medium hover:text-white transition group">
              Explore projects 
              <span className="group-hover:translate-x-1 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Right Side: Form Box */}
        <div className="bg-[#1E293B] rounded-2xl p-8 md:p-10 shadow-xl border border-white/5">
          <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
          
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-400">Your Name</label>
                <input type="text" placeholder="John Doe" className="bg-[#0F172A] border border-white/5 rounded-lg p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#06B6D4] transition" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-400">Email Address</label>
                <input type="email" placeholder="john@example.com" className="bg-[#0F172A] border border-white/5 rounded-lg p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#06B6D4] transition" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400">Subject</label>
              <input type="text" placeholder="Project Inquiry" className="bg-[#0F172A] border border-white/5 rounded-lg p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#06B6D4] transition" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400">Message</label>
              <textarea rows={5} placeholder="Tell me about your project or idea..." className="bg-[#0F172A] border border-white/5 rounded-lg p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#06B6D4] transition resize-none"></textarea>
            </div>

            <button type="submit" className="mt-2 w-full bg-[#06B6D4] hover:bg-[#0891B2] text-[#0B0F19] font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-8 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 mt-12">
        <div>
          <span className="text-white font-bold text-lg block mb-1">NIKITA SONI</span>
          Frontend Developer
        </div>
        <div className="text-right">
          <p>© 2026 Nikita Soni. All rights reserved.</p>
          <p className="flex items-center md:justify-end gap-1 mt-1">Built with <span className="text-red-500">♥</span> and lots of coffee</p>
        </div>
      </footer>

    </section>
  )
}

export default ContactPage;