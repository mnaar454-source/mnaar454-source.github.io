import { BarChart3, BrainCircuit, Code2, Globe, Wrench } from 'lucide-react'
import { skills } from '../data/content.js'
import { Badges, Reveal, Section } from './ui.jsx'

const icons = { brain: BrainCircuit, code: Code2, chart: BarChart3, globe: Globe, wrench: Wrench }

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="What I work with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skills.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className={`glass rounded-2xl p-6 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
              <Icon className="text-violet" />
              <h3 className="my-4 font-display text-lg font-bold">{s.title}</h3>
              <Badges items={s.items} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
