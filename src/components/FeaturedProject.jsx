import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Github, TriangleAlert } from 'lucide-react'
import { featured as p } from '../data/projects.js'
import { Badges, Ext, Reveal } from './ui.jsx'

export default function FeaturedProject() {
  const [v, setV] = useState(0)
  const view = p.views[v]
  return (
    <Reveal>
      <article className="rounded-3xl bg-gradient-to-br from-violet/70 via-white/10 to-azure/70 p-px shadow-[0_0_100px_-35px_rgb(139_92_246/.8)]">
        <div className="grid gap-8 rounded-3xl bg-coal p-5 sm:p-8 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Project preview">
              {p.views.map((x, i) => (
                <button key={x.label} onClick={() => setV(i)} aria-pressed={i === v}
                  className={`rounded-full px-3 py-1.5 text-xs ${i === v ? 'bg-violet text-white' : 'bg-white/5 text-mist'}`}>{x.label}</button>
              ))}
            </div>
            <div className="mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
              <AnimatePresence mode="wait">
                <motion.img key={view.src} src={view.src} alt={view.alt} className="max-h-full max-w-full object-contain"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </AnimatePresence>
            </div>
            <p className="mt-2 text-xs text-mist">{p.credit}</p>
          </div>
          <div className="space-y-5">
            <p className="font-mono text-xs text-violet">Project 01 · Featured</p>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{p.title}</h3>
            <p className="leading-relaxed text-mist">{p.summary}</p>
            <ul className="space-y-2 text-sm">
              {p.highlights.map((h) => <li key={h} className="flex gap-2"><CheckCircle2 size={17} className="shrink-0 text-azure" />{h}</li>)}
            </ul>
            <Badges items={p.tech} />
            <p className="flex gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-100">
              <TriangleAlert size={18} className="shrink-0" />{p.disclaimer}
            </p>
            <div className="flex flex-wrap gap-3">
              <Ext href={p.demo} className="btn btn-primary"><ExternalLink size={16} /> Live demo</Ext>
              <Ext href={p.repo} className="btn btn-ghost"><Github size={16} /> GitHub repository</Ext>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
