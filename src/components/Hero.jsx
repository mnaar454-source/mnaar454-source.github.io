import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Github, MapPin, Send } from 'lucide-react'
import { profile, roles } from '../data/profile.js'
import { featured } from '../data/projects.js'
import { Ext } from './ui.jsx'

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pt-28 pb-16 lg:grid-cols-[1.2fr_.8fr]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="flex items-center gap-2 font-mono text-sm text-mist"><MapPin size={15} /> {profile.location}</p>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-7xl">
          Hi, I'm <span className="text-gradient">MNAAR.</span>
        </h1>
        <p className="mt-4 text-lg font-medium sm:text-xl">AI &amp; ML Enthusiast | Aspiring Developer | Tech Explorer</p>
        <div className="mt-3 h-7 font-mono text-violet" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              &gt; {roles[i]}_
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-5 max-w-xl leading-relaxed text-mist">{profile.headline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">Explore My Projects <ArrowRight size={16} /></a>
          <Ext href={profile.github} className="btn btn-ghost"><Github size={16} /> View GitHub</Ext>
          <a href="#contact" className="btn btn-ghost"><Send size={16} /> Let's Connect</a>
        </div>
      </motion.div>

      <motion.a href="#projects" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.7 }}
        className="glass mx-auto block w-full max-w-sm rounded-3xl p-4 shadow-[0_0_80px_-20px_rgb(139_92_246/.55)]">
        <p className="mb-3 flex justify-between font-mono text-xs text-mist"><span>featured project</span><span>InceptionV3</span></p>
        <div className="relative overflow-hidden rounded-2xl bg-black">
          <img src={`${import.meta.env.BASE_URL}images/ct-hero.webp`} alt="Kidney CT slice from the project dataset" className="aspect-square w-full object-contain" />
          <span className="scanline absolute inset-x-0 h-px bg-violet shadow-[0_0_18px_4px_rgb(139_92_246/.7)]" />
        </div>
        <ul className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-xs">
          {featured.classes.map((c) => <li key={c} className="rounded-lg border border-white/10 py-2">{c}</li>)}
        </ul>
      </motion.a>
    </section>
  )
}
