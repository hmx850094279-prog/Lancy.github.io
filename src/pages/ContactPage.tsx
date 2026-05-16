function IconWeChat({ className }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8.5 10a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4zm4.8 0a1.2 1.2 0 100-2.4 1.2 1.2 0 000 2.4z"
        fill="currentColor"
      />
      <path
        d="M9.2 4.2C5.9 4.2 3.2 6.4 3.2 9c0 1.4.8 2.7 2 3.6l-.6 2.1 2.3-1.1c.7.2 1.4.3 2.2.3.2 0 .4 0 .6-.1-.1-.5-.2-1-.2-1.5 0-3 2.9-5.4 6.5-5.4.2 0 .4 0 .6.01C15.4 5.2 12.5 4.2 9.2 4.2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M20.8 12.4c0-2.1-2.1-3.8-4.7-3.8s-4.7 1.7-4.7 3.8 2.1 3.8 4.7 3.8c.6 0 1.2-.1 1.7-.3l1.8.9-.4-1.6c1-.7 1.6-1.7 1.6-2.8zm-5.5-1.1a.9.9 0 110-1.8.9.9 0 010 1.8zm3 0a.9.9 0 110-1.8.9.9 0 010 1.8z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconGitHub({ className }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.67.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.52 9.52 0 0112 6.8c.85.004 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.01 10.01 0 0022 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  )
}

function IconXhs({ className }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M9 8.5h6M9 12h4.5M9 15.5h6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

const CONTACTS = [
  {
    label: 'WECHAT · 微信',
    handle: 'lancy_ai',
    icon: IconWeChat,
    href: '#',
  },
  {
    label: 'GITHUB',
    handle: '@lancy-blue',
    icon: IconGitHub,
    href: '#',
  },
  {
    label: '小红书 · XIAOHONGSHU',
    handle: '@蓝溪Lancy',
    icon: IconXhs,
    href: '#',
  },
] as const

export function ContactPage() {
  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-24 pt-[110px] max-[879px]:px-6 min-[880px]:px-20 min-[880px]:pb-28 min-[880px]:pt-[140px]">
      <section className="mb-14 text-center md:mb-20">
        <p className="mb-3 font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-accent">GET IN TOUCH</p>
        <h1 className="mb-6 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-tight text-ink">
          来 <span className="italic text-accent">聊聊</span> 吧。
        </h1>
        <p className="mx-auto max-w-[560px] font-sans text-[17px] leading-[1.65] text-ink-soft">
          无论是 AI 产品合作、行业交流、还是单纯想认识——任何一个渠道都能找到我，通常 24 小时内回复。
        </p>
      </section>

      <div className="grid items-center gap-12 min-[880px]:grid-cols-[320px_1fr] min-[880px]:gap-[60px]">
        <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-[28px] bg-gradient-to-br from-accent to-accent-deep shadow-editorial min-[880px]:mx-0 min-[880px]:max-w-none">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(circle at 50% 12%, rgba(255,255,255,0.35), transparent 45%), radial-gradient(circle at 50% 92%, rgba(0,0,0,0.22), transparent 40%)',
            }}
            aria-hidden
          />
          <div className="flex h-full items-center justify-center pt-2">
            <span className="font-display text-[clamp(5rem,28vw,8rem)] font-semibold italic text-paper/90 select-none">
              L
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {CONTACTS.map((c) => {
            const Icon = c.icon
            return (
              <a
                key={c.label}
                href={c.href}
                className="group flex items-center gap-5 rounded-[20px] border border-ink/10 bg-card-elevated px-[22px] py-[22px] shadow-sm transition-all duration-300 hover:translate-x-[6px] hover:border-accent min-[880px]:px-7 min-[880px]:py-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-card-soft text-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-paper">
                  <Icon className="transition-colors" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[12px] font-medium uppercase tracking-[0.18em] text-ink-muted transition-colors group-hover:text-ink">
                    {c.label}
                  </p>
                  <p className="truncate font-display text-[17px] text-ink">{c.handle}</p>
                </div>
                <span className="shrink-0 text-xl text-ink-muted transition-colors group-hover:text-accent" aria-hidden>
                  ↗
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </main>
  )
}
