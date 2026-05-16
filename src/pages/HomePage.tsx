import { useCallback } from 'react'
import SplitText from '../components/Split Text'
import TextType from '../components/Text Type'

type Props = {
  onContact: () => void
}

export function HomePage({ onContact }: Props) {
  const delays = [0, 100, 200, 300, 400, 500]

  const handleHeroLineAnimationComplete = useCallback(() => {
    if (import.meta.env.DEV) {
      console.log('All letters have animated!')
    }
  }, [])

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-140px)] max-w-[1280px] flex-col justify-center px-6 pb-16 pt-[110px] max-[879px]:px-6 max-[879px]:pt-[110px] min-[880px]:px-20 min-[880px]:pb-20 min-[880px]:pt-[140px]">
      <div className="grid w-full items-center gap-12 min-[880px]:grid-cols-[1.15fr_1fr] min-[880px]:gap-20">
        <div className="flex max-w-xl flex-col gap-8">
          <span
            className="fade-up font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-accent"
            style={{ animationDelay: `${delays[0]}ms` }}
          >
            AI ENTHUSIAST · PRODUCT MANAGER · BUILDER
          </span>

          <h1 className="flex flex-col gap-1">
            <span className="block w-full max-w-[min(100%,28rem)]">
              <SplitText
                tag="span"
                text="HI, HERE IS"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
                delay={50}
                duration={1.25}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
                onLetterAnimationComplete={handleHeroLineAnimationComplete}
              />
            </span>
            <span className="fade-up inline-block" style={{ animationDelay: `${delays[2]}ms` }}>
              <TextType
                as="span"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] font-semibold italic leading-[0.98] tracking-[-0.035em] text-accent"
                text={['LANCY.']}
                typingSpeed={130}
                initialDelay={0}
                pauseDuration={1500}
                deletingSpeed={50}
                loop={false}
                showCursor
                cursorCharacter={
                  <span
                    className="inline-block h-[0.85em] w-1 translate-y-px bg-accent align-middle"
                    aria-hidden
                  />
                }
                cursorBlinkDuration={0.85}
                cursorClassName="translate-y-px"
              />
            </span>
          </h1>

          <p
            className="fade-up max-w-[520px] font-sans text-[17px] leading-[1.65] text-ink-soft"
            style={{ animationDelay: `${delays[3]}ms` }}
          >
            AI 产品经理 · 在大厂；AI 长期用户 · 在日常。
          </p>

          <div className="fade-up" style={{ animationDelay: `${delays[4]}ms` }}>
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-10 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.18em] text-paper transition-transform duration-300 hover:-translate-y-0.5 hover:bg-accent-deep"
            >
              联系我 <span aria-hidden>↗</span>
            </button>
          </div>
        </div>

        <div
          className="fade-up mx-auto w-full max-w-[320px] min-[880px]:mx-0 min-[880px]:max-w-none"
          style={{ animationDelay: `${delays[5]}ms` }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-editorial transition-transform duration-500 hover:-translate-y-[6px]">
            <img
              src="/lancy-portrait-anime.png"
              alt="蓝溪 Lancy — 肖像"
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
              loading="eager"
              decoding="async"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1A2638]/65 via-[#1A2638]/10 to-transparent"
              aria-hidden
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[clamp(8rem,22vw,14rem)] italic text-paper/10 select-none mix-blend-overlay">
                L
              </span>
            </div>

            <div className="absolute inset-x-5 bottom-5 rounded-[14px] border border-ink/10 bg-card-elevated/95 p-[14px_18px] shadow-lg backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="pulse-dot-green shrink-0" aria-hidden />
                <span className="font-sans text-sm font-bold text-ink">正在 · 上海</span>
              </div>
              <p className="mt-1 font-sans text-xs leading-snug text-ink-muted">Open to AI talks & opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
