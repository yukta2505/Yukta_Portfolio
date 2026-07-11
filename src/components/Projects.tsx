'use client'
import { useState } from 'react'
import { projects } from '../app/data'

function GithubIcon(): JSX.Element {
  return (
    <svg height="15" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function ExternalIcon(): JSX.Element {
  return (
    <svg height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

const filters: string[] = ['All', 'AI / GenAI', 'AI / Full-Stack', 'NLP / ML', 'Computer Vision / ML', 'Full-Stack']

export default function Projects(): JSX.Element {
  const [active, setActive] = useState<string>('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.badge === active)

  return (
    <section id="projects" className="py-24 px-8 max-w-5xl mx-auto">
      <div className="text-xs text-accent tracking-widest uppercase mb-2">projects</div>
      <h2 className="text-3xl font-medium text-white mb-6">{"What I've built"}</h2>

      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              active === f
                ? 'bg-accent-dark text-accent border-accent-dim'
                : 'bg-transparent text-[#888] border-[#2a2a2a] hover:border-[#444] hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-5">
        {filtered.map((p) => (
          <div
            key={p.name}
            className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#534AB7] transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-base font-medium text-white">{p.name}</h3>
                <div className="text-xs text-[#888] mt-1">
                  {p.date}
                  {p.tag && <span className="text-accent ml-2">· {p.tag}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs bg-[#26215c] text-[#afa9ec] border border-[#534ab7] px-3 py-1 rounded-full">
                  {p.badge}
                </span>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#888] hover:text-white border border-[#2a2a2a] hover:border-[#534AB7] px-3 py-1 rounded-full transition-colors"
                  >
                    <GithubIcon />
                    Code
                  </a>
                )}
                {p.live && (
                   <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#888] hover:text-accent border border-[#2a2a2a] hover:border-accent px-3 py-1 rounded-full transition-colors"
                  >
                    <ExternalIcon />
                    Live Demo
                  </a>
                )}
                
                
              </div>
            </div>

            <p className="text-sm text-[#888] leading-relaxed mb-4">{p.description}</p>

            {p.metrics.length > 0 && (
              <div className="flex flex-wrap gap-5 mb-4 p-3 bg-[#111] rounded-lg border border-[#222]">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-xs text-[#666]">{m.label}</div>
                    <div className="text-sm font-medium text-[#97c459]">{m.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="text-xs bg-[#111] text-[#888] border border-[#2a2a2a] px-2.5 py-1 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#444] mt-6 text-center">
        {filtered.length} project{filtered.length !== 1 ? 's' : ''} shown
        {active !== 'All' && (
          <span>
            {' '}·{' '}
            <button onClick={() => setActive('All')} className="text-accent hover:underline">
              show all
            </button>
          </span>
        )}
      </p>
    </section>
  )
}