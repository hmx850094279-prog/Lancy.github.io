import { useState } from 'react'
import type { PageId } from '../types'

const NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '关于我' },
  { id: 'contact', label: '联系我' },
  { id: 'works', label: '作品' },
]

type Props = {
  active: PageId
  onNavigate: (page: PageId) => void
}

export function Header({ active, onNavigate }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-paper/75 px-6 py-5 backdrop-blur-xl max-[879px]:px-6 max-[879px]:py-5 min-[880px]:px-[60px] min-[880px]:py-[26px]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onNavigate('home')
            setMenuOpen(false)
          }}
          className="flex select-none items-baseline gap-0.5 bg-transparent text-left font-display text-[38px] font-semibold italic leading-none text-ink md:text-[42px]"
          aria-label="回到首页"
        >
          <span>L</span>
          <span className="font-display text-accent not-italic">.</span>
        </button>

        <nav className="hidden items-center gap-10 min-[880px]:flex" aria-label="主导航">
          {NAV.map((item) => {
            const isActive = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative bg-transparent pb-1 font-sans text-[15px] font-medium tracking-wide text-ink-muted transition-colors hover:text-ink ${
                  isActive ? 'text-ink' : ''
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="pointer-events-none absolute -bottom-1 left-0 right-0 mx-auto h-0.5 w-full rounded-full bg-accent"
                    aria-hidden
                  />
                ) : null}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-card-elevated/80 text-ink min-[880px]:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="sr-only">菜单</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="mx-auto mt-4 flex max-w-[1280px] flex-col gap-1 border-t border-ink/10 pt-4 min-[880px]:hidden"
        >
          {NAV.map((item) => {
            const isActive = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id)
                  setMenuOpen(false)
                }}
                className={`rounded-xl px-3 py-3 text-left font-sans text-[15px] font-medium ${
                  isActive ? 'bg-card-soft text-ink' : 'text-ink-muted hover:bg-card-elevated'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </header>
  )
}
