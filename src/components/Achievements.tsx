'use client'
import { useState } from 'react'
import { achievements } from '../app/data'
import Image from 'next/image'

function CloseIcon() {
  return (
    <svg height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

type ModalData = {
  title: string
  image: string
  pdf: string
}

export default function Achievements() {
  const [modal, setModal] = useState<ModalData | null>(null)

  return (
    <section id="achievements" className="py-24 px-8 max-w-5xl mx-auto">
      <div className="text-xs text-accent tracking-widest uppercase mb-2">achievements</div>
      <h2 className="text-3xl font-medium text-white mb-10">Milestones</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((a, i) => (
          <div
            key={i}
            onClick={() => a.certificate && setModal(a.certificate)}
            className={`bg-[#181818] border border-[#2a2a2a] rounded-xl p-5 transition-all ${
              a.certificate
                ? 'cursor-pointer hover:border-accent-dim hover:bg-[#1e1e2e] group'
                : 'hover:border-[#3a3a3a]'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="text-xs text-accent tracking-wide uppercase font-medium">{a.label}</div>
              {a.certificate && (
                <span className="text-[10px] text-[#555] group-hover:text-accent transition-colors border border-[#2a2a2a] group-hover:border-accent-dim px-2 py-0.5 rounded-full">
                  View cert ↗
                </span>
              )}
            </div>
            <div className="text-base font-medium text-white mb-1">{a.value}</div>
            <div className="text-xs text-[#888] leading-relaxed">{a.sub}</div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <div
            className="relative bg-[#181818] border border-[#2a2a2a] rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a]">
              <span className="text-sm font-medium text-white">{modal.title}</span>
              <div className="flex items-center gap-2">
                <a
                  href={modal.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#888] hover:text-accent border border-[#2a2a2a] hover:border-accent px-3 py-1.5 rounded-lg transition-colors"
                >
                  <ExternalIcon />
                  Open PDF
                </a>
                <button
                  onClick={() => setModal(null)}
                  className="text-[#888] hover:text-white transition-colors p-1.5 rounded-lg hover:bg-[#2a2a2a]"
                  aria-label="Close"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            {/* Certificate image */}
            <div className="p-4 bg-[#111]">
              <div className="relative w-full" style={{ aspectRatio: '1.414/1' }}>
                <Image
                  src={modal.image}
                  alt={modal.title}
                  fill
                  className="object-contain rounded-lg"
                  sizes="(max-width: 672px) 100vw, 672px"
                />
              </div>
            </div>

            <div className="px-5 py-3 border-t border-[#2a2a2a]">
              <p className="text-xs text-[#555] text-center">Click outside to close</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
