import { ArrowUpRight, Award, GraduationCap } from 'lucide-react'
import { education, learning } from '../data/content.js'
import { Ext, Reveal, Section } from './ui.jsx'

export default function Journey() {
  return (
    <>
      <Section id="education" eyebrow="Education" title="Academic timeline">
        <ol className="border-l border-violet/40">
          {education.map((e) => (
            <li key={e.degree} className="relative pl-8">
              <span className="absolute -left-4 rounded-full bg-violet p-2"><GraduationCap size={16} /></span>
              <Reveal className="glass rounded-2xl p-6">
                <p className="font-mono text-xs text-azure">{e.period}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{e.degree}</h3>
                <p className="text-mist">{e.school}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-mist marker:text-violet">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="learning" eyebrow="Learning & certifications" title="Training and internships">
        <div className="grid gap-5 md:grid-cols-2">
          {learning.map((l) => (
            <Reveal key={l.title} className="glass rounded-2xl p-6">
              <p className="flex items-center gap-2 font-mono text-xs text-violet"><Award size={15} /> {l.type}</p>
              <h3 className="mt-3 font-display text-lg font-bold">{l.title}</h3>
              <p className="text-sm text-azure">{l.org}</p>
              <p className="mt-2 text-sm text-mist">{l.note}</p>
              {l.link && <Ext href={l.link} className="mt-4 inline-flex items-center gap-1 text-sm">Project notes <ArrowUpRight size={14} /></Ext>}
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
