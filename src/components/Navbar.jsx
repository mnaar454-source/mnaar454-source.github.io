import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['about', 'projects', 'skills', 'education', 'github', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const items = (cls) =>
    links.map((l) => (
      <a key={l} href={`#${l}`} onClick={() => setOpen(false)}
        className={`capitalize transition hover:text-white ${active === l ? 'text-white' : 'text-mist'} ${cls}`}>
        {l === 'github' ? 'GitHub' : l}
      </a>
    ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/75 backdrop-blur-xl">
      <motion.div style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-gradient-to-r from-violet to-azure" />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-xl font-bold">MNAAR<span className="text-violet">.</span></a>
        <div className="hidden gap-7 text-sm md:flex">{items('')}</div>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-ink md:hidden">
            <div className="flex flex-col px-5 pb-4">{items('py-3')}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
