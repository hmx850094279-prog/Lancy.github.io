import { useCallback, useState, type TransitionEvent } from 'react'
import { Header } from './components/Header'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { WorksPage } from './pages/WorksPage'
import type { PageId } from './types'

export default function App() {
  const [page, setPage] = useState<PageId>('home')
  const [pending, setPending] = useState<PageId | null>(null)
  const [visible, setVisible] = useState(true)
  const [homeSession, setHomeSession] = useState(0)

  const navigate = useCallback(
    (to: PageId) => {
      if (pending !== null) return
      if (to === page) return
      setPending(to)
      setVisible(false)
    },
    [page, pending],
  )

  const onContentTransitionEnd = useCallback(
    (e: TransitionEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return
      if (e.propertyName !== 'opacity') return
      if (visible || !pending) return
      const next = pending
      setPage(next)
      setPending(null)
      if (next === 'home') {
        setHomeSession((s) => s + 1)
      }
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(true)
        })
      })
    },
    [visible, pending],
  )

  const body =
    page === 'home' ? (
      <HomePage key={homeSession} onContact={() => navigate('contact')} />
    ) : page === 'about' ? (
      <AboutPage />
    ) : page === 'contact' ? (
      <ContactPage />
    ) : (
      <WorksPage />
    )

  return (
    <div className="min-h-dvh">
      <Header active={page} onNavigate={navigate} />
      <div
        onTransitionEnd={onContentTransitionEnd}
        style={{
          opacity: visible ? 1 : 0,
          transition: `opacity ${visible ? 550 : 450}ms ease`,
        }}
        className={visible ? '' : 'pointer-events-none select-none'}
      >
        {body}
      </div>
    </div>
  )
}
