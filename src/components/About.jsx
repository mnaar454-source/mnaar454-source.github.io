import { BarChart3, BrainCircuit, Globe } from 'lucide-react'
import { Reveal, Section } from './ui.jsx'

const focus = [
  { icon: BrainCircuit, title: 'AI & Machine Learning', text: 'My central focus: machine learning, deep learning and image classification.' },
  { icon: Globe, title: 'Web Development', text: 'Turning ideas and models into pages and apps people can use.' },
  { icon: BarChart3, title: 'Data Analytics', text: 'Reading data through statistics and visualisation.' },
]

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Learning AI by building with it">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="space-y-4 leading-relaxed text-mist">
          <p>I'm <strong className="text-white">MNAAR</strong>, a B.Tech Computer Science and Engineering student specialising in <strong className="text-white">Artificial Intelligence and Machine Learning</strong> at Quantum University.</p>
          <p>I'm interested in artificial intelligence, machine learning, programming, data analytics and web development. I learn best by doing: academic projects, hands-on experiments and improving one version after another.</p>
          <p>I want my work to move from a notebook to something a person can open and try.</p>
        </Reveal>
        <div className="grid gap-4">
          {focus.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="glass flex gap-4 rounded-2xl p-5">
              <Icon className="shrink-0 text-violet" />
              <div><h3 className="font-display font-bold">{title}</h3><p className="mt-1 text-sm text-mist">{text}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
