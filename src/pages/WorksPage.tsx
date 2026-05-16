const WORKS = [
  {
    cat: 'CONVERSATIONAL AI',
    year: '2026',
    line1: '对话式',
    line2: '智能助手',
    gradient: 'from-[#E8D9B5] to-[#D9C18B]',
    tone: 'dark' as const,
  },
  {
    cat: 'AI AGENT',
    year: '2025',
    line1: '企业级',
    line2: 'Agent 工作台',
    gradient: 'from-[#C97A2F] to-[#9A4F1A]',
    tone: 'light' as const,
  },
  {
    cat: 'SEARCH',
    year: '2025',
    line1: '多模态',
    line2: '智能搜索',
    gradient: 'from-[#2A3A4D] to-[#1A2638]',
    tone: 'light' as const,
  },
  {
    cat: 'AIGC',
    year: '2024',
    line1: 'AI',
    line2: '创作工具',
    gradient: 'from-[#FBF6E9] to-[#EDE3C7]',
    tone: 'dark' as const,
  },
  {
    cat: 'GROWTH',
    year: '2024',
    line1: '个性化',
    line2: '推荐重构',
    gradient: 'from-[#6B4A2B] to-[#3D2818]',
    tone: 'light' as const,
  },
  {
    cat: 'TYPE',
    year: '2023',
    line1: 'AI 产品',
    line2: '方法论',
    gradient: 'from-[#D9CDA6] to-[#B8A574]',
    tone: 'dark' as const,
  },
]

export function WorksPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-24 pt-[110px] max-[879px]:px-6 min-[880px]:px-20 min-[880px]:pb-28 min-[880px]:pt-[140px]">
      <header className="mb-12 max-w-[780px] md:mb-16">
        <p className="mb-3 font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-accent">
          SELECTED WORK · 2022—2026
        </p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-tight tracking-tight text-ink">
          手上的 <span className="italic text-accent">一些</span> AI 产品。
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-7 min-[640px]:grid-cols-2 min-[880px]:grid-cols-[repeat(auto-fill,minmax(290px,1fr))]">
        {WORKS.map((w) => {
          const text = w.tone === 'light' ? 'text-paper' : 'text-ink'
          const muted = w.tone === 'light' ? 'text-paper/75' : 'text-ink-muted'
          const link = w.tone === 'light' ? 'text-paper/90 hover:text-paper' : 'text-accent hover:text-accent-deep'
          return (
            <article
              key={w.cat + w.year}
              className={`flex aspect-[4/5] flex-col justify-between rounded-[24px] border border-ink/10 bg-gradient-to-br p-7 transition-transform duration-300 hover:-translate-y-[6px] hover:shadow-editorial ${w.gradient} ${text}`}
            >
              <div className={`flex justify-between font-sans text-[12px] uppercase tracking-[0.15em] ${muted}`}>
                <span>{w.cat}</span>
                <span>{w.year}</span>
              </div>
              <div className="space-y-4">
                <h2 className="font-display text-[clamp(1.35rem,2.6vw,1.9rem)] font-medium leading-tight tracking-[-0.02em]">
                  <span className="block">{w.line1}</span>
                  <span className="block italic">{w.line2}</span>
                </h2>
                <button
                  type="button"
                  className={`inline-flex items-center gap-2 bg-transparent font-sans text-[11px] font-semibold uppercase tracking-[0.22em] ${link}`}
                >
                  VIEW <span aria-hidden>→</span>
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
