import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, FlaskConical, Github } from 'lucide-react'
import { dataStudies, projects } from '../data/projects.js'
import { Badges, Ext, Reveal, Section } from './ui.jsx'
import FeaturedProject from './FeaturedProject.jsx'

function Card({ p, n }) {
  return (
    <Reveal delay={n * 0.1} className="h-full">
      <motion.article whileHover={{ y: -8 }} className="glass group flex h-full flex-col overflow-hidden rounded-3xl hover:border-violet/50">
        <div className="aspect-video overflow-hidden bg-white">
          <img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5">
          <h3 className="font-display text-xl font-bold">{p.title}</h3>
          <p className="text-sm leading-relaxed text-mist">{p.summary}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm marker:text-violet">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          <div className="mt-auto space-y-4">
            <Badges items={p.tech} />
            <div className="flex flex-wrap gap-2">
              <Ext href={p.repo} className="btn btn-ghost"><Github size={15} /> Code</Ext>
              {p.demo && <Ext href={p.demo} className="btn btn-primary"><ExternalLink size={15} /> {p.demoLabel}</Ext>}
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built" intro="Academic and GitHub projects, with the code open to read.">
      <FeaturedProject />
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, n) => <Card key={p.title} p={p} n={n} />)}
      </div>
      <Reveal className="glass mt-8 rounded-3xl p-6 sm:p-8">
        <p className="flex items-center gap-2 font-mono text-xs text-violet"><FlaskConical size={15} /> Academic collection</p>
        <h3 className="mt-2 font-display text-2xl font-bold">Python Data Analysis &amp; Statistical Projects</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist">A collection of Python-based academic exercises exploring data analysis, statistical concepts, probability distributions, data interpretation and visualisation.</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dataStudies.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 p-4">
              <span className="font-mono text-xs text-azure">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-1 text-sm font-medium">{s.title}</p>
              {s.link && <Ext href={s.link} className="mt-2 inline-flex items-center gap-1 text-xs text-violet">View <ArrowUpRight size={13} /></Ext>}
            </li>
          ))}
        </ol>
        <div className="mt-6"><Badges items={['Python', 'Data Analysis', 'Statistical Analysis', 'Data Visualization']} /></div>
      </Reveal>
    </Section>
  )
}
