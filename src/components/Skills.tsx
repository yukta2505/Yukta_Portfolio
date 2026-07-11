import { skills } from '../app/data'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8 max-w-5xl mx-auto">
      <div className="text-xs text-accent tracking-widest uppercase mb-2">technical skills</div>
      <h2 className="text-3xl font-medium text-white mb-10">What I work with</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((group) => (
          <div
            key={group.label}
            className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-5"
          >
            <div className="text-xs text-accent tracking-wide font-medium mb-3 uppercase">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <span
                  key={tag.name}
                  className={
                    tag.hot
                      ? 'text-xs px-2.5 py-1 rounded-full border bg-[#1a1f1a] text-[#97c459] border-[#3b6d11]'
                      : 'text-xs px-2.5 py-1 rounded-full border bg-[#1e1e2e] text-[#afa9ec] border-[#3c3489]'
                  }
                >
                  {tag.name}
                  {tag.hot && ' ↗'}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#555] mt-4">
        <span className="text-[#97c459]">Green ↗</span> = currently learning
      </p>
    </section>
  )
}
