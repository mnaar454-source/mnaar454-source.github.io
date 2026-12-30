import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-sm text-violet">{eyebrow}</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl leading-relaxed text-mist">{intro}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  )
}

export function Badges({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-mist">{t}</li>
      ))}
    </ul>
  )
}

export function Ext({ href, className = '', children, ...rest }) {
  return <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>{children}</a>
}
