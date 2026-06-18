export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-24 font-sans selection:bg-teal-500 selection:text-slate-900">
      
      {/* HERO SECTION */}
      <section className="max-w-3xl mx-auto py-12">
        <div className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-teal-400 bg-teal-400/10 rounded-full mb-4">
          Available for Tech Internships (Graduating 2028)
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
          Rishika Nandi
        </h1>
        <p className="mt-2 text-md text-slate-400 font-mono">Bhubaneswar, Odisha | 24155416@kiit.ac.in</p>
        
        <p className="mt-6 text-xl text-slate-300 leading-relaxed">
          Computer Science Engineering student specializing in <span className="text-teal-400 font-semibold underline decoration-teal-400/30">AI & ML</span> at KIIT. 
          I build logical frameworks with Python and Java, design data visualizations, and explore intelligent cloud tools.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="https://www.linkedin.com/in/rishika-nandi-876386217" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white px-6 py-3 rounded-xl font-medium transition shadow-lg shadow-teal-900/20">
            Connect on LinkedIn
          </a>
          <a href="#projects" className="border border-slate-700 hover:border-slate-500 hover:bg-slate-800/40 px-6 py-3 rounded-xl font-medium transition">
            View My Work
          </a>
        </div>
      </section>

      <hr className="border-slate-800 max-w-3xl mx-auto my-6" />

      {/* SKILLS & CREDENTIALS */}
      <section className="max-w-3xl mx-auto py-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-200 mb-6 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-teal-400"></span> Technical Arsenal & Badges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-teal-400 font-bold mb-3 text-sm tracking-wide uppercase">Core Toolkit</h3>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Java', 'C', 'Data Structures', 'Algorithms', 'MATLAB', 'Logical Thinking'].map((skill) => (
                <span key={skill} className="bg-slate-900 text-slate-300 px-3 py-1 rounded-md text-sm border border-slate-700/50">{skill}</span>
              ))}
            </div>
          </div>
          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-purple-400 font-bold mb-3 text-sm tracking-wide uppercase">Verified Certifications</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">⏱️ <span><strong>Gemini Certified University Student</strong> <span className="text-slate-500">(Google for Education)</span></span></li>
              <li className="flex items-start gap-2">📊 <span><strong>Data Visualisation Insight Expert</strong> <span className="text-slate-500">(Tata / Forage)</span></span></li>
              <li className="flex items-start gap-2">🤖 <span><strong>Google NotebookLM Specialization</strong></span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-3xl mx-auto py-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-200 mb-6 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-400"></span> Academic & Project Work
        </h2>
        <div className="space-y-4">
          <div className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-lg font-semibold text-slate-100">Python Foundations & Algorithm Logic</h3>
            <p className="mt-2 text-sm text-slate-400">Designed and structured small-scale automated scripts to master underlying logical systems essential for machine learning pipelines.</p>
          </div>
          <div className="p-6 bg-slate-800/20 rounded-2xl border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-lg font-semibold text-slate-100">Computational Data Simulations</h3>
            <p className="mt-2 text-sm text-slate-400">Leveraged MATLAB to execute engineering-grade matrix simulations, translating complex numeric mathematical algorithms into visualized trends.</p>
          </div>
        </div>
      </section>

    </main>
  );
}