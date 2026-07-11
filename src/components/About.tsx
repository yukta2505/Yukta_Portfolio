const highlights = [
  { icon: '🧠', title: 'GenAI & Agentic AI', sub: 'LangChain, LangGraph, multi-agent systems' },
  { icon: '☕', title: 'Java & DSA', sub: '300+ problems solved on LeetCode' },
  { icon: '🌐', title: 'Full-Stack Development', sub: 'React, Next.js, Spring Boot, FastAPI' },
  { icon: '🎓', title: 'Shri Ramdeobaba University', sub: 'B.Tech CSE (AI & ML) · CGPA 9.32 · 2023–2027' },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-8 max-w-5xl mx-auto">
      <div className="text-xs text-accent tracking-widest uppercase mb-2">about me</div>
      <h2 className="text-3xl font-medium text-white mb-10">Who I am</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="text-[#888] text-[15px] leading-relaxed space-y-4">
          <p>
            I'm a final-year B.Tech student in Computer Science & Engineering (AI & ML) at Shri
            Ramdeobaba College of Engineering and Management, Nagpur.
          </p>
          <p>
            My core interest lies in Generative AI and agentic systems — building multi-agent
            pipelines, LLM-powered backends, and real-time AI applications. Java is my primary
            language and I solve DSA problems regularly on LeetCode.
          </p>
          <p>
            Currently learning RAG, ChromaDB, and LlamaIndex to deepen my AI stack. I led a team
            building TRUST-AGENT as my college mini project — a 5-agent misinformation detection
            system that achieved 93.6% F1-score.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-4 flex items-start gap-3 hover:border-accent-dim transition-colors"
            >
              <span className="text-xl mt-0.5">{h.icon}</span>
              <div>
                <div className="text-sm font-medium text-white">{h.title}</div>
                <div className="text-xs text-[#888] mt-0.5">{h.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
