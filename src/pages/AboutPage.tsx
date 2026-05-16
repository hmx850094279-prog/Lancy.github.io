const SKILLS = [
  'LLM 应用',
  'AI Agent',
  '产品策略',
  '用户洞察',
  '0→1 产品',
  '数据驱动',
  '提示词工程',
  '跨团队协作',
]

export function AboutPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-24 pt-[110px] max-[879px]:px-6 min-[880px]:px-20 min-[880px]:pb-28 min-[880px]:pt-[140px]">
      <header className="mb-14 max-w-[780px]">
        <p className="mb-3 font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-accent">A FEW WORDS</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-tight tracking-tight text-ink">
          关于 蓝溪，
          <br />
          一个做 <span className="italic text-accent">AI 产品</span> 的人。
        </h1>
      </header>

      <div className="grid gap-12 min-[880px]:grid-cols-[1fr_1.4fr] min-[880px]:gap-20">
        <aside className="h-fit rounded-[24px] border border-ink/10 bg-card-soft p-8">
          <dl className="space-y-0">
            {[
              ['NAME', '蓝溪 / Lancy'],
              ['ROLE', 'AI Product Manager'],
              ['BASED', 'Shanghai, CN'],
              ['WORKING', 'Since 2020'],
              ['STATUS', '可接洽合作'],
            ].map(([k, v], idx, arr) => (
              <div
                key={k}
                className={`flex flex-col gap-1 py-4 ${
                  idx < arr.length - 1 ? 'border-b border-dashed border-ink/15' : ''
                }`}
              >
                <dt className="font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-ink-muted">{k}</dt>
                <dd className="font-sans text-sm font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <article className="space-y-8">
          <div className="space-y-6 font-sans text-[17px] leading-[1.65] text-ink-soft">
            <p className="overflow-hidden">
              <span className="float-left -mt-1 mr-2 font-display text-[48px] font-semibold italic leading-none text-accent min-[880px]:text-[64px] min-[880px]:-mt-2">
                蓝
              </span>
              是远的颜色，溪是慢的路径——这是名字里藏的两种气质，也是我做产品的方式。目前在某互联网大厂做 AI
              产品经理，每天的工作，是把大模型的能力翻译成普通人能用、愿意用、用得开心的东西。
            </p>
            <p>
              我相信好的 AI 产品不是炫技，而是翻译——把复杂的模型能力变成可感知的体验。可以是一次自然到不像在跟机器说话的对话，可以是一个恰到好处的建议，也可以是工具消失之后留下的那句「就这么简单」。
            </p>
            <p>
              工作之外，我读论文、写公众号、收集各种 AI 应用做横向评测。最近着迷的事：人与模型协作的边界，以及一杯好咖啡需要怎样的水。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span
                key={s}
                className="cursor-default rounded-full border border-accent-soft/60 bg-card-elevated px-4 py-2 font-sans text-[13px] text-ink-soft transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-paper"
              >
                {s}
              </span>
            ))}
          </div>
        </article>
      </div>
    </main>
  )
}
