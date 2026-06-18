export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-24 font-sans selection:bg-teal-500 selection:text-slate-900 scroll-smooth">
      
      {/* BACKGROUND DECORATION ELEMENT */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-teal-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* HERO SECTION */}
      <section className="max-w-4xl mx-auto py-16 md:py-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider text-teal-400 bg-teal-400/10 rounded-full mb-6 border border-teal-500/20">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          Open to AI/ML & Software Internships (Graduation 2028)
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
          Rishika Nandi
        </h1>
        <p className="mt-3 text-lg text-slate-400 font-mono tracking-wide">Bhubaneswar, Odisha | 24155416@kiit.ac.in</p>
        
        <p className="mt-6 text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl">
          Computer Science Engineering student specializing in <span className="text-teal-400 font-semibold underline decoration-teal-400/30 underline-offset-4">AI & Machine Learning</span> at KIIT. 
          Building optimized frameworks, mining data-driven insights, and deep-diving into cloud AI systems.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="https://www.linkedin.com/in/rishika-nandi-876386217" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white px-6 py-3.5 rounded-xl font-medium transition shadow-lg shadow-teal-900/30 transform hover:-translate-y-0.5">
            Connect on LinkedIn
          </a>
          <a href="#projects" className="border border-slate-800 hover:border-slate-600 hover:bg-slate-900 px-6 py-3.5 rounded-xl font-medium transition backdrop-blur-sm">
            Explore Work
          </a>
          <a href="#certifications" className="text-slate-400 hover:text-teal-400 px-4 py-3.5 rounded-xl text-sm font-medium transition flex items-center gap-1">
            View Credentials &rarr;
          </a>
        </div>
      </section>

      {/* TECHNICAL SKILLS PILLS */}
      <section className="max-w-4xl mx-auto py-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Core Skillset</h2>
        <div className="flex flex-wrap gap-2.5">
          {['Python', 'Java', 'C', 'Data Structures', 'Algorithms', 'MATLAB', 'Data Visualization', 'Logical Analysis', 'Public Speaking', 'Team Agility'].map((skill) => (
            <span key={skill} className="bg-slate-900/80 text-slate-300 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-800/60 hover:border-teal-500/30 transition-all duration-300">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <div className="max-w-4xl mx-auto my-12 border-t border-slate-900" />

      {/* EXPANDED CERTIFICATIONS SECTION */}
      <section id="certifications" className="max-w-4xl mx-auto py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-purple-500"></span> Verified Credentials
          </h2>
          <span className="text-xs font-mono text-slate-500">Continuous Learning Matrix</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Cert 1 */}
          <div className="group bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-900 hover:border-purple-500/30 transition-all duration-300 shadow-xl">
            <div className="flex justify-between items-start">
              <span className="text-2xl">🤖</span>
              <span className="text-xs font-mono bg-purple-500/10 text-purple-400 px-2.5 py-1 rounded-md border border-purple-500/10">Google</span>
            </div>
            <h3 className="text-lg font-bold text-slate-200 mt-4 group-hover:text-purple-400 transition">Gemini Certified University Student</h3>
            <p className="text-xs text-slate-500 font-mono mt-1">Issued: May 2026 – May 2029</p>
            <p className="mt-2 text-sm text-slate-400">Validated skills in utilizing foundational Google AI models and generative prompt infrastructure for collaborative educational workloads.</p>
          </div>

          {/* Cert 2 */}
          <div className="group bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-900 hover:border-blue-500/30 transition-all duration-300 shadow-xl">
            <div className="flex justify-between items-start">
              <span className="text-2xl">📊</span>
              <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-md border border-blue-500/10">Tata Group</span>
            </div>
            <h3 className="text-lg font-bold text-slate-200 mt-4 group-hover:text-blue-400 transition">Data Visualisation Insight Expert</h3>
            <p className="text-xs text-slate-500 font-mono mt-1">Forage Virtual Experience</p>
            <p className="mt-2 text-sm text-slate-400">Transformed raw telemetry data into executive-level visual dashboards, identifying trends and operational business insights.</p>
          </div>

          {/* Cert 3 */}
          <div className="group bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-900 hover:border-amber-500/30 transition-all duration-300 shadow-xl">
            <div className="flex justify-between items-start">
              <span className="text-2xl">🧠</span>
              <span className="text-xs font-mono bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-md border border-amber-500/10">Google Cloud</span>
            </div>
            <h3 className="text-lg font-bold text-slate-200 mt-4 group-hover:text-amber-400 transition">Introduction to Google NotebookLM</h3>
            <p className="text-xs text-slate-500 font-mono mt-1">Google for Education</p>
            <p className="mt-2 text-sm text-slate-400">Applied synthesis tools to generate conversational, multi-source reference engines for engineering architecture mapping.</p>
          </div>

          {/* PLACEHOLDER CARD FOR YOUR NEW CERTIFICATIONS */}
          <div className="group bg-slate-950 p-6 rounded-2xl border border-dashed border-slate-800 hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-center items-center text-center">
            <div className="h-10 w-10 rounded-full bg-teal-500/5 text-teal-400 flex items-center justify-center font-bold text-lg mb-2">+</div>
            <h4 className="text-sm font-semibold text-slate-400">Got a new certification?</h4>
            <p className="text-xs text-slate-600 max-w-[200px] mt-1">Just duplicate one of the blocks above in your code to stack it here!</p>
          </div>

        </div>
      </section>

      <div className="max-w-4xl mx-auto my-12 border-t border-slate-900" />

      {/* DETAILED PROJECTS & ACADEMIC WORK */}
      <section id="projects" className="max-w-4xl mx-auto py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-400"></span> Technical Project Portfolios
          </h2>
        </div>

        <div className="space-y-6">
          
          <div className="p-8 bg-slate-900/40 rounded-2xl border border-slate-900 hover:border-slate-800 transition-all duration-300 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-100">Python Algorithmic Framework Foundations</h3>
              <span className="text-xs font-mono px-2.5 py-1 bg-slate-800 rounded-md text-slate-400 border border-slate-700/30">AI & ML Track</span>
            </div>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Designed structured programmatic automation routines targeting core data models. Established logical foundational systems required for ingestion pipelines, multi-dimensional array mapping, and localized predictive modeling scripts.
            </p>
            <div className="mt-4 flex gap-2">
              {['Python', 'Data Structures', 'Logistics'].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-1 bg-slate-950 text-teal-400 border border-teal-500/10 rounded-md">{tag}</span>
              ))}
            </div>
          </div>

          <div className="p-8 bg-slate-900/40 rounded-2xl border border-slate-900 hover:border-slate-800 transition-all duration-300 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-100">Matrix Computational Data Simulations</h3>
              <span className="text-xs font-mono px-2.5 py-1 bg-slate-800 rounded-md text-slate-400 border border-slate-700/30">MATLAB</span>
            </div>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Engineered data matrix simulation blueprints to parse engineering telemetry logs. Translated raw, complex linear equations into multi-axis structural plots for algorithmic problem solving.
            </p>
            <div className="mt-4 flex gap-2">
              {['MATLAB', 'Linear Algebra', 'Data Optimization'].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-1 bg-slate-950 text-blue-400 border border-blue-500/10 rounded-md">{tag}</span>
              ))}
            </div>
          </div>

          <div className="p-8 bg-slate-900/40 rounded-2xl border border-slate-900 hover:border-slate-800 transition-all duration-300 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-100">Community & Environmental System Research (CEP)</h3>
              <span className="text-xs font-mono px-2.5 py-1 bg-slate-800 rounded-md text-slate-400 border border-slate-700/30">Multidisciplinary Collaboration</span>
            </div>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Collaborated in an agile team environment to analyze city-scale ecosystem complexities. Acted as technical coordinator, leading research synthesis and presenting analytical results to internal stakeholders.
            </p>
            <div className="mt-4 flex gap-2">
              {['Agile Coordination', 'Public Speaking', 'Analytical Research'].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-1 bg-slate-950 text-emerald-400 border border-emerald-500/10 rounded-md">{tag}</span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-4xl mx-auto pt-16 pb-8 text-center text-xs text-slate-600 font-mono">
        &copy; {new Date().getFullYear()} Rishika Nandi. Built with Next.js & Tailwind CSS. Hosted on Vercel.
      </footer>

    </main>
  );
}