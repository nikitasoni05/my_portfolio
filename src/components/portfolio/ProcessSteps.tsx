const steps = [
  {
    number: '01',
    title: 'Analyze & Architect',
    description: 'Understand business requirements, API structures, and data flow. Plan scalable and reusable React component architecture.',
    doodle: '⌘', // Symbolizing structure/planning
  },
  {
    number: '02',
    title: 'Develop & Integrate',
    description: 'Build responsive interfaces with React.js & TypeScript. Seamlessly integrate REST APIs and create interactive data dashboards.',
    doodle: '⚛', // React symbol
  },
  {
    number: '03',
    title: 'Validate & Optimize',
    description: 'Test API responses using Postman, debug issues, and optimize frontend performance for a smooth, bug-free user experience.',
    doodle: '↗', // Symbolizing growth/optimization
  },
]

function ProcessSteps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 py-10">
      {steps.map((step) => (
        <article 
          key={step.number} 
          className="group relative flex flex-col justify-between p-8 min-h-[260px] bg-[#0F172A] rounded-2xl border border-[#06B6D4]/50 shadow-[0_10px_40px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <span className="absolute -top-4 -right-2 text-8xl font-bold text-[#06B6D4]/10 pointer-events-none">
            {step.number}
          </span>

          <div className="relative z-10 mb-6">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-[#06B6D4] transition-all duration-300">
              <span className="text-2xl font-medium">{step.doodle}</span>
            </div>
          </div>

          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-[#06B6D4] mb-2 transition-colors duration-300">
              {step.title}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {step.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ProcessSteps