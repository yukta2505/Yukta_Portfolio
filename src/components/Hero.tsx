'use client'

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center px-8 max-w-5xl mx-auto pt-24 pb-16">
      <div className="w-full">
        <div className="inline-flex items-center gap-2 text-xs text-accent border border-accent-dim px-3 py-1.5 rounded-full mb-8 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
          Open to internships & full-time roles
        </div>

        <h1 className="text-6xl font-medium leading-tight text-white mb-6">
          Hi, I'm{' '}
          <span className="text-accent">Yukta Baid</span>
          <br />
          AI & Full-Stack Developer
        </h1>

        <p className="text-lg text-[#888] max-w-xl leading-relaxed mb-10">
          Computer Science undergraduate passionate about Generative AI, agentic systems, and
          building LLM-powered applications that reason and scale.
        </p>

        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => scrollTo('projects')}
            className="bg-accent hover:bg-accent-dim text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="border border-[#2a2a2a] hover:border-accent text-white px-6 py-2.5 rounded-lg text-sm transition-colors"
          >
            Get in Touch
          </button>
          <a
            href="https://github.com/yukta2505"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#2a2a2a] hover:border-accent text-[#888] hover:text-white px-6 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-2"
          >
            <svg height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        </div>

        <div className="flex gap-10 mt-14 pt-10 border-t border-[#2a2a2a]">
          {[
            { val: '9.32', label: 'CGPA' },
            { val: '10', label: 'Sem 6 SGPA' },
            { val: '300+', label: 'DSA Problems' },
            { val: '5+', label: 'Hackathons' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-medium text-white">{s.val}</div>
              <div className="text-xs text-[#888] mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
